"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import MotionReveal from "../animated/MotionReveal";
import {
  Users,
  Briefcase,
  Handshake,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

export default function Engagements() {
  const [activeCard, setActiveCard] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  const engagementModels = [
    {
      id: 1,
      title: "Dedicated Team",
      subtitle: "Long-term Partnership",
      description:
        "A dedicated team of experts working exclusively on your project. Perfect for ongoing development and continuous innovation.",
      icon: <Users className="h-8 w-8" />,
      features: [
        "Full-time dedicated resources",
        "Flexible team scaling",
        "Direct communication",
        "Long-term commitment",
      ],
      color: "from-blue-500 to-cyan-500",
      delay: 0,
    },
    {
      id: 2,
      title: "Project-Based",
      subtitle: "Fixed Scope & Timeline",
      description:
        "Ideal for well-defined projects with clear requirements. We deliver complete solutions within agreed timelines and budgets.",
      icon: <Briefcase className="h-8 w-8" />,
      features: [
        "Fixed pricing model",
        "Clear deliverables",
        "Timeline guarantee",
        "Milestone-based payments",
      ],
      color: "from-purple-500 to-pink-500",
      delay: 100,
    },
    {
      id: 3,
      title: "Hybrid Model",
      subtitle: "Best of Both Worlds",
      description:
        "Combine dedicated resources with project-based work. Adapt to changing needs while maintaining cost efficiency.",
      icon: <Handshake className="h-8 w-8" />,
      features: [
        "Flexible engagement",
        "Cost optimization",
        "Scalable resources",
        "Adaptive approach",
      ],
      color: "from-orange-500 to-red-500",
      delay: 200,
    },
  ];

  const benefits = [
    {
      icon: <Target className="h-6 w-6" />,
      text: "Outcome-driven delivery",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      text: "Scalable solutions",
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      text: "Innovation focus",
    },
    {
      icon: <CheckCircle2 className="h-6 w-6" />,
      text: "Quality assurance",
    },
  ];

  const handleMouseMove = (e) => {
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-gradient-to-b from-background via-accent/5 to-background py-20 md:py-28"
    >
      {/* Animated background elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl animate-float-slow" />
        <div className="absolute right-[-8rem] top-40 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl animate-float-slower" />
        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-400/5 blur-3xl animate-float" />
      </div>

      <div className="relative container mx-auto px-6 md:px-10">
        {/* Header Section */}
        <MotionReveal effect="fade-up" delay={0} className="text-center mb-16">
          <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-2 text-xs font-medium text-primary border border-primary/30 mb-6">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
              <Handshake className="h-4 w-4" />
            </span>
            Engagement Models
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Flexible <span className="gradient-text">Engagement Models</span>{" "}
            Tailored to Your Needs
          </h2>
          <p className="max-w-3xl mx-auto text-base md:text-lg text-foreground/70">
            We offer our company-wide expertise in data engineering and web
            development to help you boost your revenue with custom data and data
            solutions.
          </p>
        </MotionReveal>

        {/* Engagement Models Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {engagementModels.map((model, index) => (
            <MotionReveal key={model.id} effect="zoom" delay={model.delay} once>
              <motion.div
                className="engagement-card relative h-full group cursor-pointer"
                onMouseEnter={() => setActiveCard(model.id)}
                onMouseLeave={() => setActiveCard(null)}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {/* Card Glow Effect */}
                <div
                  className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r ${model.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
                />

                {/* Main Card */}
                <div className="relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card/90 p-6 md:p-8 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:border-primary/30">
                  {/* Gradient Background on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${model.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${model.color} text-white mb-6 shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      {model.icon}
                    </motion.div>

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground/80 mb-4">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                      {model.subtitle}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {model.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm md:text-base text-foreground/70 mb-6 leading-relaxed">
                      {model.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 mb-6">
                      {model.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          className="flex items-center gap-3 text-sm text-foreground/80"
                          initial={{ opacity: 0, x: -10 }}
                          animate={
                            activeCard === model.id
                              ? { opacity: 1, x: 0 }
                              : { opacity: 1, x: 0 }
                          }
                          transition={{ delay: idx * 0.1 }}
                        >
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* CTA Arrow */}
                    <motion.div
                      className="flex items-center gap-2 text-primary font-semibold text-sm mt-6"
                      whileHover={{ x: 5 }}
                    >
                      <span>Learn more</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.div>
                  </div>

                  {/* Animated Border */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${model.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    style={{
                      maskImage: "linear-gradient(#000, #000)",
                      WebkitMaskImage: "linear-gradient(#000, #000)",
                      maskComposite: "exclude",
                      WebkitMaskComposite: "xor",
                      padding: "1px",
                    }}
                  />
                </div>
              </motion.div>
            </MotionReveal>
          ))}
        </div>

        {/* Benefits Section */}
        <MotionReveal effect="fade-up" delay={300} className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center gap-3 rounded-xl border border-border/70 bg-card/60 p-4 md:p-6 text-center hover:bg-card/90 hover:border-primary/30 transition-all duration-300"
                whileHover={{ y: -4, scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {benefit.icon}
                </div>
                <p className="text-sm font-medium text-foreground/80">
                  {benefit.text}
                </p>
              </motion.div>
            ))}
          </div>
        </MotionReveal>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .engagement-card {
          position: relative;
        }

        .engagement-card::before {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 1rem;
          background: conic-gradient(
            from 0deg,
            rgba(248, 113, 113, 0.8),
            rgba(248, 113, 113, 0.2),
            rgba(248, 113, 113, 0.8)
          );
          opacity: 0;
          transition: opacity 0.5s ease;
          z-index: -1;
          animation: rotate 8s linear infinite;
          animation-play-state: paused;
        }

        .engagement-card:hover::before {
          opacity: 0.6;
          animation-play-state: running;
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-15px) translateX(10px);
          }
          50% {
            transform: translateY(-10px) translateX(-10px);
          }
          75% {
            transform: translateY(-25px) translateX(5px);
          }
        }

        @keyframes float-slower {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-12px) translateX(8px);
          }
          66% {
            transform: translateY(-8px) translateX(-8px);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }

        .animate-float-slower {
          animation: float-slower 12s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .engagement-card::before,
          .animate-float,
          .animate-float-slow,
          .animate-float-slower {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
