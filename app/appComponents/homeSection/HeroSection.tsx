import { ArrowRight, Sparkles } from "lucide-react";
import MotionReveal from "../animated/MotionReveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { ROUTES, TECH_RECORDS } from "@/utils/constants";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const router = useRouter();
  const { scrollY } = useScroll();
  const yMain = useTransform(scrollY, [0, 600], [0, -30]);
  const yFloat = useTransform(scrollY, [0, 600], [0, 20]);
  const words = ["Future", "Innovation", "World", "Vision", "Success"];
  const [text, setText] = useState(words[0]);
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const typingSpeed = isDeleting ? 60 : 120;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // TYPING
        setText(currentWord.substring(0, text.length + 1));

        // When typing completes → WAIT → start deleting
        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), 4000); // only delay
        }
      } else {
        // DELETING
        setText(currentWord.substring(0, text.length - 1));

        // When deleting completes → switch instantly, NO delay
        if (text === "") {
          setIsDeleting(false);
          setWordIndex((wordIndex + 1) % words.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-14 bg-white">
      {/* Clean white background - no colored overlays */}
      <div className="absolute inset-0 bg-white"></div>

      <div className="container relative z-10 px-6 mx-auto">
        <div className="grid lg:grid-cols-2 md:gap-16 gap-8 items-center -mt-12">
          <MotionReveal effect="fade-down">
            <div className="space-y-8" data-aos="fade-down">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="relative">
                  <Image
                    src="/assets/MINDIII_LOGO_BLACK.png"
                    width={180}
                    height={10}
                    alt="Mindiii Logo"
                    className="h-[45px] relative transition-transform duration-500 hover:scale-105"
                    //  className="block "
                  />
                </div>

                <div className="inline-block px-6 py-3 bg-gray-50 border border-gray-200 rounded-full mb-4 md:mb-8 hover:border-primary/40 group">
                  <span className="text-primary font-semibold text-sm tracking-wide flex items-center gap-2">
                    <Sparkles className="animate-spin-slow text-primary group-hover:animate-spin-fast" />{" "}
                    A Trusted IT Partner
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.15] tracking-[-0.02em] mb-6">
                  <span className="block text-gray-900 font-bold">
                    <span className="hover:gradient-text">Shape </span>
                    <span className="hover:gradient-text">the</span>
                  </span>
                  <span
                    className="block mt-2 font-bold"
                    style={{
                      background:
                        "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {/* Future */}
                    {text || "\u00A0"}
                  </span>
                  <span className="block text-gray-800 font-bold mt-2">
                    <span className="hover:gradient-text">with </span>
                    <span className="hover:gradient-text">Us</span>
                  </span>
                </h1>
              </motion.div>

              <motion.p
                className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-2xl font-normal leading-[1.7] mb-2 hover:text-gray-800 transition-colors duration-300 !mt-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Transforming your vision into intelligent, high-performance
                digital solutions-combining AI innovation with premium web and
                mobile app development.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 md:pt-4 pt-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Button
                  size="lg"
                  className="text-base md:text-lg px-8 md:px-10 py-6 md:py-7 text-white font-semibold shadow-[0_4px_14px_rgba(248,23,60,0.25)] hover:shadow-[0_12px_40px_rgba(248,23,60,0.4)] transition-all duration-300 hover:scale-[1.02] group border-0 z-10 relative rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                  }}
                  onClick={() => router.push(ROUTES.CONTACT_US)}
                >
                  Let’s Build Together
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 text-white" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base md:text-lg px-8 md:px-10 py-6 md:py-7 border-2 border-gray-300 text-gray-900 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 bg-white/80 backdrop-blur-sm hover:scale-[1.02] rounded-full"
                  onClick={() => router.push(ROUTES.PORTFOLIO)}
                >
                  View Portfolio
                </Button>
              </motion.div>
            </div>
          </MotionReveal>

          <MotionReveal effect="zoom" delay={200}>
            <motion.div
              className="relative"
              style={{ y: yMain }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {/* Main hero image with premium glow */}
              <div className="relative group">
                <div
                  className="absolute inset-0 rounded-3xl blur-3xl opacity-10 group-hover:opacity-15 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                  }}
                ></div>
                <div className="relative overflow-hidden rounded-3xl border border-primary/10 shadow-[0_0_60px_rgba(248,23,60,0.15)]">
                  <Image
                    src="/assets/hero-tech.jpg"
                    alt="Modern technology workspace"
                    width={1000}
                    height={1000}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Secondary floating image */}
              <motion.div
                // Mobile: centered & smaller; Desktop (md+): original position/size
                className="absolute -bottom-10 left-[-16px]   -translate-x-1/2 w-40 h-40 sm:w-44 sm:h-44 md:w-64 md:h-64 md:-bottom-12  md:translate-x-0 group"
                style={{ y: yFloat }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.9 }}
              >
                <div
                  className="absolute inset-0 rounded-2xl blur-2xl opacity-8 group-hover:opacity-12 transition-all duration-500"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 30%, 53%), hsl(349, 30%, 60%))",
                  }}
                ></div>
                <div className="relative overflow-hidden rounded-2xl border border-primary/15 shadow-[0_0_40px_rgba(248,23,60,0.1)]">
                  <Image
                    src="/assets/team-work.jpg"
                    alt="Team collaboration"
                    width={1000}
                    height={1000}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-background/30"></div>
                </div>
              </motion.div>
            </motion.div>
          </MotionReveal>
        </div>

        {/* Premium Stats */}
        <MotionReveal effect="fade-up" delay={400}>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 md:gap-16 mt-20 md:mt-24 lg:mt-28 max-w-4xl mx-auto px-4 mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="text-center group">
              <div className="relative inline-block mb-3">
                <div
                  className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                  }}
                ></div>
                <div
                  className="relative text-4xl md:text-5xl lg:text-6xl font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  200+
                </div>
              </div>
              <div className="text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                Projects Delivered
              </div>
            </div>
            <div className="text-center group">
              <div className="relative inline-block mb-3">
                <div
                  className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                  }}
                ></div>
                <div
                  className="relative text-4xl md:text-5xl lg:text-6xl font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  92%
                </div>
              </div>
              <div className="text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                Client Satisfaction
              </div>
            </div>
            <div className="text-center group">
              <div className="relative inline-block mb-3">
                <div
                  className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                  }}
                ></div>
                <div
                  className="relative text-4xl md:text-5xl lg:text-6xl font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(349, 95%, 53%), hsl(349, 100%, 60%))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {TECH_RECORDS.TEAM_SIZE}+
                </div>
              </div>
              <div className="text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                Expert Team
              </div>
            </div>
          </motion.div>
        </MotionReveal>
      </div>
    </section>
  );
};

export default HeroSection;
