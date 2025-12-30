"use client";

import Link from "next/link";
import { MessageCircleCode } from "lucide-react";
import { ROUTES } from "@/utils/constants";

export default function FloatingQuoteButton() {
  return (
    <div>
      <Link
        href={ROUTES.CONTACT_US}
        className="fixed flex items-center gap-2 bottom-16 right-2 z-40 bg-primary text-white p-3 rounded-full hover:bg-primary/80 transition hover:scale-105"
        aria-label="Get a quote"
      >
        <MessageCircleCode className="h-6 w-6" />
        <span className="inline-block text-sm font-semibold">Get Quote</span>
      </Link>
    </div>
  );
}
