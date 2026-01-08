import Blogs from "../appComponents/blogs/Blogs";
import PageLogo from "../appComponents/common/PageLogo";

export const metadata = {
  title: "Blog - Tech Insights, Trends & Development Guides | MINDIII",
  description:
    "Read expert articles on app development, web technologies, UI/UX, DevOps, and digital transformation to stay ahead in the tech industry. | MINDIII",
};

export default function page() {
  return (
    <div className="relative">
      <PageLogo />
      <Blogs />
    </div>
  );
}
