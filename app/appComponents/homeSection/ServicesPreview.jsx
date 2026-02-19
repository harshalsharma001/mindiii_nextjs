"use client";

import { Card } from "@/components/ui/card";
import MotionReveal from "../animated/MotionReveal";
import {
  Code,
  Cloud,
  Brain,
  Lock,
  Zap,
  Globe,
  Sparkles,
  DatabaseZap,
  BrainCircuit,
  QrCode,
  CodeXml,
  ArrowUpRight,
} from "lucide-react";

import Image from "next/image";
import { ROUTES } from "@/utils/constants";
import { useRouter } from "next/navigation";

const services = [
  {
    icon: DatabaseZap,
    title: "Data Engineering",
    description:
      "Build and manage scalable data pipelines that ensure reliable data flow and actionable business insights.",
    image:
      "https://images.unsplash.com/photo-1588600878108-578307a3cc9d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRhdGF8ZW58MHx8MHx8fDA%3D",
    link: ROUTES.DATA_ENGINEERING,
    slug: "data-engineering",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Intelligent systems that automate processes, reveal insights, and drive strategic decisions.",
    image:
      "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWl8ZW58MHx8MHx8fDA%3D",
    slug: "ai-machine-learning",
  },
  {
    icon: BrainCircuit,
    title: "Generative AI",
    description:
      "Create intelligent and advanced solutions using generative AI for automation and innovation.",
    image:
      "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2VuZXJhdGl2ZSUyMGFpfGVufDB8fDB8fHww",
    slug: "generative-ai",
  },
  {
    icon: QrCode,
    title: "Digital Engineering",
    description:
      "Transform all your business operations with modern and advanced digital technologies.",
    image:
      "https://images.unsplash.com/photo-1581091215367-9b6c00b3035a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGRpZ2l0YWwlMjBlbmdpbmVlcmluZ3xlbnwwfHwwfHx8MA%3D%3D",
    slug: "digital-transformation",
  },
  {
    icon: Code,
    title: "Custom Software Development",
    description:
      "Tailored software solutions engineered to align seamlessly with your unique business goals.",
    image: null,
    slug: "custom-software-development",
  },
  {
    icon: CodeXml,
    title: "Apps Development",
    description:
      "Develop high-performance web and mobile applications with great UX.",
    image: null,
    slug: "web-mobile-apps",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud Solutions",
    description:
      "Robust, scalable cloud infrastructure and seamless migration services for modern enterprises.",
    // image: "/assets/cloud-infrastructure.jpg",
    slug: "devops-cloud-solutions",
  },

  {
    icon: Lock,
    title: "Cyber Security",
    description:
      "Comprehensive end-to-end security solutions that safeguard your infrastructure, data, and applications from cyber threats.",

    // image:
    //   "https://images.unsplash.com/photo-1614064548237-096f735f344f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y3liZXIlMjBzZWN1cml0eXxlbnwwfHwwfHx8MA%3D%3D",
    slug: "cybersecurity",
  },
];

const ServicesPreview = () => {
  const router = useRouter();

  return (
    <section className="py-8 md:py-24 lg:py-32 relative overflow-hidden min-h-[600px] md:min-h-[700px]">
      <div className="container relative z-10 px-6 mx-auto">
        <MotionReveal effect="fade-down" duration={1.2}>
          <div className="text-center md:mb-20 mb-8 group" data-aos="fade-down">
            <div className="inline-block px-6 py-2.5 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <span className="text-primary font-semibold text-sm tracking-wide flex items-center gap-2">
                <Sparkles className="animate-spin-slow text-primary group-hover:animate-spin-fast" />
                Our Areas of Excellence
              </span>
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-primary bg-clip-text">
              Premium <span className="gradient-text">Services</span>
            </h2>
            <p className="text-foreground/60 text-xl max-w-3xl mx-auto font-medium group-hover:text-foreground/80 transition-colors">
              Enterprise-grade solutions powered by AI and cutting-edge
              technology.
            </p>
          </div>
        </MotionReveal>

        <MotionReveal
          effect="fade-up"
          delay={200}
          className="rounded-3xl bg-gradient-to-r from-primary/15 via-primary/5 to-sky-500/15 px-6 py-10 md:px-10 shadow-premium text-center md:text-left max-w-6xl mx-auto mb-10 hover:translate-y-2"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                Scale Your Team
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-primary">
                Staff Augmentation & Dedicated Teams
              </h2>
              <p className="mt-3 text-sm md:text-base text-foreground">
                Whether you need specific expertise to plug a gap or a fully
                managed dedicated team, we provide high-performing engineers who
                integrate seamlessly with your workflow and culture.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 md:items-end">
              <div
                id="contact"
                onClick={() => router.push(ROUTES.STAFFING)}
                className="btn-animated inline-flex items-center gap-2 rounded-full bg-primary-foreground/95 px-6 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/30 cursor-pointer"
              >
                Hire Dedicated Talent
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <p className="text-xs text-foreground/80">
                Vetted experts ready to onboard within 48 hours.
              </p>
            </div>
          </div>
        </MotionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            // Order: left, top, bottom, right respectively for the first four
            const effects = [
              "slide-left",
              "fade-down",
              "fade-up",
              "slide-right",
            ];
            const effect = effects[index % effects.length];
            const hideOnLg = index >= 4 ? " lg:hidden" : "";
            return (
              <MotionReveal
                key={index}
                delay={index * 220}
                effect={effect}
                duration={1.2}
              >
                <Card
                  // className={
                  //   "overflow-hidden hover:shadow-[0_0_60px_rgba(248,23,60,0.25)] hover:-translate-y-2 cursor-pointer bg-background/50 backdrop-blur-sm border-primary/20 group h-full transition-all duration-500" +
                  //   hideOnLg
                  // }
                  className={
                    "overflow-hidden hover:shadow-[0_0_60px_rgba(248,23,60,0.25)] hover:-translate-y-2 bg-background/50 backdrop-blur-sm border-primary/20 group h-full transition-all duration-500"
                  }
                >
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                  {service.image && (
                    <div className="image-zoom-hover h-48 reveal-fill">
                      <Image
                        src={service.image}
                        width={1000}
                        height={1000}
                        alt="Mindiii Logo"
                        className="object-cover h-full"
                      />
                    </div>
                  )}
                  <div className="md:p-8 p-4 relative z-10">
                    <div className="w-16 h-16 bg-gradient-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-glow transition-all duration-300 border border-primary/20">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-foreground/70 leading-relaxed group-hover:text-foreground transition-colors">
                      {service.description}
                    </p>
                    {(service.link || service.slug) && (
                      <div className="mt-8 opacity-100 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:pointer-events-auto">
                        <div
                          className="btn-animated inline-flex items-center gap-2 rounded-full border border-border/60 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-foreground/80 transition group-hover:border-primary group-hover:text-primary cursor-pointer"
                          onClick={() => {
                            if (service.link) {
                              router.push(service.link);
                            } else if (service.slug) {
                              router.push(`${ROUTES.SERVICES}/${service.slug}`);
                            }
                          }}
                        >
                          view
                          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
