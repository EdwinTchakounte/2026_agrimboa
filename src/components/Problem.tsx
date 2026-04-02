"use client";

import { motion } from "framer-motion";

const problems = [
  { icon: "🚫", stat: "60%", title: "Intermediaires abusifs", desc: "Les producteurs perdent jusqu'a 60% de la valeur de leurs recoltes a cause des intermediaires multiples." },
  { icon: "📦", stat: "30%", title: "Pertes post-recolte", desc: "Plus de 30% des recoltes perdues faute de stockage et de transport adaptes." },
  { icon: "🌍", stat: "3M+", title: "Diaspora deconnectee", desc: "Millions de Camerounais a l'etranger sans acces aux produits locaux authentiques." },
  { icon: "📊", stat: "0", title: "Outils numeriques", desc: "Aucune plateforme adaptee aux besoins reels des agriculteurs camerounais." },
];

export default function Problem() {
  return (
    <section id="solution" className="relative py-24 bg-white grain overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green-300/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-3 py-1 bg-orange-50 border border-orange-200/50 text-orange-600 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-5">
            Le constat
          </span>
          <h2 className="text-3xl sm:text-[2.75rem] font-extrabold text-dark leading-tight tracking-tight">
            L&apos;agriculture camerounaise
            <span className="bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent"> merite mieux.</span>
          </h2>
          <p className="mt-4 text-[15px] text-muted leading-relaxed">
            Le Cameroun nourrit l&apos;Afrique centrale, mais sa chaine de valeur agricole est brisee.
          </p>
        </motion.div>

        {/* Problem cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {problems.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative bg-gradient-to-b from-orange-50/60 to-white rounded-2xl p-6 border border-orange-100/50 hover:border-orange-200/80 transition-all hover:shadow-lg hover:shadow-orange-100/50 hover:-translate-y-0.5"
            >
              <span className="text-3xl">{p.icon}</span>
              <p className="text-3xl font-extrabold bg-gradient-to-br from-orange-500 to-orange-400 bg-clip-text text-transparent mt-3 mb-1.5">{p.stat}</p>
              <h3 className="text-sm font-bold text-dark mb-1.5">{p.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Transition */}
        <div className="flex flex-col items-center my-14">
          <div className="w-px h-10 bg-gradient-to-b from-orange-200 to-green-300" />
          <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center shadow-lg shadow-green-600/20 my-2">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </div>
          <div className="w-px h-10 bg-gradient-to-b from-green-300 to-transparent" />
        </div>

        {/* Solution */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-10">
          <span className="inline-block px-3 py-1 bg-green-50 border border-green-200/50 text-green-700 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-5">
            Notre reponse
          </span>
          <h2 className="text-3xl sm:text-[2.75rem] font-extrabold text-dark tracking-tight">
            AgriMboa,
            <span className="bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent"> tout-en-un.</span>
          </h2>
          <p className="mt-4 text-[15px] text-muted leading-relaxed">
            Une seule application qui reunit marketplace, transport, stockage, formations,
            IA agronomique, paiement mobile et export diaspora.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2">
          {[
            { label: "Marketplace directe", color: "green" },
            { label: "Transport & stockage", color: "green" },
            { label: "Vitrine diaspora", color: "orange" },
            { label: "IA agronomique", color: "green" },
            { label: "Mobile Money", color: "orange" },
            { label: "Transitaire certifie", color: "orange" },
          ].map((s) => (
            <span key={s.label} className={`px-3.5 py-2 text-xs font-medium rounded-xl border shadow-sm ${
              s.color === "green"
                ? "bg-green-50 border-green-200/50 text-green-700"
                : "bg-orange-50 border-orange-200/50 text-orange-600"
            }`}>
              {s.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
