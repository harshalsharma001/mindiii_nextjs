"use client";

import "./industries.css";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal"; //allready
import { Button } from "@/components/ui/button"; //allready
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import Link from "next/link";
import { ROUTES } from "@/utils/constants";
import Image from "next/image";

type Spotlight = {
  title: string;
  description: string;
  tag: string;
  outcomes: string[];
  image: string;
};

const AnimatedCounter = ({
  value,
  duration = 1200,
  startDelay = 400,
}: {
  value: string;
  duration?: number;
  startDelay?: number;
}) => {
  const [currentValue, setCurrentValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [shouldStart, setShouldStart] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  const match = value.trim().match(/^([0-9.,]+)/);
  const numericPart = match?.[1] ?? "";
  const suffix = numericPart ? value.slice(numericPart.length) : "";
  const targetNumber = numericPart
    ? parseFloat(numericPart.replace(/[^\d.]/g, ""))
    : 0;

  useEffect(() => {
    const node = counterRef.current;
    if (!node || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.4, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated || !targetNumber) return;

    const delayTimer = window.setTimeout(
      () => setShouldStart(true),
      startDelay
    );
    return () => window.clearTimeout(delayTimer);
  }, [hasAnimated, startDelay, targetNumber]);

  useEffect(() => {
    if (!shouldStart || !targetNumber) return;

    let frameId: number;
    const start = performance.now();

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const animate = (time: number) => {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      setCurrentValue(Math.round(targetNumber * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCurrentValue(targetNumber);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [duration, shouldStart, targetNumber]);

  const formattedValue = targetNumber
    ? `${currentValue.toLocaleString(undefined, {
        maximumFractionDigits: 0,
      })}${suffix}`
    : value;

  return (
    <span ref={counterRef}>{hasAnimated ? formattedValue : `0${suffix}`}</span>
  );
};

const heroStats = [
  {
    value: "120+",
    label: "Industry-specific launches",
    detail: "Across 18 global markets",
  },
  {
    value: "3x",
    label: "Faster innovation cycles",
    detail: "With co-innovation squads",
  },
  {
    value: "92%",
    label: "Client retention rate",
    detail: "Long-term digital partnerships",
  },
];

const transformationSpotlights: Spotlight[] = [
  {
    title: "Connected Patient Experience Platform",
    description:
      "We partnered with a regional hospital network to unify telehealth, remote vitals, and care collaboration in a single experience layer.",
    tag: "Healthcare",
    outcomes: [
      "64% faster triage",
      "NPS +32 in 6 months",
      "FHIR-compliant data mesh",
    ],
    image: "/assets/team-work.jpg",
  },
  {
    title: "Cloud-native Risk Intelligence for FinTech",
    description:
      "A high-growth fintech scaled globally with a microservices risk engine, real-time fraud detection, and zero-downtime releases.",
    tag: "FinTech",
    outcomes: [
      "<120ms decision latency",
      "99.99% uptime",
      "Regulatory automation toolkit",
    ],
    image: "/assets/ai-ml.jpg",
  },
  {
    title: "Zero Trust Security Fabric at Scale",
    description:
      "Global enterprise roll-out of zero trust architecture with automated policy enforcement and proactive threat hunting.",
    tag: "Enterprise Security",
    outcomes: [
      "35% faster incident response",
      "SOC 2 Type II certified",
      "Unified telemetry fabric",
    ],
    image: "/assets/security.jpg",
  },
  {
    title: "Intelligent Supply Chain Control Tower",
    description:
      "Sensor-led visibility, predictive maintenance, and AI-assisted dispatch transformed efficiency for a logistics leader.",
    tag: "Manufacturing & Logistics",
    outcomes: [
      "19% cost-to-serve reduction",
      "Predictive uptime at 97%",
      "Connected warehouse insights",
    ],
    image: "/assets/cloud-infrastructure.jpg",
  },
];

const Industries = () => {
  const heading = "Industries We Serve";
  const gradientWord = "Serve";
  const gradientStartIndex = heading.indexOf(gradientWord);
  const gradientEndIndex = gradientStartIndex + gradientWord.length;
  const headingChars = heading.split("");

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <main className="relative z-0">
        {/* Hero */}
        <section className="relative overflow-hidden md:pt-32 pt-16 pb-24 min-h-[100vh]">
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

          <div className="container relative mx-auto px-6">
            <ScrollReveal className="mx-auto max-w-3xl text-center space-y-6">
              <span className="industry-badge inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-primary/90 shadow-[0_12px_45px_rgba(248,23,60,0.25)]">
                Industry accelerators
              </span>
              <h1
                className="text-balance text-4xl font-bold md:text-5xl lg:text-6xl"
                aria-label={heading}
              >
                {headingChars.map((char, index) => {
                  const isGradientChar =
                    index >= gradientStartIndex && index < gradientEndIndex;
                  const classNames = ["char-rotate-in"];
                  if (isGradientChar) classNames.push("gradient-text");
                  if (char === " ") classNames.push("char-space");

                  return (
                    <span
                      key={`${char}-${index}`}
                      className={classNames.join(" ")}
                      style={{ "--char-index": index } as CSSProperties}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  );
                })}
              </h1>
              <p className="text-lg text-foreground/70 md:text-xl">
                Delivering technology-driven experiences, platforms, and
                operational intelligence tailored to each sector&apos;s ambition
                — built with velocity, anchored in outcomes.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-primary text-[#000000] hover:text-white shadow-glow transition-transform duration-300 hover:scale-[1.02] hover:shadow-glow/80"
                >
                  <Link href={ROUTES.SERVICES}>
                    Explore Services
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-primary/40 text-foreground/80 hover:text-foreground hover:shadow-[0_15px_40px_rgba(248,23,60,0.18)]"
                >
                  <Link href={ROUTES.PORTFOLIO}>
                    View Case Studies
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={200}
              className="mt-14 grid gap-6 rounded-2xl border border-primary/10 bg-background/70 px-6 py-8 backdrop-blur-md md:grid-cols-3"
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl font-semibold tracking-tight text-primary">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-foreground/60">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-sm text-foreground/70">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </section>

        {/* Spotlights - Scroll stack */}
        <section className="relative bg-background md:py-24 py-6">
          <div className="container mx-auto px-6">
            {/* <ScrollReveal className="mx-auto mb-12 max-w-3xl text-center space-y-5">
              <h2 className="text-3xl font-semibold md:text-4xl">Scroll the stack</h2>
              <p className="text-foreground/70">
                As you scroll, each spotlight pins, scales, and layers into a cinematic stack so you can focus on one story at a time.
              </p>
            </ScrollReveal> */}

            <ScrollStack
              className="max-w-5xl mx-auto"
              itemDistance={60}
              itemStackDistance={16}
              itemScale={0.02}
              baseScale={0.9}
            >
              {transformationSpotlights.map((spotlight) => (
                <ScrollStackItem key={spotlight.title}>
                  <div className="scroll-stack-card-content">
                    <div>
                      <span className="scroll-stack-card-tag">
                        {spotlight.tag}
                      </span>
                      <div className="scroll-stack-card-title">
                        {spotlight.title}
                      </div>
                      <p className="scroll-stack-card-description">
                        {spotlight.description}
                      </p>
                      <div className="scroll-stack-card-outcomes">
                        {spotlight.outcomes.map((outcome) => (
                          <span
                            key={outcome}
                            className="scroll-stack-card-outcome-pill"
                          >
                            {outcome}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="scroll-stack-card-image-wrap">
                      <Image
                        height={1000}
                        width={1000}
                        src={spotlight.image}
                        alt={spotlight.title}
                        loading="lazy"
                      />
                      <div className="scroll-stack-card-image-gradient" />
                    </div>
                  </div>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden md:py-20 py-6">
          <div className="container relative mx-auto px-6">
            <ScrollReveal className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/90 via-rose-500 to-orange-400 px-10 py-16 text-white shadow-[0_25px_60px_-20px_rgba(248,23,60,0.55)]">
              <div className="absolute -left-32 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full bg-white/20 blur-3xl lg:block" />
              <div className="absolute -right-16 -top-16 hidden h-56 w-56 rounded-full bg-white/30 blur-2xl md:block" />
              <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em]">
                    Let&apos;s build the next
                  </span>
                  <div className="text-3xl font-semibold md:text-4xl lg:text-5xl">
                    Bring your next industry breakthrough to market faster.
                  </div>
                  <p className="text-white/80">
                    Co-create with product strategists, experience designers,
                    and platform engineers who understand your operating
                    reality. We align around outcomes, move with velocity, and
                    stay beside you through evolution.
                  </p>
                </div>
                <div className="flex flex-col gap-4 md:items-end">
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-foreground hover:bg-white/90 hover:shadow-[0_20px_40px_rgba(255,255,255,0.25)]"
                  >
                    <a href="mailto:contact@mindiii.com">
                      Start a conversation
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <p className="text-sm text-white/70 md:text-right">
                    Prefer to talk? Email us at{" "}
                    <a
                      href="mailto:contact@mindiii.com"
                      className="font-semibold text-white hover:underline"
                    >
                      contact@mindiii.com
                    </a>
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Industries;
