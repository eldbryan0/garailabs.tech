"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

const IMAGES = [
  "/assets/backup/scroll-morph/4d1bff4ea8b9f400dff7ae405f92e15bd39ec76e9285c7d96017e64ba1de3ae1.jpg",
  "/assets/backup/scroll-morph/ee36e332fe99d7611c43b90511db08a4f84e4545caa78e7b52e9ccffe273864b.jpg",
  "/assets/backup/scroll-morph/dddeaa4e6132c65bf7ff99d197f792a30937b5cbfe97a2b1ee54a793684df52e.jpg",
  "/assets/backup/scroll-morph/487977107b5011b5e1c25289f6e4393ef555e1a92daee554788e9363b233ca14.jpg",
  "/assets/backup/scroll-morph/a12509688be6c9d3b2cb26d2ea1cfce48b8a8dbf2653e17be8a3fc31bd69f162.jpg",
  "/assets/backup/scroll-morph/051f9e565b5b0b221384d9c27a0760febc3fb48d190c046adfda579f3614c958.jpg",
  "/assets/backup/scroll-morph/87d4f60a4465d19d14b8acefa46275df4ccd767ccea6d7f234ea5bad99cfec56.jpg",
  "/assets/backup/scroll-morph/0610989e0675a12c02d35aa5464e2644bf77913214b748b73a894808d2d79877.jpg",
  "/assets/backup/scroll-morph/fe90b90751e671a9526134c4743e2fcbf6c1a24991aba273ad7418c88fc9c701.jpg",
  "/assets/backup/scroll-morph/2e0452c1994fcc2130a1b8ef68e34b5ea52d1b35b80dde09b99349ad1de54598.jpg",
  "/assets/backup/scroll-morph/847dc523558808119dc4bbb5218ff862ae5f5b455f33e9a0304f2f5a4b2f0f2c.jpg",
  "/assets/backup/scroll-morph/2f128763d177d6bdda3de9f0a766693406034977082bdb542138b7b74af9697b.jpg",
  "/assets/backup/scroll-morph/30f8223f1d1ecc24fc8b7a9995b8ee98449b1e9fc300c14fbccec01b6a83a0ae.jpg",
  "/assets/backup/scroll-morph/b4df0e3e425ffce3b4f62fd7bc717e4dc90b94455f4d65d64fc07fe9721b0519.jpg",
  "/assets/backup/scroll-morph/90c625659f072e4a701c2e37fa4ca46f25c7ca8689d723e7802fe84cf17874e9.jpg",
  "/assets/backup/scroll-morph/6aa0befc69cc3db8f3f3558d4b5e1216a5b64ceae1b86f51acf1c3f1432a8cf7.jpg",
  "/assets/backup/scroll-morph/dc126cfd753dc217945d0ea2f915e539dfe4ffb5fdea02245d0f576b25a9c4dd.jpg",
  "/assets/backup/scroll-morph/ab5f167fcb763aee7c3247fb8af97875998a7f519a6119da7dadd9cf73ae1a2c.jpg",
  "/assets/backup/scroll-morph/57d6e450f7068e5f3be04907dcc0815343e67df1dc82f2da0ff1c859afc1f700.jpg",
  "/assets/backup/scroll-morph/e491359016d1494074e287dfbb55be068cffc0110017ae2257a5d4cdec193a47.jpg",
];

