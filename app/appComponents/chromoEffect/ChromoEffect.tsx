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
      <div className=" absolute top-[35px] z-[4] w-full flex justify-between px-5 sm:px-10">
        <div className="w-[190px]">
          <a
            href="https://www.google.com/maps/place/MINDIII+Systems+Pvt.+Ltd/@22.7051394,75.9090727,17z/data=!3m1!4b1!4m6!3m5!1s0x3962fce2f55ec489:0x92b2a8119dc6c125!8m2!3d22.7051394!4d75.9090727!16s%2Fg%2F11b_2ry0bg?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:underline"
          >
            <p
              className="text-[#FAFAFA] text-sm md:text-base font-medium"
              style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
            >
              501,504 Krishna Tower, Main Rd, above ICICI Bank, Pipliyahana,
              Indore, Madhya Pradesh 452016
            </p>
          </a>
        </div>

        <div className="text-right">
          <a
            href="mailto:contact@mindiii.com"
            className="text-[#FAFAFA] text-sm md:text-base font-medium hover:opacity-80 transition-opacity"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            contact@mindiii.com<br></br>
            +91-9165613316
          </a>
          <p
            className="text-[#FAFAFA] text-sm md:text-base font-medium"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            ©2025 MINDIII Systems Pvt. Ltd.
          </p>
        </div>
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
