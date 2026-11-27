import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeatureStoryView } from "@/components/FeatureViews";
import { FEATURES, getFeatureBySlug } from "@/data/features";
import { getBreadcrumbJsonLd } from "@/data/seo";

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);
  if (!feature) return { title: "Feature Not Found — Open Commerce" };

  return {
    title: feature.seoTitle,
    description: feature.seoDescription,
    alternates: { canonical: `/features/${feature.slug}` },
    openGraph: {
      title: feature.seoTitle,
      description: feature.seoDescription,
    },
  };
}

/* Reading `params` suspends, so it lives inside <Suspense> to keep navigation instant. */
export default function FeatureSlugPage(props: PageProps<"/features/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-[#FAF9F5]" />}>
      <FeatureSlugPageContent params={props.params} />
    </Suspense>
  );
}

async function FeatureSlugPageContent({
  params,
}: {
  params: PageProps<"/features/[slug]">["params"];
}) {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);
  if (!feature) notFound();

  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: feature.en.name, path: `/features/${feature.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <FeatureStoryView slug={feature.slug} />
    </>
  );
}
