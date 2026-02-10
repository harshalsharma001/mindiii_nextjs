"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import MotionReveal from "../animated/MotionReveal";
import { IoArrowDownCircleOutline } from "react-icons/io5";
import { ROUTES } from "@/utils/constants";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { TECH_RECORDS } from "@/utils/constants";

const AnimatedCounter = ({ target, label, suffix }) => {
  const [count, setCount] = React.useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  React.useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-foreground/70 text-sm md:text-base">{label}</div>
    </motion.div>
  );
};

const heroBg =
  "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000";

const whatWeCanDo = [
  {
    title: "Web & Mobile Development",
    desc: "End-to-end development of fast, secure, and scalable web and mobile applications designed to deliver exceptional performance and seamless user experiences across all devices.",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  },
  {
    title: "Cloud & Infrastructure",
    desc: "Modernize your infrastructure with secure cloud migration, cost-optimized hosting, automated deployment pipelines, and high-availability architecture engineered for enterprise-level reliability.",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  },
  {
    title: "AI & Machine Learning",
    desc: "Empower your business with intelligent AI-driven automation, predictive analytics, custom ML models, and smart workflows that enhance efficiency, accuracy, and strategic decision-making.",
    img: "https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "UI/UX Design",
    desc: "Human-centered design focused on usability, aesthetics, and emotional engagement — creating digital products that are visually stunning, intuitive to navigate, and delightful to experience.",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  },
  {
    title: "Data Analytics",
    desc: "Unlock the power of data through advanced analytics, visual dashboards, and deep insights that reveal opportunities, optimize operations, and fuel smarter strategic decisions.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  },
  {
    title: "Business Consulting",
    desc: "Transform your organization with expert consulting focused on digital innovation, workflow optimization, market strategy, and scalable growth tailored to your unique business needs.",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  },
];

const AboutUsPage = () => {
  const router = useRouter();
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { once: false });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 80]);

  return (
    <div className="min-h-screen text-foreground bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18)_0%,transparent_60%)]">
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center"
      >
        <div className="absolute inset-0 flex">
          <motion.div className="w-full relative h-full overflow-hidden">
            <motion.img
              style={{ y }}
              src={heroBg}
              alt="hero"
              className="absolute inset-0 w-full h-full object-cover filter blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-accent/10 to-transparent mix-blend-overlay" />
          </motion.div>
        </div>
        <div className="container mx-auto px-6 relative z-20">
          <div className="flex flex-col lg:w-1/2 justify-center items-center text-center mx-auto">
            <div className="py-24 lg:py-32">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="w-full max-w-2xl lg:ml-12"
              >
                <div className="bg-black/80 rounded-2xl p-8 opacity-80">
                  <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center text-white">
                    ABOUT <span className="gradient-text">MINDIII</span>
                  </h1>
                  <p className="text-white text-base md:text-lg leading-relaxed">
                    MINDIII is an AI-powered custom software design and
                    development company, delivering innovative, scalable, and
                    future-ready digital solutions. We lead as a top web and app
                    development partner, trusted for building intelligent,
                    high-performance products tailored to every client’s needs.
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div
              animate={{
                y: [0, -2, 2, -2, 2, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              onClick={() => {
                const nextSection = document.getElementById("next-section");
                nextSection?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <IoArrowDownCircleOutline className="w-6 h-6 text-black/60 cursor-pointer" />
            </motion.div>

            {/* Animated Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 bg-white/5  backdrop-blurs rounded-2xl p-8 border border-white/10"
            >
              <AnimatedCounter
                target={TECH_RECORDS.TEAM_SIZE}
                label="Team Members"
                suffix="+"
              />
              <AnimatedCounter
                target={10}
                label="Year in the Market"
                suffix="+"
              />
              <AnimatedCounter
                target={92}
                label="Satisfaction Rate"
                suffix="%"
              />
              <AnimatedCounter
                target={100}
                label="Expertise in Work"
                suffix="%"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* OUR HISTORY & OVERVIEW */}
      <section className="md:py-24 py-12" id="next-section">
        <div className="container mx-auto px-6">
          <MotionReveal effect="fade-down">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Our <span className="gradient-text">History & Overview</span>
            </h2>
          </MotionReveal>
          <p className="text-foreground/70 max-w-3xl mx-auto text-center md:mb-16 mb-6">
            Founded with a vision to bridge the gap between technology and
            business excellence, MINDIII has grown into a trusted partner for
            digital transformation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1515444744559-7be63e1600de?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="our history"
                className="rounded-2xl shadow-xl w-full hover:scale-105 transition duration-700"
                height={1000}
                width={1000}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <div className="group">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary">
                  Our Journey
                </h3>
                <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/100">
                  Since our inception, we've partnered with startups, SMEs, and
                  enterprises to deliver cutting-edge technology solutions that
                  create tangible business impact.
                </p>
              </div>
              <div className="group">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary">
                  Our Mission
                </h3>
                <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/100">
                  To empower businesses through innovative, scalable, and
                  customer-centric technology solutions that drive growth and
                  create lasting value.
                </p>
              </div>
              <div className="group">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary">
                  Our Vision
                </h3>
                <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/100">
                  To be a global leader in digital transformation, enabling
                  businesses to thrive in an increasingly digital world.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHAT WE CAN DO */}
      <section className="md:py-24 py-12">
        <div className="container mx-auto px-6">
          <MotionReveal effect="fade-down">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              What We <span className="gradient-text">Can Do</span>
            </h2>
          </MotionReveal>
          <p className="text-foreground/70 max-w-3xl mx-auto text-center md:mb-16 mb-4">
            MINDIII is a leading AI-powered IT services company delivering
            advanced, scalable, and cost-effective digital solutions. We
            leverage modern technology practices to provide high-quality,
            affordable, and future-ready IT services for every business.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whatWeCanDo.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group overflow-hidden rounded-2xl bg-gradient-to-br from-white/6 to-white/3 border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-primary"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    height={1000}
                    width={1000}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="text-foreground/70 text-sm">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="md:py-24 py-12">
        <div className="container mx-auto px-6">
          <MotionReveal effect="fade-down">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Why <span className="gradient-text">Choose Us</span>
            </h2>
          </MotionReveal>

          <p className="text-foreground/70 max-w-3xl mx-auto text-center md:mb-16 mb-6">
            Established in 2015, MINDIII Systems Pvt. Ltd. is a global
            AI-powered software product and IT services company with
            international offices in Canada, the UK, Australia, and Europe. Our
            development center in Indore, India’s cleanest city, delivers
            world-class, innovative, and future-ready digital solutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              {[
                {
                  title: "Proven Expertise",
                  desc: "Years of industry experience across diverse sectors and technologies.",
                },
                {
                  title: "Agile Methodology",
                  desc: "Flexible, iterative approach ensuring timely and quality delivery.",
                },
                {
                  title: "24/7 Support",
                  desc: "Dedicated support team available round-the-clock for your needs.",
                },
                {
                  title: "Scalable Solutions",
                  desc: "Future-proof solutions that grow with your business.",
                },
              ].map((reason, idx) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-lg border border-primary/20 hover:border-primary group"
                >
                  <div className="font-bold mb-2 text-primary">
                    {reason.title}
                  </div>
                  <p className="text-foreground/70 text-sm group-hover:text-foreground/100">
                    {reason.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000"
                alt="why choose us"
                className="rounded-2xl shadow-xl w-full hover:scale-105 transition duration-700"
                height={1000}
                width={1000}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* BUSINESS DEVELOPMENT & INTERNATIONAL SALES */}
      <section className="md:py-24 py-12">
        <div className="container mx-auto px-6">
          <MotionReveal effect="fade-down">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Business Development &{" "}
              <span className="gradient-text">International Sales</span>
            </h2>
          </MotionReveal>
          <p className="text-foreground/70 max-w-3xl mx-auto text-center md:mb-16 mb-4">
            Expanding our global reach with a dedicated team focused on
            strategic partnerships and market expansion.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="business development"
                className="rounded-2xl shadow-xl w-full hover:scale-y-105 transition duration-500"
                height={1000}
                width={1000}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <div className="group">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary">
                  Global Partnerships
                </h3>
                <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/90">
                  We collaborate with leading organizations worldwide to deliver
                  localized, scalable solutions tailored to regional markets.
                </p>
              </div>
              <div className="group">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary">
                  Market Expansion
                </h3>
                <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/90">
                  Our strategic approach to market entry and expansion ensures
                  sustainable growth and long-term success in new territories.
                </p>
              </div>
              <div className="group">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary">
                  Strategic Consulting
                </h3>
                <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/90">
                  Expert guidance on international business strategies,
                  regulatory compliance, and market opportunities.
                </p>
              </div>
              <motion.button
                animate={{
                  scale: [1, 1.04, 1], // smooth inhale → exhale
                }}
                transition={{
                  duration: 2.2, // slower = smoother
                  repeat: Infinity,
                  ease: "easeInOut", // soft, natural curve
                }}
                className="bg-gradient-to-r from-primary to-accent text-white rounded-full px-8 py-3 font-semibold mt-4"
                onClick={() => router.push(ROUTES.CONTACT_US)}
              >
                Let's Connect
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
