import 'react';

// React 19 moved JSX intrinsics into the `React.JSX` namespace. R3F v8
// still augments the legacy global `JSX` namespace, so TypeScript no
// longer sees the three.js intrinsics (<ambientLight/>, <mesh/>, etc.).
// Augment `React.JSX.IntrinsicElements` so the build type-checks without
// disabling type-checking globally.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      directionalLight: any;
      mesh: any;
      group: any;
      sphereGeometry: any;
      meshBasicMaterial: any;
      sphere: any;
      meshDistortMaterial: any;
    }
  }
}
