/**
 * Shared singleton WebGL Navier-Stokes 2D fluid ink simulation engine.
 * - Uses ONE WebGL context for the entire application (never hits browser context limits).
 * - Implements real-time curl, vorticity confinement, pressure projection, semi-Lagrangian
 *   advection, and smooth ink dissipation back to transparent alpha = 0.
 * - Renders bold project-palette ink swirls (obsidian, cobalt, crimson, amber) on pure white
 *   sections and luminous accent smoke on dark surfaces.
 * - Automatically falls back to a smooth curl-field Canvas2D ink renderer if WebGL float FBOs
 *   are unavailable on a given GPU/driver.
 */

export type FluidTone = 'light' | 'dark';
export type FluidPalette = 'studio' | 'crimson' | 'cobalt' | 'amber';

interface RGB {
  r: number;
  g: number;
  b: number;
}

const LIGHT_PALETTES: Record<FluidPalette, RGB[]> = {
  studio: [
    { r: 0.08, g: 0.08, b: 0.1 },   // Deep obsidian
    { r: 0.08, g: 0.28, b: 0.78 },  // KSBSA cobalt
    { r: 0.68, g: 0.07, b: 0.18 },  // CampusMarket crimson
    { r: 0.12, g: 0.12, b: 0.15 },  // Charcoal ink
    { r: 0.82, g: 0.45, b: 0.04 },  // kova warm amber
  ],
  crimson: [
    { r: 0.68, g: 0.06, b: 0.17 },  // CampusMarket crimson
    { r: 0.09, g: 0.09, b: 0.11 },  // Deep obsidian
    { r: 0.85, g: 0.14, b: 0.24 },  // Bright campus red
  ],
  cobalt: [
    { r: 0.06, g: 0.26, b: 0.8 },   // KSBSA cobalt
    { r: 0.09, g: 0.09, b: 0.12 },  // Deep obsidian
    { r: 0.14, g: 0.42, b: 0.92 },  // Electric royal blue
  ],
  amber: [
    { r: 0.85, g: 0.5, b: 0.03 },   // kova amber-gold
    { r: 0.09, g: 0.09, b: 0.11 },  // Deep obsidian
    { r: 0.92, g: 0.34, b: 0.08 },  // Warm kova orange
  ],
};

const DARK_PALETTES: Record<FluidPalette, RGB[]> = {
  studio: [
    { r: 0.25, g: 0.55, b: 1.0 },   // Luminous cobalt
    { r: 0.96, g: 0.24, b: 0.38 },  // Luminous crimson
    { r: 1.0, g: 0.72, b: 0.18 },   // Luminous amber
    { r: 0.72, g: 0.78, b: 0.92 },  // Cool silver mist
  ],
  crimson: [
    { r: 0.96, g: 0.24, b: 0.38 },
    { r: 0.82, g: 0.82, b: 0.88 },
  ],
  cobalt: [
    { r: 0.25, g: 0.55, b: 1.0 },
    { r: 0.76, g: 0.86, b: 1.0 },
  ],
  amber: [
    { r: 1.0, g: 0.72, b: 0.18 },
    { r: 0.95, g: 0.42, b: 0.16 },
  ],
};

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  attach: (id: number) => number;
}

interface DoubleFBO {
  width: number;
  height: number;
  read: FBO;
  write: FBO;
  swap: () => void;
}

interface GLProgram {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
}

const SIM_RES = 128;
const DYE_RES = 512;
const VELOCITY_DISSIPATION = 0.978;
const DENSITY_DISSIPATION = 0.962;
const PRESSURE_DISSIPATION = 0.8;
const PRESSURE_ITERATIONS = 16;
const CURL_STRENGTH = 28;
const SPLAT_RADIUS = 0.0022;
const IDLE_MS = 3200;

const BASE_VERTEX = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;
  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const CLEAR_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  uniform sampler2D uTexture;
  uniform float value;
  void main () {
    gl_FragColor = value * texture2D(uTexture, vUv);
  }
`;

const SPLAT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;
  uniform float addAlpha;
  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    float splat = exp(-dot(p, p) / radius);
    vec4 base = texture2D(uTarget, vUv);
    if (addAlpha > 0.5) {
      // Dye splat: pure pigment on empty pixels so cobalt/crimson/amber halos stay luminous
      float nextA = clamp(base.a + splat * 0.9, 0.0, 1.0);
      float blendFactor = base.a < 0.02 ? 1.0 : clamp(splat * 0.85, 0.0, 1.0);
      vec3 nextRGB = mix(base.rgb, color, blendFactor);
      gl_FragColor = vec4(nextRGB, nextA);
    } else {
      gl_FragColor = vec4(base.xyz + splat * color, 1.0);
    }
  }
`;

