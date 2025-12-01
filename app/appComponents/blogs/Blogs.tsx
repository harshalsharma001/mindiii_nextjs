"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import MotionReveal from "../animated/MotionReveal";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const editorialHighlights = [
  {
    title: "The Future of Robotics: How Robots Will Transform Our Lives",
    excerpt:
      "Robotics blends design, engineering, and automation to extend human capability. Discover where autonomous collaborators will deliver the next leaps in productivity, safety, and experience.",
    category: "Robotics",
    tone: "Deep dive",
    image:
      "https://www.mindiii.com/wp-content/uploads/2024/04/About_6_image.png",
  },
  {
    title: "How AI and Automation Are Changing the Nature of Work",
    excerpt:
      "As intelligent platforms accelerate workflows, teams must realign around high-impact creativity, strategic decision-making, and cross-functional collaboration. Here's how leaders can orchestrate the shift.",
    category: "Future of Work",
    tone: "Perspective",
    image: "/assets/cloud-infrastructure.jpg",
  },
  {
    title: "What You Need to Know About Business Process Optimization",
    excerpt:
      "Streamlining approvals, automating handoffs, and extracting data insights are at the heart of operational resilience. Learn the playbook behind modern business process optimization.",
    category: "Process Design",
    tone: "Guide",
    image:
      "https://www.mindiii.com/wp-content/themes/mindiiitheme/assets/about_image/why_choose_image3.png",
  },

  {
    title:
      "Cybersecurity in 2025: New Threats and Modern Protection Strategies",
    excerpt:
      "From AI-powered attacks to zero-trust adoption, cybersecurity is evolving fast. Explore how businesses can stay protected with smarter defenses and proactive threat intelligence.",
    category: "Cybersecurity",
    tone: "Insight",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
  },
  {
    title:
      "Cloud-Native Architecture: Why Enterprises Are Moving Beyond Traditional IT",
    excerpt:
      "Cloud-native systems deliver resilience, scalability, and faster development cycles. Here’s how companies are modernizing with microservices, Kubernetes, and serverless computing.",
    category: "Cloud Computing",
    tone: "Tech Analysis",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  },
  {
    title: "Mobile App Development Trends Shaping 2025",
    excerpt:
      "With AI-integrated interfaces, on-device processing, and cross-platform evolution, mobile experiences are transforming. Learn what technologies will define the next-gen apps.",
    category: "Mobile Development",
    tone: "Trend Report",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
  },
];

const Blogs = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <main className="relative z-10">
        <section className="relative py-25">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(248,23,60,0.08)_0%,transparent_55%)]" />
          <div className="container relative mx-auto px-6">
            <MotionReveal
              effect="fade-up"
              className="mx-auto max-w-3xl text-center"
            >
              <Badge className="mx-auto mb-6 flex items-center gap-2 bg-primary/10 text-primary hover:bg-unset mt-6">
                <Sparkles className="h-10 w-6 animate-spin-slow" />
                Emerging Perspectives
              </Badge>
              <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl !leading-tight">
                The <span className="gradient-text mb-4">Insight Hub</span> for
                Innovation Leaders
              </h1>
              <p className="mt-4 text-lg text-foreground/70">
                A curated stream of stories, frameworks, and playbooks that
                translate cutting-edge technology into business value. Stay
                ahead with research-backed commentary and real-world delivery
                lessons from the MINDIII team.
              </p>
            </MotionReveal>

            <div className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-3 mb-8">
              {editorialHighlights.map((story, index) => (
                <MotionReveal
                  key={story.title}
                  effect="fade-up"
                  delay={index * 100}
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card/80 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.55)] transition duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_40px_90px_-45px_rgba(248,23,60,0.25)]">
                    <div className="image-zoom-hover relative h-56 w-full overflow-hidden">
                      <Image
                        width={1000}
                        height={1000}
                        src={story.image}
                        alt={story.title}
                        className="h-full w-full object-cover transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-accent/60 via-transparent to-transparent opacity-80 transition group-hover:opacity-60" />
                    </div>
                    <div className="flex flex-1 flex-col p-8">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-foreground/50">
                        <span>{story.category}</span>
                        <span>{story.tone}</span>
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold leading-snug">
                        {story.title}
                      </h3>
                      <p className="mt-4 flex-1 text-sm text-foreground/70">
                        {story.excerpt}
                      </p>
                      <button className="btn-animated mt-8 inline-flex items-center gap-2 self-start rounded-full border border-border/60 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-foreground/80 transition group-hover:border-primary group-hover:text-primary">
                        Explore Insight
                        <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                      </button>
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Blogs;
