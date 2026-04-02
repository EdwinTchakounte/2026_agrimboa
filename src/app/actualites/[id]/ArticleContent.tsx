"use client";

import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Article } from "@/data/articles";

export default function ArticleContent({ article }: { article: Article }) {
  return (
    <>
      <Navbar />
      <main className="pt-14 bg-warm">
        {/* Hero banner */}
        <div className="bg-gradient-to-b from-green-50/60 to-warm border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-5 pt-10 pb-8">
            <Link href="/actualites" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-green-700 mb-6 group">
              <svg className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              Toutes les actualites
            </Link>

            <div className="flex items-center gap-2.5 mb-4">
              <span className="px-2.5 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full">{article.category}</span>
              <span className="text-[11px] text-muted">{article.date}</span>
              <span className="text-[11px] text-muted">·</span>
              <span className="text-[11px] text-muted">{article.readTime} de lecture</span>
            </div>

            <h1 className="text-2xl sm:text-[2rem] font-extrabold text-dark leading-[1.2] tracking-tight">{article.title}</h1>

            <p className="mt-3 text-[15px] text-muted leading-relaxed">{article.excerpt}</p>

            <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-200/60">
              <Image src="/logo.jpeg" alt="AgriMboa" width={32} height={32} className="rounded-lg shadow-sm" />
              <div>
                <p className="text-xs font-bold text-dark">AgriMboa — Equipe editoriale</p>
                <p className="text-[10px] text-muted">Publie le {article.date}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <article className="max-w-3xl mx-auto px-5 py-10">
          <div>
            {article.content.split("\n\n").map((p, i) => (
              <p key={i} className="text-[15px] text-dark/85 leading-[1.85] mb-5 first:first-letter:text-3xl first:first-letter:font-bold first:first-letter:text-green-700 first:first-letter:mr-1 first:first-letter:float-left">{p}</p>
            ))}
          </div>

          {/* Sources */}
          {article.sources && article.sources.length > 0 && (
            <div className="mt-10 p-5 bg-cream rounded-2xl border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-4 h-4 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                <h3 className="text-xs font-bold text-dark uppercase tracking-wider">Sources & references</h3>
              </div>
              <ol className="space-y-2">
                {article.sources.map((src, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[10px] font-bold text-green-600 mt-0.5 flex-shrink-0">[{i + 1}]</span>
                    <a href={src.url} target="_blank" rel="noopener noreferrer"
                      className="text-xs text-muted hover:text-green-700 transition-colors leading-relaxed underline decoration-gray-300 hover:decoration-green-500 underline-offset-2">
                      {src.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* CTA */}
          <div className="mt-8 p-6 bg-gradient-to-br from-green-50 to-green-100/40 rounded-2xl border border-green-200/50">
            <div className="flex items-start gap-4">
              <Image src="/logo.jpeg" alt="AgriMboa" width={40} height={40} className="rounded-xl shadow-sm flex-shrink-0" />
              <div>
                <p className="text-sm font-bold text-green-800 mb-1">Envie de participer a cette revolution ?</p>
                <p className="text-xs text-green-700/70 mb-3 leading-relaxed">
                  AgriMboa connecte producteurs, acheteurs et diaspora autour des produits agricoles camerounais. Telechargez l&apos;application gratuitement.
                </p>
                <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-700 text-white text-xs font-semibold rounded-xl hover:bg-green-800 transition-colors shadow-sm">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.3 2.3-8.636-8.632z" /></svg>
                  Telecharger sur Play Store
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
            <Link href="/actualites" className="text-xs font-medium text-muted hover:text-green-700 transition-colors">
              ← Toutes les actualites
            </Link>
            <Link href="/" className="text-xs font-medium text-muted hover:text-green-700 transition-colors">
              Accueil →
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
