"use client";

import { useEffect } from "react";
import Footer from "../footer/Footer";
import SideNav from "../sideBar/SideNav";
import ScrollToTopButton from "./ScrollToTopButton";
import FloatingQuoteButton from "./FloatingQuoteButton";
// import LogoIntro from "../homeSection/LogoIntro";
import ScrollProgress from "./ScrollProgress";
import AOS from "aos";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/utils/constants";

export default function CommonLayout({ children }) {
  // const [showIntro, setShowIntro] = useState(true);
  const location = usePathname();

  // Initialize AOS only once
  useEffect(() => {
    AOS.init({
      duration: 1100,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 60,
    });

    const onLoad = () => AOS.refreshHard();
    window.addEventListener("load", onLoad);

    return () => window.removeEventListener("load", onLoad);
  }, []);

  // Re-trigger AOS animation on route change
  // useEffect(() => {
  //   AOS.refreshHard();
  // }, [location]);

  return (
    <div>
      {/* {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />} */}

      {/* {!showIntro && (
        <>
          <ScrollProgress />
          <SideNav />
          {children}
          <Footer />
          <ScrollToTopButton />
        </>
      )} */}
      <>
        <ScrollProgress />
        <SideNav />
        {children}
        <Footer />
        {location !== ROUTES.CONTACT_US && <FloatingQuoteButton />}
        <ScrollToTopButton />
      </>
    </div>
  );
}
