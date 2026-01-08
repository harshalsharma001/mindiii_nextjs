"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Globe2,
  Cpu,
  MessageSquare,
  BarChart3,
  Award,
} from "lucide-react";
import Counter from "./Counter";
import styles from "./Staffing.module.css";
import PremiumCards from "./PremiumCards";
import { motion } from "framer-motion";
import Link from "next/link";
import ScrollReveal from "../industries/ScrollReveal";
import { ROUTES } from "@/utils/constants";
import { useRouter } from "next/navigation";

export default function Staffing() {
  const [scrollY, setScrollY] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <ScrollReveal>
        <section className="md:pt-32 pt-16 pb-20 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
          <div className="absolute top-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div
              className="text-center animate-fade-in-up"
              style={{
                opacity: Math.max(0, 1 - scrollY / 500),
                transform: `translateY(${scrollY * 0.3}px)`,
              }}
            >
              <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-6">
                Build Your Perfect{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Tech Team
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 hover:text-foreground">
                At MINDIII, we offer flexible engagement models to help you hire
                dedicated developers / tech experts from worldwide who
                seamlessly integrate with your teams - no matter where you're
                located.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link
                  href="/staffing#next-tech-stack"
                  className="bg-gradient-to-r from-primary to-accent text-white font-semibold px-8 py-4 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  Explore Our Team
                  <ArrowRight size={20} />
                </Link>
                <button
                  className="border-2 border-primary text-primary font-semibold px-8 py-4 rounded-lg hover:bg-primary/5 transition-all duration-300"
                  onClick={() => {
                    const nextSection =
                      document.getElementById("next-choose-us");
                    nextSection?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Stats Section */}
      <ScrollReveal delay={200}>
        <section className="md:py-16 py-0 px-6 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  target: 60,
                  suffix: "+",
                  label: "AI-Powered Expert Developers",
                },
                {
                  target: 32,
                  suffix: "+",
                  label: "Modern Tech Stacks Covered",
                },
                { target: 92, suffix: "%", label: "Client Satisfaction" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="text-center p-6 animate-fade-in-up opacity-0"
                  style={{
                    animationDelay: `${i * 100}ms`,
                    animationFillMode: "forwards",
                  }}
                >
                  <Counter
                    target={stat.target}
                    duration={2000}
                    suffix={stat.suffix}
                  />
                  <div className="text-muted-foreground mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Features Section */}
      <ScrollReveal delay={200}>
        <section className="md:py-20 py-12 px-6" id="next-choose-us">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center md:mb-16 mb-4 text-foreground">
              Why <span className="text-primary">Choose</span> Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: ShieldCheck,
                  title: "Secure Delivery",
                  description:
                    "All development follows strict security and compliance processes",
                  metric: 99,
                  label: "% Secure",
                },
                {
                  icon: Globe2,
                  title: "Global Talent",
                  description:
                    "Access to developers from multiple regions and time zones",
                  metric: 30,
                  label: "Countries",
                },
                {
                  icon: Cpu,
                  title: "Advanced Tech",
                  description:
                    "Expertise in AI, cloud, automation, and modern frameworks",
                  metric: 35,
                  label: "Technologies",
                },
                {
                  icon: MessageSquare,
                  title: "24/7 Support",
                  description:
                    "Round-the-clock assistance from our dedicated support engineers",
                  metric: 24,
                  label: "/7 Support",
                },
                {
                  icon: BarChart3,
                  title: "High Performance",
                  description:
                    "Optimized workflows and development practices ensure efficiency",
                  metric: 10,
                  label: "X Faster",
                },
                {
                  icon: Award,
                  title: "Top Rated",
                  description:
                    "Developers in the top 1% based on skill, experience, and delivery",
                  metric: 4.9,
                  label: "Avg Rating",
                },
              ].map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={i}
                    className={`${styles.card} p-8 border border-transparent group h-full relative bg-[linear-gradient(129deg,_#f7dcdc,_transparent)]`}
                    style={{
                      animation: `fadeInUp 0.6s ease-out forwards`,
                      animationDelay: `${i * 150}ms`,
                      opacity: 0,
                    }}
                  >
                    {/* BORDER ANIMATION */}
                    <span className={styles.topBorder}></span>
                    <span className={styles.rightBorder}></span>
                    <span className={styles.bottomBorder}></span>
                    <span className={styles.leftBorder}></span>

                    {/* CARD CONTENT */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={24} className="text-white" />
                      </div>

                      <div className="text-right">
                        <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                          {feature.metric}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {feature.label}
                        </div>
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {feature.title}
                    </h3>

                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Tech Stack Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
        id="next-tech-stack"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          Our <span className="text-primary">Technology</span> Stack
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Discover our multi-specialized, AI-powered engineering capabilities
          with{" "}
          <span className="font-bold text-red-500">
            {/* <AnimatedCounter
                    end={totalExperts}
                    duration={2.5}
                    suffix="+"
                    color="text-red-500"
                    className="inline"
                  /> */}
            {"60+"}
          </span>{" "}
          skilled experts delivering{" "}
          <span className="font-bold text-red-500">
            {/* <AnimatedCounter
                    end={totalProjects}
                    duration={2.5}
                    suffix="+"
                    color="text-red-500"
                    className="inline"
                  /> */}
            {"200+"}
          </span>{" "}
          scalable, next-gen digital products.
        </p>
      </motion.div>

      <PremiumCards />

      {/* CTA Section */}
      <ScrollReveal delay={200}>
        <section className="px-6 mb-12">
          <div className="max-w-5xl mx-auto bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4">Ready to Build?</h2>
              <p className="text-lg mb-8 opacity-90">
                Join leading companies that trust our AI-powered teams to
                deliver exceptional technology staffing.
              </p>
              <button
                className="bg-white text-primary font-bold px-8 py-4 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
                onClick={() => router.push(ROUTES.CONTACT_US)}
              >
                Get Started Today
              </button>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
