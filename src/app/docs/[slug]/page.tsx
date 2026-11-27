import { Suspense } from "react";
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
    alternates: { canonical: `/docs/${guide.slug}` },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
    },
  };
}

/* Reading `params` suspends, so it lives inside <Suspense> to keep navigation instant. */
export default function DocSlugPage(props: PageProps<"/docs/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-[#FAF9F5]" />}>
      <DocSlugPageContent params={props.params} />
    </Suspense>
  );
}

async function DocSlugPageContent({
  params,
}: {
  params: PageProps<"/docs/[slug]">["params"];
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Documentation", path: "/docs" },
    { name: guide.enTitle, path: `/docs/${guide.slug}` },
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

