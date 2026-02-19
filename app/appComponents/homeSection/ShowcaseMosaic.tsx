import {
  motion,
  useAnimation,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import MotionReveal from "../animated/MotionReveal";

const tiles = [
  {
    src: "https://images.unsplash.com/photo-1581091215367-9b6c00b3035a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGRpZ2l0YWwlMjBlbmdpbmVlcmluZ3xlbnwwfHwwfHx8MA%3D%3D",
    title: "Digital Engineering",
    subtitle: "Next-gen product architecture & platform modernization",
    description:
      "We design and engineer scalable digital platforms using microservices, headless architecture, and cloud-native technologies to accelerate innovation and deliver seamless omnichannel experiences.",
  },
  {
    src: "/assets/cloud-infrastructure.jpg",
    title: "DevOps & Cloud Solutions",
    subtitle: "Cloud-native transformation & automated delivery pipelines",
    description:
      "We implement secure multi-cloud architectures, CI/CD automation, container orchestration, and infrastructure as code (IaC) to optimize reliability, scalability, and deployment velocity.",
  },
  {
    src: "/assets/ai-ml.jpg",
    title: "AI/ML",
    subtitle: "Intelligent systems powered by predictive analytics",
    description:
      "We build advanced AI/ML solutions leveraging deep learning, NLP, computer vision, and MLOps to enable real-time decision-making, automation, and business intelligence at scale.",
  },
  {
    src: "https://images.unsplash.com/photo-1588600878108-578307a3cc9d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRhdGF8ZW58MHx8MHx8fDA%3D",
    title: "Data Engineering",
    subtitle: "Modern data platforms & real-time analytics pipelines",
    description:
      "We architect robust data lakes, ETL/ELT pipelines, and streaming frameworks that ensure data integrity, governance, and actionable insights across enterprise ecosystems.",
  },
  {
    src: "/assets/hero-tech.jpg",
    title: "Web & Mobile Apps",
    subtitle: "High-performance cross-platform applications",
    description:
      "We develop scalable web and mobile applications using modern frameworks, API-first architecture, and performance optimization strategies to deliver secure and engaging user experiences.",
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGVhbXxlbnwwfHwwfHx8MA%3D%3D",
    title: "Dedicated Team",
    subtitle: "Strategic technology partners aligned with your vision",
    description:
      "Our cross-functional experts integrate seamlessly with your organization, providing agile delivery, transparent collaboration, and continuous innovation to drive measurable business outcomes.",
  },
  // {
  //   src: "/assets/security.jpg",
  //   title: "Security",
  //   subtitle: "Advanced protection for your ecosystem",
  //   description:
  //     "We safeguard your digital assets with advanced cybersecurity practices and continuous monitoring.",
  // },

  // {
  //   src: "/assets/network-bg.jpg",
  //   title: "Networking",
  //   subtitle: "High-performance connectivity solutions",
  //   description:
  //     "We build fast, reliable networking solutions that ensure seamless communication and uptime.",
  // },
];

const ShowcaseMosaic = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });
  const isInView = useInView(sectionRef, { once: true, margin: "-20%" });

  const connectors = useMemo(() => {
    return tiles.map((_, index) => ({
      id: index,
      left: index % 2 === 0,
      offset: index * 120,
    }));
  }, []);

  return (
    <section className="py-10 md:py-28 relative" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent opacity-30" />
      </div>

      <div className="container mx-auto px-6 relative">
        <MotionReveal effect="fade-down">
          <div className="text-center md:mb-16 mb-4 group">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 ">
              Explore Our <span className="gradient-text">Services</span>
            </h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto group-hover:text-foreground transition-colors">
              Dive into six dynamic domains where creativity meets technology to
              build meaningful and seamless digital experiences.
            </p>
          </div>
        </MotionReveal>

        <div className="relative">
          <motion.div
            className="hidden md:block absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-primary via-accent to-primary rounded-full blur-[0px]"
            animate={{ opacity: isInView ? 0.8 : 0 }}
          />

          <ul className="space-y-16 md:space-y-20">
            {tiles.map((tile, index) => (
              <TimelineItem
                key={tile.title}
                tile={tile}
                index={index}
                scrollYProgress={scrollYProgress}
                connector={connectors[index]}
                sectionInView={isInView}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

interface TimelineItemProps {
  tile: (typeof tiles)[number];
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  connector: { id: number; left: boolean; offset: number };
}

const TimelineItem = ({
  tile,
  index,
  scrollYProgress,
  connector,
  sectionInView,
}: TimelineItemProps & { sectionInView?: boolean }) => {
  const localRef = useRef<HTMLLIElement>(null);
  const inView = useInView(localRef, { once: true, margin: "-20%" });
  const base = useMotionValue(0);
  const parallax = useTransform(scrollYProgress, [0, 1], [22, -22]);

  const reveal = useTransform(base, [0, 1], [connector.left ? 60 : -60, 0]);
  const opacity = useTransform(base, [0, 1], [0, 1]);

  // If either the item or the whole section is in view, reveal immediately.
  useEffect(() => {
    if (inView || sectionInView) base.set(1);
  }, [inView, sectionInView, base]);

  return (
    <motion.li
      ref={localRef}
      className="relative md:flex md:items-center md:justify-between md:gap-16 group"
      style={{ x: reveal, opacity, y: parallax }}
    >
      <div
        className={`md:w-1/2 ${
          connector.left ? "md:order-1" : "md:order-2"
        } flex ${connector.left ? "md:justify-end" : "md:justify-start"}`}
      >
        <div className="relative max-w-md w-full">
          <TimelineDot index={index} />
          <Card
            tile={tile}
            index={index}
            direction={connector.left ? "left" : "right"}
          />
        </div>
      </div>

      <div
        className={`md:w-1/2 ${
          connector.left
            ? "md:order-2 md:text-left"
            : "md:order-1 md:text-right"
        }`}
      >
        <motion.div className="space-y-3 mt-6 md:mt-0 max-w-md ml-auto md:ml-0">
          <motion.span
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-primary/80"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, delay: index * 0.25 }}
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            Area {index + 1}
          </motion.span>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
            {tile.title}
          </h3>
          <p className="text-foreground/80 text-base md:text-lg leading-relaxed group-hover:text-foreground transition-colors">
            {tile.description}
          </p>
        </motion.div>
      </div>
    </motion.li>
  );
};

const Card = ({
  tile,
  index,
  direction,
}: {
  tile: (typeof tiles)[number];
  index: number;
  direction: "left" | "right";
}) => {
  const controls = useAnimation();
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-15%" });

  useEffect(() => {
    if (!cardInView) return;

    const startAnimation = async () => {
      await controls.start({
        opacity: 1,
        x: 0,
        transition: {
          duration: 0.85,
          ease: [0.22, 1, 0.36, 1],
        },
      });

      controls.start({
        x: direction === "left" ? [0, -12, 0, 12, 0] : [0, 12, 0, -12, 0],
        opacity: [0.75, 1, 0.75],
        transition: {
          duration: 7.5,
          repeat: Infinity,
          ease: "easeInOut",
          repeatType: "reverse",
          delay: index * 0.2,
        },
      });
    };

    void startAnimation();
  }, [cardInView, controls, direction, index]);

  return (
    <motion.div
      ref={cardRef}
      className="group relative overflow-hidden rounded-3xl border border-white/60 backdrop-blur-xl bg-white/95 shadow-[0_18px_44px_rgba(10,10,20,0.22)]"
      whileHover={{ scale: 1.02 }}
      animate={controls}
      initial={{ opacity: 0, x: direction === "left" ? 80 : -80 }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.08, 0.2, 0.08] }}
        transition={{ duration: 3.2, repeat: Infinity, delay: index * 0.3 }}
        style={{
          background:
            "linear-gradient(135deg, rgba(249, 21, 63, 0.12), rgba(255, 51, 88, 0.22))",
        }}
      />

      <Image
        src={tile.src}
        alt={tile.title}
        width={1000}
        height={1000}
        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
      />

      <div className="relative z-10 p-6">
        <div className="flex items-center gap-3 text-foreground/80 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-primary" />
          {tile.subtitle}
        </div>
        <div className="mt-3 text-foreground text-2xl font-semibold">
          {tile.title}
        </div>
        <motion.div
          className="mt-4 h-[2px] bg-gradient-to-r from-primary via-accent to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        />
      </div>
    </motion.div>
  );
};

export default ShowcaseMosaic;

const TimelineDot = ({ index }: { index: number }) => (
  <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 -top-10">
    <motion.div
      className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_25px_rgba(249,21,63,0.5)]"
      animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 3, repeat: Infinity, delay: index * 0.25 }}
    />
  </div>
);
