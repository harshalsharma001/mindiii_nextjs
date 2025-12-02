"use client";

import React, { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import MotionReveal from "../animated/MotionReveal";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { FiPhoneCall } from "react-icons/fi";
import { useForm } from "react-hook-form";
import ValidationSchema from "../../../utils/ValidationSchema";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    message: "",
  });

  const { register, handleSubmit, formState, setValue, watch } = useForm({
    mode: "onChange",
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCallApi = (data) => {
    toast.success("Message sent — we'll reply shortly.");

    console.log("Submitted:", data);
  };

  const container = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.06 } },
  };

  const item = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

  const inputs = [
    { id: "name", label: "Your Name", type: "text", required: true },
    { id: "email", label: "Email Address", type: "email", required: true },
    { id: "phone", label: "Phone Number", type: "tel", required: false },
  ];

  const handleKeyPress = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (e.target.value == " ") setValue(e.target.name, e.target.value.trim());
  };

  console.log("focusedField", focusedField);

  return (
    <div className="relative overflow-hidden bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.18)_0%,transparent_60%)]">
      <section className="container mx-auto px-6 py-16 relative z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18)_0%,transparent_60%)]">
        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          <MotionReveal delay={120} effect="slide-left">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold mb-4">
                Get In <span className="gradient-text">Touch</span>
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Have a project in mind? Tell us about it and we'll reach out to
                discuss the next steps.
              </p>
            </div>

            <motion.div
              className="relative rounded-xl overflow-hidden shadow-lg h-96 bg-black/40"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={item}
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000"
                alt="office"
                className="absolute inset-0 w-full h-full object-cover brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">Let's Talk</h3>
                <p className="text-sm text-white/80 max-w-xs mt-2">
                  Share a few details about your project and we'll get back to
                  you with ideas and an estimate.
                </p>
                <div className="mt-4 space-y-2 text-white/90">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary rounded-md flex items-center justify-center">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-sm">contact@mindiii.com</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-accent rounded-md flex items-center justify-center">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-sm">+91-9165613316</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </MotionReveal>

          {/* Form panel */}
          <MotionReveal delay={220} effect="slide-right">
            <motion.form
              onSubmit={handleSubmit(handleCallApi)}
              className="space-y-6 p-8 relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={container}
            >
              {/* Background Icon */}
              <motion.div
                className="absolute top-16 right-14 pointer-events-none select-none"
                animate={{
                  x: [0, -4, 4, -4, 4, 0], // shake left-right
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 2, // waits 2 sec before shaking again
                  ease: "easeInOut",
                }}
              >
                <FiPhoneCall className="w-64 h-64 text-primary/10" />
              </motion.div>

              {/* Name */}
              {/* Name */}
              <motion.div variants={item} className="relative">
                <label
                  htmlFor="fullname"
                  className={`block text-sm font-medium mb-2 transition-colors ${
                    focusedField === "fullname" || formData.fullname
                      ? "text-primary"
                      : "text-foreground/80"
                  }`}
                >
                  Your Name
                </label>

                <input
                  id="fullname"
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-transparent border-0 border-b border-foreground/30 
    px-0 py-3 text-base placeholder-foreground/40 focus:outline-none"
                  onFocus={() => setFocusedField("fullname")}
                  onBlur={() => setFocusedField(null)}
                  {...register("fullname", {
                    ...ValidationSchema.fullname,
                    onChange: (e) => handleKeyPress(e), // optional
                  })}
                />

                {formState.errors.fullname && (
                  <p className="text-red-500 text-sm mt-1">
                    {formState.errors.fullname.message}
                  </p>
                )}

                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  animate={
                    focusedField === "fullname" || watch("fullname")
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={{ duration: 0.28 }}
                  style={{ originX: 0 }}
                />
              </motion.div>

              {/* Email */}
              <motion.div variants={item} className="relative">
                <label
                  htmlFor="email"
                  className={`block text-sm font-medium mb-2 transition-colors ${
                    focusedField === "email" || formData.email
                      ? "text-primary"
                      : "text-foreground/80"
                  }`}
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none"
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  {...register("email", {
                    ...ValidationSchema.email,
                    onChange: (e) => handleKeyPress(e), // optional
                  })}
                />

                {formState.errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {formState.errors.email.message}
                  </p>
                )}

                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  animate={
                    focusedField === "email" || formData.email
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={{ duration: 0.28 }}
                  style={{ originX: 0 }}
                />
              </motion.div>

              {/* Phone */}
              <motion.div variants={item} className="relative">
                <label
                  htmlFor="phone"
                  className={`block text-sm font-medium mb-2 transition-colors ${
                    focusedField === "phone" || formData.phone
                      ? "text-primary"
                      : "text-foreground/80"
                  }`}
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("phone")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Phone Number"
                  className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none"
                />

                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  animate={
                    focusedField === "phone" || formData.phone
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={{ duration: 0.28 }}
                  style={{ originX: 0 }}
                />
              </motion.div>

              {/* Message */}
              <motion.div variants={item} className="relative">
                <label
                  htmlFor="message"
                  className={`block text-sm font-medium mb-2 transition-colors ${
                    focusedField === "message" || formData.message
                      ? "text-primary"
                      : "text-foreground/80"
                  }`}
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  placeholder="Tell us about your project..."
                  className="w-full bg-transparent border-0 border-b border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none min-h-[120px] resize-none"
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  {...register("message", {
                    ...ValidationSchema.message,
                    onChange: (e) => handleKeyPress(e), // optional
                  })}
                />
                {formState.errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {formState.errors.message.message}
                  </p>
                )}
                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  animate={
                    focusedField === "message" || formData.message
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={{ duration: 0.28 }}
                  style={{ originX: 0 }}
                />
              </motion.div>

              <motion.div
                variants={item}
                className="flex items-center justify-between gap-4"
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
                  className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white rounded-md px-4 py-3 text-sm font-semibold transition-transform hover:scale-105 w-40 justify-center"
                >
                  <span>Send</span>
                  <Send className="w-4 h-4" />
                </motion.button>

                <div className="text-sm text-foreground/70">
                  Or email us at{" "}
                  <a className="underline" href="mailto:contact@mindiii.com">
                    contact@mindiii.com
                  </a>
                </div>
              </motion.div>
            </motion.form>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
};

export default ContactForm;
