"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const countries = [
  { name: "France", flag: "🇫🇷", pop: "300K+" },
  { name: "Canada", flag: "🇨🇦", pop: "50K+" },
  { name: "Belgique", flag: "🇧🇪", pop: "40K+" },
  { name: "USA", flag: "🇺🇸", pop: "80K+" },
  { name: "Allemagne", flag: "🇩🇪", pop: "30K+" },
  { name: "UK", flag: "🇬🇧", pop: "25K+" },
  { name: "Suisse", flag: "🇨🇭", pop: "15K+" },
  { name: "Italie", flag: "🇮🇹", pop: "10K+" },
];

const products = [
  { name: "Piment rouge seche", local: "2 500 FCFA/kg", intl: "8.90 EUR/kg", origin: "Bafoussam, Ouest" },
  { name: "Haricot rouge du Noun", local: "1 200 FCFA/kg", intl: "3.80 EUR/kg", origin: "Foumban, Ouest" },
  { name: "Cacao grade 1", local: "4 500 FCFA/kg", intl: "12.50 EUR/kg", origin: "Mbalmayo, Centre" },
  { name: "Poivre de Penja", local: "15 000 FCFA/kg", intl: "35.00 EUR/kg", origin: "Penja, Littoral" },
  { name: "Ndole seche", local: "3 000 FCFA/kg", intl: "9.50 EUR/kg", origin: "Douala, Littoral" },
  { name: "Tomates sechees bio", local: "1 500 FCFA/kg", intl: "4.50 EUR/kg", origin: "Bafoussam, Ouest" },
];

