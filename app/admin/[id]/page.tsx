import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArticleEditor } from "@/components/admin/article-editor";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await prisma.article.findUnique({ where: { id } });

  if (!article) {
    notFound();
  }

  return <ArticleEditor article={article} />;
}
