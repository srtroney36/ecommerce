import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceGuideView } from "@/components/PageViews";
import {
  RESOURCE_GUIDES,
  getBreadcrumbJsonLd,
  getGuideBySlug,
} from "@/data/seo";

export function generateStaticParams() {
  return RESOURCE_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found — Open Commerce" };

  return {
    title: guide.seoTitle,
    description: guide.seoDescription,
    alternates: { canonical: `/resources/${guide.slug}` },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
    },
  };
}

export default async function ResourceSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: guide.enTitle, path: `/resources/${guide.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ResourceGuideView slug={guide.slug} />
    </>
  );
}