export default function DiasporaPage() {
  return (
    <>
      <Navbar />
      <main className="pt-14">
        {/* Hero */}
        <section className="py-16 bg-green-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }} />
          <div className="relative max-w-6xl mx-auto px-5">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-[11px] font-semibold text-orange-400 uppercase tracking-[0.15em] mb-3">Innovation exclusive</p>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
                  Vos produits camerounais <span className="text-orange-400">livres chez vous,</span> ou que vous soyez.
                </h1>
                <p className="text-sm text-green-200/70 leading-relaxed mb-6">
                  AgriMboa est la premiere plateforme a connecter directement les producteurs camerounais
                  a la diaspora mondiale, avec un systeme de transit international complet et securise.
                </p>
                <div className="flex flex-wrap gap-2">
                  {countries.slice(0, 4).map((c) => (
                    <span key={c.name} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/8 rounded-full border border-white/10 text-white/80 text-xs">
                      <span>{c.flag}</span>{c.name}
                    </span>
                  ))}
                  <span className="px-2.5 py-1.5 bg-white/5 rounded-full border border-white/10 text-white/50 text-xs">
                    +4 pays
                  </span>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative w-48 h-48">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-green-400/10 rounded-[1.5rem] rotate-3" />
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-[1.5rem] border border-white/20 flex items-center justify-center">
                    <Image src="/logo.jpeg" alt="AgriMboa" width={160} height={160} className="rounded-2xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-14 bg-warm">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-2xl font-extrabold text-dark mb-8">
              Comment <span className="text-green-700">ca marche</span>
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { n: "01", title: "Parcourez la vitrine diaspora", desc: "Filtrez par categorie, recherchez vos produits preferes. Chaque produit affiche son prix en EUR, USD, CAD ou GBP." },
                { n: "02", title: "Ajoutez au panier & payez", desc: "Le prix s'adapte automatiquement a votre localisation. Paiement securise en devise internationale." },
                { n: "03", title: "Un transitaire prend en charge", desc: "Un transitaire agree au Cameroun gere toute la logistique export : emballage, documents, douanes." },
                { n: "04", title: "Documents douaniers generes", desc: "Connaissement, certificat phytosanitaire, certificat d'origine, declaration en douane — tout est gere." },
                { n: "05", title: "Expedition & suivi", desc: "Votre colis est expedie. Suivi en temps reel du Cameroun jusqu'a votre porte avec numero de tracking." },
                { n: "06", title: "Facture internationale", desc: "Facture detaillee : produits, frais transit, douanes export/import, expedition, QR code d'authentification." },
              ].map((step, i) => (
                <motion.div key={step.n}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-xl p-5 border border-gray-100">
                  <span className="text-[10px] font-bold text-orange-400">{step.n}</span>
                  <h3 className="text-sm font-bold text-dark mt-1 mb-1.5">{step.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Double pricing showcase */}
        <section className="py-14 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-2xl font-extrabold text-dark mb-2">
              Double <span className="text-orange-500">tarification</span>
            </h2>
            <p className="text-sm text-muted mb-8">Chaque produit a un prix local (FCFA) et un prix diaspora en devise internationale.</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {products.map((p, i) => (
                <motion.div key={p.name}
                  initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-warm rounded-xl p-4 border border-gray-50">
                  <h3 className="text-sm font-bold text-dark">{p.name}</h3>
                  <p className="text-[10px] text-muted mt-0.5 mb-3">{p.origin}</p>
                  <div className="flex gap-2">
                    <span className="px-2.5 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-md">
                      🇨🇲 {p.local}
                    </span>
                    <span className="px-2.5 py-1 bg-orange-50 text-orange-600 text-xs font-semibold rounded-md">
                      🌍 {p.intl}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Transitaire */}
        <section className="py-14 bg-warm">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <p className="text-[11px] font-semibold text-green-600 uppercase tracking-[0.15em] mb-2">Nouveau role</p>
                <h2 className="text-2xl font-extrabold text-dark mb-4">
                  Le <span className="text-green-700">Transitaire</span> certifie
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-5">
                  Un acteur cle de l&apos;ecosysteme AgriMboa. Le transitaire est un professionnel agree qui gere
                  toute la chaine d&apos;export : documentation, dedouanement et expedition internationale.
                  Son compte doit etre valide par notre equipe avant activation.
                </p>
                <div className="space-y-2">
                  {[
                    "Agrement en douane verifie",
                    "Registre de commerce (RCCM) valide",
                    "Couverture de multiples pays de destination",
                    "Gestion complete des documents douaniers",
                    "Suivi d'expedition avec tracking international",
                    "Systeme de notation et d'evaluation",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-dark">
                      <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-2.5 h-2.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="text-sm font-bold text-dark mb-4">Documents geres par le transitaire</h3>
                  {[
                    { doc: "Connaissement (Bill of Lading)", desc: "Document de transport maritime attestant la prise en charge des marchandises." },
                    { doc: "Certificat phytosanitaire", desc: "Garantit que les produits agricoles sont exempts de parasites et maladies." },
                    { doc: "Certificat d'origine", desc: "Atteste la provenance camerounaise des produits pour les douanes du pays de destination." },
                    { doc: "Declaration en douane", desc: "Formalites douanieres export (Cameroun) et import (pays de destination)." },
                  ].map((d) => (
                    <div key={d.doc} className="py-3 border-b border-gray-50 last:border-0">
                      <p className="text-xs font-bold text-dark">{d.doc}</p>
                      <p className="text-[11px] text-muted mt-0.5">{d.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Diaspora countries */}
        <section className="py-14 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-2xl font-extrabold text-dark mb-8">
              Pays <span className="text-orange-500">couverts</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {countries.map((c, i) => (
                <motion.div key={c.name}
                  initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-warm rounded-xl p-4 border border-gray-50 text-center">
                  <span className="text-3xl">{c.flag}</span>
                  <p className="text-sm font-bold text-dark mt-2">{c.name}</p>
                  <p className="text-[10px] text-muted">Diaspora : {c.pop}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-gradient-to-r from-green-700 to-green-800 text-center">
          <div className="max-w-md mx-auto px-5">
            <h3 className="text-xl font-bold text-white mb-3">Retrouvez les saveurs du Cameroun</h3>
            <p className="text-sm text-green-200/70 mb-5">Telechargez AgriMboa et commandez vos produits preferes.</p>
            <div className="flex gap-2 justify-center">
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 bg-white text-green-800 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                Telecharger
              </a>
              <Link href="/" className="px-5 py-2.5 bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/15 transition-colors">
                Accueil
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
