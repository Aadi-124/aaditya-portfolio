import { Fragment, useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

// Decorative scene inspired by document retrieval: stacked document pages, a query node
// linked to the passages it retrieved, and a soft light. Pure CSS 3D (see .scene in globals.css).
// Positions below are in the scene's own units (1 unit = 1% of the scene width).

const ROW_WIDTHS = [92, 78, 86, 64, 90, 72, 84, 58, 88, 70, 80, 52];

type Page = { z: number; delay: string; hit?: { row: number; width: number } };
const PAGES: Page[] = [
  { z: 0, delay: '0s', hit: { row: 10, width: 40 } },
  { z: 8, delay: '-1.5s', hit: { row: 4, width: 70 } },
  { z: 16, delay: '-3s', hit: { row: 2, width: 52 } },
  { z: 24, delay: '-4.5s' },
];

// Retrieved passages (x, y on the page plane, z of the page they come from) and the query node.
const HITS = [
  { x: -14, y: -5.45, z: 8 },
  { x: 6, y: -13.25, z: 16 },
  { x: -4, y: 17.95, z: 0 },
];
const QUERY = { x: 18, y: 24 };
const TOP = 40;

export function HeroScene() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 70, damping: 18 });
  const sy = useSpring(py, { stiffness: 70, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-7, 7]);
  const rotateX = useTransform(sy, [-1, 1], [5, -5]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Pause the idle animation while the scene is offscreen.
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      el.dataset.paused = String(!visible);
    });
    io.observe(el);

    // Pointer parallax only on devices with a real pointer, and never with reduced motion.
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    if (canHover && !reduceMotion) window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [px, py, reduceMotion]);

  return (
    <motion.div
      ref={ref}
      className="scene"
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="scene-light" />
      <div className="scene-stage">
        <motion.div className="scene-rig" style={reduceMotion ? undefined : { rotateX, rotateY }}>
          <div className="scene-tilt">
            {PAGES.map((page) => (
              <div key={page.z} className="doc" style={{ ['--z' as string]: `${page.z}cqw`, ['--d' as string]: page.delay }}>
                <div className="doc-lines">
                  <i className="title" />
                  {ROW_WIDTHS.map((w, row) => (
                    <i
                      key={row}
                      className={page.hit?.row === row ? 'hit' : undefined}
                      style={{ width: `${page.hit?.row === row ? page.hit.width : w}%` }}
                    />
                  ))}
                </div>
                {page.z === 24 && <div className="doc-top-light" />}
              </div>
            ))}

            <div className="graph">
              <svg className="graph-plane" viewBox="-27 -35 54 70">
                {HITS.map((h) => (
                  <line key={`q${h.x}`} x1={QUERY.x} y1={QUERY.y} x2={h.x} y2={h.y} />
                ))}
                <line x1={HITS[0].x} y1={HITS[0].y} x2={HITS[1].x} y2={HITS[1].y} />
              </svg>
              {HITS.map((h) => (
                <Fragment key={`s${h.x}`}>
                  <i
                    className="stem"
                    style={{ left: `${h.x}cqw`, top: `${h.y}cqw`, height: `${TOP - h.z}cqw`, transform: `translateZ(${h.z}cqw) rotateX(90deg)` }}
                  />
                  <i className="node" style={{ left: `${h.x}cqw`, top: `${h.y}cqw` }} />
                </Fragment>
              ))}
              <i className="node quiet" style={{ left: `${QUERY.x}cqw`, top: `${QUERY.y}cqw` }} />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
