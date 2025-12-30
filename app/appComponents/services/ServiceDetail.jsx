"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import MotionReveal from "../animated/MotionReveal";
import { ArrowRight, ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { ROUTES } from "@/utils/constants";

export default function ServiceDetail({ service }) {
  const router = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!service) {
    return null;
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-background via-accent/5 to-background text-foreground overflow-hidden">
      {/* Ambient background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-64 w-64 rounded-full bg-primary/15 blur-3xl animate-float-slow" />
        <div className="absolute right-[-6rem] top-40 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl animate-float-slower" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-rose-400/5 blur-3xl animate-float" />
      </div>

      <div className="relative container mx-auto px-6 md:px-8 py-10 space-y-8">
        {/* Back Button */}
        {/* <MotionReveal effect="fade-up" delay={0}>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-primary transition-colors group"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            Back to Services
          </button>
        </MotionReveal> */}

        {/* Hero Section with Image */}
        <MotionReveal
          effect="fade-up"
          delay={50}
          className="space-y-1 md:mt-10 mt-5"
        >
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent z-10" />
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-sky-500/10 z-0" />

            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20">
              <MotionReveal effect="fade-up" delay={100}>
                <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-2 text-xs font-medium text-primary border border-primary/30 mb-4">
                  <Sparkles className="h-4 w-4 animate-spin-slow" />
                  Premium Service
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="gradient-text">{service.title}</span>
                </h1>
              </MotionReveal>
            </div>
          </div>
        </MotionReveal>

        {/* Overview Section */}
        <MotionReveal effect="fade-up" delay={100} className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/80">
              Overview
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed max-w-4xl mx-auto text-center">
            {service.overview}
          </p>
        </MotionReveal>

        {/* What We Provide Section */}
        <MotionReveal effect="fade-up" delay={150} className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              What We <span className="gradient-text">Provide</span>
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {service.whatWeProvide.map((item, index) => (
              <MotionReveal
                key={index}
                effect="zoom"
                delay={200 + index * 50}
                once
              >
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-sky-500/5" />
                  </div>
                  <div className="relative flex items-start gap-4">
                    <div className="flex-shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm group-hover:scale-110 transition-transform">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <p className="text-foreground/90 font-medium leading-relaxed">
                      {item}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </MotionReveal>

        {/* Use Cases Section */}
        {service.useCases && service.useCases.length > 0 && (
          <MotionReveal effect="fade-up" delay={200} className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">
                Use <span className="gradient-text">Cases</span>
              </h2>
              <p className="text-foreground/70 max-w-2xl mx-auto">
                Real-world applications where our solutions drive value
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {service.useCases.map((useCase, index) => (
                <MotionReveal
                  key={index}
                  effect={index % 2 === 0 ? "slide-left" : "slide-right"}
                  delay={250 + index * 80}
                  once
                >
                  <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/90 p-6 shadow-sm hover-lift group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex items-center gap-4">
                      <div className="flex-shrink-0 h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {useCase}
                      </h3>
                    </div>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </MotionReveal>
        )}

        {/* CTA Section */}
        <MotionReveal
          effect="fade-up"
          delay={300}
          className="rounded-3xl bg-gradient-to-r from-primary/15 via-primary/5 to-sky-500/15 px-6 py-10 md:px-10 shadow-premium"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl text-center md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Get Started
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-primary">
                Ready to transform your business with {service.title}?
              </h2>
              <p className="mt-3 text-sm md:text-base text-foreground">
                Let&apos;s discuss how our solutions can drive value for your
                organization. Get in touch for a personalized consultation.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 md:items-end">
              <button
                onClick={() => router.push(ROUTES.CONTACT_US)}
                className="btn-animated inline-flex items-center gap-2 rounded-full bg-primary-foreground/95 px-6 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/30 cursor-pointer hover:scale-105 transition-transform"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-foreground/80">
                Response within 1 business day
              </p>
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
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
          50% {
            transform: translateY(-30px) translateX(10px);
          }
        }
        @keyframes float-slower {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-40px) translateX(-15px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-slower {
          animation: float-slower 10s ease-in-out infinite;
        }
        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