const clamp = (value: number, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

type Point = { x: number; y: number; rotation: number; scale: number; opacity: number };

function cardPoint(index: number, progress: number, width: number, height: number): Point {
  const mobile = width < 640;
  const short = width < 980;
  const count = IMAGES.length;
  const min = Math.min(width, height);
  const cardWidth = mobile ? 76 : short ? 96 : 128;
  const cardHeight = cardWidth * 1.34;
  const p = clamp(progress);

  const scatterAngle = index * 2.399963 + 0.4;
  const scatterRadius = min * (mobile ? 0.48 : 0.56);
  const scatter = {
    x: Math.cos(scatterAngle) * scatterRadius * (mobile ? 0.8 : 1.15),
    y: Math.sin(scatterAngle) * scatterRadius * 0.72,
    rotation: ((index * 47) % 96) - 48,
    scale: 0.72,
    opacity: 0.88,
  };

  const lineGap = cardWidth + (mobile ? 8 : 14);
  const line = {
    x: (index - (count - 1) / 2) * lineGap,
    y: 0,
    rotation: 0,
    scale: 0.88,
    opacity: 1,
  };

  const circleRadius = Math.min(width * (mobile ? 0.33 : 0.29), height * 0.31, 300);
  const circleAngle = (index / count) * Math.PI * 2 - Math.PI / 2;
  const circle = {
    x: Math.cos(circleAngle) * circleRadius,
    y: Math.sin(circleAngle) * circleRadius * (mobile ? 0.82 : 0.9),
    rotation: (circleAngle * 180) / Math.PI + 90,
    scale: mobile ? 0.8 : 0.94,
    opacity: 1,
  };

  const arcRadius = Math.min(width * (mobile ? 0.48 : 0.42), 520);
  const spread = mobile ? 1.85 : 2.35;
  const arcAngle = -Math.PI / 2 - spread / 2 + (index / (count - 1)) * spread;
  const arc = {
    x: Math.cos(arcAngle) * arcRadius,
    y: Math.sin(arcAngle) * arcRadius * 0.66 + height * 0.16,
    rotation: (arcAngle * 180) / Math.PI + 90,
    scale: mobile ? 1.08 : 1.28,
    opacity: 1,
  };

  const bloomRadius = Math.min(width * (mobile ? 0.36 : 0.32), 360);
  const bloomAngle = (index / count) * Math.PI * 2;
  const bloom = {
    x: Math.cos(bloomAngle) * bloomRadius,
    y: Math.sin(bloomAngle) * bloomRadius * 0.78 - height * 0.04,
    rotation: Math.sin(bloomAngle * 2) * 18,
    scale: mobile ? 0.76 : 0.9,
    opacity: 0.86,
  };

  const toLine = smooth(clamp(p / 0.2));
  const toCircle = smooth(clamp((p - 0.18) / 0.3));
  const toArc = smooth(clamp((p - 0.48) / 0.28));
  const toBloom = smooth(clamp((p - 0.76) / 0.2));

  let point = scatter;
  point = {
    x: lerp(point.x, line.x, toLine),
    y: lerp(point.y, line.y, toLine),
    rotation: lerp(point.rotation, line.rotation, toLine),
    scale: lerp(point.scale, line.scale, toLine),
    opacity: lerp(point.opacity, line.opacity, toLine),
  };
  point = {
    x: lerp(point.x, circle.x, toCircle),
    y: lerp(point.y, circle.y, toCircle),
    rotation: lerp(point.rotation, circle.rotation, toCircle),
    scale: lerp(point.scale, circle.scale, toCircle),
    opacity: lerp(point.opacity, circle.opacity, toCircle),
  };
  point = {
    x: lerp(point.x, arc.x, toArc),
    y: lerp(point.y, arc.y, toArc),
    rotation: lerp(point.rotation, arc.rotation, toArc),
    scale: lerp(point.scale, arc.scale, toArc),
    opacity: lerp(point.opacity, arc.opacity, toArc),
  };

  return {
    x: lerp(point.x, bloom.x, toBloom),
    y: lerp(point.y, bloom.y, toBloom),
    rotation: lerp(point.rotation, bloom.rotation, toBloom),
    scale: lerp(point.scale, bloom.scale, toBloom),
    opacity: lerp(point.opacity, bloom.opacity, toBloom),
  };
}

function MorphCard({
  index,
  progress,
  width,
  height,
  pointerX,
}: {
  index: number;
  progress: MotionValue<number>;
  width: number;
  height: number;
  pointerX: MotionValue<number>;
}) {
  const x = useTransform(progress, (value) => cardPoint(index, value, width, height).x);
  const y = useTransform(progress, (value) => cardPoint(index, value, width, height).y);
  const rotation = useTransform(progress, (value) => cardPoint(index, value, width, height).rotation);
  const scale = useTransform(progress, (value) => cardPoint(index, value, width, height).scale);
  const opacity = useTransform(progress, (value) => cardPoint(index, value, width, height).opacity);
  const pointerShift = useTransform(pointerX, (value) => value * (index % 2 === 0 ? 1 : -1) * 5);

  return (
    <motion.article
      className="morph-card"
      style={{ x, y, rotate: rotation, scale, opacity, translateX: pointerShift }}
      whileHover={{ zIndex: 30, scale: 1.12 }}
      transition={{ type: "spring", stiffness: 90, damping: 18 }}
    >
      <div className="morph-card-image">
        <img
          src={IMAGES[index]}
          alt={`Scroll morph study ${String(index + 1).padStart(2, "0")}`}
          loading={index < 6 ? "eager" : "lazy"}
          draggable={false}
        />
      </div>
      <span className="morph-card-index">{String(index + 1).padStart(2, "0")}</span>
    </motion.article>
  );
}

export function IntroAnimation() {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 1024, height: 620 });
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const smoothPointer = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const { scrollYProgress } = useScroll({
    target: scrollAreaRef,
    offset: ["start start", "end end"],
  });
  const morphProgress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.7 });

  useMotionValueEvent(morphProgress, "change", (value) => setProgress(value));

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      const rect = entry.contentRect;
      setSize({ width: rect.width, height: rect.height });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const handleMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = stage.getBoundingClientRect();
      pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    };
    const handleLeave = () => pointerX.set(0);
    stage.addEventListener("pointermove", handleMove);
    stage.addEventListener("pointerleave", handleLeave);
    return () => {
      stage.removeEventListener("pointermove", handleMove);
      stage.removeEventListener("pointerleave", handleLeave);
    };
  }, [pointerX, reducedMotion]);

  const percent = Math.round(progress * 100);

  return (
    <div ref={scrollAreaRef} className="scroll-morph-scroll">
      <div className="scroll-morph-sticky">
        <div
          ref={stageRef}
          className="scroll-morph-deck"
          aria-label="A scroll-driven deck of visual studies"
        >
          <div className="morph-deck-copy" aria-hidden="true">
            <span>Scroll to morph</span>
            <span>Move slowly</span>
          </div>
          <div className="morph-card-layer">
            {IMAGES.map((image, index) => (
              <MorphCard
                key={image}
                index={index}
                progress={morphProgress}
                width={size.width}
                height={size.height}
                pointerX={smoothPointer}
              />
            ))}
          </div>
          <div className="morph-deck-footer">
            <span className="morph-scroll-note">One deck / many arrangements</span>
            <span className="morph-progress" aria-live="polite">
              {String(percent).padStart(2, "0")}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IntroAnimation;
