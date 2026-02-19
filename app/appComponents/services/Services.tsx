"use client";

import React, { ReactNode, useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/utils/constants";
import Image from "next/image";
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
  className?: string;
  onClick?: () => void;
  icon?: any;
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

// Feature Card Component
type FeatureCardProps = {
  tag: string;
  title: string;
  description: string;
  image: string;
  delay?: number;
  direction?: RevealDirection;
  slug?: string;
  link?: string;
};

const FeatureCard = ({
  tag,
  title,
  description,
  image,
  delay = 0,
  direction = "up",
  slug,
  link,
}: FeatureCardProps) => {
  const { cardRef, handleEnter, handleLeave } = useAdjacentGlow();
  const router = useRouter();

  const handleClick = () => {
    if (link) {
      router.push(link);
    } else {
      router.push(`/services/${slug}`);
    }
  };

  return (
    <RevealOnView direction={direction} delay={delay}>
      <motion.div
        ref={cardRef}
        onHoverStart={handleEnter}
        onHoverEnd={handleLeave}
        whileHover={{ y: -18, scale: 1.02, rotateY: 5 }}
        transition={{ type: "spring", stiffness: 210, damping: 22 }}
        onClick={handleClick}
        className={`group relative card-shell no-spin-border flex h-full flex-col justify-between overflow-hidden rounded-[32px] border border-gray-100 bg-white p-1 shadow-lg shadow-red-200/20 ${
          slug ? "cursor-pointer" : ""
        }`}
      >
        <div className="relative flex h-full flex-col rounded-[28px] bg-white md:p-8 p-4">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-red-200 bg-red-50/50 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-red-700 shadow-sm shadow-red-200/40">
              {tag}
            </span>

            <div className="text-2xl md:text-3xl font-bold text-slate-900 group-hover:text-red-600 transition-colors">
              {title}
            </div>

            <p className="text-slate-600 leading-relaxed text-base">
              {description}
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="relative rounded-3xl">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-red-100/40 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute -inset-3 rounded-[32px] border border-dashed border-red-200/70 opacity-0 transition duration-500 group-hover:opacity-100" />
              <img
                src={image}
                alt={title}
                className="relative mx-auto h-52 w-full rounded-3xl object-cover drop-shadow-xl transition duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="absolute inset-x-8 bottom-6 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-red-500 via-pink-500 to-orange-400 transition duration-500 group-hover:scale-x-100 mt-4" />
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
export default function Services() {
  const router = useRouter();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      title: "Product Development",
      // description:
      //   "Crafting user experiences that blend creativity with usability.",
      // icon: "https://web.mindiii.com/wp-content/uploads/2025/10/service_ico1.png",
    },
    {
      title: "DevOps & Cloud Solutions",
      // description:
      //   "Streamlined automation, deployment, and scaling for modern systems.",
      // icon: "https://web.mindiii.com/wp-content/uploads/2025/10/service_ico2.png",
    },
    {
      title: "Data Engineering",
      // description:
      //   "Ensuring your products meet the highest standards through testing.",
      // icon: "https://web.mindiii.com/wp-content/uploads/2025/10/service_ico3.png",
    },
    {
      title: "AI/ML Solutions",
      // description:
      //   "Build high-performing online stores with secure integrations.",
      // icon: "https://web.mindiii.com/wp-content/uploads/2025/10/service_ico2.png",
    },
    // {
    //   title: "Cloud Computing",
    //   description: "Seamless cloud migration, management, and optimization.",
    //   icon: "/assets/icons/service_ico2.png",
    // },
  ];

  // const coreServices = [
  //   {
  //     tag: "Mobile App",
  //     title: "Mobile App Development",
  //     description:
  //       "Delivering smart, high-performance mobile apps powered with modern features for iOS and Android.",
  //     image: "/icons/Mobile-app.png",
  //   },
  //   {
  //     tag: "Web",
  //     title: "Web Development",
  //     description:
  //       "Building secure, fast, SEO-optimized websites designed to elevate digital engagement and brand impact.",
  //     image: "/icons/Web-devlop.png",
  //   },

  //   // 🔥 Updated items with images + tags
  //   {
  //     tag: "UI/UX",
  //     title: "UI / UX Design",
  //     description:
  //       "Designing intuitive, user-first experiences where creativity meets data intelligence.",
  //     image:
  //       "https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHVpJTJGdXglMjBkZXNpZ258ZW58MHx8MHx8fDA%3D",
  //   },
  //   {
  //     tag: "QA",
  //     title: "Quality Assurance",
  //     description:
  //       "AI-assisted testing to ensure reliability, performance, and flawless product delivery.",
  //     image:
  //       "https://media.istockphoto.com/id/2150522257/photo/businessman-holding-and-showing-the-best-quality-assurance-with-five-stars-iso-certification.jpg?s=612x612&w=0&k=20&c=3jwWjI0C1Qn6zIVwb4xNLuqxOk5LI84IkOpcUP18KIQ=",
  //   },
  //   {
  //     tag: "E-commerce",
  //     title: "E-commerce Development",
  //     description:
  //       "Build high-performing online stores with secure integrations.",
  //     image:
  //       "https://images.unsplash.com/photo-1664455340023-214c33a9d0bd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8RS1jb21tZXJjZSUyMERldmVsb3BtZW50fGVufDB8fDB8fHww",
  //   },
  //   {
  //     tag: "Cloud",
  //     title: "Cloud Computing",
  //     description:
  //       "Seamless cloud migration, optimization, and intelligent resource management for peak efficiency.",
  //     image:
  //       "https://images.unsplash.com/photo-1667984390527-850f63192709?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Q2xvdWQlMjBDb21wdXRpbmd8ZW58MHx8MHx8fDA%3D",
  //   },
  //   {
  //     tag: "SEO",
  //     title: "SEO & Digital Marketing",
  //     description:
  //       "Data-driven strategies that amplify visibility, engagement, and brand growth across digital channels.",
  //     image:
  //       "https://images.unsplash.com/photo-1674027326254-88c960d8e561?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNlb3xlbnwwfHwwfHx8MA%3D%3D",
  //   },
  // ];

  const coreServices = [
    {
      tag: "Staff/Teams",
      title: "Staff Augmentation & Dedicated Teams",
      description:
        "Tailored software solutions engineered to align seamlessly with your unique business goals and long-term vision.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGVhbXN8ZW58MHx8MHx8fDA%3D",
      slug: "staff-augmentation",
      link: ROUTES.STAFFING,
    },
    {
      tag: "Custom",
      title: "Custom Software Development",
      description:
        "Tailored software solutions engineered to align seamlessly with your unique business goals and long-term vision.",
      image:
        "https://images.unsplash.com/photo-1560264418-c4445382edbc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGN1c3RvbWVyJTIwc2VydmljZXxlbnwwfHwwfHx8MA%3D%3D",
      slug: "custom-software-development",
    },
    {
      tag: "Cloud",
      title: "DevOps & Cloud Solutions",
      description:
        "Robust, scalable cloud infrastructure and seamless migration services for modern enterprises.",
      image:
        "https://images.unsplash.com/photo-1667372335962-5fd503a8ae5b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGV2b3BzfGVufDB8fDB8fHww",
      slug: "devops-cloud-solutions",
    },
    {
      tag: "AI / ML",
      title: "AI & Machine Learning",
      description:
        "Intelligent systems that automate processes, reveal insights, and drive strategic decisions.",
      image:
        "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGF0YSUyMHNjaWVuY2V8ZW58MHx8MHx8fDA%3D",
      slug: "ai-machine-learning",
    },
    {
      tag: "Security",
      title: "Cybersecurity",
      description:
        "End-to-end security solutions that safeguard your infrastructure, data, and applications.",
      image:
        "https://images.unsplash.com/photo-1614064548237-096f735f344f?w=500&auto=format&fit=crop&q=60",
      slug: "cybersecurity",
    },
    {
      tag: "Data",
      title: "Data Engineering",
      description:
        "Build and manage scalable data pipelines for reliable analytics and insights.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      slug: "data-engineering",
    },
    {
      tag: "Gen-AI",
      title: "Generative AI",
      description:
        "Create intelligent solutions using generative AI for automation and innovation.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&auto=format&fit=crop&q=60",
      slug: "generative-ai",
    },
    {
      tag: "Digital",
      title: "Digital Transformation",
      description:
        "Transform business operations with modern digital technologies to drive growth.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&auto=format&fit=crop&q=60",
      slug: "digital-transformation",
    },
    {
      tag: "Apps",
      title: "Web & Mobile Apps Development",
      description:
        "Develop high-performance web and mobile applications with exceptional user experiences.",
      image:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=500&auto=format&fit=crop&q=60",
      slug: "web-mobile-apps",
    },
  ];

  const heroHighlights = services.slice(0, 4).map((service) => service.title);

  const horizontalDirection = (index: number) =>
    (index % 2 === 0 ? "left" : "right") as "left" | "right";

  return (
    <div className="md:min-h-screen bg-white text-slate-800 relative overflow-hidden">
      <main className="relative">
        {/* ENHANCED BACKGROUND */}
        <div className="fixed inset-0 bg-gradient-to-br from-red-50/80 via-white to-slate-50/80 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.08),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(239,68,68,0.06),transparent_50%)]" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMzksMzgsNDgsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40" />
        </div>

        {/* ===================== HERO SECTION ===================== */}
        <header className="relative w-full md:min-h-screen flex flex-col justify-center items-center text-center px-6 pb-10">
          {/* Background glowing circles */}
          <div className="absolute inset-0">
            <Image
              height={1000}
              width={1000}
              src={"/assets/network-bg.jpg"}
              alt="network background"
              fetchPriority="high"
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
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight pb-4 max-w-5xl md:mt-0 mt-14">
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
              We build next-gen mobile, web, and cloud solutions intelligently
              designed to accelerate your business goals.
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
            </div>
          </AnimatedSlideUp>
        </header>

        {/* ===================== CORE SERVICES ===================== */}
        <section className="md:py-24 py-12 bg-gradient-to-b from-white via-slate-50 to-white relative">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-10 h-48 w-48 rounded-full bg-red-100/50 blur-[120px]" />
            <div className="absolute bottom-10 right-6 h-64 w-64 rounded-full bg-orange-100/40 blur-[140px]" />
          </div>
          <div className="max-w-7xl mx-auto px-6 relative">
            <AnimatedSection>
              <div className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-4">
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
              </div>
              <p className="text-center text-slate-600 text-lg max-w-2xl mx-auto md:mb-16 mb-8">
                From idea to launch - we deliver AI-driven, end-to-end digital
                solutions that scale with your business.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-y-16 gap-y-8 gap-x-8 items-stretch">
              {coreServices.map((service, i) => (
                <FeatureCard
                  key={i}
                  tag={service.tag}
                  title={service.title}
                  description={service.description}
                  image={service.image}
                  delay={i * 0.12}
                  direction={horizontalDirection(i)}
                  slug={service.slug}
                  link={service.link}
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
