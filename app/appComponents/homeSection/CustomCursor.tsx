import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const springX = useSpring(x, { stiffness: 300, damping: 40, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 300, damping: 40, mass: 0.6 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const enter = () => setIsHidden(false);
    const leave = () => setIsHidden(true);
    const togglePointer = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const clickable = target?.closest("a, button, [role='button'], input, select, textarea");
      setIsPointer(Boolean(clickable));
    };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseenter", enter);
    window.addEventListener("mouseleave", leave);
    window.addEventListener("mouseover", togglePointer, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseenter", enter);
      window.removeEventListener("mouseleave", leave);
      window.removeEventListener("mouseover", togglePointer);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[60] hidden md:block mix-blend-screen"
      style={{
        left: 0,
        top: 0,
        x: springX,
        y: springY,
      }}
    >
      <motion.div
        className="rounded-full"
        animate={{
          width: isHidden ? 0 : isPointer ? 48 : 24,
          height: isHidden ? 0 : isPointer ? 48 : 24,
          opacity: isHidden ? 0 : 1,
          boxShadow: isPointer
            ? "0 0 60px rgba(248,23,60,0.6), 0 0 100px rgba(248,23,60,0.4)"
            : "0 0 30px rgba(248,23,60,0.4)",
          background: isPointer
            ? "radial-gradient(circle at 30% 30%, rgba(248,23,60,0.6), rgba(255,255,255,0.4), rgba(248,23,60,0.3))"
            : "radial-gradient(circle at 30% 30%, rgba(248,23,60,0.5), rgba(255,255,255,0.3), rgba(248,23,60,0.2))",
          filter: "blur(2px)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.5 }}
      />
    </motion.div>
  );
};

export default CustomCursor;

