"use client";

import MotionReveal from "../animated/MotionReveal";
import Image from "next/image";
import {
  ArrowRight,
  Database,
  GitBranch,
  Clock,
  ShieldCheck,
  Cloud,
  Sparkles,
  Workflow,
  Layers,
  BarChart3,
  LineChart,
  Gauge,
  Divide,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/utils/constants";

export default function DataEngineering() {
  const router = useRouter();

  const coreServices = [
    {
      title: "Data Ingestion & Integration",
      desc: "Real-time and batch ingestion from databases, SaaS apps, logs, and streaming sources into a single, trusted backbone.",
      icon: <Database className="h-6 w-6" />,
    },
    {
      title: "Modern Data Pipelines (ETL / ELT)",
      desc: "Cloud-native pipelines with orchestration, automated testing, and observability built in from day one.",
      icon: <GitBranch className="h-6 w-6" />,
    },
    {
      title: "Data Lakehouse & Warehousing",
      desc: "Design performant lakehouse and warehouse architectures optimized for analytics, BI, and AI workloads.",
      icon: <Layers className="h-6 w-6" />,
    },
    {
      title: "Data Quality, Lineage & Governance",
      desc: "Define standards, lineage, and controls so every downstream team can trust what they see on the dashboard.",
      icon: <ShieldCheck className="h-6 w-6" />,
    },
    {
      title: "Real-time Analytics & Streaming",
      desc: "Streaming pipelines that power fraud detection, personalization, and operational dashboards with sub-second latency.",
      icon: <Gauge className="h-6 w-6" />,
    },
    {
      title: "Analytics & AI Readiness",
      desc: "Model-ready, well-documented datasets that accelerate advanced analytics, ML and GenAI initiatives.",
      icon: <Sparkles className="h-6 w-6" />,
    },
  ];

  const engagementModels = [
    {
      title: "End‑to‑End Data Platform Build",
      desc: "From discovery and architecture to implementation and handover. Ideal when you are modernizing or building a new platform.",
      badge: "Greenfield / Re‑platform",
    },
    {
      title: "Co‑Engineering Squads",
      desc: "Specialist data engineers embedded with your teams to accelerate critical initiatives and uplift internal capability.",
      badge: "Augment your team",
    },
    {
      title: "Managed Data Engineering",
      desc: "We own SLAs, reliability, and continuous improvement of your data platform so your teams stay focused on outcomes.",
      badge: "Run & Evolve",
    },
  ];

  const capabilities = [
    {
      category: "Data Strategy & Advisory",
      items: [
        "Current-state assessment & roadmap",
        "Data platform reference architecture",
        "TCO & cloud migration planning",
        "Data governance frameworks & policies",
      ],
    },
    {
      category: "Engineering & Platform",
      items: [
        "Data lake / lakehouse implementation",
        "ETL / ELT pipelines & orchestration",
        "Streaming & event-driven architectures",
        "CI/CD for data (DataOps & MLOps)",
      ],
    },
    {
      category: "Operations & Assurance",
      items: [
        "Data quality & reconciliation",
        "Monitoring, lineage & observability",
        "Cost optimization & performance tuning",
        "24×7 support & incident management",
      ],
    },
  ];

  const outcomes = [
    {
      metric: "60%",
      label: "faster time‑to‑insight",
    },
    {
      metric: "40%",
      label: "reduction in data incidents",
    },
    {
      metric: "3×",
      label: "improvement in analytics adoption",
    },
  ];

  const tooling = [
    "Data lakes & warehouses",
    "Streaming & messaging",
    "Orchestration & scheduling",
    "Data quality & observability",
    "BI & analytics",
    "MLOps & AI platforms",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-accent/5 to-background text-foreground">
      {/* Ambient background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-64 w-64 rounded-full bg-primary/15 blur-3xl animate-float-slow" />
        <div className="absolute right-[-6rem] top-40 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl animate-float-slower" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-rose-400/5 blur-3xl animate-float" />
      </div>

      <div className="relative container mx-auto px-8 py-10 space-y-20">
        {/* HERO */}
        <MotionReveal
          effect="fade-up"
          className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center"
        >
          <div>
            <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-2 text-xs font-medium text-primary border border-primary/30 mt-10">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                <Cloud className="h-4 w-4" />
              </span>
              Enterprise ‑ grade Data Engineering Services
            </div>

            <h1 className="mt-6 text-4xl md:text-5xl font-bold leading-10">
              Modern <span className="gradient-text">data platforms</span>{" "}
              engineered for AI‑ready businesses.
            </h1>

            <p className="mt-4 max-w-2xl text-base md:text-lg text-foreground/75">
              We design, build, and run cloud‑scale data platforms that turn
              fragmented data into reliable, analytics‑ready assets. From
              ingestion and pipelines to governance and observability, our teams
              handle the complexity so you can move faster.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div
                onClick={() => router.push(ROUTES.CONTACT_US)}
                className="btn-animated inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/30 cursor-pointer"
              >
                Talk to a Data Architect
                <ArrowRight className="h-4 w-4" />
              </div>
              <div
                onClick={() => router.push(ROUTES.SERVICES)}
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-5 py-3 text-sm font-semibold text-foreground/80 hover:border-primary/70 hover:bg-card/90 transition cursor-pointer"
              >
                Explore Services
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-foreground/70">
              {outcomes.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl bg-card/70 px-4 py-3 shadow-sm hover-lift border border-border/20"
                >
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                    {item.metric}
                  </div>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="image-zoom-hover rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950/80 p-1 shadow-2xl shadow-primary/25">
              <div className="relative overflow-hidden rounded-3xl bg-slate-900/90">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/25 via-transparent to-sky-500/20 mix-blend-screen" />
                <div className="relative h-72 w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&auto=format&fit=crop&q=80"
                    alt="Modern data engineering team collaborating around visual dashboards"
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-6 left-4 right-4 flex flex-wrap gap-4 text-xs md:text-sm">
              <div className="flex-1 rounded-2xl bg-card/90 px-4 py-3 shadow-card backdrop-blur hover-lift">
                <div className="flex items-center gap-2 text-foreground/70">
                  <Workflow className="h-4 w-4 text-primary" />
                  <span className="font-medium">DataOps‑driven delivery</span>
                </div>
                <p className="mt-1 text-foreground/60">
                  Automated tests, CI/CD and observability baked into every
                  pipeline.
                </p>
              </div>
              <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-border/60 to-transparent" />
            </div>
          </div>
        </MotionReveal>

        {/* WHAT WE DO / CORE SERVICES */}
        <MotionReveal
          id="services"
          effect="fade-up"
          delay={80}
          className="space-y-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80">
                Services
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                Full‑spectrum data engineering services
              </h2>
              <p className="mt-3 max-w-2xl text-foreground/70">
                Inspired by leading data engineering practices, we combine
                proven frameworks with modern cloud tooling to deliver secure,
                scalable data platforms tailored to your business domain.
              </p>
            </div>

            <div className="flex gap-3 text-xs md:text-sm text-foreground/70">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span>Faster onboarding, weeks not months</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {coreServices.map((service, index) => (
              <MotionReveal
                key={service.title}
                effect="zoom"
                delay={100 + index * 60}
                once
              >
                <article className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg cursor-glow">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-sky-500/5" />
                  </div>
                  <div className="relative">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm">
                      {service.icon}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-foreground/70">
                      {service.desc}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </MotionReveal>

        {/* ENGAGEMENT MODELS / HOW WE WORK */}
        <MotionReveal
          effect="fade-up"
          delay={120}
          className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80">
              How we work
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
              Flexible engagement models aligned to your journey
            </h2>
            <p className="mt-3 max-w-2xl text-foreground/70">
              Whether you are starting with a proof‑of‑concept, re‑platforming
              legacy warehouses, or scaling a mature platform, we tailor the way
              we work to your team structure, governance model, and timelines.
            </p>

            <div className="mt-6 space-y-4">
              {engagementModels.map((model, index) => (
                <MotionReveal
                  key={model.title}
                  effect="slide-left"
                  delay={140 + index * 80}
                  once
                >
                  <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/90 p-5 shadow-sm hover-lift">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-sky-500/5 opacity-0 transition group-hover:opacity-100" />
                    <div className="relative">
                      <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground/80">
                        <Workflow className="h-3.5 w-3.5 text-primary" />
                        <span>{model.badge}</span>
                      </div>
                      <h3 className="mt-3 text-base md:text-lg font-semibold">
                        {model.title}
                      </h3>
                      <p className="mt-2 text-sm text-foreground/70">
                        {model.desc}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border/70 bg-card/90 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h3 className="text-base md:text-lg font-semibold">
                  Outcome‑driven delivery model
                </h3>
              </div>
              <p className="mt-3 text-sm text-foreground/70">
                Every engagement is anchored on measurable KPIs — from latency
                and freshness to adoption and cost. We define those upfront and
                iterate together.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Phased roadmaps that de‑risk complexity.
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Weekly demos and transparent delivery rituals.
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Built‑in documentation and knowledge transfer.
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-sm">
              <div className="relative h-40 w-full">
                <Image
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1400&auto=format&fit=crop&q=80"
                  alt="Cloud-scale data infrastructure with dashboards"
                  fill
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80">
                  Cloud & Platform Expertise
                </p>
                <p className="mt-2 text-sm text-foreground/75">
                  Experienced with leading public clouds and data stacks — we
                  adapt to your preferred tools while enforcing engineering best
                  practices.
                </p>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* CAPABILITIES MATRIX */}
        <MotionReveal effect="fade-up" delay={140} className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80">
                Capabilities
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                From advisory to always‑on operations
              </h2>
              <p className="mt-3 max-w-2xl text-foreground/70">
                We partner with you across the full lifecycle — defining
                strategy, engineering the platform, and operating it with the
                right guardrails so your data stays secure, compliant, and
                trustworthy.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {capabilities.map((cap, idx) => (
              <MotionReveal
                key={cap.category}
                effect="slide-right"
                delay={160 + idx * 80}
                once
              >
                <div className="h-full rounded-2xl border border-border/70 bg-card/90 p-6 shadow-sm hover-lift">
                  <h3 className="text-base md:text-lg font-semibold">
                    {cap.category}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            ))}
          </div>
        </MotionReveal>

        {/* TOOLING / DATA STACK OVERVIEW */}
        <MotionReveal
          effect="fade-up"
          delay={160}
          className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80">
              Data stack
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
              Opinionated, but vendor‑agnostic
            </h2>
            <p className="mt-3 max-w-2xl text-foreground/70">
              We bring blueprints for modern data stacks, but stay agnostic to
              any specific vendor. Our engineers are comfortable across major
              clouds and ecosystems, and design with portability and
              cost‑efficiency in mind.
            </p>

            <div className="mt-5 flex flex-wrap gap-3 text-xs md:text-sm">
              {tooling.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary px-3 py-1 text-foreground/80"
                >
                  <LineChart className="h-3.5 w-3.5 text-primary" />
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl border border-border/70 bg-card/95 p-6 shadow-lg shadow-primary/20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-sky-500/10 pointer-events-none" />
            <div className="relative space-y-4 text-sm text-foreground/80">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Database className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/60">
                    Blueprint
                  </p>
                  <p className="text-sm font-medium">
                    Data platform reference architecture
                  </p>
                </div>
              </div>
              <p>
                We tailor an opinionated reference architecture for your domain,
                including ingestion, storage, transformation, serving, and
                governance layers — documented and aligned with your security
                and compliance standards.
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* CTA */}
        <MotionReveal
          effect="fade-up"
          delay={200}
          className="rounded-3xl bg-gradient-to-r from-primary/15 via-primary/5 to-sky-500/15 px-6 py-10 md:px-10 shadow-premium text-center md:text-left"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Next step
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-primary">
                Ready to modernize your data engineering landscape?
              </h2>
              <p className="mt-3 text-sm md:text-base text-foreground">
                Share where you are in your journey and we&apos;ll respond with
                a tailored, no‑obligation roadmap for your data platform -
                including quick wins and longer‑term milestones.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 md:items-end">
              <div
                id="contact"
                onClick={() => router.push(ROUTES.CONTACT_US)}
                className="btn-animated inline-flex items-center gap-2 rounded-full bg-primary-foreground/95 px-6 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/30 cursor-pointer"
              >
                Book a consultation
                <ArrowRight className="h-4 w-4" />
              </div>
              <p className="text-xs text-foreground/80">
                Response within 1 business day. No generic proposals.
              </p>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
