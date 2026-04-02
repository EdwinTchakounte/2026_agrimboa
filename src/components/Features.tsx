"use client";

import { motion } from "framer-motion";

const features = [
  { emoji: "🛍️", title: "Marketplace", desc: "Achat/vente directe entre producteurs et acheteurs. Recherche, notation, commandes avec double validation.", tag: "Commerce" },
  { emoji: "🚚", title: "Transport integre", desc: "Reseau de transporteurs verifies. Suivi temps reel, estimation de prix, livraison du champ a la porte.", tag: "Logistique" },
  { emoji: "🏬", title: "Stockage connecte", desc: "Entrepots secs, chambres froides, silos. Reservez, suivez l'occupation, reduisez les pertes.", tag: "Conservation" },
  { emoji: "🎓", title: "Formations", desc: "Cours par des experts agronomes. Modules interactifs, quiz, certifications et forum communautaire.", tag: "Education" },
  { emoji: "🤖", title: "IA Agronomique", desc: "Chatbot intelligent disponible 24h/24 pour conseiller les producteurs. Detection de maladies et prediction de rendements en cours de developpement.", tag: "IA" },
  { emoji: "💳", title: "Paiement mobile", desc: "Wallet integre : MTN MoMo et Orange Money. Depot, retrait, paiement. Recus QR automatiques.", tag: "Fintech" },
  { emoji: "🔒", title: "Confiance", desc: "Profils verifies, notations, litiges. Code d'authentification sur chaque transaction.", tag: "Securite" },
  { emoji: "📊", title: "Analytics", desc: "Tableau de bord en temps reel pour chaque role. Ventes, commandes, revenus, performances.", tag: "Data" },
];

export default function Features() {
  return (
    <section id="fonctionnalites" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold text-green-600 uppercase tracking-[0.2em] mb-3">Fonctionnalites</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
            Un ecosysteme <span className="text-green-700">complet.</span>
          </h2>
          <p className="text-sm text-muted mt-3 max-w-lg mx-auto">
            Tous les outils pour digitaliser la chaine de valeur agricole camerounaise, reunis dans une seule application.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-warm rounded-2xl p-5 border border-gray-50 hover:border-green-100 hover:shadow-sm transition-all group"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xl">{f.emoji}</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-muted/50">{f.tag}</span>
              </div>
              <h3 className="text-sm font-bold text-dark mb-1.5">{f.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
