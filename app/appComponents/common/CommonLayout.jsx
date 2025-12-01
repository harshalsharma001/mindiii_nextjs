"use client";

import { useState } from "react";
import Footer from "../footer/Footer";
import SideNav from "../sideBar/SideNav";
import ScrollToTopButton from "./ScrollToTopButton";
import LogoIntro from "../homeSection/LogoIntro";
import ScrollProgress from "./ScrollProgress";

export default function CommonLayout({ children }) {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div>
      {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />}

      {!showIntro && (
        <>
          <ScrollProgress />
          <SideNav />
          {children}
          <Footer />
          <ScrollToTopButton />
        </>
      )}
    </div>
  );
}
