import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetailView } from "@/components/PageViews";
import {
  SOLUTIONS_LIST,
  getBreadcrumbJsonLd,
  getSolutionBySlug,
} from "@/data/seo";

export function generateStaticParams() {
  return SOLUTIONS_LIST.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) return { title: "Solution Not Found — Open Commerce" };

  return {
    title: sol.seoTitle,
    description: sol.seoDescription,
    alternates: { canonical: `/solutions/${sol.slug}` },
    openGraph: {
      title: sol.seoTitle,
      description: sol.seoDescription,
    },
  };
}

export default async function SolutionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) notFound();

  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    { name: sol.enTitle, path: `/solutions/${sol.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <SolutionDetailView slug={sol.slug} />
    </>
  );
}

