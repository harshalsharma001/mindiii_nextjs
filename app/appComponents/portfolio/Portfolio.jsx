"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  ExternalLink,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { ROUTES } from "@/utils/constants";
import Link from "next/link";
import Image from "next/image";

const ElegantPortfolio = () => {
  const [visibleCount, setVisibleCount] = useState(9);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects = useMemo(
    () => [
      {
        id: 1,
        title: "Trainza",
        category: "Mobile App",
        description:
          "A web and mobile platform for a company that organizes physical activities like marathons, cycling, and running events. It supports event registrations, fitness club dashboards, activity tracking, and real-time insights for participants and organizers.",
        image:
          "/project/Trainza.png",
        tags: ["React.js", "Node.js", "Flutter"],
        gradient: "from-rose-400 to-pink-500",
        url: "https://club.trainza.co.za/dashboard",

      },
      {
        id: 2,
        title: "GLOCK",
        category: "Web Development",
        description:
          "A bike rental website built for a company that offers motorbikes on rent. Users can browse available bikes, check pricing, submit rental information, and book rides easily, powered by a fast frontend and secure backend booking system.",
        image:
          "/project/Glock.png",
        tags: ["React.js", "Node.js"],
        gradient: "from-coral-400 to-rose-500",
        url: "https://glockrd.com/",

      },
      {
        id: 3,
        title: "Ninety Six",
        category: "Web Development",
        description:
          "An AI-powered legal helper platform that assists traffic officers in generating structured challan testimonies for court submission. It automates document creation using intelligent AI processing to save time and reduce manual errors.",
        image:
          "/project/NinetySix.png",
        tags: ["Next.js", "Python"],
        gradient: "from-red-400 to-rose-500",
        url: "https://ninetysix.app/",

      },
      {
        id: 4,
        title: "Nobeep",
        category: "E-commerce",
        description:
          "A community-driven support platform connecting members of a specific community to help each other in finance, business, and education. It encourages collaboration, mentorship, opportunity sharing, and community ecosystem growth through a digital dashboard.",
        image:
          "/project/Nobeep.png",
        tags: ["Next.js", "Python"],
        gradient: "from-pink-400 to-red-500",
        url: "https://dev.nobeep.ca/en",

      },
      {
        id: 5,
        title: "In-Detail",
        category: "Mobile App",
        description:
          "A work and task tracking system designed for teams and businesses to monitor daily progress, manage tasks, maintain structured logs, and analyze productivity. It helps organizations streamline workflow and improve efficiency with clear progress visibility.",
        image:
          "/project/Indetail.png",
        tags: ["Next.js", "Python"],
        gradient: "from-rose-400 to-pink-600",
        url: "https://work.in-detail.com/",

      },
      {
        id: 6,
        title: "Reservision",
        category: "Web Development",
        description:
          "A complete travel and ride booking solution that enables pickup, drop, and ride customization based on user facility preferences. It helps optimize travel requirements by allowing users to select needed services and ride features for improved experience.",
        image:
          "/project/Reservision.png",
        tags: ["Angular", "Android (Java)", "PHP"],
        gradient: "from-red-400 to-pink-500",
        url: "https://reservision.org",

      },

      {
        id: 7,
        title: "City to City",
        category: "Web Development",
        description:
          "A scalable taxi and auto ride booking platform for web and mobile users. It supports quick ride bookings, trip detail management, and is powered by a real-time capable backend designed for fast and reliable transport service operations.",
        image:
          "/project/City2City.png",
        tags: ["React.js", "React Native", "Node.js"],
        gradient: "from-pink-500 to-rose-600",
        url: "https://city2city.co.uk",

      },
      {
        id: 8,
        title: "Dovies Fitness",
        category: "Mobile App",
        description:
          "Complete fitness companion with workout tracking, personalized nutrition plans, and 4K exercise video library.",
        image:
          "/project/dovies.png",
        tags: ["React Native", "Node.js", "MongoDB"],
        gradient: "from-rose-400 to-pink-500",
        url: "https://www.doviesfitness.com/",

      },
      {
        id: 9,
        title: "ConnektUs",
        category: "Web Development",
        description:
          "ConnektUs is an employment social media platform for the not-so-corporate. Our central goal is to move individuals to find joy in the working environment. Our foundation is intended to assist you with all your employment needs.",
        image:
          "/project/ConnektUs.png",
        tags: ["React", "TypeScript", "PostgreSQL"],
        gradient: "from-coral-400 to-rose-500",
        url: "https://www.connektus.com.au/",

      },
      {
        id: 10,
        title: "Hobort Shipping",
        category: "Web Development",
        description:
          "Hobort Shipping - Feel A new amazing shipping experience With US Hobort Shipping services was Founded in 2018 and is headquartered in Accra, Ghana With access to an integrated global network of road, rail, and sea transport resources.",
        image:
          "/project/HobortShipping.png",
        tags: ["Vue.js", "Laravel", "MySQL"],
        gradient: "from-red-400 to-rose-500",
        url: "https://hobortshipping.com/",

      },
      {
        id: 11,
        title: "ParkSwap",
        category: "Mobile App",
        description:
          "Transforming Parking experience through Digitalization ParkSwap, the best platform to find. ParkSwap allows drivers to send and recieve gifts for providing information on their on-street parking spots.",
        image:
          "/project/parkswap.png",
        tags: ["React Native", "Firebase"],
        gradient: "from-red-400 to-rose-600",
        url: "https://parkswap.com/",

      },
      {
        id: 12,
        title: "Furly",
        category: "Mobile App",
        description:
          "Community focused mobile app with social features and group activities.",
        image:
          "/project/Furly.png",
        tags: ["Flutter", "Node.js"],
        gradient: "from-pink-400 to-rose-500",
        url: "https://getfurly.com/",

      },
      {
        id: 13,
        title: "Greystate",
        category: "Web Development",
        description:
          "Greystate Inc. is a specialty IPM provider located in the heart of Northern California, focusing its attention specifically toward the food industry.",
        image:
          "/project/GreyState.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://www.greystateinc.com/",

      },
       {
        id: 14,
        title: "Africa Print",
        category: "Web Development",
        description:
          "Arica Print provides the latest news, insights and trends for the commercial print, digital label and short run digital packaging industries in Southern Africa.",
        image:
          "/project/AfricaPrint.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://hub.africaprint.com/",

      },
       {
        id: 15,
        title: "RCCG Canada",
        category: "Web Development",
        description:
          "Data-driven municipal platform for city management and citizen services.",
        image:
          "/project/RccgCanada.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://cpad.rccgcanada.net/",

      },
       {
        id: 16,
        title: "Kayod",
        category: "Web Development",
        description:
          "Kayod merges eco-friendly logistics and dynamic communication, making deliveries smarter, more affordable, and turning city streets into digital stages for brands.",
        image:
          "/project/Kayod.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://kayodtechnologies.com/",

      },
       {
        id: 17,
        title: "3Fitstyle",
        category: "Web Development",
        description:
          "The 3fitstyle app, your trusty fitness companion, whether you prefer sweating it out at home or hitting the gym. This app is incredibly easy to use and comes with friendly personal trainers who are here to ensure you reach your fitness goals..",
        image:
          "/project/3Fitstyle.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://www.3fitstyle.com/",

      },
       {
        id: 18,
        title: "Frontier",
        category: "Web Development",
        description:
          "Data-driven municipal platform for city management and citizen services.",
        image:
          "/project/Frontier.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://frontierrealtysolutions.com",

      },
       {
        id: 19,
        title: "MercadobaUSA",
        category: "Web Development",
        description:
          "Data-driven municipal platform for city management and citizen services.",
        image:
          "/project/Mercadoba.png",
        tags: ["Next.js", "Node.js", "Android (Java)"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://www.mercadobausa.com/us",

      },
       {
        id: 20,
        title: "JaneROTHE",
        category: "Web Development",
        description:
          "At Jane Rothe Real Estate Marketing, we empower real estate agents with tools and strategies to build lasting client relationships. We help agents foster trust and loyalty in their communities, focusing on long-term connections that drive referrals and repeat business rather than one-time transactions.",
        image:
          "/project/JaneRothe.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://www.janerothe.io/",

      },
       {
        id: 21,
        title: "SceneKey",
        category: "Web Development",
        description:
          "SK Intelligence is here to provide fun and entertaining adventures to life. Whether its Lounging with friends, Traveling with new buddies or listening to your favorite Ear bug, SK is here for you.",
        image:
          "/project/SceneKey.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://scenekey.com/",

      },
       {
        id: 22,
        title: "Phista",
        category: "Web Development",
        description:
          "Make confident parking decisions with our app, offering real-time solutions for all your parking needs.",
        image:
          "/project/Phista.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://phista.ca/",

      },
        {
        id: 23,
        title: "Agrinvest",
        category: "Web Development",
        description:
          "AGRINVEST APP - the handy app that helps you track your animals and crops and keep an easy overlook of the movements, costs and treatments related. Enjoy being in control of the events related to your Agribusiness through this app. ",
        image:
          "/project/Agrinvest.png",
        tags: ["React", "PostgreSQL"],
        gradient: "from-rose-500 to-pink-600",
        url: "https://agrinvest.online/",

      },
    ],
    []
  );

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-coral-50 text-slate-900 min-h-screen">
      <style>{`
        .coral-50 { background-color: #fff5f3; }
        .from-coral-50 { --tw-gradient-from: #fff5f3; }
        .to-coral-50 { --tw-gradient-to: #fff5f3; }
        .from-coral-400 { --tw-gradient-from: #ff8a80; }
        .to-coral-400 { --tw-gradient-to: #ff8a80; }
        
        /* Optimize animations with will-change */
        .optimized-float {
          will-change: transform;
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        
        /* Use transform instead of blur for better performance */
        .static-blur {
          filter: blur(80px);
          transform: translateZ(0); /* Force GPU acceleration */
        }

        /* Hero Typewriter Animation */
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
      `}</style>

      {/* Hero Section - OPTIMIZED */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Simplified background - removed heavy blur */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-rose-100/40 via-pink-50/30 to-white/20" />

        {/* Static blobs - use CSS instead of multiple overlapping elements */}
        <div className="absolute top-10 right-[-5%] w-[360px] h-[360px] bg-rose-300/15 rounded-full static-blur optimized-float" />
        <div
          className="absolute bottom-10 left-[-10%] w-[420px] h-[420px] bg-red-200/15 rounded-full static-blur"
          style={{ animationDelay: "-3s", animationDuration: "7s" }}
        />

        <div className="relative z-10 text-center max-w-6xl mx-auto">
          {/* Badge - removed backdrop-blur */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/80 border border-rose-300/40 rounded-full shadow-lg mb-10"
          >
            <Sparkles className="w-4 h-4 text-rose-600" />
            <span className="text-sm font-semibold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Premium Digital Solutions
            </span>
          </motion.div>

          {/* Title with Writing Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight mt-12 text-center">
              {(() => {
                const heroTopText = "MINDIII ";
                const heroBottomText = "Portfolio";

                const renderHeroLine = (
                  text,
                  extraClasses = "",
                  delayOffset = 0,
                  charStyle = {}
                ) => (
                  <span
                    className={`inline-block hero-typewriter-line ${extraClasses}`}
                  >
                    {text.split("").map((char, index) => (
                      <span
                        key={`${text}-${index}`}
                        className={`hero-typewriter${char === " " ? " hero-typewriter-space" : ""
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
                  <div className="flex flex-col sm:flex-row sm:justify-center sm:gap-x-2 md:gap-x-2">
                    {renderHeroLine(heroTopText, "text-slate-900")}

                    {renderHeroLine(
                      heroBottomText,
                      "bg-gradient-to-r from-rose-600 via-pink-500 to-red-500 bg-clip-text text-transparent drop-shadow-xl",
                      heroTopText.length * 0.035,
                      {
                        backgroundImage:
                          "linear-gradient(to right, #e11d48, #ec4899, #ef4444)",
                        WebkitBackgroundClip: "text",
                        color: "transparent",
                      }
                    )}
                  </div>
                );
              })()}
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl md:text-2xl text-slate-600 mb-14 max-w-4xl mx-auto leading-relaxed font-light"
          >
            MINDIII Systems Pvt Ltd is highly specialized for all kinds of
            responsive website development with all latest techs. As well as we
            keep the huge specialization in mobile apps based on Native and
            hybrid mobile applications Like React Native, Flutter etc for the
            iOS and Android operating systems.
          </motion.p>

          {/* Tech Chips - simplified animation */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            {[
              "React Native",
              "Flutter",
              "iOS & Android",
              "Web Development",
            ].map((tech) => (
              <span
                key={tech}
                className="px-6 py-3 rounded-full bg-white/90 border border-rose-300/40 text-sm font-medium shadow-md hover:border-rose-400 hover:scale-105 transition-transform duration-200"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            <a
              href="#projects"
              className="px-10 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold text-lg shadow-xl hover:shadow-rose-400/40 flex items-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              Explore Projects <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="#contact"
              className="px-10 py-4 rounded-full bg-white/90 border-2 border-rose-300/50 text-slate-800 font-semibold text-lg shadow-lg flex items-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              <Mail className="w-5 h-5 text-rose-500" /> Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      {/* Projects Section - OPTIMIZED */}
      <section id="projects" className="relative py-32 px-6 bg-white">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white border border-rose-200/60 mb-6 shadow-md">
              <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-rose-600">
                Our Work
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-black mb-6 text-center overflow-visible">
              <span className="flex flex-col sm:flex-row sm:justify-center sm:gap-x-4">
                <span className="text-slate-800">Featured</span>
                <span
                  className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent inline-block"
                  style={{ paddingBottom: "0.15em" }}
                >
                  Projects
                </span>
              </span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
              Discover our portfolio of innovative solutions crafted with
              passion and precision
            </p>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {projects.slice(0, visibleCount).map((project, i) => {
              const isAlreadyVisible = i < visibleCount - visibleCount; // items already shown before clicking Load More

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.6,
                    delay: isAlreadyVisible ? i * 0.15 : 0, // no delay for newly loaded items
                  }}
                  className="relative group h-full"
                >
                  {/* Card */}
                  <div className="relative group h-full">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-gray-200/10 via-gray-200/20 to-gray-200/10 blur-3xl -z-10" />

                    <div className="relative bg-white border border-rose-200 rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl hover:-translate-y-3 transition-all duration-500 h-full flex flex-col">
                      {/* Image */}
                      <div className="relative overflow-hidden h-64">
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={1000}
                          height={1000}
                          loading="lazy"
                          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      {/* Content */}
                      <div className="p-7 flex flex-col flex-grow">
                        <h3 className="text-2xl font-extrabold text-slate-900 mb-3 group-hover:text-rose-600 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-slate-600 text-base leading-relaxed mb-5 flex-grow font-light">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200/60 text-rose-700 text-xs font-semibold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* View Button */}
                      {project.url && (
                        <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg hover:scale-110 transition-transform"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Load More */}
          {visibleCount < projects.length && (
            <div className="flex justify-center mt-16">
              <button
                onClick={loadMore}
                className="px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full shadow-xl hover:scale-105 transition-transform"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section - OPTIMIZED */}
      <section id="contact" className="relative py-24 px-6 overflow-hidden">
        {/* Soft Background */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-rose-100/30 via-white to-pink-50"></div>

        {/* Floating blur lights */}
        <div className="absolute top-16 left-12 w-48 h-48 bg-rose-400/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 right-16 w-52 h-52 bg-pink-300/25 rounded-full blur-[90px] animate-float-slower"></div>

        <div className="max-w-4xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main Container with Background Image */}
            <div className="relative bg-white/70 backdrop-blur-2xl border border-white/80 rounded-[35px] overflow-hidden shadow-xl">
              {/* Background Image with Heavy Blur */}
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1200&q=80"
                  alt="background"
                  className="w-full h-full object-cover scale-110 blur-3xl"
                />

                {/* Darker overlay for better text contrast */}
                <div className="absolute inset-0 border border-primary/30 bg-gradient-to-br from-primary/90 via-rose-500 to-orange-400 px-10 py-16 text-white shadow-[0_25px_60px_-20px_rgba(248,23,60,0.55)]"></div>

                {/* Extra backdrop blur */}
                <div className="absolute inset-0 backdrop-blur-md"></div>
              </div>

              {/* Subtle gradient corners on top */}
              <div className="absolute -top-6 -right-6 w-40 h-40 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-3xl z-[1]"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-white/20 to-transparent rounded-full blur-3xl z-[1]"></div>

              {/* Content */}
              <div className="relative z-10 text-center p-14">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.8 }}
                  className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/25 backdrop-blur-xl border border-white/40 flex items-center justify-center shadow-lg"
                >
                  <TrendingUp className="w-8 h-8 text-white" />
                </motion.div>

                {/* Title - White with shadow */}
                <h2 className="text-3xl md:text-4xl font-black mb-4 text-white drop-shadow-lg">
                  Ready to Start Your Next Project?
                </h2>

                {/* Subtext - White with opacity */}
                <p className="text-lg text-white/95 mb-10 leading-relaxed max-w-xl mx-auto font-light drop-shadow">
                  Let's collaborate and build something powerful with creativity
                  and modern tech.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href={ROUTES.CONTACT_US}>
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 rounded-full bg-white text-rose-600 font-bold flex items-center gap-2 text-base shadow-lg hover:shadow-2xl transition-all"
                    >
                      Start Your Project <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </Link>

                  <Link href={ROUTES.SERVICES}>
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 rounded-full bg-white/15 backdrop-blur-xl border-2 border-white/40 font-bold text-white text-base shadow-lg hover:bg-white/25 transition-all"
                    >
                      View All Services
                    </motion.button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ElegantPortfolio;
