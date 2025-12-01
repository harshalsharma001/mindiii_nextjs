"use client";

import React, { ReactNode, useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react";
import Image from "next/image";
import { ROUTES } from "@/utils/constants";
import { useRouter } from "next/navigation";

// ===================== ANIMATION VARIANTS =====================
const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const slideUp = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const getEntranceVariants = (direction = "up") => {
  switch (direction) {
    case "left":
      return {
        hidden: { opacity: 0, x: -80, rotateY: -6, scale: 0.94 },
        visible: { opacity: 1, x: 0, rotateY: 0, scale: 1 },
      };
    case "right":
      return {
        hidden: { opacity: 0, x: 80, rotateY: 6, scale: 0.94 },
        visible: { opacity: 1, x: 0, rotateY: 0, scale: 1 },
      };
    case "down":
      return {
        hidden: { opacity: 0, y: -60, scale: 0.9 },
        visible: { opacity: 1, y: 0, scale: 1 },
      };
    default:
      return {
        hidden: { opacity: 0, y: 60, scale: 0.92 },
        visible: { opacity: 1, y: 0, scale: 1 },
      };
  }
};

interface AnimatedSections {
  children: ReactNode;
  delay?: any;
}

// ===================== REUSABLE ANIMATION COMPONENTS =====================
const AnimatedSlideUp = ({ children, delay = 0 }: AnimatedSections) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      variants={slideUp}
      initial="hidden"
      animate={controls}
      transition={{
        delay,
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedSection = ({ children, delay = 0.2 }: AnimatedSections) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.08,
    triggerOnce: false,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      initial="hidden"
      animate={controls}
      transition={{
        delay,
        duration: 1.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
};

const RevealOnView = ({
  children,
  direction = "up",
  delay = 0,
}: {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
}) => {
  const variants = getEntranceVariants(direction);
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay, duration: 0.85, ease: [0.16, 0.84, 0.44, 1] }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
};

// ===================== PREMIUM COMPONENTS =====================

const useAdjacentGlow = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleEnter = () => {
    const el = cardRef.current;
    if (!el || !el.parentElement) return;

    const siblings = Array.from(el.parentElement.children) as HTMLElement[];
    const index = siblings.indexOf(el);

    el.classList.add("card-active");

    [index - 1, index + 1].forEach((i) => {
      const sib = siblings[i];
      if (sib) sib.classList.add("card-adjacent");
    });
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el || !el.parentElement) return;

    const siblings = Array.from(el.parentElement.children) as HTMLElement[];
    const index = siblings.indexOf(el);

    el.classList.remove("card-active");

    [index - 1, index + 1].forEach((i) => {
      const sib = siblings[i];
      if (sib) sib.classList.remove("card-adjacent");
    });
  };

  return { cardRef, handleEnter, handleLeave };
};

interface PremiumButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  icon?: any;
  onClick?: () => void;
}

// Premium Button Component
const PremiumButton = ({
  children,
  variant = "primary",
  href = "#",
  icon = true,
  onClick,
}: PremiumButtonProps) => {
  const isPrimary = variant === "primary";

  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`
        group relative inline-flex items-center px-8 py-4 rounded-full font-semibold
        transition-all duration-300 overflow-hidden
        ${
          isPrimary
            ? "text-white shadow-lg hover:shadow-2xl hover:shadow-red-500/50"
            : "text-slate-700 border-2 border-red-500 hover:text-red-600 hover:border-red-600 hover:bg-slate-50"
        }
      `}
      style={
        isPrimary
          ? {
              backgroundImage:
                "linear-gradient(135deg, rgb(249, 21, 63), rgb(255, 51, 88))",
            }
          : {}
      }
    >
      {isPrimary && (
        <span
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgb(255, 60, 90), rgb(249, 21, 63))",
          }}
        />
      )}

      <span className="relative flex items-center gap-2">
        {children}
        {icon && (
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        )}
      </span>
    </motion.a>
  );
};

// Premium Card Component
type RevealDirection = "up" | "down" | "left" | "right";

type PremiumCardProps = {
  title: string;
  description: string;
  icon: string;
  delay?: number;
  direction?: RevealDirection;
};

