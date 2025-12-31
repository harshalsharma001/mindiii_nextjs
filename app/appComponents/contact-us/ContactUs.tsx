"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import MotionReveal from "../animated/MotionReveal";
import { Toaster, toast } from "sonner";
import { motion } from "framer-motion";
import { FiPhoneCall } from "react-icons/fi";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ValidationSchema, {
  ContactFormValues,
} from "../../../utils/ValidationSchema";
import Image from "next/image";

const ContactForm: React.FC = () => {
  // ✅ useForm with typed values
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    control,
    reset,
  } = useForm<ContactFormValues>({
    mode: "onChange",
    defaultValues: {
      fullname: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [dialCode, setDialCode] = useState<string>("");

  // ✅ form values from RHF (no extra state)
  const fullnameValue = watch("fullname");
  const emailValue = watch("email");
  const phoneValue = watch("phone");
  const messageValue = watch("message");

  const handleKeyPress = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (e.target.value === " ") {
      setValue(e.target.name as keyof ContactFormValues, e.target.value.trim());
    }
  };

  // ✅ typed submit handler – fixes red underline on `data`
  const showSuccessToast = (message?: string, timestamp?: string) => {
    toast.custom(
      (t) => (
        <div className="relative w-[300px] sm:w-[430px] rounded-3xl border border-emerald-200 bg-white text-foreground shadow-2xl px-8 py-7">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-md">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div className="flex-1 space-y-2">
              <p className="text-2xl font-semibold leading-tight text-emerald-900">
                {message || "Message received"}
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-600">
                Thank you!
              </p>

              <p className="text-sm text-emerald-900/80 leading-relaxed">
                Our HR and project management team will review your note and
                reach out soon. Thanks for choosing Mindiii.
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

  const handleCallApi: SubmitHandler<ContactFormValues> = async (data) => {
    try {
      setIsSubmitting(true);

      const numberWithoutDialCode = data.phone.slice(dialCode.length);

      const payload = new FormData();
      payload.append("name", data.fullname.trim());
      payload.append("email", data.email.trim());
      payload.append("phone", `+${dialCode} ${numberWithoutDialCode}`);
      payload.append("message", data.message.trim());

      const response = await fetch("/api/contact", {
        method: "POST",
        body: payload,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.message || "Unable to send message right now.");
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

      showSuccessToast(result?.message, formatted);
      reset();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later.";
      toast(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const container = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.06 } },
  };

  const item = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

  return (
    <div className="relative overflow-hidden bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.18)_0%,transparent_60%)]">
      <Toaster position="top-center" closeButton richColors theme="light" />
      <section className="container mx-auto px-2 sm:px-6 py-16 relative z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18)_0%,transparent_60%)]">
        <div className="grid lg:grid-cols-2 md:gap-12 gap-4 items-start max-w-6xl mx-auto">
          {/* Left content */}
          <MotionReveal delay={120} effect="slide-left">
            <div className="text-center md:mb-12 mb-6">
              <h2 className="text-5xl font-bold mb-4">
                Get In <span className="gradient-text">Touch</span>
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto px-4">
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
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=000000"
                alt="office"
                className="absolute inset-0 w-full h-full object-cover brightness-75"
                height={1000}
                width={1000}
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
              className="space-y-6 p-4 sm:p-8 relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={container}
            >
              {/* Background Icon */}
              <motion.div
                className="absolute top-16 right-14 pointer-events-none select-none"
                animate={{
                  x: [0, -4, 4, -4, 4, 0],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
              >
                <FiPhoneCall className="w-64 h-64 text-primary/10" />
              </motion.div>

              {/* Fullname */}
              <motion.div variants={item} className="relative">
                <label
                  htmlFor="fullname"
                  className={`block text-sm font-medium mb-2 transition-colors ${
                    focusedField === "fullname" || fullnameValue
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
                  // onBlur={() => setFocusedField(null)}
                  {...register("fullname", {
                    ...ValidationSchema.fullname,
                    onBlur: () => setFocusedField(null),
                    onChange: (e) => handleKeyPress(e),
                  })}
                />

                {errors.fullname && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.fullname.message}
                  </p>
                )}

                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  animate={
                    focusedField === "fullname" || fullnameValue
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
                    focusedField === "email" || emailValue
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
                  {...register("email", {
                    ...ValidationSchema.email,
                    onBlur: () => setFocusedField(null),
                    onChange: (e) => handleKeyPress(e),
                  })}
                />

                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}

                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  animate={
                    focusedField === "email" || emailValue
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={{ duration: 0.28 }}
                  style={{ originX: 0 }}
                />
              </motion.div>

              {/* Phone (optional, using phone input library) */}
              <motion.div variants={item} className="relative">
                <label
                  htmlFor="phone"
                  className={`block text-sm font-medium mb-2 transition-colors ${
                    focusedField === "phone" || phoneValue
                      ? "text-primary"
                      : "text-foreground/80"
                  }`}
                >
                  Phone Number
                </label>

                <Controller
                  name="phone"
                  control={control}
                  rules={ValidationSchema.phone}
                  render={({ field }) => (
                    <PhoneInput
                      {...field}
                      country="in"
                      preferredCountries={["in", "us", "gb", "au"]}
                      enableSearch
                      value={field.value || ""}
                      onChange={(value: string, country: any) => {
                        field.onChange(value);
                        setDialCode(country.dialCode);
                      }}
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => {
                        field.onBlur();
                        setFocusedField(null);
                      }}
                      inputProps={{
                        name: field.name,
                        id: "phone",
                      }}
                      inputClass="react-tel-input__input w-full bg-transparent !border-0 !border-b !border-foreground/30 px-0 py-3 text-base placeholder-foreground/40 focus:outline-none"
                      containerClass="w-full"
                      buttonClass="!bg-transparent !border-0 !border-b !border-foreground/30"
                      placeholder="Phone Number"
                    />
                  )}
                />

                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.phone.message}
                  </p>
                )}

                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  animate={
                    focusedField === "phone" || phoneValue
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
                    focusedField === "message" || messageValue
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
                  {...register("message", {
                    ...ValidationSchema.message,
                    onBlur: () => setFocusedField(null),
                    onChange: (e) => handleKeyPress(e),
                  })}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  animate={
                    focusedField === "message" || messageValue
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={{ duration: 0.28 }}
                  style={{ originX: 0 }}
                />
              </motion.div>

              {/* Submit */}
              <motion.div
                variants={item}
                className="flex flex-wrap items-center justify-between gap-4"
              >
                <motion.button
                  type="submit"
                  animate={{
                    scale: [1, 1.06, 1],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white rounded-md px-4 py-3 text-sm font-semibold transition-transform hover:scale-105 w-40 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  <span>{isSubmitting ? "Sending..." : "Send"}</span>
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
