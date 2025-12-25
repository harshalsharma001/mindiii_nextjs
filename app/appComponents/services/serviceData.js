export const servicesData = [
  {
    slug: "staff-augmentation",
    title: "Staff Augmentation & Dedicated Teams",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Whether you need specific expertise to plug a gap or a fully managed dedicated team, we provide high-performing engineers who integrate seamlessly with your workflow and culture.",
    whatWeProvide: [
      "Dedicated development teams",
      "Staff augmentation services",
      "Technical expertise on-demand",
      "Team scaling & management",
      "Remote team integration",
      "Skill-based talent matching",
      "Flexible engagement models",
    ],
    useCases: [
      "Project-based staffing needs",
      "Long-term team augmentation",
      "Specialized skill requirements",
      "Rapid team scaling",
    ],
  },

  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    image:
      "https://images.unsplash.com/photo-1560264418-c4445382edbc?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Bespoke software solutions built for scalability, performance, and business alignment.",
    whatWeProvide: [
      "Enterprise software",
      "SaaS platforms",
      "API & microservices",
      "System integrations",
    ],
  },

  {
    slug: "devops-cloud-solutions",
    title: "DevOps & Cloud Solutions",
    image:
      "https://images.unsplash.com/photo-1667372335962-5fd503a8ae5b?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Cloud infrastructure and DevOps practices for speed, scalability, and reliability.",
    whatWeProvide: [
      "Cloud migration & architecture",
      "CI/CD pipeline",
      "Infrastructure as Code (IaC)",
      "Monitoring & security",
    ],
  },

  {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning",
    image:
      "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Intelligent systems that automate processes, reveal insights, and drive strategic decisions.",
    whatWeProvide: [
      "Machine learning model development",
      "Predictive analytics solutions",
      "Computer vision applications",
      "Natural language processing (NLP)",
      "Recommendation systems",
      "MLOps & model deployment",
      "AI strategy & consulting",
    ],
    useCases: [
      "Predictive maintenance",
      "Fraud detection systems",
      "Personalization engines",
      "Intelligent automation",
    ],
  },

  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    image:
      "https://images.unsplash.com/photo-1614064548237-096f735f344f?w=1400&auto=format&fit=crop&q=80",
    overview:
      "End-to-end security solutions that safeguard your infrastructure, data, and applications.",
    whatWeProvide: [
      "Security assessment & audits",
      "Penetration testing",
      "Security architecture design",
      "Identity & access management (IAM)",
      "Data encryption & protection",
      "Security monitoring & SIEM",
      "Compliance & risk management",
    ],
    useCases: [
      "Security posture improvement",
      "Compliance requirements (GDPR, HIPAA, SOC 2)",
      "Threat detection & response",
      "Secure application development",
    ],
  },

  {
    slug: "data-engineering",
    title: "Data Engineering",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Design and implementation of scalable data infrastructures that power analytics and AI.",
    whatWeProvide: [
      "Data pipelines (ETL / ELT)",
      "Data lakes & warehouses",
      "Real‑time & batch data processing",
      "Data governance & quality",
      "Cloud data platforms",
    ],
    useCases: [
      "Business intelligence systems",
      "AI/ML data pipelines",
      "Real‑time dashboards",
    ],
  },

  {
    slug: "generative-ai",
    title: "Generative AI",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Custom generative AI solutions that automate workflows, generate content, and enable intelligent decision‑making.",
    whatWeProvide: [
      "AI chatbots & virtual assistants",
      "LLM integration & fine‑tuning",
      "AI copilots for business teams",
      "Content generation (text, image, media)",
      "Document intelligence & summarization",
      "AI workflow automation",
      "Secure & responsible AI deployment",
    ],
    useCases: [
      "Customer support automation",
      "Internal knowledge assistants",
      "Marketing & content automation",
      "Enterprise process optimization",
    ],
  },

  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Modernizing business processes and systems using AI, data, and cloud technologies.",
    whatWeProvide: [
      "Legacy system modernization",
      "Process automation",
      "Digital consulting",
      "Enterprise system integration",
    ],
  },

  {
    slug: "web-mobile-apps",
    title: "Web & Mobile Apps Development",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Design and development of high‑performance web and mobile applications.",
    whatWeProvide: [
      "Responsive web apps",
      "iOS & Android apps",
      "Cross‑platform solutions",
      "UI/UX‑focused development",
    ],
  },
];

export const getServiceBySlug = (slug) => {
  return servicesData.find((service) => service.slug === slug);
};

export const getAllServiceSlugs = () => {
  return servicesData.map((service) => service.slug);
};
