"use client";

import ChromaGrid from "./ChromaGrid";
import "./ChromaGrid.css";
import Image from "next/image";

const items = [
  {
    image: "/assets/mindiii_style_img.png",
    // url: "https://github.com/sarahjohnson",
  },
];

const ChromoEffect = () => {
  return (
    <>
      <div className="top-[35px] w-full flex justify-between px-5 sm:px-10 bg-black pt-4 pb-2">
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
              501-504, Krishna Tower, Above ICICI Bank, Pipliyahana, Indore,
              Madhya Pradesh 452016
            </p>
          </a>
        </div>

        <div className="text-white">
          <div
            className="text-sm md:text-base font-medium"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            Services
          </div>
          <div className="text-[12px] flex gap-2 flex-col mt-2">
            <div>Generative AI</div>
            <div>Data Engineering</div>
            <div>Digital Transformation</div>
            <div>Custom Software Development</div>
            <div>Web & Mobile Apps Development</div>
            <div>Data Science (AI / ML)</div>
            <div>DevOps & Cloud Solutions</div>
          </div>
        </div>
        <div className="text-white">
          <div className="text-sm md:text-base font-medium">Industries</div>
          <div className="text-[12px] flex gap-2 flex-col mt-2">
            <div>Healthcare</div>
            <div>FinTech</div>
            <div>Enterprise Security</div>
            <div>TravelTech</div>
            <div>Insurance</div>
            <div>Retail & E-commerce</div>
            <div>Digital Marketing Analytics</div>
          </div>
        </div>

        <div className="text-right">
          <a
            href="mailto:contact@mindiii.com"
            className="text-[#FAFAFA] text-sm md:text-base font-medium hover:opacity-80 transition-opacity"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            contact@mindiii.com<br></br>
            +91-91656 13316
          </a>
          <p
            className="text-[#FAFAFA] text-sm md:text-base font-medium"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            ©{new Date().getFullYear()} MINDIII Systems Pvt. Ltd.
          </p>
        </div>
      </div>

      <div
        style={{
          height: "350px",
          position: "relative",
        }}
        className="relative h-[350px] flex justify-center items-center cursor-torch"
      >
        {/* <div className=" absolute top-[35px] z-[4] w-full flex justify-between px-5 sm:px-10">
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
              501-504, Krishna Tower, Above ICICI Bank, Pipliyahana, Indore,
              Madhya Pradesh 452016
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
            +91-91656 13316
          </a>
          <p
            className="text-[#FAFAFA] text-sm md:text-base font-medium"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            ©{new Date().getFullYear()} MINDIII Systems Pvt. Ltd.
          </p>
        </div>
      </div> */}

        <Image
          src="https://www.mindiii.com/wp-content/themes/mindiiitheme/assets/image/mindiii_logo_new_color.webp"
          className="absolute z-[4] bottom-[35px] "
          alt="MINDIII Logo"
          width={300}
          height={200}
        />

        <ChromaGrid
          items={items}
          // radius={300}
          damping={0.45}
          fadeOut={0.6}
          ease="power3.out"
        />
      </div>
    </>
  );
};

export default ChromoEffect;