const PremiumCard = ({
  title,
  description,
  icon,
  delay = 0,
  direction = "up",
}: PremiumCardProps) => {
  const { cardRef, handleEnter, handleLeave } = useAdjacentGlow();
  return (
    <RevealOnView direction={direction} delay={delay}>
      <motion.div
        ref={cardRef}
        onHoverStart={handleEnter}
        onHoverEnd={handleLeave}
        whileHover={{ y: -18, scale: 1.05, rotateY: 5 }}
        transition={{ type: "spring", stiffness: 210, damping: 22 }}
        className="relative group card-shell flex h-full flex-col gap-5 overflow-hidden rounded-[28px] border border-white/40 
          bg-white p-8 shadow-lg shadow-red-200/30 backdrop-blur"
      >
        {/* Icon container */}
        <motion.div
          whileHover={{ scale: 1.15, rotate: 6 }}
          className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-red-200 bg-gradient-to-br from-white via-red-50 to-red-100 shadow-inner shadow-red-200/40"
        >
          <div className="absolute inset-0 rounded-2xl blur-xl bg-gradient-to-br from-red-100/60 to-transparent opacity-70" />
          <img src={icon} alt={title} className="relative w-12 h-12" />
        </motion.div>

        <h3 className="relative text-xl font-bold text-slate-900 mb-3 group-hover:text-red-600 transition-colors">
          {title}
        </h3>

        <p className="relative text-sm text-slate-600 leading-relaxed">
          {description}
        </p>

        {/* Bottom animation line */}
        <div
          className="absolute bottom-0 left-0 w-full h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgb(249, 21, 63), rgb(255, 51, 88))",
          }}
        />
      </motion.div>
    </RevealOnView>
  );
};

// Feature Card Component
type FeatureCardProps = {
  tag: string;
  title: string;
  description: string;
  image: string;
  delay?: number;
  direction?: RevealDirection;
};

const FeatureCard = ({
  tag,
  title,
  description,
  image,
  delay = 0,
  direction = "up",
}: FeatureCardProps) => {
  const { cardRef, handleEnter, handleLeave } = useAdjacentGlow();
  return (
    <RevealOnView direction={direction} delay={delay}>
      <motion.div
        ref={cardRef}
        onHoverStart={handleEnter}
        onHoverEnd={handleLeave}
        whileHover={{ y: -18, scale: 1.05, rotateY: 5 }}
        transition={{ type: "spring", stiffness: 210, damping: 22 }}
        className="group relative card-shell no-spin-border flex h-full flex-col justify-between overflow-hidden rounded-[32px] border border-white/40 
    bg-white p-1 shadow-lg shadow-red-200/20"
      >
        <div className="relative flex h-full flex-col rounded-[28px] bg-white p-8">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-red-200 bg-red-50/50 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-red-700 shadow-sm shadow-red-200/40">
              {tag}
            </span>

            <h4 className="text-2xl md:text-3xl font-bold text-slate-900 group-hover:text-red-600 transition-colors">
              {title}
            </h4>

            <p className="text-slate-600 leading-relaxed text-base">
              {description}
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-red-100/40 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute -inset-3 rounded-[32px] border border-dashed border-red-200/70 opacity-0 transition duration-500 group-hover:opacity-100" />
              <img
                src={image}
                alt={title}
                className="relative mx-auto h-52 w-full max-w-[240px] rounded-3xl object-contain drop-shadow-xl transition duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </div>

        <div className="absolute inset-x-8 bottom-6 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-red-500 via-pink-500 to-orange-400 transition duration-500 group-hover:scale-x-100" />
      </motion.div>
    </RevealOnView>
  );
};

// Benefit Card Component
type BenefitCardProps = {
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  delay?: number;
  direction?: RevealDirection;
};

const BenefitCard = ({
  title,
  description,
  icon: Icon,
  delay = 0,
  direction = "up",
}: BenefitCardProps) => {
  const { cardRef, handleEnter, handleLeave } = useAdjacentGlow();
  return (
    <RevealOnView direction={direction} delay={delay}>
      <motion.div
        ref={cardRef}
        onHoverStart={handleEnter}
        onHoverEnd={handleLeave}
        whileHover={{ y: -18, scale: 1.05, rotateY: 5 }}
        transition={{ type: "spring", stiffness: 210, damping: 22 }}
        className="group relative card-shell overflow-hidden rounded-[26px] border border-white/50 bg-white p-10 shadow-lg shadow-red-100/30"
      >
        <div className="relative">
          <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-50 to-red-100 shadow-inner shadow-red-100/60">
            <div className="absolute inset-0 rounded-2xl blur-xl bg-red-100/70 opacity-80" />
            <Icon className="relative h-8 w-8 text-red-600" />
          </div>

          <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-red-600 transition-colors">
            {title}
          </h4>

          <p className="text-slate-600 text-base leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-8 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-red-500 via-pink-500 to-orange-400 transition duration-500 group-hover:scale-x-100" />
      </motion.div>
    </RevealOnView>
  );
};

