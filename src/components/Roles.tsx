"use client";

import { motion } from "framer-motion";

const roles = [
  { emoji: "👨‍🌾", title: "Producteur", desc: "Publiez vos produits, gerez votre boutique, fixez prix locaux & diaspora.", users: "Phase pilote", color: "green" },
  { emoji: "🛒", title: "Acheteur", desc: "Parcourez, comparez, commandez et payez via Mobile Money.", users: "Phase pilote", color: "green" },
  { emoji: "🚛", title: "Transporteur", desc: "Acceptez des missions, suivez vos trajets et vos revenus.", users: "Actif", color: "orange" },
  { emoji: "🏪", title: "Stockeur", desc: "Proposez vos espaces, gerez reservations et occupation.", users: "Actif", color: "orange" },
  { emoji: "🎓", title: "Expert", desc: "Creez des formations, offrez consultations et partagez vos savoirs.", users: "Actif", color: "green" },
  { emoji: "✈️", title: "Transitaire", desc: "Gerez le transit international, douanes et expedition.", users: "Nouveau", color: "orange", isNew: true },
];

export default function Roles() {
  return (
    <section className="py-20 bg-warm">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold text-orange-500 uppercase tracking-[0.2em] mb-3">Ecosysteme</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
            6 acteurs, <span className="text-green-700">1 plateforme.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`relative bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-all group ${
                r.color === "green" ? "hover:border-green-200" : "hover:border-orange-200"
              }`}
            >
              {r.isNew && (
                <span className="absolute top-3 right-3 px-2 py-0.5 bg-orange-100 text-orange-600 text-[10px] font-bold rounded-full">
                  NOUVEAU
                </span>
              )}

              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
                  r.color === "green" ? "bg-green-50" : "bg-orange-50"
                }`}>
                  {r.emoji}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-dark mb-1">{r.title}</h3>
                  <p className="text-xs text-muted leading-relaxed mb-2.5">{r.desc}</p>
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold ${
                    r.color === "green" ? "text-green-600" : "text-orange-500"
                  }`}>
                    <span className={`w-1 h-1 rounded-full ${
                      r.color === "green" ? "bg-green-500" : "bg-orange-400"
                    }`} />
                    {r.users} utilisateurs
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
