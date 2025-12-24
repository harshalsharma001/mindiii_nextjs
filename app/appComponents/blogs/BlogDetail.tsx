"use client";

import Image from "next/image";
import MotionReveal from "../animated/MotionReveal";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/utils/constants";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

interface ContentSection {
  type: "paragraph" | "heading2" | "heading3" | "list" | "table";
  content: string | string[];
}

const parseContent = (markdown: string): ContentSection[] => {
  const sections: ContentSection[] = [];
  const lines = markdown.split("\n");
  let currentList: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      if (currentList.length > 0) {
        sections.push({ type: "list", content: currentList });
        currentList = [];
      }
      continue;
    }

    if (line.startsWith("## ")) {
      if (currentList.length > 0) {
        sections.push({ type: "list", content: currentList });
        currentList = [];
      }
      sections.push({
        type: "heading2",
        content: line.substring(3).trim(),
      });
    } else if (line.startsWith("### ")) {
      if (currentList.length > 0) {
        sections.push({ type: "list", content: currentList });
        currentList = [];
      }
      sections.push({
        type: "heading3",
        content: line.substring(4).trim(),
      });
    } else if (line.startsWith("- ")) {
      currentList.push(line.substring(2).trim());
    } else if (line.includes("|")) {
      if (currentList.length > 0) {
        sections.push({ type: "list", content: currentList });
        currentList = [];
      }
      // Simple table handling - collect rows
      const tableRows = [];
      tableRows.push(line);
      while (i + 1 < lines.length && lines[i + 1].trim().includes("|")) {
        i++;
        tableRows.push(lines[i].trim());
      }
      sections.push({ type: "table", content: tableRows });
    } else {
      if (currentList.length > 0) {
        sections.push({ type: "list", content: currentList });
        currentList = [];
      }
      sections.push({ type: "paragraph", content: line });
    }
  }

  if (currentList.length > 0) {
    sections.push({ type: "list", content: currentList });
  }

  return sections;
};

const BlogDetail = ({ story }: { story: any }) => {
  if (!story) return null;

  const router = useRouter();

  const contentSections = story.content ? parseContent(story.content) : [];

  return (
    <div className="relative min-h-screen bg-background text-foreground py-8">
      <div className="container mx-auto px-6">
        <MotionReveal effect="fade-up" className="mb-4 mt-10">
          <Link
            href={ROUTES.BLOG}
            className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-primary transition"
          >
            <IoArrowBackCircleOutline className="h-8 w-8" />
            Back to insights
          </Link>
        </MotionReveal>

        {/* <MotionReveal
          effect="fade-up"
          delay={50}
          className="grid gap-10 md:grid-cols-3"
        > */}
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              {story.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-foreground/60">
              <span className="uppercase tracking-wider">{story.category}</span>

              <span>
                <span>•</span> {story.tone}
              </span>
            </div>

            <div className="mt-6 space-y-6 text-foreground/90 leading-relaxed">
              {contentSections.map((section, idx) => {
                if (section.type === "paragraph") {
                  return (
                    <p key={idx} className="text-base">
                      {section.content}
                    </p>
                  );
                }

                if (section.type === "heading2") {
                  return (
                    <h2
                      key={idx}
                      className="text-2xl font-bold mt-8 mb-4 text-foreground"
                    >
                      {section.content}
                    </h2>
                  );
                }

                if (section.type === "heading3") {
                  return (
                    <h3
                      key={idx}
                      className="text-xl font-semibold mt-6 mb-3 text-foreground"
                    >
                      {section.content}
                    </h3>
                  );
                }

                if (section.type === "list") {
                  return (
                    <ul key={idx} className="list-disc list-inside space-y-2">
                      {Array.isArray(section.content) &&
                        section.content.map((item, itemIdx) => (
                          <li key={itemIdx} className="text-base">
                            {item}
                          </li>
                        ))}
                    </ul>
                  );
                }

                if (section.type === "table") {
                  const rows = Array.isArray(section.content)
                    ? section.content
                    : [];
                  return (
                    <div key={idx} className="overflow-x-auto">
                      <table className="w-full border-collapse text-sm">
                        <tbody>
                          {rows.map((row, rowIdx) => {
                            const cells = row
                              .split("|")
                              .filter((c) => c.trim());
                            const isHeader = rowIdx === 0;
                            return (
                              <tr
                                key={rowIdx}
                                className={
                                  isHeader
                                    ? "border-b-2 border-border"
                                    : "border-b border-border/50"
                                }
                              >
                                {cells.map((cell, cellIdx) => (
                                  <td
                                    key={cellIdx}
                                    className={`px-4 py-3 ${
                                      isHeader ? "font-semibold" : ""
                                    }`}
                                  >
                                    {cell.trim()}
                                  </td>
                                ))}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  );
                }

                return null;
              })}

              <div className="mt-8 pt-8 border-t border-border/30">
                <button
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:opacity-95 transition"
                  onClick={() => router.push(ROUTES.CONTACT_US)}
                >
                  Talk to an expert
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <aside className="md:col-span-1">
            <div className="sticky top-28 rounded-2xl overflow-hidden border border-border/60 shadow-lg bg-card/50 backdrop-blur-sm">
              <div className="relative h-56 w-full">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-wider text-foreground/60 font-semibold">
                  {story.category}
                </div>
              </div>
            </div>
          </aside>
          {/* </MotionReveal> */}
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
