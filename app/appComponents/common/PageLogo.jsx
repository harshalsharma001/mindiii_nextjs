"use client";

import Image from "next/image";
import Link from "next/link";

export default function PageLogo({ direction = "left" }) {
  function getPositionClasses() {
    switch (direction) {
      case "left":
        return "absolute top-4 left-4 md:top-6 md:left-6 z-40";
      case "right":
        return "absolute top-4 right-4 md:top-6 md:right-6 z-40";
      default:
        return "absolute top-4 left-4 md:top-6 md:left-6 z-40";
    }
  }

  return (
    <div className={`${getPositionClasses()}`}>
      <Link
        href="/"
        className="block transition-all duration-300 hover:scale-105 active:scale-95 hover:opacity-90"
        aria-label="MINDIII Home"
      >
        <Image
          src="/assets/MINDIII_LOGO_BLACK.png"
          alt="MINDIII Logo"
          width={180}
          height={72}
          priority
          fetchPriority="high"
          className="h-auto w-auto max-w-[120px] sm:max-w-[140px] md:max-w-[160px] lg:max-w-[180px] object-contain"
          style={{
            filter: "drop-shadow(0 2px 8px rgba(0, 0, 0, 0.15))",
          }}
        />
      </Link>
    </div>
  );
}
