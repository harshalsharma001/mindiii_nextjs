"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

import {
  Cloud,
  Search,
  ShoppingCart,
  Smartphone,
  Server,
  Code2,
  Database,
  GitBranch,
  ShieldCheck,
  Globe2,
  Cpu,
  AppWindow,
  Boxes,
  Terminal,
  FileCode,
  KeyRound,
} from "lucide-react";
import Image from "next/image";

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

// Premium Card Component
type RevealDirection = "up" | "down" | "left" | "right";

type PremiumCardProps = {
  title: string;
  description: string;
  icon: string;
  delay?: number;
  direction?: RevealDirection;
  service?: any;
};

const PremiumCard = ({
  title,
  description,
  icon,
  delay = 0,
  direction = "up",
  service
}: PremiumCardProps) => {
  const { cardRef, handleEnter, handleLeave } = useAdjacentGlow();
  return (
    <RevealOnView direction={direction} delay={delay}>
      <motion.div
        ref={cardRef}
        onHoverStart={handleEnter}
        onHoverEnd={handleLeave}
        whileHover={{ y: -18, rotateY: 5 }}
        transition={{ type: "spring", stiffness: 210, damping: 22 }}
        className="relative group card-shell flex h-full flex-col gap-5 overflow-hidden rounded-[28px] border border-white/40 bg-white p-8 shadow-lg "
      >
        {/* Icon container */}
        <motion.div
          whileHover={{ scale: 1.15, rotate: 6 }}
          className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-red-200 bg-gradient-to-br from-white via-red-50 to-red-100 shadow-inner shadow-red-200/40"
        >
          <div className="absolute inset-0 rounded-2xl blur-xl bg-gradient-to-br from-red-100/60 to-transparent opacity-70" />

          <div className="relative overflow-hidden h-full">
            <Image
              src={icon}
              alt={title}
              height={1000}
              width={1000}
              className="relative w-full h-full p-2 object-contain"
            />
          </div>
        </motion.div>

        <h3 className="relative text-xl font-bold text-slate-900 mb-3 group-hover:text-red-600 transition-colors">
          {title}
        </h3>

        <p className="relative text-sm text-slate-600 leading-relaxed">
          {description}
        </p>

        {service?.coreExpertise && (
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-slate-900 mb-1">
              Core Expertise:
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {service.coreExpertise}
            </p>
          </div>
        )}

        {/* Industry Experience */}
        {service?.industryExperience && (
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-slate-900 mb-1">
              Industry Experience:
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {service.industryExperience}
            </p>
          </div>
        )}

        {/* Bottom animation line */}
        <div
          className="absolute bottom-0 left-0 w-full h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgb(249, 21, 63), rgb(255, 51, 88))",
          }}
        />
      </motion.div>
    </RevealOnView>
  );
};

