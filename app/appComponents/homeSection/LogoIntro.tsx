import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LogoIntroProps {
  onComplete: () => void;
}

const LogoIntro = ({ onComplete }: LogoIntroProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState<"enter" | "highlight" | "rings" | "exit">(
    "enter"
  );

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("highlight"), 500),
      setTimeout(() => setPhase("rings"), 1250),
      setTimeout(() => setPhase("exit"), 2000),
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(onComplete, 250);
      }, 2250),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  if (!isVisible) {
    return null;
  }

  // Split MINDIII into parts for individual letter animation
  const letters = ["M", "I", "N", "D", "I", "I", "I"];
  const iIndices = [1, 4, 5, 6]; // Positions of "I" letters

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-white">
      <div className="absolute inset-0 bg-white"></div>

      <div className="relative text-center z-10">
        {/* Main Logo Circle with Rings */}
        <div className="relative w-64 h-64 mx-auto mb-8">
          {/* SVG Container for Rings */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 400 400"
            style={{ overflow: "visible" }}
          >
            <defs>
              <linearGradient
                id="ringGradient1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="hsl(349, 95%, 53%)"
                  stopOpacity="0.8"
                />
                <stop
                  offset="100%"
                  stopColor="hsl(349, 100%, 60%)"
                  stopOpacity="0.4"
                />
              </linearGradient>
              <linearGradient
                id="ringGradient2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="hsl(220, 50%, 60%)"
                  stopOpacity="0.6"
                />
                <stop
                  offset="100%"
                  stopColor="hsl(349, 95%, 53%)"
                  stopOpacity="0.3"
                />
              </linearGradient>
              <linearGradient
                id="ringGradient3"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="hsl(349, 100%, 60%)"
                  stopOpacity="0.5"
                />
                <stop
                  offset="100%"
                  stopColor="hsl(220, 50%, 60%)"
                  stopOpacity="0.2"
                />
              </linearGradient>
            </defs>

            {/* Geometric Rings */}
            <AnimatePresence>
              {phase === "rings" && (
                <>
                  {/* Outer Ring */}
                  <motion.circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="url(#ringGradient1)"
                    strokeWidth="2.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.7 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  {/* Middle Ring */}
                  <motion.circle
                    cx="200"
                    cy="200"
                    r="150"
                    fill="none"
                    stroke="url(#ringGradient2)"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.5 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                  />
                  {/* Inner Ring */}
                  <motion.circle
                    cx="200"
                    cy="200"
                    r="120"
                    fill="none"
                    stroke="url(#ringGradient3)"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.4 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  />

                  {/* Connecting lines from center to rings */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
                    const rad = (angle * Math.PI) / 180;
                    const x1 = 200 + Math.cos(rad) * 80;
                    const y1 = 200 + Math.sin(rad) * 80;
                    const x2 = 200 + Math.cos(rad) * 140;
                    const y2 = 200 + Math.sin(rad) * 140;

                    return (
                      <motion.line
                        key={idx}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="url(#ringGradient1)"
                        strokeWidth="1.5"
                        strokeOpacity="0.4"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.4 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.4 + idx * 0.025,
                          ease: "easeOut",
                        }}
                      />
                    );
                  })}
                </>
              )}
            </AnimatePresence>
          </svg>

          {/* Logo Circle */}
          <motion.div
            className="relative w-48 h-48 mx-auto mt-8"
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{
              scale: phase === "exit" ? 0.8 : 1,
              rotate: 0,
              opacity: 1,
            }}
            transition={{
              duration: 0.5,
              ease: [0.34, 1.56, 0.64, 1],
              opacity: { duration: 0.25 },
            }}
          >
            {/* Glow layers */}
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{
                background:
                  "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 1.25,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.div
              className="relative w-full h-full rounded-full flex items-center justify-center shadow-2xl border-4 border-white/30 z-10"
              style={{
                background:
                  "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
              }}
            >
              <span className="text-8xl font-black text-white drop-shadow-2xl">
                M
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* MINDIII Text with individual letter animation */}
        <div className="flex items-center justify-center gap-1 mb-6">
          {letters.map((letter, index) => {
            const isI = iIndices.includes(index);
            const isHighlighted = phase === "highlight" && isI;

            return (
              <motion.span
                key={index}
                className={`text-7xl md:text-8xl font-black tracking-tight ${
                  isI ? "relative" : ""
                }`}
                style={{
                  background:
                    "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
                initial={{
                  opacity: 0,
                  y: 30,
                  scale: 0.5,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: isHighlighted ? [1, 1.3, 1.1, 1] : 1,
                  rotateY: isHighlighted ? [0, 180, 360, 0] : 0,
                  filter: isHighlighted
                    ? "brightness(1.8) drop-shadow(0 0 20px rgba(248,23,60,0.6))"
                    : "brightness(1)",
                }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.04,
                  scale: isHighlighted
                    ? { duration: 0.75, ease: "easeInOut" }
                    : {},
                  rotateY: isHighlighted
                    ? { duration: 0.75, ease: "easeInOut" }
                    : {},
                }}
              >
                {letter}
                {/* Enhanced glow effect for highlighted I's */}
                {isHighlighted && (
                  <motion.span
                    className="absolute inset-0 blur-xl -z-10"
                    style={{
                      background:
                        "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                    animate={{
                      opacity: [0.3, 0.8, 0.3],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {letter}
                  </motion.span>
                )}
              </motion.span>
            );
          })}
        </div>

        {/* Divider Line */}
        <motion.div
          className="h-1 w-64 mx-auto rounded-full mb-6"
          style={{
            background:
              "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: phase === "exit" ? 0 : 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        />

        {/* Tagline */}
        <motion.p
          className="text-gray-700 text-xl md:text-2xl font-medium tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: phase === "exit" ? 0 : 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          Mindiii Systems Pvt. Ltd.
        </motion.p>

        {/* Loading dots */}
        <motion.div
          className="flex justify-center space-x-2 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "exit" ? 0 : 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
              }}
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LogoIntro;
