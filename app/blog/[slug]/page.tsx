import { notFound } from "next/navigation";
import BlogDetail from "@/app/appComponents/blogs/BlogDetail";
import { editorialHighlights } from "@/app/appComponents/blogs/data";
import PageLogo from "@/app/appComponents/common/PageLogo";

export const metadata = {
  title: "Blog - Tech Insights, Trends & Development Guides | MINDIII",
  description:
    "Read expert articles on app development, web technologies, UI/UX, DevOps, and digital transformation to stay ahead in the tech industry. | MINDIII",
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const story = editorialHighlights.find((s) => s.slug === slug);

  if (!story) return notFound();

  return (
    <div className="relative">
      <PageLogo direction="right" />
      <BlogDetail story={story} />
    </div>
  );
}
