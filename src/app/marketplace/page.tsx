"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const flows = [
  {
    id: "producteur",
    title: "Parcours Producteur",
    color: "green",
    steps: [
      { title: "Inscription & profil", desc: "Le producteur cree son compte, renseigne son exploitation (superficie, cultures, localisation) et fait verifier son profil." },
      { title: "Creation de boutique", desc: "Une boutique est automatiquement creee. Le producteur la personnalise avec son nom, sa localisation et sa description." },
      { title: "Publication de produits", desc: "Ajout de produits avec nom, categorie, prix local, prix diaspora (optionnel), quantite, photos et description. Pre-vente possible." },
      { title: "Reception de commandes", desc: "Les acheteurs commandent. Le producteur recoit une notification et peut accepter ou refuser chaque commande." },
      { title: "Double validation", desc: "Apres acceptation, l'acheteur confirme et paye. Le producteur prepare la commande. Aucun paiement sans double accord." },
      { title: "Livraison & paiement", desc: "Le transporteur recupere la commande. A la livraison, le producteur recoit son paiement (moins 4% de commission) sur son wallet." },
    ],
  },
  {
    id: "acheteur",
    title: "Parcours Acheteur",
    color: "orange",
    steps: [
      { title: "Exploration", desc: "L'acheteur parcourt le marketplace par categorie, recherche ou localisation. Chaque produit affiche prix, notation et avis." },
      { title: "Panier intelligent", desc: "Ajout au panier avec regroupement automatique par vendeur. Chaque vendeur = une commande separee pour plus de clarte." },
      { title: "Apercu & validation", desc: "Ecran de confirmation avec detail des articles, montant total, commission et adresse de livraison." },
      { title: "Paiement Mobile Money", desc: "Paiement via MTN MoMo, Orange Money ou wallet AgriMboa. Recu genere automatiquement avec QR code de verification." },
      { title: "Suivi en temps reel", desc: "Suivi de la commande etape par etape : en attente, acceptee, en preparation, en livraison, livree." },
      { title: "Evaluation", desc: "Apres livraison, l'acheteur note le produit et le vendeur. Systeme de litiges disponible si necessaire." },
    ],
  },
];

const otherFlows = [
  {
    emoji: "🚚", title: "Transport", color: "green",
    steps: ["Producteur ou acheteur demande un transport", "Transporteurs disponibles recoivent la mission", "Acceptation + estimation de prix", "Double validation et paiement", "Suivi GPS en temps reel", "Livraison confirmee + paiement au transporteur"],
  },
  {
    emoji: "🏬", title: "Stockage", color: "orange",
    steps: ["Stockeur publie ses espaces (sec, froid, silo)", "Producteur recherche et reserve", "Reservation avec dates, tonnage et tarif", "Double validation et paiement", "Suivi du taux d'occupation", "Fin de reservation + evaluation"],
  },
  {
    emoji: "🎓", title: "Formations", color: "green",
    steps: ["Expert cree une formation avec modules", "Cours avec texte, images, videos, quiz", "Producteurs s'inscrivent (gratuit ou payant)", "Progression module par module", "Evaluation et certification", "Forum communautaire pour echanges"],
  },
];

