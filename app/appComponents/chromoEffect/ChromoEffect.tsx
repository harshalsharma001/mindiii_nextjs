"use client";

import { useRouter } from "next/navigation";
// import ChromaGrid from "./ChromaGrid";
import "./ChromaGrid.css";
// import Image from "next/image";
import { ROUTES } from "@/utils/constants";
import { Linkedin, Facebook, Instagram } from "lucide-react";

const items = [
  {
    image: "/assets/mindiii_style_img.png",
    // url: "https://github.com/sarahjohnson",
  },
];

const services = [
  {
    title: "Generative AI",
    slug: "generative-ai",
  },
  {
    title: "Data Engineering",
    link: ROUTES.DATA_ENGINEERING,
    slug: "data-engineering",
  },
  {
    title: "Digital Transformation",
    slug: "digital-transformation",
  },
  {
    title: "Custom Software Development",
    slug: "custom-software-development",
  },
  {
    title: "Web & Mobile Apps Development",
    slug: "web-mobile-apps",
  },
  {
    title: "Data Science (AI / ML)",
    slug: "ai-machine-learning",
  },
  {
    title: "DevOps & Cloud Solutions",
    slug: "devops-cloud-solutions",
  },
  {
    title: "Staff Augmentation & Dedicated Teams",
    link: ROUTES.STAFFING,
  },
];

const ChromoEffect = () => {
  const router = useRouter();
  return (
    <>
      <div className="top-[35px] w-full flex flex-col sm:flex-row justify-between px-5 sm:px-10 bg-black pt-6 pb-6 gap-6 sm:gap-0">
        <div className="w-full sm:w-[190px]">
          <a
            href="https://www.google.com/maps/place/MINDIII+Systems+Pvt.+Ltd/@22.7051394,75.9090727,17z/data=!3m1!4b1!4m6!3m5!1s0x3962fce2f55ec489:0x92b2a8119dc6c125!8m2!3d22.7051394!4d75.9090727!16s%2Fg%2F11b_2ry0bg?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:underline"
          >
            <p
              className="text-[#FAFAFA] text-sm md:text-base font-medium hover:opacity-80 transition-opacity"
              style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
            >
              501-504, Krishna Tower, Above ICICI Bank, Pipliyahana, Indore,
              Madhya Pradesh, India
            </p>
          </a>
        </div>

        <div className="text-white w-full sm:w-auto">
          <div
            className="text-sm md:text-base font-medium"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            Services
          </div>
          {/* <div className="text-[12px] flex gap-2 flex-col mt-2">
            <div>Generative AI</div>
            <div>Data Engineering</div>
            <div>Digital Transformation</div>
            <div>Custom Software Development</div>
            <div>Web & Mobile Apps Development</div>
            <div>Data Science (AI / ML)</div>
            <div>DevOps & Cloud Solutions</div>
            <div>Staff Augmentation & Dedicated Teams</div>
          </div> */}

          <div className="text-[12px] flex gap-2 flex-col mt-2">
            {services.map((service) => (
              <div
                key={service.title}
                onClick={() => {
                  if (service.link) {
                    router.push(service.link);
                  } else {
                    router.push(`${ROUTES.SERVICES}/${service.slug}`);
                  }
                }}
                className="cursor-pointer hover:underline"
              >
                {service.title}
              </div>
            ))}
          </div>
        </div>
        <div className="text-white w-full sm:w-auto">
          <div className="text-sm md:text-base font-medium">Industries</div>
          <div className="text-[12px] flex gap-2 flex-col mt-2">
            <div>Healthcare</div>
            <div>FinTech</div>
            <div>TravelTech</div>
            <div>Insurance</div>
            <div>Retail & E-commerce</div>
            <div>Logistics and Transportation</div>
            <div>Utilities & Other</div>
          </div>
        </div>

        <div className="text-left sm:text-right w-full sm:w-auto">
          <a
            href="mailto:contact@mindiii.com"
            className="text-[#FAFAFA] text-sm md:text-base font-medium hover:opacity-80 transition-opacity"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            contact@mindiii.com<br></br>
          </a>
          <a className="text-[#FAFAFA] text-sm md:text-base font-medium">
            +91-91656 13316
          </a>

          <p
            className="text-[#FAFAFA] text-sm md:text-base font-medium"
            style={{ fontFamily: "Space Grotesk, Poppins, sans-serif" }}
          >
            ©{new Date().getFullYear()} MINDIII Systems Pvt. Ltd.
          </p>
          {/* Social Media Icons */}
          <div className="flex items-center justify-start sm:justify-end gap-4 mt-4">
            <a
              href="https://www.facebook.com/MindiiiSystems/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAFAFA] hover:text-primary transition-colors duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5 hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/company/mindiii-systems/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAFAFA] hover:text-primary transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 hover:scale-110 transition-transform" />
            </a>

            <a
              href="https://www.instagram.com/mindiiisystems/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAFAFA] hover:text-primary transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* <div
        style={{
          height: "350px",
          position: "relative",
        }}
        className="relative h-[350px] flex justify-center items-center cursor-torch"
      > */}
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

      {/* <Image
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
        /> */}
      {/* </div> */}
    </>
  );
};

export default ChromoEffect;
