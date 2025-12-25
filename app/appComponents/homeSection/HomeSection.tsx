"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
// import LogoIntro from "@/app/appComponents/homeSection/LogoIntro";
import HeroSection from "./HeroSection";
import ServicesPreview from "./ServicesPreview";
import AboutUs from "@/app/appComponents/homeSection/AboutUs";
import LiquidBackground from "@/app/appComponents/homeSection/LiquidBackground";
import CustomCursor from "@/app/appComponents/homeSection/CustomCursor";
import CinematicVideoSection from "@/app/appComponents/homeSection/CinematicVideoSection";
import ShowcaseMosaic from "@/app/appComponents/homeSection/ShowcaseMosaic";
import TechStackSlider from "@/app/appComponents/homeSection/TechStackSlider";
import ServiceIcons from "@/app/appComponents/homeSection/ServiceIcons";
// import Engagements from "@/app/appComponents/homeSection/Engagements";

const HomeSection = () => {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (!showIntro) {
      // After the intro disappears and content mounts, refresh AOS so animations bind
      AOS.refreshHard();
    }
  }, [showIntro]);

  return (
    <>
      {/* {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />}
      {!showIntro && ( */}
      <div className="min-h-screen w-full overflow-x-hidden relative">
        <LiquidBackground />
        <CustomCursor />
        <TechStackSlider />

        <main className="w-full relative">
          <HeroSection />
          <ServicesPreview />
          <CinematicVideoSection />
          {/* <Engagements /> */}
          <ShowcaseMosaic />
          <AboutUs />
          <ServiceIcons />
        </main>
      </div>
      {/* )} */}
    </>
  );
};

export default HomeSection;
