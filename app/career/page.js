import Career from "../appComponents/career/Career";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title: "Career - Join Our Growing Tech Team | MINDIII",
  description:
    "Explore exciting career opportunities at MindIII. Work with global clients, grow your skills, and become part of a creative, innovation-driven culture. | MINDIII",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <Career />
    </div>
  );
}
