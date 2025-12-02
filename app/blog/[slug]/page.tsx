import { notFound } from "next/navigation";
import BlogDetail from "@/app/appComponents/blogs/BlogDetail";
import { editorialHighlights } from "@/app/appComponents/blogs/data";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const story = editorialHighlights.find((s) => s.slug === slug);

  if (!story) return notFound();

  return <BlogDetail story={story} />;
}
