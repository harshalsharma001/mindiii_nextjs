import { PropsWithChildren } from "react";
import { motion } from "framer-motion";

type Effect =
  | "fade"
  | "fade-up"
  | "fade-down"
  | "zoom"
  | "slide-left"
  | "slide-right";

interface MotionRevealProps {
  effect?: Effect;
  delay?: number;
  duration?: number;
  once?: boolean;
  staggerChildren?: number;
  className?: string;
}

const variantsByEffect: Record<Effect, any> = {
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  "fade-up": {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0 },
  },
  "fade-down": {
    hidden: { opacity: 0, y: -28 },
    show: { opacity: 1, y: 0 },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 },
  },
  "slide-left": {
    hidden: { opacity: 0, x: -36 },
    show: { opacity: 1, x: 0 },
  },
  "slide-right": {
    hidden: { opacity: 0, x: 36 },
    show: { opacity: 1, x: 0 },
  },
};

const MotionReveal = ({
  children,
  effect = "fade-up",
  delay = 0,
  duration = 0.9,
  once = false,
  staggerChildren,
  className = "",
}: PropsWithChildren<MotionRevealProps>) => {
  const variants = variantsByEffect[effect];
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2 }}
      variants={{
        hidden: variants.hidden,
        show: {
          ...variants.show,
          transition: {
            duration,
            delay: delay / 1000,
            ease: [0.22, 1, 0.36, 1],
            ...(staggerChildren ? { staggerChildren } : {}),
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

export default MotionReveal;

