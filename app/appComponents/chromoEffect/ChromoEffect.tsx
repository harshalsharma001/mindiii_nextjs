"use client";

import ChromaGrid from "./ChromaGrid";
import "./ChromaGrid.css";

// import mindiii_fade_name from "../../assets/mindiii_crop.png";
import mindiii_fade_name from "../../assets/mindiii_style_img.png";

const items = [
  {
    image: "/assets/mindiii_style_img.png",
    // url: "https://github.com/sarahjohnson",
  },
];
const ChromoEffect = () => {
  return (
    <div
      style={{
        height: "350px",
        position: "relative",
      }}
      className="relative h-[350px] flex justify-center items-center cursor-torch"
    >
      <div className="absolute z-[4] top-[48px] left-[48px]">
        <p
          className="text-[#FAFAFA] text-sm md:text-base font-medium"
          style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
        >
          Indore - India
        </p>
      </div>

      <div className="absolute z-[4] top-[48px] right-[48px] text-right">
        <a
          href="mailto:biz@mindiii.com"
          className="text-[#FAFAFA] text-sm md:text-base font-medium hover:opacity-80 transition-opacity"
          style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
        >
          contact@mindiii.com
        </a>
        <p
          className="text-[#FAFAFA] text-sm md:text-base font-medium"
          style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
        >
          ©2025 MINDIII Systems Pvt. Ltd.
        </p>
      </div>

      <img
        src="https://www.mindiii.com/wp-content/themes/mindiiitheme/assets/image/mindiii_logo_new_color.webp"
        className="absolute z-[4] bottom-[35px] "
      />

      <ChromaGrid
        items={items}
        // radius={300}
        damping={0.45}
        fadeOut={0.6}
        ease="power3.out"
      />
    </div>
  );
};

export default ChromoEffect;
