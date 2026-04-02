"use client";

import { motion } from "framer-motion";

const team = [
  {
    name: "Tchamba Tchakounte Edwin",
    role: "Fondateur & CEO",
    title: "Informaticien",
    desc: "Visionnaire derriere AgriMboa. Passionne par le potentiel de la tech pour transformer l'agriculture africaine.",
    initials: "TE",
    gradient: "from-green-600 to-green-800",
  },
  {
    name: "Fandio Jean Jules",
    role: "Co-fondateur",
    title: "Ingenieur Agronome",
    desc: "Expert du secteur agricole camerounais. La connaissance terrain et les problematiques reelles.",
    initials: "FJ",
    gradient: "from-orange-500 to-orange-700",
  },
  {
    name: "Sonhafouo Manfouo Jeannia",
    role: "Co-fondatrice",
    title: "Informaticienne",
    desc: "Architecte technique. Specialisee en developpement mobile et UX adaptee au contexte africain.",
    initials: "SJ",
    gradient: "from-green-500 to-emerald-700",
  },
  {
    name: "Kameni Padji Darcel Andreo",
    role: "Co-fondatrice",
    title: "Informaticienne",
    desc: "Experte en systemes d'information. Architecture backend et integration paiements mobiles.",
    initials: "KD",
    gradient: "from-orange-400 to-amber-600",
  },
];

export default function Team() {
  return (
    <section id="equipe" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold text-orange-500 uppercase tracking-[0.2em] mb-3">L&apos;equipe</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
            Les visages derriere <span className="text-green-700">AgriMboa.</span>
          </h2>
          <p className="text-sm text-muted mt-3 max-w-md mx-auto">
            Une equipe camerounaise pluridisciplinaire alliant informatique et agronomie.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group text-center"
            >
              {/* Avatar */}
              <div className="relative mx-auto mb-4 w-24 h-24">
                <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${m.gradient} flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow group-hover:scale-[1.03] transition-transform`}>
                  <span className="text-2xl font-extrabold text-white/90">{m.initials}</span>
                </div>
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
  );
}
