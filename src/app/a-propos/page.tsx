"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const team = [
  { name: "Tchamba Tchakounte Edwin", role: "Fondateur & CEO", title: "Informaticien", desc: "Visionnaire derriere AgriMboa. Convaincu que la technologie peut transformer l'agriculture camerounaise et reconnecter la diaspora a ses racines.", initials: "TE", gradient: "from-green-600 to-green-800" },
  { name: "Fandio Jean Jules", role: "Co-fondateur", title: "Ingenieur Agronome", desc: "La connaissance terrain. Expert du secteur agricole camerounais, il apporte les problematiques reelles des producteurs et les solutions adaptees.", initials: "FJ", gradient: "from-orange-500 to-orange-700" },
  { name: "Sonhafouo Manfouo Jeannia", role: "Co-fondatrice", title: "Informaticienne", desc: "Architecte technique de la plateforme. Specialisee en developpement mobile et experience utilisateur adaptee au contexte africain.", initials: "SJ", gradient: "from-green-500 to-emerald-700" },
  { name: "Kameni Padji Darcel Andreo", role: "Co-fondatrice", title: "Informaticienne", desc: "Experte en systemes d'information. En charge de l'architecture backend, des APIs et de l'integration des systemes de paiement mobile.", initials: "KD", gradient: "from-orange-400 to-amber-600" },
];

const timeline = [
  { date: "Sept 2025", title: "Idee & Recherche", desc: "Identification du probleme apres des enquetes terrain aupres de producteurs de l'Ouest et du Littoral." },
  { date: "Nov 2025", title: "Constitution de l'equipe", desc: "Reunion des competences informatique et agronomique pour une approche pluridisciplinaire." },
  { date: "Jan 2026", title: "Developpement du MVP", desc: "Conception et developpement de l'application mobile Flutter avec toutes les fonctionnalites cles." },
  { date: "Mars 2026", title: "Phase pilote", desc: "Lancement avec 50+ utilisateurs pilotes dans les regions Ouest, Littoral, Centre et Extreme-Nord." },
  { date: "Avr 2026", title: "Lancement public", desc: "Application disponible sur Google Play Store. Ouverture a tous les acteurs de la chaine agricole." },
];

const values = [
  { emoji: "🤝", title: "Impact social", desc: "Chaque fonctionnalite est concue pour ameliorer concretement la vie des agriculteurs camerounais." },
  { emoji: "🔍", title: "Transparence", desc: "Double validation, notations, recus QR — la confiance est au coeur de chaque transaction." },
  { emoji: "🌍", title: "Inclusion", desc: "De l'agriculteur rural au membre de la diaspora, chacun trouve sa place dans l'ecosysteme." },
  { emoji: "🚀", title: "Innovation", desc: "IA agronomique, transit international, double tarification — nous repoussons les limites du possible." },
];

