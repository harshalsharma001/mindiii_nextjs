import Industries from "../appComponents/industries/Industries";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title:
    "Industries - Custom software solutions for all the industries | MINDIII",
  description:
    "MindIII provides industry-specific digital solutions for healthcare, fintech, eCommerce, logistics, education, real estate, travel, and more. | MINDIII",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <Industries />
    </div>
  );
}
