import AboutUsPage from "../appComponents/about-us/AboutUsPage";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title: "About Us - Leading Digital Transformation Partner | MINDIII",
  description:
    "Discover MindIII's mission, vision, values, and expert team dedicated to delivering innovative digital products with quality, transparency, and long-term support. | MINDIII",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <AboutUsPage />
    </div>
  );
}
