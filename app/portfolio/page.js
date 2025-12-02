import Portfolio from "../appComponents/portfolio/Portfolio";

export const metadata = {
  title: "Portfolio - Showcase of all the previous works | MINDIII",
  description:
    "Browse MindIII’s portfolio showcasing real-world projects across mobile, web, eCommerce, and enterprise solutions delivered with innovation and excellence. | MINDIII",
};

export default function page() {
  return (
    <div>
      <Portfolio />
    </div>
  );
}
