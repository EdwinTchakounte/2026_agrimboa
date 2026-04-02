"use client";

import { motion } from "framer-motion";

const techs = [
  { emoji: "📱", title: "Flutter", desc: "Application mobile cross-platform performante et fluide." },
  { emoji: "🧠", title: "Intelligence Artificielle", desc: "Chatbot agronomique operationnel. Detection de maladies et prediction de rendements en developpement." },
  { emoji: "🏗️", title: "Clean Architecture", desc: "Code modulaire, maintenable et evolutif a long terme." },
  { emoji: "☁️", title: "Cloud & API", desc: "Infrastructure scalable, API temps reel." },
  { emoji: "🔐", title: "Securite", desc: "Authentification, QR codes, verification sur chaque document." },
  { emoji: "💸", title: "Mobile Money", desc: "Integration Orange Money et MTN MoMo pour les paiements locaux." },
];

export default function Technology() {
  return (
    <section className="py-20 bg-dark">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold text-orange-400 uppercase tracking-[0.2em] mb-3">Technologies</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Construit avec les{" "}
            <span className="text-green-400">meilleures technologies.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {techs.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-white/[0.04] rounded-xl p-5 border border-white/[0.06] hover:bg-white/[0.07] transition-colors"
            >
              <div className="flex items-center gap-3 mb-2.5">
                <span className="text-lg">{t.emoji}</span>
                <h3 className="text-sm font-bold text-white">{t.title}</h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
