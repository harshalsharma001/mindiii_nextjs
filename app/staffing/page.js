import Staffing from "../appComponents/staffing/Staffing";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title: "Staffing - Expert IT Staffing Solutions | MINDIII",
  description:
    "Discover MINDIII's expert IT staffing solutions tailored to meet your business needs. | MINDIII",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <Staffing />
    </div>
  );
}
