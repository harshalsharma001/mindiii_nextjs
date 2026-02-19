import ContactForm from "../appComponents/contact-us/ContactUs";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title: "Contact Us - Let's Build Your Next Digital Solution | MINDIII",
  description:
    "Connect with MindIII for web, mobile, and custom software development. Share your project idea and get expert consultation for your business needs. | MINDIII",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <ContactForm />
    </div>
  );
}
