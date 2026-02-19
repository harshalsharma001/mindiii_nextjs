import Portfolio from "../appComponents/portfolio/Portfolio";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title: "Portfolio - Showcase of all the previous works | MINDIII",
  description:
    "Browse MindIII's portfolio showcasing real-world projects across mobile, web, eCommerce, and enterprise solutions delivered with innovation and excellence. | MINDIII",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <Portfolio />
    </div>
  );
}
