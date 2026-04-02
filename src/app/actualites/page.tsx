"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { articles } from "@/data/articles";

const categoryColor: Record<string, string> = {
  "Filiere cacao": "bg-orange-50 text-orange-600",
  "Marche agricole": "bg-green-50 text-green-700",
  "International": "bg-blue-50 text-blue-600",
  "AgriTech": "bg-purple-50 text-purple-600",
  "Innovation": "bg-teal-50 text-teal-600",
  "Intelligence Artificielle": "bg-indigo-50 text-indigo-600",
};

export default function ActualitesPage() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      <Navbar />
      <main className="pt-14 bg-warm">
        {/* Header */}
        <section className="py-12 bg-white border-b border-gray-50">
          <div className="max-w-6xl mx-auto px-5">
            <div className="flex items-center gap-3 mb-3">
              <Image src="/logo.jpeg" alt="AgriMboa" width={36} height={36} className="rounded-lg" />
              <div>
                <p className="text-[11px] font-semibold text-orange-500 uppercase tracking-[0.15em]">Blog</p>
                <h1 className="text-3xl font-extrabold text-dark">
                  Actualites <span className="text-green-700">agricoles</span>
                </h1>
              </div>
            </div>
            <p className="text-sm text-muted max-w-lg">
              Analyses, tendances et actualites du secteur agricole camerounais et africain.
              Restez informes des evolutions qui impactent la filiere.
            </p>
          </div>
        </section>

        {/* Featured article */}
        <section className="py-10">
          <div className="max-w-6xl mx-auto px-5">
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-green-50 to-orange-50 flex items-center justify-center p-10 min-h-[220px]">
                  <div className="text-center">
                    <span className="text-5xl">🌿</span>
                    <p className="text-sm font-bold text-green-700 mt-3">{featured.category}</p>
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${categoryColor[featured.category] || "bg-gray-50 text-gray-600"}`}>
                      {featured.category}
                    </span>
                    <span className="text-[10px] text-muted">{featured.date} · {featured.readTime}</span>
                  </div>
                  <h2 className="text-xl font-extrabold text-dark mb-2 leading-snug">{featured.title}</h2>
                  <p className="text-sm text-muted leading-relaxed mb-4">{featured.excerpt}</p>
                  <Link href={`/actualites/${featured.id}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800">
                    Lire l&apos;article
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </Link>
                </div>
              </div>
            </motion.article>
          </div>
        </section>

        {/* Articles grid */}
        <section className="pb-16">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {rest.map((article, i) => (
                <motion.article key={article.id}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-sm transition-all group"
                >
                  <div className="bg-gradient-to-br from-green-50/80 to-orange-50/50 flex items-center justify-center py-8">
                    <span className="text-3xl">
                      {article.category === "Marche agricole" ? "📊" :
                       article.category === "International" ? "🌍" :
                       article.category === "AgriTech" ? "💡" :
                       article.category === "Innovation" ? "🚀" :
                       article.category === "Intelligence Artificielle" ? "🤖" : "🌾"}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${categoryColor[article.category] || "bg-gray-50 text-gray-600"}`}>
                        {article.category}
                      </span>
                      <span className="text-[10px] text-muted">{article.readTime}</span>
                    </div>
                    <h3 className="text-sm font-bold text-dark mb-1.5 leading-snug group-hover:text-green-700 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed mb-3 line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-muted">{article.date}</span>
                      <Link href={`/actualites/${article.id}`}
                        className="text-[11px] font-semibold text-green-700 hover:text-green-800">
                        Lire →
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
