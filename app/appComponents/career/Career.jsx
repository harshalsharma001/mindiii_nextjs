"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { IoArrowDownCircleOutline } from "react-icons/io5";
import { Send } from "lucide-react";
import Head from "next/head";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";
import { careerValidation } from "@/utils/ValidationSchema";

const heroBg =
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000"; // placeholder

const features = [
  {
    title: "Extensive Trainings",
    text: "Grow your skills with expert-led learning programs, workshops, and mentorship support.",
  },
  {
    title: "A Healthy Work Culture",
    text: "Work in a respectful, collaborative environment that values balance and well-being.",
  },
  {
    title: "A Dynamic Work Environment",
    text: "Engage in exciting, challenging projects that inspire creativity and innovation.",
  },
  {
    title: "Overall Development",
    text: "Build confidence and leadership through opportunities that support personal growth.",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
  "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000",
];

const FormInner = () => {
  const [resumeFile, setResumeFile] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      qualification: "",
      experience: "",
      description: "",
      resume: null,
    },
  });

  const handleTrimLeading = (e) => {
    if (e.target.value === " ") {
      setValue(e.target.name, e.target.value.trim(), { shouldValidate: true });
    }
  };

  const showSuccessToast = (message, timestamp) => {
    toast.custom(
      (t) => (
        <div className="relative w-[300px] sm:w-[430px] rounded-3xl border border-emerald-200 bg-white text-foreground shadow-2xl px-8 py-7">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-md">
              <Send className="h-7 w-7" />
            </div>
            <div className="flex-1 space-y-2">
              <p className="text-2xl font-semibold leading-tight text-emerald-900">
                {message || "Application received"}
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-600">
                Thank you!
              </p>

              <p className="text-sm text-emerald-900/80 leading-relaxed">
                Our HR team will review your application and reach out soon.
              </p>
              {timestamp && (
                <p className="text-xs text-emerald-900/60">{timestamp}</p>
              )}
            </div>
            <button
              type="button"
              aria-label="Dismiss"
              className="text-emerald-700/50 hover:text-emerald-700 transition text-xl leading-none"
              onClick={() => toast.dismiss(t)}
            >
              ×
            </button>
          </div>
        </div>
      ),
      { duration: 360000 }
    );
  };

  const onSubmit = async (data) => {
    try {
      if (!resumeFile) {
        toast.error("Resume is required");
        return;
      }

      const formData = new FormData();
      formData.append("name", data.name.trim());
      formData.append("email", data.email.trim());
      formData.append("qualification", data.qualification.trim());
      formData.append("experience", data.experience.trim());
      formData.append("description", data.description.trim());
      formData.append("resume", resumeFile);

      const response = await fetch("/api/career", {
        method: "POST",
        body: formData,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || "Unable to submit right now.");
      }

      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "2-digit",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(now);

      showSuccessToast(
        result?.message || "Application submitted successfully",
        formatted
      );
      reset();
      setResumeFile(null);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 my-12 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Full Name</label>
          <input
            {...register("name", {
              ...careerValidation.name,
              onChange: handleTrimLeading,
            })}
            className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none"
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            {...register("email", {
              ...careerValidation.email,
              onChange: handleTrimLeading,
            })}
            className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Qualification
          </label>
          <input
            {...register("qualification", {
              ...careerValidation.qualification,
              onChange: handleTrimLeading,
            })}
            className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none"
            placeholder="e.g. B.Tech / MCA"
          />
          {errors.qualification && (
            <p className="text-red-500 text-sm mt-1">
              {errors.qualification.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            Experience (years)
          </label>
          <input
            type="number"
            min="0"
            {...register("experience", {
              ...careerValidation.experience,
              onChange: handleTrimLeading,
            })}
            className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none"
            placeholder="e.g. 3"
          />
          {errors.experience && (
            <p className="text-red-500 text-sm mt-1">
              {errors.experience.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description</label>
        <textarea
          {...register("description", {
            ...careerValidation.description,
            onChange: handleTrimLeading,
          })}
          className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none min-h-[120px] resize-none"
          placeholder="Briefly describe your experience and goals"
        />
        {errors.description && (
          <p className="text-red-500 text-sm mt-1">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Upload resume
            <input
              type="hidden"
              {...register("resume", careerValidation.resume)}
              value={resumeFile ? resumeFile.name : ""}
            />
            <input
              type="file"
              onChange={(e) => {
                const f = e.target.files?.[0];
                const allowedTypes = [
                  "application/pdf",
                  "application/msword",
                  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                ];
                if (f && !allowedTypes.includes(f.type)) {
                  toast.error("Only PDF or DOC files are allowed");
                  e.target.value = "";
                  setResumeFile(null);
                  setValue("resume", null, { shouldValidate: true });
                  return;
                }
                setResumeFile(f || null);
                setValue("resume", f ? f.name : null, { shouldValidate: true });
              }}
              className="text-sm text-foreground/60"
              accept=".pdf,.doc,.docx"
            />
          </label>
          {resumeFile && (
            <div className="text-xs text-foreground/60 mt-2">
              Selected: {resumeFile.name}
            </div>
          )}
          {errors.resume && (
            <p className="text-red-500 text-sm mt-1">{errors.resume.message}</p>
          )}
        </div>
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-4"
        style={{ marginTop: "50px" }}
      >
        <motion.button
          type="submit"
          animate={{
            scale: [1, 1.06, 1], // smooth inhale → exhale
          }}
          transition={{
            duration: 2.2, // slower = smoother
            repeat: Infinity,
            ease: "easeInOut", // soft, natural curve
          }}
          className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white rounded-md px-4 py-3 text-sm font-semibold transition-transform hover:scale-105 w-50 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
          <Send className="w-4 h-4" />
        </motion.button>

        <div className="text-sm text-foreground/70">
          Or email us at{" "}
          <a className="underline" href="mailto:careers@mindiii.com">
            careers@mindiii.com
          </a>
        </div>
      </div>
    </form>
  );
};

export const metadata = {
  title: "MINDIII - A Trusted IT Partner",
  description:
    "Transform your business with cutting-edge technology. MINDIII delivers innovative IT solutions from cloud infrastructure to AI-powered applications.",
};

const Career = () => {
  // hero parallax
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { once: false });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 80]);

  return (
    <div className="min-h-screen text-foreground">
      <Toaster position="top-center" closeButton richColors theme="light" />
      <Head>
        <title>Contact Us | My Website</title>
        <meta name="description" content="Contact our support team." />
      </Head>

      {/* HERO: split layout - left text, right image occupying half screen */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center"
      >
        <div className="absolute inset-0 flex">
          {/* left dark area behind text (keeps background darker for readability) */}
          <div className="hidden min-h-screen w-full" />
          {/* right image half */}
          <motion.div className="w-full relative h-full overflow-hidden">
            <motion.img
              style={{ y }}
              src={heroBg}
              alt="hero"
              className="absolute inset-0 w-full h-full object-cover filter scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-accent/10 to-transparent mix-blend-overlay" />
          </motion.div>
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <div className="flex flex-col lg:w-1/2 justify-center items-center text-center mx-auto">
            {/* Text column */}
            <div className="py-24 lg:py-32">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="max-w-xl lg:ml-12 flex items-center"
              >
                <div className="bg-black/80 rounded-2xl p-8 md:p-12 opacity-80">
                  <motion.h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                    <div className="text-3xl md:text-4xl font-bold mb-4 text-center text-white">
                      CAREER AT <span className="gradient-text">MINDIII</span>
                    </div>
                  </motion.h1>

                  <motion.p className="text-white text-base md:text-lg leading-relaxed">
                    We offer you a chance to nurture your envisioned dreams with
                    our diversity-inclusive culture and growth engines.
                  </motion.p>
                </div>
              </motion.div>
            </div>

            <motion.div
              animate={{
                y: [0, -2, 2, -2, 2, 0], // smaller movement
              }}
              transition={{
                duration: 3, // slower motion
                repeat: Infinity,
                ease: "easeInOut",
              }}
              onClick={() => {
                const nextSection = document.getElementById("next-section");
                nextSection?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <IoArrowDownCircleOutline className="w-6 h-6 text-white/80 cursor-pointer" />
            </motion.div>

            {/* Right column is intentionally empty for layout on lg (image sits behind) */}
            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      {/* WHY WORK */}
      <section
        className="md:py-24 py-12 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18)_0%,transparent_60%)]"
        id="next-section"
      >
        <div className="container mx-auto px-6">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Why work at <span className="gradient-text">MINDIII</span>?
          </h2>

          <p className="text-foreground/70 max-w-3xl mx-auto text-center md:mb-12 mb-2">
            MINDIII transforms businesses for the digital era by adding wings of
            technology to your business. We elevate your user experience,
            guiding your journey from brand awareness to customer loyalty.
          </p>

          {/* Four modern panels - alternating image/text for variety */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {features.map((feat, idx) => {
              const imgSrc = gallery[idx] || gallery[0];
              const isReversed = idx % 2 === 1;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/6 to-white/3 border border-white/10 p-6 flex flex-col md:flex-row items-center gap-6 shadow-lg hover:shadow-2xl transform transition-all duration-300  hover:border-primary/40 ${
                    isReversed ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-full md:w-1/2 flex-shrink-0">
                    <div className="relative w-full h-48 md:h-40 lg:h-52 rounded-xl overflow-hidden bg-black/10">
                      <img
                        src={imgSrc}
                        alt={feat.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                  </div>

                  <div className="w-full md:w-1/2">
                    <h3 className="text-xl font-semibold mb-2 text-black group-hover:text-primary">
                      {feat.title}
                    </h3>
                    <p className="text-foreground/70 mb-4">{feat.text}</p>
                    <ul className="text-foreground/60 text-sm space-y-2">
                      {(feat.responsibilities || feat.requirements || [])
                        .slice(0, 3)
                        .map((row, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="w-2 h-2 rounded-full bg-primary mt-2" />
                            <span>{row}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPENINGS / APPLY NOW */}
      <section className="bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.18)_0%,transparent_60%)]">
        <div className="container mx-auto p-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6 text-center"
          >
            Join our team - <span className="gradient-text">Apply Now</span>
          </motion.h2>

          <p className="text-foreground/70 max-w-2xl mx-auto text-center">
            Interested in joining MINDIII? Submit your details and resume here -
            we'll get back to you shortly.
          </p>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/5 backdrop-blur rounded-2xl p-6 md:p-8"
            >
              <FormInner />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Career;