// ===================== MAIN SERVICES PAGE =====================
export default function PremiumCards() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // const techIcon = (tech) => {
  //   const map = {
  //     "React.js": <AppWindow />,
  //     "Next.js": <Globe2 />,
  //     TypeScript: <FileCode />,
  //     WordPress: <Boxes />,
  //     "Java Android": <Smartphone />,
  //     Swift: <Smartphone />,
  //     Flutter: <Boxes />,
  //     "React Native": <Smartphone />,
  //     "Node.js": <Server />,
  //     Express: <Server />,
  //     Nest: <Boxes />,
  //     PHP: <Database />,
  //     Laravel: <GitBranch />,
  //     Java: <Cpu />,
  //     "Spring Boot": <Terminal />,
  //     Python: <FileCode />,
  //     Django: <Database />,
  //     Figma: <Boxes />,
  //     Sketch: <Code2 />,
  //     "API Routes": <GitBranch />,
  //     Git: <GitBranch />,
  //     SQL: <Database />,
  //     Cloud: <Cloud />,
  //     SEO: <Search />,
  //   };

  //   return map[tech] || <KeyRound />;
  // };

  const serviceCategories = [
    {
      header: "Frontend/Backend Developers",
      services: [
        {
          title: "Senior PHP / Laravel Developers",
          description: `A highly experienced backend engineer specializing in Laravel and modern PHP development. Skilled in building secure, scalable, and enterprise-grade applications with clean architecture and optimized performance. Expertise includes API development, complex business logic, queue workers, multi-tenant applications, and database-intensive systems. Excellent understanding of deployment workflows, testing, and CI/CD pipelines.`, icon: "/staffing/React_icon.png",
          coreExpertise:
            "Laravel, PHP 8+, MySQL, Redis, REST API Architecture, Microservices, Authentication, Role/Permission Systems, Payment Integration, Server Optimization, AWS, Docker, PHPUnit",
          industryExperience:
            "ERP Solutions, CRM Platforms, HRMS Systems, Multi-Vendor Applications, Finance Apps, Subscription-Based Systems"
        },
        {
          title: "Full-Stack Developer (React + Laravel)",
          description:
            "A dependable full-stack engineer capable of building complete end-to-end solutions including frontend UI/UX and backend business logic. Strong ability to translate business requirements into clean, functional systems. Experienced in dashboards, custom CMS, reporting modules, payment flows, and secure authentication.",
          icon: "/staffing/nextjsicon_145038.webp",
          coreExpertise:
            "React, Laravel, JavaScript/ES6, MySQL, REST APIs, JWT/Auth, Git, WebSockets, Docker",
          industryExperience:
            "SaaS Platforms, Booking Systems, CRM Modules, E-Commerce Solutions, Admin Dashboards, Analytics Systems"

        },
        {
          title: "WordPress & CMS Developers",
          description:
            "We provide tailored CMS solutions using WordPress, including custom theme development, plugin engineering, page builder customization (Elementor/WPBakery), WooCommerce store setup, secure admin configuration, content-driven websites, and migration of legacy sites. Our focus is on security hardening, speed optimization, dynamic content modeling, and easy-to-use back-office experience for non-technical teams.",
          icon: "/staffing/wordpress_icon.png",
        },

        // backend

        {
          title: "Node JS Developers",
          description:
            "We engineer fast, scalable, and secure back-end systems using Node.js. Includes REST & GraphQL API development, Express/Nest.js architecture, role-based access control, cron-based automation, real-time communication (Socket.IO/WebRTC), database modeling (MySQL/PostgreSQL/MongoDB), third-party integration (Stripe, Firebase, AWS), and deployment pipelines. All services are optimized for concurrency, security, maintainability, and horizontal scaling.",
          icon: "/staffing/nodejs_icon.png",
        },
        {
          title: "PHP Developers",
          description:
            "We develop robust and secure PHP server-side solutions in Laravel, Symfony, or Core PHP with MVC architecture. Covers building microservices, CMS APIs, hospital & vendor system back-ends, business logic automation, database schema design, and optimized LAMP stack performance. Emphasis on security, session handling, clean routing, reusable services, and API stability.",
          icon: "/staffing/PHP_icon.png",
        },
        // {
        //   title: "Java & Python",
        //   description:
        //     "We deliver enterprise-ready back-end solutions in Java (Spring Boot) and Python (Django/FastAPI). Services include distributed system designs, secure authentication, data-intensive API development, ORM modeling, background jobs, analytics-based services, and deployment on cloud. Ideal for hospitals, finance, logistics, and high-regulation platforms requiring performance and reliability.",
        //   icon: "/staffing/Python_icon.webp",
        // },

        {
          title: "Java Developers",
          description:
            "We build enterprise-grade back-end systems using Java and Spring Boot. Our services include microservices architecture, distributed systems, authentication modules, ORM modeling, high-performance APIs, background schedulers, and deployments on AWS, GCP, or Azure. Ideal for banking, healthcare, logistics, and large-scale enterprise platforms.",
          icon: "/staffing/java.webp",
        },
        {
          title: "Python Developers",
          description:
            "We deliver robust Python solutions using Django and FastAPI. Our expertise includes scalable API development, data processing pipelines, authentication systems, analytics services, and cloud-based deployments. Suitable for startups, AI-driven products, SaaS platforms, automation tools, and data-intensive applications.",
          icon: "/staffing/Python_icon.webp",
        },
        // New technologies added
        {
          title: "Ruby on Rails (RoR) Developers",
          description:
            "We develop full-stack web applications using Ruby on Rails, including RESTful APIs, database management, custom gems, and automated testing. Ideal for startups and enterprise-scale projects needing fast development and clean code architecture. Emphasis on security, scalability, and rapid prototyping.",
          icon: "/staffing/ROR.png",
        },
        {
          title: ".NET Developers",
          description:
            "We provide enterprise-grade solutions with .NET, leveraging C#, ASP.NET Core, and MVC architecture. Our services include building scalable APIs, microservices, cloud-native applications, and CMS solutions. We focus on high-performance applications, secure transactions, and cross-platform compatibility, making use of .NET's extensive ecosystem.",
          icon: "/staffing/dotnet.png",
        },
      ],
    },
    {
      header: "Mobile App Developers",
      services: [
        {
          title: "Android App Developers",
          description:
            "We build native Android applications with expert support for Java/Kotlin development, offline-first architecture, push notification services (FCM), secure local storage, background service handling, device API integration, and Play Store deployment. Ideal for business apps, internal staff apps, hospital/vendor platforms, and consumer-facing mobile products where stability and platform compliance matter the most.",
          icon: "/staffing/android_icon.png",
        },
        {
          title: "iOS App Developers",
          description:
            "We develop high-quality iOS applications using Swift and Objective-C, ensuring Apple’s Human Interface Guidelines, secure keychain storage, iCloud and device service integrations, TestFlight beta delivery, and App Store submission management. Our apps are built for long-term performance, accessibility, and seamless interaction in the Apple ecosystem.",
          icon: "/staffing/ios_icon.png",
        },
        {
          title: "Cross Platform Development",
          description:
            "We create cross-platform mobile solutions with Flutter and React Native, offering a unified codebase for iOS and Android. Services include real-time features, secure API integration, modular UI components, animations, payment-based features, and deployment on both app stores. Best suited for startups and enterprises looking for fast delivery without compromising UI fluidity or functionality.",
          icon: "/staffing/cross_platform.png",
        },
      ],
    },
    // {
    //   header: "Backend Development",
    //   services: [
    //     {
    //       title: "Node.js APIs",
    //       description:
    //         "We engineer fast, scalable, and secure back-end systems using Node.js. Includes REST & GraphQL API development, Express/Nest.js architecture, role-based access control, cron-based automation, real-time communication (Socket.IO/WebRTC), database modeling (MySQL/PostgreSQL/MongoDB), third-party integration (Stripe, Firebase, AWS), and deployment pipelines. All services are optimized for concurrency, security, maintainability, and horizontal scaling.",
    //       icon: "/staffing/nodejs_icon.png",
    //     },
    //     {
    //       title: "PHP Backend",
    //       description:
    //         "We develop robust and secure PHP server-side solutions in Laravel, Symfony, or Core PHP with MVC architecture. Covers building microservices, CMS APIs, hospital & vendor system back-ends, business logic automation, database schema design, and optimized LAMP stack performance. Emphasis on security, session handling, clean routing, reusable services, and API stability.",
    //       icon: "/staffing/PHP_icon.png",
    //     },
    //     {
    //       title: "Java & Python",
    //       description:
    //         "We deliver enterprise-ready back-end solutions in Java (Spring Boot) and Python (Django/FastAPI). Services include distributed system designs, secure authentication, data-intensive API development, ORM modeling, background jobs, analytics-based services, and deployment on cloud. Ideal for hospitals, finance, logistics, and high-regulation platforms requiring performance and reliability.",
    //       icon: "/staffing/Python_icon.webp",
    //     },
    //     // New technologies added
    //     {
    //       title: "Ruby on Rails (RoR)",
    //       description:
    //         "We develop full-stack web applications using Ruby on Rails, including RESTful APIs, database management, custom gems, and automated testing. Ideal for startups and enterprise-scale projects needing fast development and clean code architecture. Emphasis on security, scalability, and rapid prototyping.",
    //       icon: "/staffing/ROR.png",
    //     },
    //     {
    //       title: ".NET Development",
    //       description:
    //         "We provide enterprise-grade solutions with .NET, leveraging C#, ASP.NET Core, and MVC architecture. Our services include building scalable APIs, microservices, cloud-native applications, and CMS solutions. We focus on high-performance applications, secure transactions, and cross-platform compatibility, making use of .NET's extensive ecosystem.",
    //       icon: "/staffing/dotnet.png",
    //     },
    //   ],
    // },
    {
      header: "AI/ML Specialists",
      services: [
        {
          title: "Machine Learning Model Development",
          description:
            "We build ML models for prediction, classification, recommendation, and automation using Python, TensorFlow, PyTorch, and Scikit-learn. Ideal for businesses looking to leverage data for insights and intelligent decision-making.",
          icon: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=400&auto=format&fit=crop",
        },
        {
          title: "AI Automation & Chatbots",
          description:
            "We develop AI-driven automation systems, NLP chatbots, and virtual assistants using OpenAI, LangChain, RAG systems, and LLM fine-tuning. Perfect for customer support, workflow automation, and productivity tools.",
          icon: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?q=80&w=400&auto=format&fit=crop",
        },
        {
          title: "Data Engineering & Analytics",
          description:
            "We design ETL pipelines, data warehouses, dashboards, and real-time analytics using Python, Airflow, BigQuery, and Power BI to help organizations turn raw data into actionable intelligence.",
          icon: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=400&auto=format&fit=crop",
        },
      ],
    },
    {
      header: "Cloud Engineers & Solution Architects",
      services: [
        {
          title: "AWS Solutions",
          description:
            "We provide end-to-end AWS cloud services, including architecture design, EC2 instances, RDS databases, Lambda functions, S3 storage, CloudWatch monitoring, and more. Ideal for companies looking to optimize cloud infrastructure and improve scalability, security, and performance.",
          icon: "/staffing/aws.webp",
        },
        {
          title: "Azure Cloud Services",
          description:
            "We offer comprehensive Azure cloud solutions including virtual machines, app services, databases, and storage management. We also specialize in CI/CD pipelines using Azure DevOps, optimizing deployment workflows and automating infrastructure management.",
          icon: "/staffing/azure.png",
        },
        {
          title: "GCP (Google Cloud Platform) Cloud Services",
          description:
            "We architect, deploy, and manage scalable solutions on Google Cloud Platform. Services include Compute Engine, Cloud Run, Cloud Functions, Firestore, BigQuery, load balancing, VPC architecture, IAM security, and cost optimization. Ideal for businesses requiring high-performance cloud infrastructure and seamless scalability.",
          icon: "/staffing/cloudGoogle.png",
        },
      ],
    },
    {
      header: "DevOps Engineers",
      services: [
        {
          title: "Docker & Kubernetes",
          description:
            "We implement containerized applications using Docker and manage deployments with Kubernetes. Services include setting up and maintaining containerized environments, orchestrating multi-container applications, and optimizing microservices architectures for scalability and fault tolerance.",
          icon: "/staffing/docker.png",
        },
        {
          title: "CI/CD Pipelines",
          description:
            "We set up and manage Continuous Integration and Continuous Deployment (CI/CD) pipelines to automate testing, integration, and deployment. Using tools like Jenkins, GitLab CI, and CircleCI, we help streamline your development cycle and ensure faster, more reliable releases.",
          icon: "/staffing/ci_cd.png",
        },
        {
          title: "Monitoring & Logging",
          description:
            "We implement monitoring, alerting, and logging systems using Prometheus, Grafana, ELK Stack, CloudWatch, and Datadog to ensure system reliability and performance visibility.",
          icon: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
      ],
    },
    {
      header: "Database Architects",
      services: [
        {
          title: "Database Design & Modeling",
          description:
            "We architect scalable, secure, and high-performance database structures using ER modeling, normalization, indexing strategies, and best database design practices. Ideal for complex enterprise systems requiring robust data organization.",
          icon: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=400&auto=format&fit=crop",
        },
        {
          title: "Performance Optimization & Query Tuning",
          description:
            "We improve database speed and efficiency through indexing, query optimization, caching strategies, partitioning, and performance audits. Skilled in MySQL, PostgreSQL, MongoDB, Oracle, and SQL Server.",
          icon: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?q=80&w=400&auto=format&fit=crop",
        },
        {
          title: "Database Migration & Cloud Data Solutions",
          description:
            "We migrate on-premise databases to cloud platforms (AWS RDS, Aurora, Azure SQL, GCP Cloud SQL), modernize legacy databases, and build scalable cloud-native data ecosystems with backups, replication, and failover strategies.",
          icon: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&auto=format&fit=crop",
        },
      ],
    },
    {
      header: "Product Owners",
      services: [
        {
          title: "Product Strategy & Roadmapping",
          description:
            "We help define product goals, create roadmaps, prioritize features, and ensure alignment between business objectives and development efforts.",
          icon: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=400&auto=format&fit=crop",
        },
        {
          title: "Requirement Gathering & User Stories",
          description:
            "We convert business needs into clear requirements, user stories, acceptance criteria, and sprint-ready tasks to streamline development workflows.",
          icon: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=400&auto=format&fit=crop",
        },
        {
          title: "Sprint Planning & Backlog Management",
          description:
            "We manage product backlogs, conduct sprint planning, review cycles, and ensure that the team consistently delivers high-value features.",
          icon: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=400&auto=format&fit=crop",
        },
      ],
    },
    {
      header: "Quality Analysts",
      services: [
        {
          title: "Manual Testing",
          description:
            "We perform functional, regression, usability, and compatibility testing to ensure your application works flawlessly across all devices and platforms.",
          icon: "https://plus.unsplash.com/premium_photo-1682146868098-5d567a064a5a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFudWFsJTIwdGVzdGluZ3xlbnwwfHwwfHx8MA%3D%3D",
        },
        {
          title: "Automation Testing",
          description:
            "We create automated test suites using Selenium, Cypress, Jest, and Playwright to reduce manual effort and ensure consistent, fast, and accurate testing cycles.",
          icon: "https://images.unsplash.com/photo-1558021211-6d1403321394?auto=format&fit=crop&w=800&q=80",
        },
        {
          title: "Performance & Security Testing",
          description:
            "We conduct load testing, stress testing, vulnerability scanning, and security audits using JMeter, OWASP tools, and custom methodologies to guarantee stability and safety.",
          icon: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        },
      ],
    },
    {
      header: "UI/UX Designers",
      services: [
        {
          title: "Figma Design",
          description:
            "We deliver pixel-perfect UI/UX design using Figma, including high-fidelity prototypes, responsive layouts, micro-interaction design, collaborative design systems, developer-handoff support, branding alignment, component structuring, and workflow prototyping. Ideal for SaaS dashboards, hospital portals, mobile apps, and corporate websites.",
          icon: "/staffing/Figma_Icon.png",
        },
        {
          title: "Sketch UI",
          description:
            "We provide scalable vector-based UI design using Sketch with focus on wireframing, iconography, UI kits, prototyping, and UI refinement. Suitable for app interfaces, structured component screens, and teams already using macOS design pipelines.",
          icon: "/staffing/Sketch_icon.png",
        },
        {
          title: "Adobe XD",
          description:
            "We craft beautiful UI/UX designs using Adobe XD, including user journey mapping, high-fidelity wireframes, and prototype creation. Adobe XD allows us to quickly iterate on design ideas and deliver interactive prototypes to streamline the design process.",
          icon: "/staffing/adobe.png",
        },
      ],
    },
  ];

  const horizontalDirection = (index: number) =>
    (index % 2 === 0 ? "left" : "right") as "left" | "right";

  return (
    <div className="min-h-screen bg-white text-slate-800 relative overflow-hidden">
      <main className="relative z-0">
        <section
          id="services-overview"
          className="py-20 relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-red-200/35 blur-[140px]" />
            <div className="absolute bottom-0 right-0 h-60 w-60 translate-x-16 bg-rose-100/40 blur-[150px]" />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center relative">
            {serviceCategories.map((category, ci) => (
              <div key={ci}>
                <div key={ci} className="mb-14">
                  <h2 className="text-[30px] font-semibold mb-6 text-left italic">
                    {category.header}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
                    {category.services.map((service, i) => (
                      <PremiumCard
                        key={i}
                        title={service.title}
                        description={service.description}
                        icon={service.icon}
                        delay={i * 0.08}
                        direction={horizontalDirection(i)}
                        service={service}
                      />
                    ))}
                  </div>
                </div>
                {serviceCategories?.length - 1 !== ci && (
                  <div className="bg-[linear-gradient(75deg,_#e5042b,_transparent)] h-[3px] w-full mb-[40px]"></div>
                )}
              </div>
            ))}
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
