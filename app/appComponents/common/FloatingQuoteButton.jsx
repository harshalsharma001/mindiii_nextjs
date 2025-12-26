"use client";

import Link from "next/link";
import { MessageCircleCode } from "lucide-react";
import { ROUTES } from "@/utils/constants";

export default function FloatingQuoteButton() {
  return (
    <div>
      <Link
        href={ROUTES.CONTACT_US}
        className="fixed right-2 bottom-16 z-50 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-white shadow-lg transition hover:scale-105"
        aria-label="Get a quote"
      >
        <MessageCircleCode className="h-5 w-5" />
        <span className="hidden md:inline-block text-sm font-semibold">
          Get Quote
        </span>
      </Link>
    </div>
  );
}
