import type { Metadata } from "next";
import { BlogFilterList } from "@/components/blog-filter-list";
import { ReadCount } from "@/components/progress-badges";
import { getAllArticles } from "@/lib/dynamic-content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Computer science articles, tutorials, and study guides.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const articles = await getAllArticles();

  return (
    <>
      <section className="container-page py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Articles</h1>
          <p className="mt-3 max-w-2xl leading-7 text-gray-400">
            Computer science, .NET and developer tools, explained with worked examples.
          </p>
          <ReadCount
            slugs={articles.flatMap((article) => (article.slug ? [article.slug] : []))}
          />
        </div>
        <BlogFilterList articles={articles} />
      </section>
    </>
  );
}
