"use client";

import Link from "next/link";
import { MessageCircleCode } from "lucide-react";
import { motion } from "framer-motion";
import { ROUTES } from "@/utils/constants";

export default function FloatingQuoteButton() {
  return (
    <motion.div
      animate={{
        scale: [1, 1.06, 1],
      }}
      transition={{
        duration: 2.2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="fixed bottom-16 right-2 z-40"
    >
      <Link
        href={ROUTES.CONTACT_US}
        aria-label="Get a quote"
        className="flex items-center gap-1 bg-primary text-white px-3 py-2 rounded-full transition hover:bg-primary/80 hover:scale-105"
      >
        <MessageCircleCode className="h-6 w-6" />
        <span className="inline-block text-sm font-semibold">Get Quote</span>
      </Link>
    </motion.div>
  );
}
