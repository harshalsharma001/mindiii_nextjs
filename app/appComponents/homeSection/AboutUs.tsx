import { useEffect, useMemo, useRef, useState } from "react";
import { Users, Target, Award, Lightbulb } from "lucide-react";
import MotionReveal from "../animated/MotionReveal";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { TECH_RECORDS } from "@/utils/constants";
// import teamWork from "@/assets/team-work.jpg";

const valuesData = [
  {
    id: "mission",
    icon: Target,
    title: "Our Mission",
    description:
      "Empowering businesses with AI-driven, future-ready technology solutions that accelerate digital growth and innovation.",
  },
  {
    id: "innovation",
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Continuously embracing emerging technologies to craft smarter, more efficient solutions to complex challenges.",
  },
  {
    id: "collaboration",
    icon: Users,
    title: "Collaboration",
    description:
      "Partnering closely with clients to understand their goals and deliver solutions tailored to their vision.",
  },
  {
    id: "excellence",
    icon: Award,
    title: "Excellence",
    description:
      "Dedicated to maintaining the highest standards of quality, precision, and reliability in every project we deliver.",
  },
];

const AboutUs = () => {
  return (
    <section className="py-8 md:py-24 bg-background relative overflow-hidden min-h-[800px]">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <MotionReveal effect="fade-down">
          <div className="text-center md:mb-16 mb-8 group">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">MINDIII</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-4xl mx-auto group-hover:text-foreground">
              At MINDIII, we blend human creativity with AI intelligence to
              redefine what’s possible. We build smarter digital ecosystems that
              help businesses move faster, innovate deeper, and operate with
              precision.
            </p>
          </div>
        </MotionReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20 group">
          <MotionReveal effect="slide-left" delay={200}>
            <div className="rounded-2xl overflow-hidden shadow-card reveal-fill">
              <Image
                width={1000}
                height={1000}
                src={"/assets/team-work.jpg"}
                alt="Team collaboration"
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </MotionReveal>

          <MotionReveal effect="slide-right" delay={400}>
            <div className="space-y-8">
              <h3 className="text-4xl font-bold group-hover:text-primary text-center">
                Transforming Ideas into Intelligent Realities
              </h3>
              <p className="text-lg text-foreground/70 leading-relaxed group-hover:text-foreground/90">
                Founded with a vision to bridge the gap between technology and
                business, MINDIII has evolved into a trusted partner for
                organizations pursuing meaningful digital transformation.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed group-hover:text-foreground/90">
                With advanced capabilities across AI, cloud, automation, product
                engineering, and cybersecurity, Our Team design adaptive
                solutions that evolve with your business - delivering measurable
                impact and long-term value.
              </p>

              <div className="grid sm:grid-cols-3 gap-6 pt-2">
                <StatCard
                  label="Expert Team"
                  target={TECH_RECORDS.TEAM_SIZE}
                  suffix="+"
                />
                <StatCard label="Client Satisfaction" target={92} suffix="%" />
                <StatCard label="Projects Delivered" target={200} suffix="+" />
              </div>
            </div>
          </MotionReveal>
        </div>

        <ValueNetwork />

        <div className="grid gap-6 lg:hidden mt-12">
          {valuesData.map((value) => (
            <motion.div
              key={value.id}
              className="rounded-2xl border border-border/60 bg-card p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
              <p className="text-foreground/70 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

function StatCard({
  label,
  target,
  suffix = "",
}: {
  label: string;
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView || done) return;
    let start: number | null = null;
    const duration = 1200;
    const startValue = 0;
    const animate = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const val = Math.floor(startValue + progress * (target - startValue));
      setCount(val);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDone(true);
      }
    };
    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, [inView, target, done]);

  return (
    <motion.div
      ref={ref}
      className="relative bg-card rounded-2xl border border-border/60 p-4 text-center overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      animate={done ? { boxShadow: "0 0 24px rgba(249, 21, 63, 0.35)" } : {}}
    >
      <motion.div
        className="text-3xl font-extrabold mb-2"
        style={{
          background:
            "linear-gradient(135deg, rgb(249, 21, 63), rgb(255, 51, 88))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
        animate={done ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 0.6 }}
      >
        {count}
        {suffix}
      </motion.div>
      <div className="text-foreground/60 text-xs md:text-sm group-hover:text-foreground">
        {label}
      </div>
    </motion.div>
  );
}

const ValueNetwork = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-150px" });
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  const layout = useMemo(
    () => ({
      width: 1000,
      height: 600,
      nodes: [
        { id: "mission", x: 2, y: 18 },
        { id: "innovation", x: 26, y: 60 },
        { id: "collaboration", x: 55, y: 8 },
        { id: "excellence", x: 50, y: 68 },
      ],
      connections: [
        { from: "innovation", to: "mission" },
        { from: "collaboration", to: "mission" },
        { from: "excellence", to: "mission" },
      ],
    }),
    [],
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    layout.nodes.forEach((n) => {
      map.set(n.id, {
        x: (n.x / 80) * layout.width,
        y: (n.y / 100) * layout.height,
      });
    });
    return map;
  }, [layout]);

  const connectors = useMemo(() => {
    return layout.connections.map((conn) => {
      const from = nodeMap.get(conn.from)!;
      const to = nodeMap.get(conn.to)!;
      const dx = (from.x + to.x) / 2;
      const dy = (from.y + to.y) / 2;
      const curveOffset = Math.abs(from.y - to.y) + 80;
      const path = `M ${from.x} ${from.y} Q ${dx} ${dy - curveOffset} ${to.x} ${
        to.y
      }`;
      return { ...conn, path };
    });
  }, [layout.connections, nodeMap]);

  return (
    <div className="hidden lg:block mb-8">
      <div
        ref={containerRef}
        className="relative h-[560px] max-w mt-2"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setCursor({
            x: ((event.clientX - rect.left) / rect.width) * 100,
            y: ((event.clientY - rect.top) / rect.height) * 100,
          });
        }}
        onMouseLeave={() => setCursor({ x: 50, y: 50 })}
      >
        <motion.div className="absolute inset-0 rounded-3xl" />

        <motion.div
          className="absolute inset-0 rounded-3xl"
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        />

        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(249, 21, 63, 0.2)" />
              <stop offset="100%" stopColor="rgba(255, 51, 88, 0.45)" />
            </linearGradient>
            <linearGradient
              id="activeGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="rgba(249, 21, 63, 0.5)" />
              <stop offset="100%" stopColor="rgba(255, 51, 88, 0.8)" />
            </linearGradient>
          </defs>

          {connectors.map((conn, index) => {
            const isActive =
              activeNode &&
              (conn.from === activeNode || conn.to === activeNode);
            return (
              <motion.path
                key={`${conn.from}-${conn.to}`}
                d={conn.path}
                fill="none"
                stroke={
                  isActive ? "url(#activeGradient)" : "url(#lineGradient)"
                }
                strokeWidth={isActive ? 3.5 : 2.6}
                strokeLinecap="round"
                strokeDasharray="12 12"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration: 1 + index * 0.25, ease: "easeInOut" }}
              />
            );
          })}
        </svg>

        {layout.nodes.map((layoutNode, index) => {
          const value = valuesData.find((v) => v.id === layoutNode.id)!;
          return (
            <NodeCard
              key={value.id}
              node={layoutNode}
              value={value}
              index={index}
              isActive={activeNode === value.id}
              setActiveNode={setActiveNode}
              isInView={isInView}
            />
          );
        })}
      </div>
    </div>
  );
};

