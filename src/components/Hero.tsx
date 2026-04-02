"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const f = (d: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: d } });

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-warm grain">
      {/* Organic shapes */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-green-200/30 via-green-100/20 to-transparent blur-3xl" />
      <div className="absolute bottom-[-15%] left-[-8%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-orange-200/25 via-orange-100/15 to-transparent blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-5 pt-24 pb-10 sm:pt-28 sm:pb-14 w-full">

        {/* ═══ MOBILE HERO ═══ */}
        <div className="lg:hidden">
          {/* Badge */}
          <motion.div {...f(0)} className="text-center mb-5">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-green-200/60 text-green-700 text-[10px] font-semibold rounded-full shadow-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
              </span>
              Disponible sur Play Store
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 {...f(0.07)} className="text-center text-[2rem] sm:text-[2.6rem] leading-[1.08] font-extrabold tracking-[-0.03em] mb-3">
            <span className="text-dark">Du Champ, </span>
            <span className="bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent">a la Ville.</span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent">Au Monde.</span>
          </motion.h1>

          <motion.p {...f(0.1)} className="text-center text-[13px] text-muted leading-[1.6] max-w-xs mx-auto mb-5">
            La plateforme AgriTech qui connecte producteurs, acheteurs
            et <span className="text-orange-600 font-semibold">diaspora</span> avec <span className="text-green-700 font-semibold">IA integree</span>.
          </motion.p>

          {/* ── Phone mockup mobile (incliné, capture réelle) ── */}
          <motion.div {...f(0.15)} className="relative flex justify-center mb-6" style={{ perspective: '800px' }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-56 h-56 bg-gradient-to-br from-green-200/30 to-orange-200/20 rounded-full blur-2xl" />
            </div>

            <div className="relative" style={{ width: 190, height: 380, transform: 'rotateY(-6deg) rotateX(2deg)', transformStyle: 'preserve-3d' }}>
              {/* Phone frame */}
              <div className="absolute inset-0 bg-[#111] rounded-[30px] p-[8px] shadow-[0_20px_50px_rgba(0,0,0,0.25),0_8px_20px_rgba(0,0,0,0.12)]" style={{ border: '1.5px solid #333' }}>
                {/* Notch */}
                <div className="absolute top-[8px] left-1/2 -translate-x-1/2 w-16 h-[18px] bg-[#111] rounded-b-2xl z-10" />
                {/* Screen — vraie capture */}
                <div className="w-full h-full rounded-[22px] overflow-hidden">
                  <Image
                    src="/capture.jpeg"
                    alt="AgriMboa App"
                    width={174}
                    height={364}
                    className="w-full h-full object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Mini floating cards around phone */}
            <div className="absolute -left-3 top-10 animate-float bg-white rounded-xl shadow-lg shadow-gray-200/60 px-2.5 py-1.5 flex items-center gap-1.5 border border-gray-100 z-20">
              <span className="text-sm">🤖</span>
              <div><p className="text-[7px] text-muted">IA</p><p className="text-[9px] font-bold text-green-700">Active</p></div>
            </div>
            <div className="absolute -right-4 top-24 animate-float-2 bg-white rounded-xl shadow-lg shadow-gray-200/60 px-2.5 py-1.5 flex items-center gap-1.5 border border-gray-100 z-20">
              <span className="text-sm">🌍</span>
              <div><p className="text-[7px] text-muted">Diaspora</p><p className="text-[9px] font-bold text-orange-600">5 pays</p></div>
            </div>
            <div className="absolute -left-1 bottom-16 animate-float bg-white rounded-xl shadow-lg shadow-gray-200/60 px-2.5 py-1.5 flex items-center gap-1.5 border border-gray-100 z-20">
              <div className="w-5 h-5 bg-[#FF6600] rounded-md flex items-center justify-center"><span className="text-[8px] text-white font-bold">OM</span></div>
              <div><p className="text-[7px] text-muted">Paiement</p><p className="text-[9px] font-bold text-[#FF6600]">Orange Money</p></div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div {...f(0.2)} className="flex flex-col sm:flex-row gap-2 sm:justify-center mb-6">
            <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-green-700 text-white text-[13px] font-semibold rounded-2xl shadow-lg shadow-green-700/20">
              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.3 2.3-8.636-8.632z" /></svg>
              Telecharger l&apos;app
            </a>
            <Link href="/marketplace"
              className="flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold text-dark bg-white border border-gray-200 rounded-2xl shadow-sm">
              Explorer la solution
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div {...f(0.25)} className="flex justify-center gap-6">
            {[
              { v: "50+", l: "Utilisateurs", c: "text-green-700" },
              { v: "4", l: "Regions", c: "text-orange-500" },
              { v: "6", l: "Acteurs", c: "text-green-700" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <p className={`text-lg font-extrabold ${s.c}`}>{s.v}</p>
                <p className="text-[9px] text-muted">{s.l}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ═══ DESKTOP HERO ═══ */}
        <div className="hidden lg:grid lg:grid-cols-[1.1fr_auto] gap-12 items-center">
          {/* Left */}
          <div>
            <motion.div {...f(0)}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-green-200/60 text-green-700 text-[11px] font-semibold rounded-full shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                Disponible sur Google Play Store
              </span>
            </motion.div>

            <motion.h1 {...f(0.07)} className="mt-6 text-[3.2rem] xl:text-[3.6rem] leading-[1.06] font-extrabold tracking-[-0.03em]">
              <span className="text-dark">Du Champ,</span>
              <br />
              <span className="bg-gradient-to-r from-green-700 via-green-600 to-green-500 bg-clip-text text-transparent">a la Ville.</span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300 bg-clip-text text-transparent">Au Monde.</span>
            </motion.h1>

            <motion.p {...f(0.14)} className="mt-5 text-[15px] text-muted leading-[1.7] max-w-lg">
              La plateforme AgriTech camerounaise qui connecte producteurs, acheteurs,
              transporteurs et la <span className="text-orange-600 font-semibold">diaspora mondiale</span> autour
              des produits agricoles locaux — avec <span className="text-green-700 font-semibold">IA integree</span>.
            </motion.p>

            <motion.div {...f(0.2)} className="mt-7 flex gap-3">
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-6 py-3 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold rounded-2xl transition-all shadow-lg shadow-green-700/20 hover:-translate-y-0.5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.3 2.3-8.636-8.632z" /></svg>
                Telecharger l&apos;app
                <svg className="w-4 h-4 opacity-50 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </a>
              <Link href="/marketplace"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-dark bg-white border border-gray-200 rounded-2xl hover:border-green-200 hover:bg-green-50/30 transition-all shadow-sm hover:-translate-y-0.5">
                Explorer la solution
              </Link>
            </motion.div>

            <motion.div {...f(0.27)} className="mt-9 flex gap-10">
              {[
                { v: "50+", l: "Utilisateurs pilotes", c: "text-green-700" },
                { v: "4", l: "Regions ciblees", c: "text-orange-500" },
                { v: "6", l: "Roles acteurs", c: "text-green-700" },
              ].map((s) => (
                <div key={s.l}>
                  <p className={`text-2xl font-extrabold ${s.c} tracking-tight`}>{s.v}</p>
                  <p className="text-[11px] text-muted mt-0.5">{s.l}</p>
                </div>
              ))}
            </motion.div>

            <motion.div {...f(0.33)} className="mt-7 flex items-center gap-2.5 flex-wrap">
              {[
                  { label: "Orange Money", color: "border-[#FF6600]/20 text-[#FF6600] bg-orange-50" },
                  { label: "MTN MoMo", color: "border-[#FFCC02]/30 text-amber-700 bg-yellow-50" },
                  { label: "IA Agronomique", color: "border-green-200 text-green-700 bg-green-50" },
                  { label: "Diaspora", color: "border-orange-200 text-orange-600 bg-orange-50" },
                ].map((t) => (
                  <span key={t.label} className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg border ${t.color}`}>{t.label}</span>
                ))}
            </motion.div>
          </div>

          {/* Right — Phone */}
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="relative">
            <div className="absolute inset-0 scale-110 bg-gradient-to-br from-green-300/20 via-transparent to-orange-300/15 rounded-[60px] blur-2xl" />
            <div className="phone-frame animate-float relative z-10">
              <div className="phone-screen">
                <div className="h-full flex flex-col bg-[#F8FAF8]">
                  <div className="flex items-center justify-between px-5 pt-8 pb-2 bg-white">
                    <div className="flex items-center gap-2">
                      <Image src="/logo.jpeg" alt="" width={22} height={22} className="rounded-md" />
                      <span className="text-[11px] font-bold text-[#111]">Agri<span className="text-[#15803d]">Mboa</span></span>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-[#15803d]/10 flex items-center justify-center">
                      <svg className="w-3 h-3 text-[#15803d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                    </div>
                  </div>
                  <div className="px-4 py-2"><div className="bg-gray-100 rounded-xl px-3 py-2 flex items-center gap-2"><svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg><span className="text-[9px] text-gray-400">Rechercher un produit...</span></div></div>
                  <div className="flex gap-1.5 px-4 py-1">{["Tout", "Legumes", "Fruits", "Cereales"].map((c, i) => (<span key={c} className={`px-2.5 py-1 rounded-full text-[8px] font-medium ${i === 0 ? "bg-[#15803d] text-white" : "bg-gray-100 text-gray-500"}`}>{c}</span>))}</div>
                  <div className="flex-1 px-4 pt-2 pb-3 space-y-2 overflow-hidden">
                    {[{ name: "Tomates fraiches", price: "1 500", loc: "Bafoussam", r: "4.8", g: "from-red-100 to-red-50", b: false },{ name: "Cacao grade 1", price: "4 500", loc: "Mbalmayo", r: "4.9", g: "from-amber-100 to-amber-50", b: true },{ name: "Piment rouge", price: "2 500", loc: "Bafoussam", r: "4.4", g: "from-orange-100 to-orange-50", b: true }].map((p) => (
                      <div key={p.name} className="bg-white rounded-xl p-2.5 flex gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                        <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${p.g} flex items-center justify-center flex-shrink-0 relative`}><span className="text-base">🌿</span>{p.b && <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#8E24AA] rounded-full flex items-center justify-center"><span className="text-[5px] text-white">✈</span></span>}</div>
                        <div className="flex-1 min-w-0"><p className="text-[9px] font-bold text-[#111] truncate">{p.name}</p><p className="text-[7px] text-gray-400">{p.loc}</p><div className="flex items-center justify-between mt-1"><span className="text-[9px] font-bold text-[#15803d]">{p.price} FCFA</span><span className="text-[7px] text-gray-400">⭐ {p.r}</span></div></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-around px-2 py-2 bg-white border-t border-gray-100">
                    {[{ i: "🏠", l: "Accueil", a: true },{ i: "🛍", l: "Marche", a: false },{ i: "📦", l: "Commandes", a: false },{ i: "💬", l: "Messages", a: false },{ i: "👤", l: "Profil", a: false }].map((t) => (
                      <div key={t.l} className="flex flex-col items-center gap-0.5"><span className="text-[10px]">{t.i}</span><span className={`text-[6px] font-medium ${t.a ? "text-[#15803d]" : "text-gray-400"}`}>{t.l}</span></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Floating cards */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="absolute -left-28 top-12 animate-float-2 z-20">
              <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 px-3.5 py-2.5 flex items-center gap-2.5 border border-gray-100"><div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center text-sm">🤖</div><div><p className="text-[9px] text-muted">IA Agronomique</p><p className="text-[11px] font-bold text-green-700">Diagnostic IA</p></div></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="absolute -right-24 top-1/3 animate-float z-20">
              <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 px-3.5 py-2.5 flex items-center gap-2.5 border border-gray-100"><div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center text-sm">🌍</div><div><p className="text-[9px] text-muted">Diaspora</p><p className="text-[11px] font-bold text-orange-600">5+ pays</p></div></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="absolute -left-20 bottom-20 animate-float-2 z-20">
              <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 px-3.5 py-2.5 flex items-center gap-2.5 border border-gray-100"><div className="w-8 h-8 bg-[#FF6600]/10 rounded-lg flex items-center justify-center text-[10px] font-bold text-[#FF6600]">OM</div><div><p className="text-[9px] text-muted">Paiement</p><p className="text-[11px] font-bold text-[#FF6600]">Orange Money</p></div></div>
            </motion.div>
          </motion.div>
        </div>

        {/* Quick nav — shared */}
        <motion.div {...f(0.35)} className="mt-12 lg:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { emoji: "🛍️", title: "Marketplace", desc: "Achat & vente directe", href: "/marketplace", b: "hover:border-green-200" },
            { emoji: "🌍", title: "Diaspora", desc: "Export international", href: "/diaspora", b: "hover:border-orange-200" },
            { emoji: "🤖", title: "IA & Formations", desc: "Conseil intelligent", href: "/marketplace#ia", b: "hover:border-green-200" },
            { emoji: "📰", title: "Actualites", desc: "L'agri au Cameroun", href: "/actualites", b: "hover:border-orange-200" },
          ].map((c) => (
            <Link key={c.title} href={c.href}
              className={`group bg-white rounded-2xl p-4 border border-gray-100 ${c.b} hover:shadow-md transition-all hover:-translate-y-0.5`}>
              <span className="text-2xl">{c.emoji}</span>
              <h3 className="text-[13px] font-bold text-dark mt-2.5 group-hover:text-green-700 transition-colors">{c.title}</h3>
              <p className="text-[11px] text-muted mt-0.5">{c.desc}</p>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
