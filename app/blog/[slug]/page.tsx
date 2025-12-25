import { notFound } from "next/navigation";
import BlogDetail from "@/app/appComponents/blogs/BlogDetail";
import { editorialHighlights } from "@/app/appComponents/blogs/data";
import PageLogo from "@/app/appComponents/common/PageLogo";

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
