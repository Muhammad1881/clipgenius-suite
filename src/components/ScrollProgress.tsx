import { motion, useScroll, useSpring } from "framer-motion";

/** Thin aurora progress bar pinned to the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      data-testid="scroll-progress"
      style={{ scaleX }}
      className="scroll-progress fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-linear-to-r from-cyan-glow via-primary to-purple-glow shadow-[0_0_12px_var(--color-purple-glow)] pointer-events-none"
    />
  );
}
