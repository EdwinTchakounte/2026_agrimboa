"use client";

import { motion } from "framer-motion";

const countries = [
  { name: "France", flag: "🇫🇷" },
  { name: "Canada", flag: "🇨🇦" },
  { name: "Belgique", flag: "🇧🇪" },
  { name: "USA", flag: "🇺🇸" },
  { name: "Allemagne", flag: "🇩🇪" },
  { name: "UK", flag: "🇬🇧" },
  { name: "Suisse", flag: "🇨🇭" },
  { name: "Italie", flag: "🇮🇹" },
];

const steps = [
  { n: "01", title: "Parcourir", desc: "Decouvrez les produits camerounais avec prix en EUR, USD, CAD ou GBP." },
  { n: "02", title: "Commander", desc: "Payez en devise internationale. Le prix s'adapte a votre localisation." },
  { n: "03", title: "Transit", desc: "Un transitaire agree gere connaissement, certificat phytosanitaire, certificat d'origine." },
  { n: "04", title: "Expedition", desc: "Suivi en temps reel du Cameroun jusqu'a votre porte." },
  { n: "05", title: "Reception", desc: "Produits camerounais authentiques livres chez vous, ou que vous soyez." },
  { n: "06", title: "Facture", desc: "Facture internationale certifiee avec QR code et detail de tous les frais." },
];

export default function Diaspora() {
  return (
    <section id="diaspora" className="py-20 bg-green-900 relative overflow-hidden">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: "32px 32px",
      }} />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold text-orange-400 uppercase tracking-[0.2em] mb-3">Innovation exclusive</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            La diaspora camerounaise<br />
            <span className="text-orange-400">reconnectee a ses racines.</span>
          </h2>
          <p className="text-sm text-green-200/70 mt-4 max-w-lg mx-auto">
            Pour la premiere fois, les Camerounais du monde entier peuvent commander
            des produits locaux authentiques et les recevoir chez eux.
          </p>
        </motion.div>

        {/* Countries */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {countries.map((c, i) => (
            <motion.span
              key={c.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/8 backdrop-blur-sm rounded-full border border-white/10 text-white/80 text-xs"
            >
              <span>{c.flag}</span>
              {c.name}
            </motion.span>
          ))}
        </div>

        {/* Double pricing + Transitaire — side by side */}
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {/* Double pricing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/8 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-base font-bold text-white mb-1">Double tarification</h3>
            <p className="text-xs text-green-200/60 mb-5">Le prix s&apos;adapte automatiquement a la localisation de l&apos;acheteur.</p>

            <div className="space-y-2.5">
              <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
                <span className="text-lg">🇨🇲</span>
                <div className="flex-1">
                  <p className="text-[10px] text-green-200/50">Acheteur local</p>
                  <p className="text-lg font-bold text-white">1 500 <span className="text-xs font-normal text-green-200/50">FCFA/kg</span></p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-gradient-to-r from-orange-500/15 to-orange-500/5 rounded-xl px-4 py-3 border border-orange-400/20">
                <span className="text-lg">🇫🇷</span>
                <div className="flex-1">
                  <p className="text-[10px] text-orange-300/70">Acheteur diaspora</p>
                  <p className="text-lg font-bold text-orange-400">4.50 <span className="text-xs font-normal text-orange-300/50">EUR/kg</span></p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Transitaire */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white/8 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h3 className="text-base font-bold text-white mb-1">Transitaire certifie</h3>
            <p className="text-xs text-green-200/60 mb-5">
              Un acteur cle gere toute la chaine d&apos;export internationale.
            </p>

            <div className="space-y-2">
              {[
                "Connaissement (Bill of Lading)",
                "Certificat phytosanitaire",
                "Certificat d'origine",
                "Declaration en douane",
                "Suivi d'expedition international",
              ].map((doc) => (
                <div key={doc} className="flex items-center gap-2.5 text-xs text-white/70">
                  <div className="w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-2.5 h-2.5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {doc}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Process steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-white/5 rounded-xl p-4 border border-white/5 hover:bg-white/8 transition-colors"
            >
              <span className="text-[10px] font-bold text-orange-400/60">{step.n}</span>
              <h4 className="text-sm font-bold text-white mt-0.5 mb-1">{step.title}</h4>
              <p className="text-xs text-green-200/50 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
