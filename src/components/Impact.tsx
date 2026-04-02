"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const step = target / 50;
    const id = setInterval(() => {
      cur += step;
      if (cur >= target) { setCount(target); clearInterval(id); }
      else setCount(Math.floor(cur));
    }, 30);
    return () => clearInterval(id);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { value: 50, suffix: "+", label: "Utilisateurs pilotes", sub: "Producteurs, acheteurs, professionnels" },
  { value: 4, suffix: "", label: "Regions ciblees", sub: "Ouest, Littoral, Centre, Extreme-Nord" },
  { value: 6, suffix: "", label: "Acteurs connectes", sub: "Roles dans l'ecosysteme" },
  { value: 95, suffix: "%", label: "Satisfaction", sub: "Taux de satisfaction client" },
];

const impacts = [
  { metric: "+40%", title: "Revenus producteurs", desc: "En eliminant les intermediaires, les producteurs recuperent la valeur de leurs recoltes.", color: "green" },
  { metric: "-30%", title: "Pertes post-recolte", desc: "Stockage connecte et transport rapide reduisent drastiquement les pertes.", color: "orange" },
  { metric: "5+", title: "Pays diaspora", desc: "France, Canada, Belgique, USA, UK — les Camerounais commandent depuis chez eux.", color: "green" },
  { metric: "100%", title: "Mobile-first", desc: "Application concue pour fonctionner sur des appareils d'entree de gamme, accessible a tous.", color: "orange" },
];

export default function Impact() {
  return (
    <section id="impact" className="py-20 bg-warm">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold text-green-600 uppercase tracking-[0.2em] mb-3">Impact</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
            Des resultats <span className="text-green-700">concrets.</span>
          </h2>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-14">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl p-5 text-center border border-gray-100"
            >
              <p className="text-3xl font-extrabold text-green-700 mb-1">
                <Counter target={s.value} suffix={s.suffix} />
              </p>
              <p className="text-xs font-bold text-dark mb-0.5">{s.label}</p>
              <p className="text-[10px] text-muted">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Impact cards */}
        <div className="grid sm:grid-cols-2 gap-3">
          {impacts.map((imp, i) => (
            <motion.div
              key={imp.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl p-5 border border-gray-100 flex gap-4 hover:shadow-sm transition-shadow"
            >
              <p className={`text-2xl font-extrabold flex-shrink-0 ${
                imp.color === "green" ? "text-green-600" : "text-orange-500"
              }`}>
                {imp.metric}
              </p>
              <div>
                <h3 className="text-sm font-bold text-dark mb-1">{imp.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{imp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
