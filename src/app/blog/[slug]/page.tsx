import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { postSlugs, type PostSlug } from "@/components/blog/blog-data";
import { RouteLoading } from "@/components/shared/RouteLoading";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return postSlugs.map((slug) => ({ slug })); }

export default function BlogPostPage({ params }: Props) {
  return <Suspense fallback={<RouteLoading />}><ArticlePage params={params} /></Suspense>;
}

async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  if (!postSlugs.includes(slug as PostSlug)) notFound();
  return <BlogArticle key={slug} slug={slug as PostSlug} />;
}
