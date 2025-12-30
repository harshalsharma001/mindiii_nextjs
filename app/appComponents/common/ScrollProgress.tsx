import { useEffect, useState } from "react";

const ScrollProgress = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
      setWidth(pct);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="fixed left-0 top-0 h-1 w-full z-50 pointer-events-none">
      <div
        className="h-1 bg-gradient-to-r from-indigo-500 via-indigo-400 to-pink-400 shadow-lg"
        style={{ width: `${width}%`, transition: "width 120ms linear" }}
      />
    </div>
  );
};

export default ScrollProgress;
