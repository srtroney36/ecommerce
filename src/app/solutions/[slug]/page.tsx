import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetailView } from "@/components/SolutionViews";
import { SOLUTIONS, getSolutionBySlug } from "@/data/solutions";
import { getBreadcrumbJsonLd } from "@/data/seo";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return { title: "Solution Not Found — Open Commerce" };

  return {
    title: solution.seoTitle,
    description: solution.seoDescription,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: solution.seoTitle,
      description: solution.seoDescription,
    },
  };
}

/* Reading `params` suspends, so it lives inside <Suspense> to keep navigation instant. */
export default function SolutionSlugPage(props: PageProps<"/solutions/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-[#FAF9F5]" />}>
      <SolutionSlugPageContent params={props.params} />
    </Suspense>
  );
}

async function SolutionSlugPageContent({
  params,
}: {
  params: PageProps<"/solutions/[slug]">["params"];
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    { name: solution.en.name, path: `/solutions/${solution.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <SolutionDetailView slug={solution.slug} />
    </>
  );
}
