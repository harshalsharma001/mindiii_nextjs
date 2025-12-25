import { notFound } from "next/navigation";
import ServiceDetail from "@/app/appComponents/services/ServiceDetail";
import { getServiceBySlug } from "@/app/appComponents/services/serviceData";
import PageLogo from "@/app/appComponents/common/PageLogo";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const service = getServiceBySlug(resolvedParams.slug);

  if (!service) {
    return {
      title: "Service Not Found | MINDIII",
    };
  }

  return {
    title: `${service.title} | MINDIII`,
    description: service.overview,
  };
}

export async function generateStaticParams() {
  const { getAllServiceSlugs } = await import(
    "@/app/appComponents/services/serviceData"
  );
  const slugs = getAllServiceSlugs();

  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export default async function ServicePage({ params }) {
  const resolvedParams = await params;
  const service = getServiceBySlug(resolvedParams.slug);

  if (!service) {
    return notFound();
  }

  return (
    <div className="relative">
      <PageLogo direction="right" />
      <ServiceDetail service={service} />
    </div>
  );
}
