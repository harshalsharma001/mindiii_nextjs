"use client";

import { memo } from "react";
import Image from "next/image";

const ServiceIcons = () => {
  // Service icons - using 5 service icons
  const serviceIcons = [
    { image: "/partnerIcons/Aws.png", name: "Aws" },
    { image: "/partnerIcons/Cloud.png", name: "Cloud" },
    { image: "/partnerIcons/Azure.png", name: "Azure" },
    { image: "/partnerIcons/Databricks.png", name: "Databricks" },
    { image: "/partnerIcons/Snoflake.png", name: "Snowflake" },
  ];

  // Duplicate for seamless loop
  const duplicatedIcons = [...serviceIcons, ...serviceIcons, ...serviceIcons];

  return (
    <section className="py-2 bg-gradient-to-b from-background via-accent/5 to-background relative overflow-hidden">
      <div className="mx-auto">
        <div className="relative w-full overflow-hidden">
          {/* Slider container */}
          <div className="flex gap-12 md:gap-16 animate-infinite-scroll-horizontal">
            {duplicatedIcons.map((service, index) => (
              <div
                key={`${service.name}-${index}`}
                className="flex-shrink-0 flex flex-col items-center justify-center gap-4 group"
                suppressHydrationWarning={true} // Add this line
              >
                <Image
                  src={service.image}
                  alt={service.name}
                  width={160} // Adjusted for larger size
                  height={160}
                  className="w-32 h-32 md:w-40 md:h-40 object-contain hover:scale-110 transition-transform duration-300 cursor-pointer"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes infinite-scroll-horizontal {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        .animate-infinite-scroll-horizontal {
          animation: infinite-scroll-horizontal 30s linear infinite;
        }

        .animate-infinite-scroll-horizontal:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default memo(ServiceIcons);