// ===================== MAIN SERVICES PAGE =====================
export default function Services2() {
  const router = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      title: "UI / UX Design",
      description:
        "Crafting user experiences that blend creativity with usability.",
      icon: "/icons/ui.png",
    },
    {
      title: "DevOps & Cloud",
      description:
        "Streamlined automation, deployment, and scaling for modern systems.",
      icon: "/icons/cloud.png",
    },
    {
      title: "Quality Assurance",
      description:
        "Ensuring your products meet the highest standards through testing.",
      icon: "/icons/quality.png",
    },
    {
      title: "E-commerce Development",
      description:
        "Build high-performing online stores with secure integrations.",
      icon: "/icons/ecommerce.png",
    },
    {
      title: "Cloud Computing",
      description: "Seamless cloud migration, management, and optimization.",
      icon: "/icons/cloud.png",
    },
    {
      title: "SEO & Digital Marketing",
      description:
        "Strategies that boost online visibility and brand recognition.",
      icon: "/icons/seo.png",
    },
  ];

  const coreServices = [
    {
      tag: "Mobile App",
      title: "Mobile App Development",
      description:
        "Delivering sleek, performant, and feature-rich mobile solutions for iOS and Android.",
      image: "/icons/Mobile-app.png",
    },
    {
      tag: "Web",
      title: "Web Development",
      description:
        "Building fast, secure, and SEO-friendly web platforms tailored to your brand.",
      image: "/icons/Web-devlop.png",
    },
    {
      tag: "CMS",
      title: "WordPress & Headless CMS",
      description:
        "Flexible, content-driven solutions with modern CMS integrations.",
      image: "/icons/wordpress.png",
    },
  ];

  const benefits = [
    {
      icon: Sparkles,
      title: "9+ Years Experience",
      description: "Trusted by global brands with complex projects.",
    },
    {
      icon: Zap,
      title: "Agile & Transparent",
      description: "We follow agile methodologies and clear communication.",
    },
    {
      icon: Shield,
      title: "Client-Centric",
      description: "Every decision we make begins with your goals.",
    },
  ];

  const heroHighlights = services.slice(0, 4).map((service) => service.title);

  const impactStats = [
    {
      label: "Average release acceleration",
      value: "3.4x",
      detail: "vs. prior vendor velocity",
    },
    {
      label: "Active product squads",
      value: "18",
      detail: "design + engineering Pods",
    },
    {
      label: "Platform uptime",
      value: "99.98%",
      detail: "managed across 40+ apps",
    },
    { label: "NPS", value: "+62", detail: "multi-year client engagements" },
  ];

  const processSteps = [
    {
      title: "Discover & Align",
      description:
        "Strategy sprints, audits, workshops, and value mapping to anchor success metrics.",
    },
    {
      title: "Design & Prototype",
      description:
        "Experience flows, micro-interactions, and component libraries validated with users.",
    },
    {
      title: "Engineer & Automate",
      description:
        "Full-stack delivery with CI/CD, automated QA, and observability baked in.",
    },
    {
      title: "Launch & Elevate",
      description:
        "Rollouts, performance guardrails, and growth experiments that keep momentum high.",
    },
  ];

  const experiencePlaybooks = [
    {
      title: "Product Modernization Kits",
      description:
        "Composable architecture blueprints for legacy rebuilds without downtime.",
      badges: ["Micro frontends", "API orchestration", "Design tokens"],
    },
    {
      title: "CX Intelligence Layer",
      description:
        "Telemetry + experimentation stack that translates usage into roadmap priorities.",
      badges: ["Journey analytics", "Experiment ops", "Insight dashboards"],
    },
    {
      title: "Lifecycle Automation Pods",
      description:
        "Reliability & growth pods that own SLOs, feature flags, and release cadences.",
      badges: ["SRE playbooks", "Feature ops", "Outcome scorecards"],
    },
  ];

  const horizontalDirection = (index: number) =>
    (index % 2 === 0 ? "left" : "right") as "left" | "right";

  const benefitDirection = (index: number) => {
    if (index === 0) return "left" as const;
    if (index === 2) return "right" as const;
    return "up" as const;
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 relative overflow-hidden">
      <main className="relative z-0">
        {/* ENHANCED BACKGROUND */}
        <div className="fixed inset-0 bg-gradient-to-br from-red-50/80 via-white to-slate-50/80 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.08),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(239,68,68,0.06),transparent_50%)]" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMzksMzgsNDgsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40" />
        </div>

        {/* ===================== HERO SECTION ===================== */}
        <header className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-6 pb-10">
          {/* Background glowing circles */}
          <div className="absolute inset-0">
            <Image
              height={1000}
              width={1000}
              src={"/assets/network-bg.jpg"}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-60"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-background/70 backdrop-blur-sm" />
            <div className="pointer-events-none absolute -top-40 right-10 h-[420px] w-[420px] rounded-full bg-primary/30 blur-[140px]" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-[260px] w-[260px] -translate-x-20 translate-y-20 rounded-full bg-rose-500/25 blur-[120px]" />
          </div>

          {/* Title */}
          <AnimatedSlideUp>
            {(() => {
              const heroTopText = "Empowering Ideas into";
              const heroBottomText = "Digital Excellence";

              const renderHeroLine = (
                text: string,
                extraClasses = "",
                delayOffset = 0,
                charStyle: React.CSSProperties = {}
              ) => (
                <span className={`block hero-typewriter-line ${extraClasses}`}>
                  {text.split("").map((char, index) => (
                    <span
                      key={`${text}-${index}`}
                      className={`hero-typewriter${
                        char === " " ? " hero-typewriter-space" : ""
                      }`}
                      style={{
                        animationDelay: `${delayOffset + index * 0.035}s`,
                        ...charStyle,
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </span>
              );

              return (
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight pb-4 max-w-5xl">
                  {renderHeroLine(heroTopText)}
                  {renderHeroLine(
                    heroBottomText,
                    "text-transparent bg-clip-text mt-2",
                    0.6,
                    {
                      backgroundImage:
                        "linear-gradient(135deg, rgb(249, 21, 63), rgb(255, 51, 88))",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                    }
                  )}
                </h1>
              );
            })()}
          </AnimatedSlideUp>

          {/* Subtitle */}
          <AnimatedSlideUp delay={0.2}>
            <p className="mt-8 text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto text-slate-600 font-light leading-relaxed">
              We design and develop cutting-edge mobile, web, and cloud
              applications tailored to your business goals.
            </p>
          </AnimatedSlideUp>

          {/* Highlights */}
          <AnimatedSlideUp delay={0.3}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {heroHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-slate-700 shadow-sm backdrop-blur"
                >
                  <span className="inline-flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  {item}
                </span>
              ))}
            </div>
          </AnimatedSlideUp>

          {/* Buttons */}
          <AnimatedSlideUp delay={0.45}>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <PremiumButton
                variant="primary"
                onClick={() => router.push(ROUTES.CONTACT_US)}
              >
                Get in Touch
              </PremiumButton>
              <PremiumButton
                variant="secondary"
                href="#services-overview"
                icon={false}
              >
                Explore Services
              </PremiumButton>
            </div>
          </AnimatedSlideUp>
        </header>

        {/* ===================== IMPACT METRICS ===================== */}
        <section className="relative -mt-8 pb-6">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
              {impactStats.map((stat, idx) => (
                <RevealOnView
                  key={stat.label}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 0.05}
                >
                  <div className="relative flex h-full min-h-[180px] flex-col gap-3 overflow-hidden rounded-2xl border border-white/50 bg-white/80 p-6 backdrop-blur shadow-md shadow-red-100/30">
                    <div className="text-2xl md:text-3xl font-extrabold text-slate-900">
                      {stat.value}
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                      {stat.label}
                    </p>
                    <p className="text-sm text-slate-600">{stat.detail}</p>
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-red-500 via-pink-500 to-orange-400" />
                  </div>
                </RevealOnView>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== SERVICES OVERVIEW ===================== */}
        <section
          id="services-overview"
          className="py-24 relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-red-200/35 blur-[140px]" />
            <div className="absolute bottom-0 right-0 h-60 w-60 translate-x-16 bg-rose-100/40 blur-[150px]" />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center relative">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Our{" "}
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, rgb(249, 21, 63), rgb(255, 51, 88))",
                  }}
                >
                  Expertise
                </span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
                From concept to deployment — we deliver end-to-end IT solutions
                that scale and perform.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.map((service, i) => (
                <PremiumCard
                  key={i}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  delay={i * 0.08}
                  direction={horizontalDirection(i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ===================== DELIVERY PROCESS ===================== */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-200/70 to-transparent" />
          </div>
          <div className="max-w-6xl mx-auto px-6">
            <AnimatedSection>
              <div className="text-center mb-14">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-red-500">
                  Rhythm
                </p>
                <h3 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
                  A delivery cadence built for measurable outcomes
                </h3>
                <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
                  Each phase overlaps through dual-track discovery & delivery so
                  design, engineering, and enablement move together.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid gap-6 md:grid-cols-2">
              {processSteps.map((step, idx) => (
                <RevealOnView
                  key={step.title}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 0.08}
                >
                  <div className="relative h-full rounded-[28px] border border-white/40 bg-white/90 p-8 shadow-lg shadow-red-100/30 backdrop-blur">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-sm font-semibold text-red-600 shadow-inner shadow-red-100/80">
                      {`0${idx + 1}`}
                    </span>
                    <h4 className="mt-5 text-2xl font-bold text-slate-900">
                      {step.title}
                    </h4>
                    <p className="mt-3 text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                    <div className="absolute inset-x-8 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-red-500 via-pink-500 to-orange-400 transition duration-500 group-hover:scale-x-100" />
                  </div>
                </RevealOnView>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== CORE SERVICES ===================== */}
        <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white relative">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-10 h-48 w-48 rounded-full bg-red-100/50 blur-[120px]" />
            <div className="absolute bottom-10 right-6 h-64 w-64 rounded-full bg-orange-100/40 blur-[140px]" />
          </div>
          <div className="max-w-7xl mx-auto px-6 relative">
            <AnimatedSection>
              <h3 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-4">
                Core{" "}
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, rgb(249, 21, 63), rgb(255, 51, 88))",
                  }}
                >
                  Services
                </span>
              </h3>
              <p className="text-center text-slate-600 text-lg max-w-2xl mx-auto mb-16">
                From concept to deployment — we deliver end-to-end IT solutions
                that scale and perform.
              </p>
            </AnimatedSection>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8
 items-stretch"
            >
              {coreServices.map((service, i) => (
                <FeatureCard
                  key={i}
                  tag={service.tag}
                  title={service.title}
                  description={service.description}
                  image={service.image}
                  delay={i * 0.12}
                  direction={horizontalDirection(i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ===================== EXPERIENCE PLAYBOOKS ===================== */}
        <section className="relative py-24 bg-gradient-to-b from-slate-50 via-white to-white overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 right-16 h-48 w-48 rounded-full bg-red-100/40 blur-[120px]" />
          </div>
          <div className="max-w-6xl mx-auto px-6">
            <AnimatedSection>
              <div className="text-center mb-14">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-red-500">
                  Playbooks
                </p>
                <h3 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900">
                  Ready-to-launch accelerators for complex initiatives
                </h3>
              </div>
            </AnimatedSection>

            <div className="grid gap-6 md:grid-cols-3">
              {experiencePlaybooks.map((playbook, idx) => (
                <RevealOnView
                  key={playbook.title}
                  direction={idx === 0 ? "left" : idx === 2 ? "right" : "up"}
                  delay={idx * 0.1}
                >
                  <div className="relative flex h-full flex-col gap-5 rounded-[26px] border border-white/60 bg-white/90 p-8 shadow-lg shadow-red-100/30 backdrop-blur">
                    <h4 className="text-xl font-bold text-slate-900">
                      {playbook.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {playbook.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {playbook.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full border border-red-200 bg-red-50/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-700"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </RevealOnView>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== WHY CHOOSE US ===================== */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-red-50/50 -z-10" />
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-6 text-center relative">
            <AnimatedSection>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Why Choose{" "}
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, rgb(249, 21, 63), rgb(255, 51, 88))",
                  }}
                >
                  Us?
                </span>
              </h3>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <p className="text-slate-600 text-lg max-w-3xl mx-auto mb-14 leading-relaxed">
                We're not just developers — we're your innovation partners. Our
                team focuses on measurable impact, not just code delivery.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, i) => (
                <BenefitCard
                  key={i}
                  icon={benefit.icon}
                  title={benefit.title}
                  description={benefit.description}
                  delay={i * 0.12}
                  direction={benefitDirection(i)}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Custom Animations */}
      <style>{`
        .hero-typewriter {
          display: inline-block;
          opacity: 0;
          transform: translateY(18px);
          background: inherit;
          color: inherit;
          -webkit-background-clip: inherit;
          animation: heroTypewriter 0.55s forwards cubic-bezier(0.23, 1, 0.32, 1);
        }

        .hero-typewriter-space {
          width: 0.35em;
        }

        .hero-typewriter-line {
          line-height: 1.25;
          padding-bottom: 0.05em;
        }

        @keyframes heroTypewriter {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-10px) translateX(-10px);
          }
          75% {
            transform: translateY(-30px) translateX(5px);
          }
        }

        .animate-floatSlow {
          animation: floatSlow 8s ease-in-out infinite;
        }

        .card-shell {
          position: relative;
          transition: box-shadow 0.3s ease, transform 0.3s ease, border-color 0.3s ease;
          --spotlight-x: 50%;
          --spotlight-y: 50%;
          --spotlight-strength: 0;
        }

        .card-shell::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(
            circle at var(--spotlight-x) var(--spotlight-y),
            rgba(248, 113, 113, 0.35),
            rgba(248, 113, 113, 0.12) 45%,
            transparent 70%
          );
          opacity: var(--spotlight-strength);
          transition: opacity 0.35s ease;
          pointer-events: none;
          z-index: 0;
        }

        .card-shell::after {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          background:
            conic-gradient(
              from 0deg,
              rgba(248, 113, 113, 0.95),
              rgba(248, 113, 113, 0.2),
              rgba(248, 113, 113, 0.95)
            );
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask-composite: exclude;
          padding: 1px;
          opacity: 0;
          pointer-events: none;
          z-index: 0;
          filter: blur(0.4px);
        }

        .card-shell > * {
          position: relative;
          z-index: 1;
        }

        .card-shell.card-active {
          box-shadow:
            0 20px 45px rgba(15, 23, 42, 0.2),
            0 0 40px rgba(248, 113, 113, 0.45);
          border-color: rgba(248, 113, 113, 0.5);
        }

        .card-shell.card-active::after {
          opacity: 0.95;
          animation: spinBorder 7s linear infinite;
        }

        .card-shell.card-adjacent {
          box-shadow:
            0 12px 30px rgba(15, 23, 42, 0.1),
            0 0 25px rgba(248, 113, 113, 0.22);
          border-color: rgba(248, 113, 113, 0.3);
        }

        .card-shell.card-adjacent::after {
          opacity: 0.4;
          animation: spinBorder 11s linear infinite;
        }

        @keyframes spinBorder {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .card-glare {
          position: absolute;
          inset: -20%;
          background: conic-gradient(
            from 0deg,
            rgba(248, 113, 113, 0.6),
            rgba(255, 255, 255, 0.05),
            rgba(248, 113, 113, 0.4)
          );
          transform: scale(0.85) rotate(0deg);
          filter: blur(45px);
          opacity: 0;
          mix-blend-mode: screen;
          transition: opacity 0.5s ease, transform 0.5s ease;
          pointer-events: none;
          z-index: 0;
        }

        .card-shell.card-active .card-glare {
          opacity: 0.55;
          animation: glareSpin 6s linear infinite;
          transform: scale(1) rotate(15deg);
        }

        .card-shell.card-adjacent .card-glare {
          opacity: 0.25;
          animation: glareSpin 11s linear infinite;
          transform: scale(0.92) rotate(-10deg);
        }

        @keyframes glareSpin {
          from {
            transform: rotate(0deg) scale(1);
          }
          to {
            transform: rotate(360deg) scale(1);
          }
        }


        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Reduced motion for accessibility */
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }       
      `}</style>
    </div>
  );
}