export default function AProposPage() {
  return (
    <>
      <Navbar />
      <main className="pt-14">
        {/* Hero */}
        <section className="py-16 bg-white border-b border-gray-50">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-[11px] font-semibold text-orange-500 uppercase tracking-[0.15em] mb-3">A propos</p>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-dark leading-tight mb-4">
                  Nous construisons le <span className="text-green-700">futur de l&apos;agriculture</span> camerounaise.
                </h1>
                <p className="text-[15px] text-muted leading-relaxed">
                  AgriMboa est ne d&apos;un constat simple : le Cameroun nourrit l&apos;Afrique centrale,
                  mais sa chaine de valeur agricole est fragmentee. Des intermediaires captent la valeur,
                  les pertes post-recolte sont massives et la diaspora est deconnectee.
                  Nous avons decide de changer cela.
                </p>
              </div>
              <div className="flex justify-center">
                <Image src="/logo.jpeg" alt="AgriMboa" width={200} height={200} className="rounded-2xl shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-14 bg-warm">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-2">Notre mission</p>
                <p className="text-[15px] text-dark leading-relaxed">
                  Digitaliser et optimiser l&apos;ensemble de la chaine de valeur agricole camerounaise
                  — de la production a la consommation, locale et internationale — en mettant la
                  technologie au service des acteurs qui en ont le plus besoin.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <p className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-2">Notre vision</p>
                <p className="text-[15px] text-dark leading-relaxed">
                  Devenir la plateforme de reference pour l&apos;agriculture connectee en Afrique centrale,
                  en servant de pont numerique entre les producteurs camerounais et les marches mondiaux,
                  a commencer par la diaspora.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-14 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-2xl font-extrabold text-dark mb-8">Nos <span className="text-green-700">valeurs</span></h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {values.map((v, i) => (
                <motion.div key={v.title}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="bg-warm rounded-xl p-5 border border-gray-50">
                  <span className="text-xl">{v.emoji}</span>
                  <h3 className="text-sm font-bold text-dark mt-2 mb-1">{v.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-14 bg-warm">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-2xl font-extrabold text-dark mb-8">L&apos;equipe <span className="text-green-700">fondatrice</span></h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {team.map((m, i) => (
                <motion.div key={m.name}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${m.gradient} flex items-center justify-center mx-auto mb-4`}>
                    <span className="text-xl font-extrabold text-white/90">{m.initials}</span>
                  </div>
                  <h3 className="text-sm font-bold text-dark leading-snug">{m.name}</h3>
                  <p className="text-xs font-semibold text-green-600 mt-0.5">{m.role}</p>
                  <p className="text-[10px] text-muted uppercase tracking-wider mt-0.5 mb-2">{m.title}</p>
                  <p className="text-xs text-muted leading-relaxed">{m.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-14 bg-white">
          <div className="max-w-3xl mx-auto px-5">
            <h2 className="text-2xl font-extrabold text-dark mb-8 text-center">Notre <span className="text-orange-500">parcours</span></h2>
            <div className="space-y-0">
              {timeline.map((t, i) => (
                <motion.div key={t.date}
                  initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-4 pb-6 last:pb-0">
                  {/* Line */}
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                      i === timeline.length - 1 ? "bg-orange-500" : "bg-green-500"
                    }`} />
                    {i < timeline.length - 1 && <div className="w-px flex-1 bg-gray-200 mt-1" />}
                  </div>
                  <div className="pb-4">
                    <p className="text-[10px] font-bold text-muted uppercase">{t.date}</p>
                    <h3 className="text-sm font-bold text-dark mt-0.5">{t.title}</h3>
                    <p className="text-xs text-muted leading-relaxed mt-0.5">{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Regions */}
        <section className="py-14 bg-warm">
          <div className="max-w-6xl mx-auto px-5 text-center">
            <h2 className="text-2xl font-extrabold text-dark mb-8">Regions <span className="text-green-700">ciblees</span></h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { name: "Ouest", desc: "Bafoussam, Dschang, Mbouda", emoji: "🏔️" },
                { name: "Littoral", desc: "Douala, Edea, Penja", emoji: "🌊" },
                { name: "Centre", desc: "Yaounde, Mbalmayo", emoji: "🏛️" },
                { name: "Extreme-Nord", desc: "Maroua, Garoua", emoji: "☀️" },
              ].map((r) => (
                <div key={r.name} className="bg-white rounded-xl p-4 border border-gray-100">
                  <span className="text-2xl">{r.emoji}</span>
                  <p className="text-sm font-bold text-dark mt-2">{r.name}</p>
                  <p className="text-[10px] text-muted">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-green-800 text-center">
          <div className="max-w-md mx-auto px-5">
            <h3 className="text-xl font-bold text-white mb-3">Rejoignez l&apos;aventure</h3>
            <p className="text-sm text-green-200/70 mb-5">AgriMboa est disponible gratuitement sur Google Play.</p>
            <div className="flex gap-2 justify-center">
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 bg-white text-green-800 text-sm font-semibold rounded-xl">
                Telecharger
              </a>
              <Link href="/" className="px-5 py-2.5 bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/20">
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