export default function MarketplacePage() {
  return (
    <>
      <Navbar />
      <main className="pt-14 bg-warm">
        {/* Header */}
        <section className="py-16 bg-white border-b border-gray-50">
          <div className="max-w-6xl mx-auto px-5">
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo.jpeg" alt="AgriMboa" width={40} height={40} className="rounded-lg" />
              <div>
                <p className="text-[11px] font-semibold text-green-600 uppercase tracking-[0.15em]">Comment ca marche</p>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-dark">
                  Le marketplace <span className="text-green-700">AgriMboa</span>
                </h1>
              </div>
            </div>
            <p className="text-[15px] text-muted max-w-xl leading-relaxed">
              Decouvrez pas a pas comment chaque acteur utilise la plateforme.
              De la publication d&apos;un produit a la livraison, tout est securise par notre systeme de double validation.
            </p>
          </div>
        </section>

        {/* Main flows */}
        {flows.map((flow) => (
          <section key={flow.id} className="py-14 border-b border-gray-50">
            <div className="max-w-6xl mx-auto px-5">
              <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="text-2xl font-extrabold text-dark mb-8">
                <span className={flow.color === "green" ? "text-green-700" : "text-orange-500"}>
                  {flow.title}
                </span>
              </motion.h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {flow.steps.map((step, i) => (
                  <motion.div key={step.title}
                    initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-xl p-5 border border-gray-100 hover:border-green-100 transition-all relative">
                    <span className={`text-[10px] font-bold ${
                      flow.color === "green" ? "text-green-500" : "text-orange-400"
                    }`}>ETAPE {String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-sm font-bold text-dark mt-1 mb-1.5">{step.title}</h3>
                    <p className="text-xs text-muted leading-relaxed">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Other flows — compact */}
        <section className="py-14 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-2xl font-extrabold text-dark mb-8">
              Autres <span className="text-green-700">services</span>
            </motion.h2>

            <div className="grid lg:grid-cols-3 gap-4">
              {otherFlows.map((f, fi) => (
                <motion.div key={f.title}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: fi * 0.08 }}
                  className="bg-warm rounded-2xl p-5 border border-gray-50">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl">{f.emoji}</span>
                    <h3 className="text-base font-bold text-dark">{f.title}</h3>
                  </div>
                  <ol className="space-y-2">
                    {f.steps.map((s, i) => (
                      <li key={i} className="flex gap-2.5 text-xs text-muted">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0 ${
                          f.color === "green" ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-500"
                        }`}>{i + 1}</span>
                        <span className="leading-relaxed pt-0.5">{s}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* IA Section */}
        <section id="ia" className="py-14 bg-green-900">
          <div className="max-w-6xl mx-auto px-5">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-center mb-10">
              <p className="text-[11px] font-semibold text-orange-400 uppercase tracking-[0.15em] mb-2">Intelligence Artificielle</p>
              <h2 className="text-3xl font-extrabold text-white">
                Votre agronome <span className="text-orange-400">de poche</span>
              </h2>
              <p className="text-sm text-green-200/60 mt-2 max-w-lg mx-auto">
                Un chatbot IA disponible 24h/24 pour repondre a vos questions agricoles. Et des ambitions fortes pour aller plus loin.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { emoji: "💬", title: "Chatbot agronomique", desc: "Disponible aujourd'hui — posez vos questions sur les cultures, maladies, sols et pratiques agricoles camerounaises. Reponses en temps reel." },
                { emoji: "🔬", title: "Detection de maladies", desc: "En developpement — notre ambition est de permettre le diagnostic par photo des maladies des plantes avec recommandations de traitement." },
                { emoji: "📈", title: "Prediction & Analyse", desc: "Feuille de route — nous travaillons sur la prediction de rendements et l'analyse des sols pour aider les producteurs a optimiser leurs recoltes." },
              ].map((ia, i) => (
                <motion.div key={ia.title}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white/[0.06] rounded-xl p-5 border border-white/[0.08]">
                  <span className="text-2xl">{ia.emoji}</span>
                  <h3 className="text-sm font-bold text-white mt-2 mb-1">{ia.title}</h3>
                  <p className="text-xs text-green-200/60 leading-relaxed">{ia.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-white text-center">
          <div className="max-w-md mx-auto px-5">
            <h3 className="text-xl font-bold text-dark mb-3">Pret a essayer ?</h3>
            <p className="text-sm text-muted mb-5">Telechargez AgriMboa gratuitement sur Google Play.</p>
            <div className="flex gap-2 justify-center">
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 bg-green-700 text-white text-sm font-semibold rounded-xl hover:bg-green-800 transition-colors">
                Telecharger
              </a>
              <Link href="/"
                className="px-5 py-2.5 border border-gray-200 text-sm font-semibold text-dark rounded-xl hover:bg-gray-50 transition-colors">
                Retour accueil
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
