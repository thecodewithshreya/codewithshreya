const articleLoaders = {
  "docker-from-zero-to-advanced": () =>
    import("@/content/blog/docker-from-zero-to-advanced.mdx"),
  "fix-full-c-drive-windows-11": () =>
    import("@/content/blog/fix-full-c-drive-windows-11.mdx"),
  "time-and-space-complexity": () =>
    import("@/content/blog/time-and-space-complexity.mdx"),
  "stacks-and-queues": () =>
    import("@/content/blog/stacks-and-queues.mdx"),
  "linked-lists": () =>
    import("@/content/blog/linked-lists.mdx"),
  "binary-trees": () =>
    import("@/content/blog/binary-trees.mdx"),
  "bst-and-avl-trees": () =>
    import("@/content/blog/bst-and-avl-trees.mdx"),
  "heaps": () =>
    import("@/content/blog/heaps.mdx"),
  "hashing": () =>
    import("@/content/blog/hashing.mdx"),
  "recurrence-relations": () =>
    import("@/content/blog/recurrence-relations.mdx"),
  "divide-and-conquer": () =>
    import("@/content/blog/divide-and-conquer.mdx"),
  "sorting-and-searching": () =>
    import("@/content/blog/sorting-and-searching.mdx"),
  "greedy-algorithms": () =>
    import("@/content/blog/greedy-algorithms.mdx"),
  "dynamic-programming": () =>
    import("@/content/blog/dynamic-programming.mdx"),
  "graph-algorithms": () =>
    import("@/content/blog/graph-algorithms.mdx"),
  "sql-joins-without-confusion": () =>
    import("@/content/blog/sql-joins-without-confusion.mdx"),
  "dotnet-localization-globalization": () =>
    import("@/content/blog/dotnet-localization-globalization.mdx"),
  "csharp-basics-for-dotnet-interviews": () =>
    import("@/content/blog/csharp-basics-for-dotnet-interviews.mdx"),
  "how-to-become-dotnet-developer-roadmap": () =>
    import("@/content/blog/how-to-become-dotnet-developer-roadmap.mdx"),
  "debug-api-502-after-deployment": () =>
    import("@/content/blog/debug-api-502-after-deployment.mdx"),
  "what-happens-when-you-enter-a-url": () =>
    import("@/content/blog/what-happens-when-you-enter-a-url.mdx"),
  "ip-addressing-classful-subnetting-cidr": () =>
    import("@/content/blog/ip-addressing-classful-subnetting-cidr.mdx"),
};

export type ArticleSlug = keyof typeof articleLoaders;

export function hasArticle(slug: string): slug is ArticleSlug {
  return slug in articleLoaders;
}

export async function loadArticle(slug: ArticleSlug) {
  return articleLoaders[slug]();
}