function NodeCard({
  node,
  value,
  index,
  isActive,
  setActiveNode,
  isInView,
}: {
  node: { id: string; x: number; y: number };
  value: (typeof valuesData)[number];
  index: number;
  isActive: boolean;
  setActiveNode: (id: string | null) => void;
  isInView: boolean;
}) {
  const Icon = value.icon;
  const variants = [
    {
      initial: { opacity: 0, y: 60, scale: 0.95 },
      animate: { opacity: 1, y: 0, scale: 1 },
    },
    {
      initial: { opacity: 0, rotate: -8, y: 30 },
      animate: { opacity: 1, rotate: 0, y: 0 },
    },
    { initial: { opacity: 0, scale: 0.85 }, animate: { opacity: 1, scale: 1 } },
    {
      initial: { opacity: 0, y: -40, scale: 0.9 },
      animate: { opacity: 1, y: 0, scale: 1 },
    },
  ];
  const variant = variants[index % variants.length];

  return (
    <motion.div
      className="absolute w-[280px] backdrop-blur-xl bg-white/6 border rounded-3xl shadow-[0_20px_40px_rgba(10,10,20,0.25)] group border-primary/20"
      style={{
        top: `${node.y}%`,
        left: `${node.x}%`,
        transform: "translate(-50%, -50%)",
      }}
      initial={variant.initial}
      animate={isInView ? variant.animate : variant.initial}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
      whileHover={{ y: -8, rotateX: 4, rotateY: -2 }}
      onMouseEnter={() => setActiveNode(node.id)}
      onMouseLeave={() => setActiveNode(null)}
    >
      <div className="relative p-8 bg-gradient-primary">
        <motion.div
          className="absolute -inset-px rounded-3xl bg-gradient-primary"
          transition={{ duration: 0.4 }}
        />
        <div className="relative z-10 flex flex-col gap-4 ">
          <motion.div
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg"
            animate={
              isActive ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : {}
            }
            transition={{
              duration: 1.2,
              repeat: isActive ? Infinity : 0,
              ease: "easeInOut",
            }}
          >
            <Icon className="w-7 h-7 text-white" />
          </motion.div>
          <div>
            <h3 className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-primary">
              {value.title}
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              {value.description}
            </p>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute inset-0 rounded-3xl"
        style={{ border: "1px solid rgba(255,255,255,0.15)" }}
        animate={
          isActive
            ? { boxShadow: "0 0 24px rgba(249, 21, 63, 0.45)" }
            : { boxShadow: "0 0 16px rgba(10, 10, 20, 0.25)" }
        }
      />
    </motion.div>
  );
}

export default AboutUs;
