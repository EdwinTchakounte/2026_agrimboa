import { articles } from "@/data/articles";
import ArticleContent from "./ArticleContent";

export function generateStaticParams() {
  return articles.map((a) => ({ id: a.id }));
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = articles.find((a) => a.id === id);
  if (!article) return <div>Article introuvable</div>;

  return <ArticleContent article={article} />;
}
