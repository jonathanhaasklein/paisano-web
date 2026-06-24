import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";

async function getPublishedArticle(slug: string) {
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article || article.draft) {
    return null;
  }
  return article;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (!article) {
    return {};
  }
  const description = article.body.replace(/<[^>]+>/g, "").slice(0, 160);
  return {
    title: article.title,
    description,
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: article.title,
      description,
      images: article.coverImage ? [article.coverImage] : undefined,
      publishedTime: article.publishedAt?.toISOString(),
    },
    twitter: {
      card: article.coverImage ? "summary_large_image" : "summary",
      title: article.title,
      description,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <Link href="/" className="text-sm text-black/50 hover:underline">
        ← Volver
      </Link>

      <article className="flex flex-col gap-6">
        <header>
          <h1 className="text-2xl font-semibold">{article.title}</h1>
          {article.publishedAt && (
            <time
              dateTime={article.publishedAt.toISOString()}
              className="text-sm text-black/50"
            >
              {new Intl.DateTimeFormat("es", {
                day: "numeric",
                month: "long",
                year: "numeric",
              }).format(article.publishedAt)}
            </time>
          )}
        </header>

        {article.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.coverImage}
            alt=""
            className="aspect-[2/1] w-full rounded-lg object-cover"
          />
        )}

        <div className="prose" dangerouslySetInnerHTML={{ __html: article.body }} />
      </article>
    </main>
  );
}