const ADVECTION_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform float dt;
  uniform float dissipation;
  uniform float isDye;
  void main () {
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    vec4 result = texture2D(uSource, coord);
    if (isDye > 0.5) {
      // Decay alpha cleanly to 0 while preserving pigment hue
      float decayedA = max(0.0, result.a * dissipation - 0.0012);
      gl_FragColor = vec4(result.rgb, decayedA);
    } else {
      gl_FragColor = result * dissipation;
    }
  }
`;

const DIVERGENCE_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;
    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const CURL_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_SHADER = `
  precision highp float;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curl;
  uniform float dt;
  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;
    vec2 vel = texture2D(uVelocity, vUv).xy;
    gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
  }
`;

const PRESSURE_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;
  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_SHADER = `
  precision mediump float;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const DISPLAY_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uIntensity;
  void main () {
    vec4 dye = texture2D(uTexture, vUv);
    // Smooth wispy liquid edge with clean zero floor so white canvas stays pure #ffffff
    float a = smoothstep(0.015, 0.88, dye.a) * uIntensity;
    // Output premultiplied alpha for crisp WebGL -> 2D canvas compositing
    gl_FragColor = vec4(dye.rgb * a, a);
  }
`;

interface ActiveTarget {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  tone: FluidTone;
  palette: FluidPalette;
}

class SharedWebGLFluid {
  readonly glCanvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext | WebGLRenderingContext;
  private isWebGL2: boolean;
  private halfFloatTexType: number;
  private rgbaInternalFormat: number;
  private rgInternalFormat: number;
  private rgFormat: number;
  private rInternalFormat: number;
  private rFormat: number;
  private filtering: number;

  private clearProg!: GLProgram;
  private splatProg!: GLProgram;
  private advectionProg!: GLProgram;
  private divergenceProg!: GLProgram;
  private curlProg!: GLProgram;
  private vorticityProg!: GLProgram;
  private pressureProg!: GLProgram;
  private gradSubtractProg!: GLProgram;
  private displayProg!: GLProgram;

  private dye!: DoubleFBO;
  private velocity!: DoubleFBO;
  private divergence!: FBO;
  private curl!: FBO;
  private pressure!: DoubleFBO;

  private activeTarget: ActiveTarget | null = null;
  private lastInputTime = 0;
  private lastFrameTime = 0;
  private rafId = 0;
  private colorIndex = 0;
  private splatCounter = 0;

  constructor() {
    this.glCanvas = document.createElement('canvas');
    this.glCanvas.width = DYE_RES;
    this.glCanvas.height = DYE_RES;

    const params: WebGLContextAttributes = {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      preserveDrawingBuffer: false,
      premultipliedAlpha: true,
    };

    let gl: WebGL2RenderingContext | WebGLRenderingContext | null = this.glCanvas.getContext(
      'webgl2',
      params,
    ) as WebGL2RenderingContext | null;
    this.isWebGL2 = Boolean(gl);

    if (!gl) {
      gl = (this.glCanvas.getContext('webgl', params) ||
        this.glCanvas.getContext('experimental-webgl', params)) as WebGLRenderingContext | null;
    }
    if (!gl) {
      throw new Error('WebGL unavailable');
    }
    this.gl = gl;

    if (this.isWebGL2) {
      const gl2 = gl as WebGL2RenderingContext;
      const extFloat = gl2.getExtension('EXT_color_buffer_float');
      const linear = gl2.getExtension('OES_texture_float_linear');
      if (!extFloat) {
        throw new Error('EXT_color_buffer_float unavailable');
      }
      this.halfFloatTexType = gl2.HALF_FLOAT;
      this.rgbaInternalFormat = gl2.RGBA16F;
      this.rgInternalFormat = gl2.RG16F;
      this.rgFormat = gl2.RG;
      this.rInternalFormat = gl2.R16F;
      this.rFormat = gl2.RED;
      this.filtering = linear ? gl2.LINEAR : gl2.NEAREST;
    } else {
      const halfFloat = gl.getExtension('OES_texture_half_float');
      const linear = gl.getExtension('OES_texture_half_float_linear');
      if (!halfFloat) {
        throw new Error('OES_texture_half_float unavailable');
      }
      this.halfFloatTexType = halfFloat.HALF_FLOAT_OES;
      this.rgbaInternalFormat = gl.RGBA;
      this.rgInternalFormat = gl.RGBA;
      this.rgFormat = gl.RGBA;
      this.rInternalFormat = gl.RGBA;
      this.rFormat = gl.RGBA;
      this.filtering = linear ? gl.LINEAR : gl.NEAREST;
    }

    this.initGeometry();
    this.initPrograms();
    this.initFramebuffers();
  }

  private compileShader(type: number, source: string): WebGLShader {
    const shader = this.gl.createShader(type);
    if (!shader) throw new Error('Shader creation failed');
    this.gl.shaderSource(shader, source);
    this.gl.compileShader(shader);
    if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
      const info = this.gl.getShaderInfoLog(shader);
      this.gl.deleteShader(shader);
      throw new Error(`Shader compile error: ${info}`);
    }
    return shader;
  }

  private createProgram(fragmentSource: string): GLProgram {
    const vs = this.compileShader(this.gl.VERTEX_SHADER, BASE_VERTEX);
    const fs = this.compileShader(this.gl.FRAGMENT_SHADER, fragmentSource);
    const program = this.gl.createProgram();
    if (!program) throw new Error('Program creation failed');
    this.gl.attachShader(program, vs);
    this.gl.attachShader(program, fs);
    this.gl.linkProgram(program);
    if (!this.gl.getProgramParameter(program, this.gl.LINK_STATUS)) {
      throw new Error(`Program link error: ${this.gl.getProgramInfoLog(program)}`);
    }

    const uniforms: Record<string, WebGLUniformLocation | null> = {};
    const count = this.gl.getProgramParameter(program, this.gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = this.gl.getActiveUniform(program, i);
      if (info) {
        uniforms[info.name] = this.gl.getUniformLocation(program, info.name);
      }
    }
    return { program, uniforms };
  }

  private initGeometry() {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);
  }

  private initPrograms() {
    this.clearProg = this.createProgram(CLEAR_SHADER);
    this.splatProg = this.createProgram(SPLAT_SHADER);
    this.advectionProg = this.createProgram(ADVECTION_SHADER);
    this.divergenceProg = this.createProgram(DIVERGENCE_SHADER);
    this.curlProg = this.createProgram(CURL_SHADER);
    this.vorticityProg = this.createProgram(VORTICITY_SHADER);
    this.pressureProg = this.createProgram(PRESSURE_SHADER);
    this.gradSubtractProg = this.createProgram(GRADIENT_SUBTRACT_SHADER);
    this.displayProg = this.createProgram(DISPLAY_SHADER);
  }

  private createFBO(
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number,
  ): FBO {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0);
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (status !== gl.FRAMEBUFFER_COMPLETE) {
      throw new Error(`FBO incomplete: ${status}`);
    }
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    return {
      texture,
      fbo,
      width: w,
      height: h,
      attach(id: number) {
        gl.activeTexture(gl.TEXTURE0 + id);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        return id;
      },
    };
  }

  private createDoubleFBO(
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number,
  ): DoubleFBO {
    let fbo1 = this.createFBO(w, h, internalFormat, format, type, param);
    let fbo2 = this.createFBO(w, h, internalFormat, format, type, param);
    return {
      width: w,
      height: h,
      get read() {
        return fbo1;
      },
      set read(v: FBO) {
        fbo1 = v;
      },
      get write() {
        return fbo2;
      },
      set write(v: FBO) {
        fbo2 = v;
      },
      swap() {
        const tmp = fbo1;
        fbo1 = fbo2;
        fbo2 = tmp;
      },
    };
  }

  private initFramebuffers() {
    const gl = this.gl;
    this.dye = this.createDoubleFBO(
      DYE_RES,
      DYE_RES,
      this.rgbaInternalFormat,
      gl.RGBA,
      this.halfFloatTexType,
      this.filtering,
    );
    this.velocity = this.createDoubleFBO(
      SIM_RES,
      SIM_RES,
      this.rgInternalFormat,
      this.rgFormat,
      this.halfFloatTexType,
      this.filtering,
    );
    this.divergence = this.createFBO(
      SIM_RES,
      SIM_RES,
      this.rInternalFormat,
      this.rFormat,
      this.halfFloatTexType,
      gl.NEAREST,
    );
    this.curl = this.createFBO(
      SIM_RES,
      SIM_RES,
      this.rInternalFormat,
      this.rFormat,
      this.halfFloatTexType,
      gl.NEAREST,
    );
    this.pressure = this.createDoubleFBO(
      SIM_RES,
      SIM_RES,
      this.rInternalFormat,
      this.rFormat,
      this.halfFloatTexType,
      gl.NEAREST,
    );
  }

  private blit(target: FBO | null) {
    const gl = this.gl;
    if (target === null) {
      gl.viewport(0, 0, this.glCanvas.width, this.glCanvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    } else {
      gl.viewport(0, 0, target.width, target.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    }
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
  }

  private clearAll() {
    const gl = this.gl;
    gl.clearColor(0, 0, 0, 0);
    for (const fbo of [this.dye.read, this.dye.write, this.velocity.read, this.velocity.write, this.pressure.read, this.pressure.write]) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo.fbo);
      gl.viewport(0, 0, fbo.width, fbo.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
  }

  private pickInkColor(tone: FluidTone, palette: FluidPalette): RGB {
    const list = tone === 'dark' ? DARK_PALETTES[palette] : LIGHT_PALETTES[palette];
    // Smoothly blend between adjacent palette pigments as the pointer glides
    const t = (this.splatCounter * 0.085) % list.length;
    const i0 = Math.floor(t) % list.length;
    const i1 = (i0 + 1) % list.length;
    const frac = t - Math.floor(t);
    const a = list[i0];
    const b = list[i1];
    this.colorIndex = i0;
    return {
      r: a.r + (b.r - a.r) * frac,
      g: a.g + (b.g - a.g) * frac,
      b: a.b + (b.b - a.b) * frac,
    };
  }

  splat(
    target: ActiveTarget,
    normX: number,
    normY: number,
    dx: number,
    dy: number,
    aspectRatio: number,
  ) {
    // Switching sections: cleanly fade/clear previous target canvas and reset fluid buffer
    if (this.activeTarget && this.activeTarget.canvas !== target.canvas) {
      this.activeTarget.ctx.clearRect(
        0,
        0,
        this.activeTarget.canvas.width,
        this.activeTarget.canvas.height,
      );
      this.clearAll();
    }
    this.activeTarget = target;
    this.lastInputTime = performance.now();
    this.splatCounter++;

    const gl = this.gl;
    const yFlipped = 1.0 - normY;

    // 1. Velocity splat (in SIM_RES texels/sec so curls sweep organically across the viewport)
    const velScale = 5600;
    const vx = Math.max(-180, Math.min(180, dx * velScale));
    const vy = Math.max(-180, Math.min(180, -dy * velScale));
    gl.useProgram(this.splatProg.program);
    gl.uniform1i(this.splatProg.uniforms.uTarget, this.velocity.read.attach(0));
    gl.uniform1f(this.splatProg.uniforms.aspectRatio, aspectRatio);
    gl.uniform2f(this.splatProg.uniforms.point, normX, yFlipped);
    gl.uniform3f(this.splatProg.uniforms.color, vx, vy, 0.0);
    gl.uniform1f(this.splatProg.uniforms.radius, SPLAT_RADIUS * 1.6);
    gl.uniform1f(this.splatProg.uniforms.addAlpha, 0.0);
    this.blit(this.velocity.write);
    this.velocity.swap();

    // 2. Bold accent ink dye splat
    const ink = this.pickInkColor(target.tone, target.palette);
    gl.uniform1i(this.splatProg.uniforms.uTarget, this.dye.read.attach(0));
    gl.uniform3f(this.splatProg.uniforms.color, ink.r, ink.g, ink.b);
    gl.uniform1f(this.splatProg.uniforms.radius, SPLAT_RADIUS * (aspectRatio > 1 ? 1.15 : 1.55));
    gl.uniform1f(this.splatProg.uniforms.addAlpha, 1.0);
    this.blit(this.dye.write);
    this.dye.swap();

    if (!this.rafId) {
      this.lastFrameTime = performance.now();
      this.rafId = window.requestAnimationFrame(this.loop);
    }
  }

  detachTarget(canvas: HTMLCanvasElement) {
    if (this.activeTarget?.canvas === canvas) {
      this.activeTarget = null;
      this.clearAll();
      if (this.rafId) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    }
  }

  private step(dt: number) {
    const gl = this.gl;
    gl.disable(gl.BLEND);

    // Curl
    gl.useProgram(this.curlProg.program);
    gl.uniform2f(this.curlProg.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
    gl.uniform1i(this.curlProg.uniforms.uVelocity, this.velocity.read.attach(0));
    this.blit(this.curl);

    // Vorticity confinement (creates organic curling smoke/liquid tendrils!)
    gl.useProgram(this.vorticityProg.program);
    gl.uniform2f(this.vorticityProg.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
    gl.uniform1i(this.vorticityProg.uniforms.uVelocity, this.velocity.read.attach(0));
    gl.uniform1i(this.vorticityProg.uniforms.uCurl, this.curl.attach(1));
    gl.uniform1f(this.vorticityProg.uniforms.curl, CURL_STRENGTH);
    gl.uniform1f(this.vorticityProg.uniforms.dt, dt);
    this.blit(this.velocity.write);
    this.velocity.swap();

    // Divergence
    gl.useProgram(this.divergenceProg.program);
    gl.uniform2f(this.divergenceProg.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
    gl.uniform1i(this.divergenceProg.uniforms.uVelocity, this.velocity.read.attach(0));
    this.blit(this.divergence);

    // Clear pressure
    gl.useProgram(this.clearProg.program);
    gl.uniform1i(this.clearProg.uniforms.uTexture, this.pressure.read.attach(0));
    gl.uniform1f(this.clearProg.uniforms.value, PRESSURE_DISSIPATION);
    this.blit(this.pressure.write);
    this.pressure.swap();

    // Pressure solve (Jacobi)
    gl.useProgram(this.pressureProg.program);
    gl.uniform2f(this.pressureProg.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
    gl.uniform1i(this.pressureProg.uniforms.uDivergence, this.divergence.attach(0));
    for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
      gl.uniform1i(this.pressureProg.uniforms.uPressure, this.pressure.read.attach(1));
      this.blit(this.pressure.write);
      this.pressure.swap();
    }

    // Subtract pressure gradient
    gl.useProgram(this.gradSubtractProg.program);
    gl.uniform2f(this.gradSubtractProg.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
    gl.uniform1i(this.gradSubtractProg.uniforms.uPressure, this.pressure.read.attach(0));
    gl.uniform1i(this.gradSubtractProg.uniforms.uVelocity, this.velocity.read.attach(1));
    this.blit(this.velocity.write);
    this.velocity.swap();

    // Advect velocity
    gl.useProgram(this.advectionProg.program);
    gl.uniform2f(this.advectionProg.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
    gl.uniform1i(this.advectionProg.uniforms.uVelocity, this.velocity.read.attach(0));
    gl.uniform1i(this.advectionProg.uniforms.uSource, this.velocity.read.attach(0));
    gl.uniform1f(this.advectionProg.uniforms.dt, dt);
    gl.uniform1f(this.advectionProg.uniforms.dissipation, VELOCITY_DISSIPATION);
    gl.uniform1f(this.advectionProg.uniforms.isDye, 0.0);
    this.blit(this.velocity.write);
    this.velocity.swap();

    // Advect dye (velocity is in SIM_RES texels/sec, so use 1 / SIM_RES texelSize)
    gl.uniform2f(this.advectionProg.uniforms.texelSize, 1 / SIM_RES, 1 / SIM_RES);
    gl.uniform1i(this.advectionProg.uniforms.uVelocity, this.velocity.read.attach(0));
    gl.uniform1i(this.advectionProg.uniforms.uSource, this.dye.read.attach(1));
    gl.uniform1f(this.advectionProg.uniforms.dissipation, DENSITY_DISSIPATION);
    gl.uniform1f(this.advectionProg.uniforms.isDye, 1.0);
    this.blit(this.dye.write);
    this.dye.swap();
  }

  private renderToTarget(target: ActiveTarget) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.glCanvas.width, this.glCanvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(this.displayProg.program);
    gl.uniform1i(this.displayProg.uniforms.uTexture, this.dye.read.attach(0));
    // Crisp, refined editorial contrast: rich accent swirls without hurting text legibility
    gl.uniform1f(this.displayProg.uniforms.uIntensity, target.tone === 'dark' ? 0.54 : 0.44);
    this.blit(null);

    const { canvas, ctx } = target;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(this.glCanvas, 0, 0, canvas.width, canvas.height);
  }

  private loop = (now: number) => {
    this.rafId = 0;
    const target = this.activeTarget;
    if (!target) return;

    const dt = Math.min((now - this.lastFrameTime) / 1000, 0.0167);
    this.lastFrameTime = now;

    if (now - this.lastInputTime > IDLE_MS) {
      target.ctx.clearRect(0, 0, target.canvas.width, target.canvas.height);
      this.clearAll();
      return;
    }

    this.step(dt);
    this.renderToTarget(target);
    this.rafId = window.requestAnimationFrame(this.loop);
  };

  get currentColorIndex() {
    return this.colorIndex;
  }
}

let sharedInstance: SharedWebGLFluid | null = null;
let initAttempted = false;

export function getSharedFluidEngine(): SharedWebGLFluid | null {
  if (typeof window === 'undefined') return null;
  if (!initAttempted) {
    initAttempted = true;
    try {
      sharedInstance = new SharedWebGLFluid();
    } catch {
      sharedInstance = null;
    }
  }
  return sharedInstance;
}
