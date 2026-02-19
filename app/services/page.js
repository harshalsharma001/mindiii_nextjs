import Services from "../appComponents/services/Services";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title: "Services - Web, Mobile App & Software Development | MINDIII",
  description:
    "Best Custom Mobile and Web Development Services in the USA, UK, Newyork | MINDIII.",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <Services />
    </div>
  );
}
