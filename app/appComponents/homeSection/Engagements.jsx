import { useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import MotionReveal from "../animated/MotionReveal";
import { Engagement } from "next/font/google";
import Image from "next/image";

const Engagements = () => {
  const [loaded, setLoaded] = useState(false);
  const [ended, setEnded] = useState(false);
  // const ref = useRef < HTMLDivElement > null;
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Width grows as the section enters viewport, reaches full width mid-viewport, then shrinks as it leaves
  const initialWidthVw = useMemo(() => (loaded ? 40 : 30), [loaded]);
  // Reach full width earlier and hold it while the section is in view
  const widthVw = useTransform(
    scrollYProgress,
    [0, 0.45, 0.9, 1],
    [initialWidthVw, 100, 100, initialWidthVw]
  );
  // Spring tuned to be smooth yet responsive enough to reach 100vw promptly
  const smoothWidthVw = useSpring(widthVw, {
    stiffness: 110,
    damping: 20,
    mass: 0.9,
  });
  const widthCss = useTransform(smoothWidthVw, (v) => `${v}vw`);
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [ended ? 0.9 : 1, ended ? 0.85 : 1]
  );

  return (
    <section className="relative py-6 md:py-24 overflow-hidden min-h-[300px] md:min-h-[600px]">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background pointer-events-none" />
      <MotionReveal effect="zoom">
        <motion.div
          ref={ref}
          className="relative z-10 mx-auto max-w-none rounded-3xl overflow-hidden border border-border shadow-2xl shine-border p-4 md:px-6 bg-gray-200"
          style={{ width: widthCss, opacity }}
        >
          <div className="relative aspect-[16/9] rounded-3xl ">
            {/* <video
              className="w-full h-full object-cover"
              // src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
              src="https://web.mindiii.com/wp-content/uploads/2025/11/Intro.2.mp4"
              autoPlay
              muted
              loop
              playsInline
              onLoadedData={() => setLoaded(true)}
              onEnded={() => setEnded(true)}
            /> */}

            <Image
              src="/assets/dataTree.gif"
              alt="Engagements Poster"
              fill
              className="object-cover rounded-3xl"
              unoptimized
            />

            {/* Loading blur overlay */}
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: loaded ? 0 : 1 }}
              transition={{ duration: 0.5 }}
              // className="absolute inset-0"
              // style={{
              //   // backdropFilter: loaded ? "blur(0px)" : "blur(12px)",
              //   WebkitBackdropFilter: loaded ? "blur(0px)" : "blur(12px)",
              //   background: loaded ? "transparent" : "rgba(0,0,0,0.2)",
              // }}
            />
            {/* <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/20 to-transparent pointer-events-none" /> */}
            <div className="absolute bottom-6 left-6 right-6 lg:flex items-end justify-between text-gray-200 hidden">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold">
                  Engagement Models
                </h3>
                <p className="text-gray-400 mt-1 lg:max-w-4xl">
                  We offer our company-wide expertise in AI-Driven products
                  development, devops & cloud solutions, data engineering and
                  Dedicated Team to help you boost your revenue with digital
                  solutions.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </MotionReveal>
    </section>
  );
};

export default Engagements;
