"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line,
} from "recharts";

const f = (d: number) => ({ initial: { opacity: 0, y: 16 } as const, whileInView: { opacity: 1, y: 0 } as const, viewport: { once: true } as const, transition: { delay: d } });

const G = "#15803d";
const GL = "#4ade80";
const O = "#f97316";
const OL = "#fdba74";

// ── DATA ──

const pibEvolution = [
  { year: "2019", agriculture: 310, nonAgri: 1200 },
  { year: "2020", agriculture: 318, nonAgri: 1180 },
  { year: "2021", agriculture: 325, nonAgri: 1240 },
  { year: "2022", agriculture: 335, nonAgri: 1310 },
  { year: "2023", agriculture: 342, nonAgri: 1380 },
  { year: "2024", agriculture: 349, nonAgri: 1450 },
  { year: "2025", agriculture: 358, nonAgri: 1520 },
];

const productionCacao = [
  { campagne: "19/20", tonnes: 250000 },
  { campagne: "20/21", tonnes: 257000 },
  { campagne: "21/22", tonnes: 262000 },
  { campagne: "22/23", tonnes: 270000 },
  { campagne: "23/24", tonnes: 266725 },
  { campagne: "24/25", tonnes: 309518 },
];

const exportRevenues = [
  { period: "H1 2022", value: 1180 },
  { period: "H2 2022", value: 1250 },
  { period: "H1 2023", value: 1320 },
  { period: "H2 2023", value: 1410 },
  { period: "H1 2024", value: 1490 },
  { period: "H2 2024", value: 1580 },
  { period: "H1 2025", value: 1705 },
];

const repartitionPIB = [
  { name: "Agriculture", value: 22, color: G },
  { name: "Services", value: 45, color: O },
  { name: "Industrie", value: 20, color: "#3b82f6" },
  { name: "Petrole", value: 5, color: "#6b7280" },
  { name: "Autres", value: 8, color: "#d1d5db" },
];

const mobileMoneyData = [
  { name: "Orange Money", users: 11, color: "#FF6600" },
  { name: "MTN MoMo", users: 6, color: "#FFCC02" },
];

const pertesParFiliere = [
  { filiere: "Tomate", perte: 45 },
  { filiere: "Plantain", perte: 35 },
  { filiere: "Mais", perte: 20 },
  { filiere: "Manioc", perte: 25 },
  { filiere: "Haricot", perte: 15 },
  { filiere: "Cacao", perte: 8 },
];

const diasporaTransferts = [
  { year: "2018", montant: 320 },
  { year: "2019", montant: 380 },
  { year: "2020", montant: 290 },
  { year: "2021", montant: 410 },
  { year: "2022", montant: 480 },
  { year: "2023", montant: 540 },
  { year: "2024", montant: 603 },
];

const agritechRadar = [
  { axis: "Marketplace", cameroun: 30, potentiel: 90 },
  { axis: "Logistique", cameroun: 15, potentiel: 85 },
  { axis: "Stockage", cameroun: 20, potentiel: 80 },
  { axis: "IA/Conseil", cameroun: 5, potentiel: 75 },
  { axis: "Mobile Money", cameroun: 70, potentiel: 95 },
  { axis: "Export", cameroun: 25, potentiel: 85 },
];

const croissanceAgritech = [
  { year: "2016", startups: 82 },
  { year: "2017", startups: 105 },
  { year: "2018", startups: 130 },
  { year: "2019", startups: 155 },
  { year: "2020", startups: 140 },
  { year: "2021", startups: 190 },
  { year: "2022", startups: 260 },
  { year: "2023", startups: 340 },
  { year: "2024", startups: 400 },
];

const productionTable = [
  { product: "Cacao", volume: "309 518 T", growth: "+13%", revenue: "1 000+ Mds FCFA", price: "3 210-5 400 FCFA/kg", rank: "5e mondial", up: true },
  { product: "Cafe robusta", volume: "11 637 T", growth: "+10%", revenue: "3,5 Mds FCFA FOB", price: "Record historique", rank: "Depasse cacao en valeur", up: true },
  { product: "Banane plantain", volume: "4,5 M T", growth: "+3%", revenue: "Marche local", price: "1 500-2 500 F/regime", rank: "1er CEMAC", up: true },
  { product: "Cereales", volume: "TCAC 7,2%", growth: "Forte hausse", revenue: "Prioritaire", price: "—", rank: "Securite alimentaire", up: true },
  { product: "Coton", volume: "260 000 T", growth: "-2%", revenue: "Export Nord", price: "250 F/kg", rank: "5e africain", up: false },
];

const opportunites = [
  { icon: "🔗", title: "Intermediaires", problem: "60% de valeur captee par les intermediaires", market: "600+ Mds FCFA/an", color: "green" },
  { icon: "📦", title: "Pertes post-recolte", problem: "20-40% de production perdue (FAO)", market: "200+ Mds FCFA", color: "orange" },
  { icon: "🌍", title: "Diaspora", problem: "6M Camerounais, transferts 603 M$ mais 0,9% PIB", market: "Dizaines Mds FCFA", color: "green" },
  { icon: "💳", title: "Mobile Money", problem: "42% de penetration mais 0% integre a l'agri", market: "12M utilisateurs", color: "orange" },
  { icon: "🤖", title: "Conseil IA", problem: "1 agronome pour 5 000 exploitants", market: "2M menages", color: "green" },
  { icon: "🚚", title: "Logistique", problem: "Aucun reseau structure champ → ville", market: "Massif", color: "orange" },
];

const regions = [
  { name: "Ouest", emoji: "🏔️", capital: "Bafoussam", pop: "1,9M", cultures: "Mais, tomate, haricot, cafe", atout: "Grenier du Cameroun" },
  { name: "Littoral", emoji: "🌊", capital: "Douala", pop: "3,4M", cultures: "Plantain, cacao, palmier", atout: "Hub logistique et export" },
  { name: "Centre", emoji: "🏛️", capital: "Yaounde", pop: "4,2M", cultures: "Cacao, manioc, arachide", atout: "Marche de consommation" },
  { name: "Extreme-Nord", emoji: "☀️", capital: "Maroua", pop: "4,3M", cultures: "Sorgho, mil, oignon, coton", atout: "Zone cerealiere strategique" },
];

const allSources = [
  { label: "Trading Economics — PIB agriculture Cameroun", url: "https://fr.tradingeconomics.com/cameroon/gdp-from-agriculture" },
  { label: "Mordor Intelligence — Marche agricole Cameroun", url: "https://www.mordorintelligence.com/fr/industry-reports/agriculture-in-cameroon-industry" },
  { label: "Tresor / FMI — Indicateurs Cameroun", url: "https://www.tresor.economie.gouv.fr/Pays/CM/indicateurs-et-conjoncture" },
  { label: "Business in Cameroon — Exports H1 2025", url: "https://www.businessincameroon.com/public-management/2501-15652-cameroon-s-export-revenues-rise-14-in-h1-2025-driven-by-cocoa" },
  { label: "Investir au Cameroun — Cacao 309 518 T", url: "https://www.investiraucameroun.com/agriculture/0708-22321-cacao-le-cameroun-affiche-une-production-record-de-309-518-tonnes-13-au-cours-de-la-campagne-2024-2025" },
  { label: "Ecofin Agency — Cafe exports triple", url: "https://www.ecofinagency.com/news-agriculture/3001-52415-cameroon-coffee-export-earnings-triple-in-2024-2025-as-prices-rebound" },
  { label: "Banque Mondiale — Diaspora 603 M$", url: "https://www.camer.be/88821/12:1/cameroun-quel-est-limpact-reel-des-fonds-envoyes-par-la-diaspora-cameroon.html" },
  { label: "PNUD — Diaspora 0,9% PIB", url: "https://www.agenceecofin.com/economie/2404-76012-les-envois-de-fonds-de-la-diaspora-du-cameroun-une-faible-contribution-de-0-9-au-pib-pnud" },
  { label: "Business in Cameroon — Orange Money 11M", url: "https://www.businessincameroon.com/finance/2805-14703-cameroon-emerges-as-key-market-for-orange-money-in-africa" },
  { label: "La Finance Digitale — AgriTech +110%", url: "https://www.lafinancedigitale.com/index.php/articles/en-afrique-lecosysteme-agri-tech-evolue-de-110-depuis-2016" },
  { label: "CIRAD — Digitalisation +30-50% rendements", url: "https://www.cirad.fr/les-actualites-du-cirad/actualites/2024/appropriation-du-numerique-dans-l-agriculture-ouest-africaine" },
  { label: "Ecofin — AgriTech 282M Africains", url: "https://www.agenceecofin.com/actualites-numerique/1601-124957-l-agritech-peut-contribuer-a-eradiquer-la-faim-chez-282-millions-d-africains-d-ici-2030" },
  { label: "Banque Mondiale — Plateformes numeriques Afrique Ouest", url: "https://www.banquemondiale.org/fr/results/2025/03/04/afw-from-fields-to-markets-the-role-of-digital-platforms-in-west-africa-agricultural-success" },
  { label: "BAD — Programme PARPAC", url: "https://www.afdb.org/en/documents/cameroon-programme-dappui-au-renforcement-de-la-production-agricole-au-cameroun-parpac-rapport-dachevement-de-projet" },
  { label: "APHLIS — Pertes post-recolte Cameroun", url: "https://www.aphlis.net/fr/data/tables/dry-weight-losses/CM/millet/all-years" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 text-xs">
      <p className="font-bold text-dark mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-medium">{p.name}: {p.value.toLocaleString()}</p>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="pt-14">
        {/* ── HEADER ── */}
        <section className="py-12 bg-gradient-to-b from-green-900 via-green-800 to-green-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl" />
          <div className="relative max-w-6xl mx-auto px-5">
            <div className="flex items-center gap-3 mb-3">
              <Image src="/logo.jpeg" alt="AgriMboa" width={36} height={36} className="rounded-xl" />
              <p className="text-[10px] font-semibold text-orange-400 uppercase tracking-[0.15em]">Observatoire AgriMboa</p>
            </div>
            <h1 className="text-2xl sm:text-[2rem] font-extrabold text-white tracking-tight leading-tight">
              L&apos;agriculture camerounaise<br /><span className="text-orange-400">en chiffres</span>
            </h1>
            <p className="mt-3 text-sm text-green-200/60 max-w-md leading-relaxed">
              Donnees sourcees sur l&apos;etat du secteur. Chaque chiffre est une opportunite.
            </p>

            {/* Mini stats banner */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { v: "22%", l: "du PIB", s: "Trading Economics" },
                { v: "55%", l: "pop. active", s: "Mordor Intelligence" },
                { v: "+14%", l: "exports H1 2025", s: "Business in Cameroon" },
                { v: "3,8%", l: "croissance 2025", s: "FMI" },
              ].map((s) => (
                <div key={s.l} className="bg-white/[0.06] rounded-xl px-3 py-2.5 border border-white/[0.06]">
                  <p className="text-xl font-extrabold text-white">{s.v}</p>
                  <p className="text-[10px] text-green-200/60">{s.l}</p>
                  <p className="text-[8px] text-green-200/30 mt-1 italic">{s.s}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PIB EVOLUTION ── */}
        <section className="py-10 bg-warm">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid lg:grid-cols-[1fr_320px] gap-6">
              <motion.div {...f(0)} className="bg-white rounded-2xl p-5 border border-gray-100">
                <h3 className="text-sm font-bold text-dark mb-1">PIB Agriculture — Evolution (Mds FCFA)</h3>
                <p className="text-[10px] text-muted mb-4">Source : Trading Economics / INS</p>
                <div className="h-52 sm:h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={pibEvolution}>
                      <defs>
                        <linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={G} stopOpacity={0.15} />
                          <stop offset="100%" stopColor={G} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={35} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="agriculture" stroke={G} fill="url(#gArea)" strokeWidth={2.5} name="Agriculture" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              <motion.div {...f(0.05)} className="bg-white rounded-2xl p-5 border border-gray-100">
                <h3 className="text-sm font-bold text-dark mb-1">Repartition du PIB</h3>
                <p className="text-[10px] text-muted mb-2">Source : Tresor / Wikipedia</p>
                <div className="h-44 sm:h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={repartitionPIB} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={2} dataKey="value" stroke="none">
                        {repartitionPIB.map((e, i) => <Cell key={i} fill={e.color} />)}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center">
                  {repartitionPIB.map((r) => (
                    <span key={r.name} className="flex items-center gap-1 text-[9px] text-muted">
                      <span className="w-2 h-2 rounded-full" style={{ background: r.color }} />{r.name} {r.value}%
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── PRODUCTIONS ── */}
        <section className="py-10 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-lg font-extrabold text-dark mb-1">Productions <span className="text-orange-500">cles</span></h2>
            <p className="text-[10px] text-muted mb-5">Campagnes 2024-2025 — MINADER / Investir au Cameroun</p>

            <div className="grid lg:grid-cols-[1fr_1fr] gap-4 mb-6">
              {/* Cacao chart */}
              <motion.div {...f(0)} className="bg-warm rounded-2xl p-5 border border-gray-50">
                <h3 className="text-xs font-bold text-dark mb-1">Production cacao (tonnes)</h3>
                <p className="text-[9px] text-muted mb-3">Record de 309 518 T en 2024-2025</p>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={productionCacao}>
                      <XAxis dataKey="campagne" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={40} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="tonnes" fill={O} radius={[4, 4, 0, 0]} name="Tonnes" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Export revenues */}
              <motion.div {...f(0.05)} className="bg-warm rounded-2xl p-5 border border-gray-50">
                <h3 className="text-xs font-bold text-dark mb-1">Recettes export (Mds FCFA)</h3>
                <p className="text-[9px] text-muted mb-3">+14% au H1 2025 — Business in Cameroon</p>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={exportRevenues}>
                      <XAxis dataKey="period" tick={{ fontSize: 8, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={35} />
                      <Tooltip content={<CustomTooltip />} />
                      <Line type="monotone" dataKey="value" stroke={G} strokeWidth={2.5} dot={{ fill: G, r: 3 }} name="Mds FCFA" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>

            {/* Table */}
            <motion.div {...f(0.1)} className="bg-warm rounded-2xl border border-gray-50 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-200/50">
                    {["Filiere", "Volume", "Croissance", "Revenus", "Prix", "Position"].map((h, i) => (
                      <th key={h} className={`text-left py-3 px-4 font-bold text-muted uppercase tracking-wider text-[9px] ${i > 2 ? "hidden sm:table-cell" : ""}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {productionTable.map((p) => (
                    <tr key={p.product} className="border-b border-gray-50 last:border-0">
                      <td className="py-2.5 px-4 font-bold text-dark">{p.product}</td>
                      <td className="py-2.5 px-4">{p.volume}</td>
                      <td className="py-2.5 px-4"><span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${p.up ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>{p.growth}</span></td>
                      <td className="py-2.5 px-4 text-muted hidden sm:table-cell">{p.revenue}</td>
                      <td className="py-2.5 px-4 text-muted hidden sm:table-cell">{p.price}</td>
                      <td className="py-2.5 px-4 text-muted hidden sm:table-cell">{p.rank}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </section>

        {/* ── PERTES + MOBILE MONEY ── */}
        <section className="py-10 bg-warm">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid lg:grid-cols-2 gap-4">
              {/* Pertes post-recolte */}
              <motion.div {...f(0)} className="bg-white rounded-2xl p-5 border border-gray-100">
                <h3 className="text-sm font-bold text-dark mb-1">Pertes post-recolte par filiere (%)</h3>
                <p className="text-[9px] text-muted mb-3">Estimation FAO / APHLIS — 20 a 40% en moyenne</p>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={pertesParFiliere} layout="vertical">
                      <XAxis type="number" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} domain={[0, 50]} />
                      <YAxis type="category" dataKey="filiere" tick={{ fontSize: 10, fill: "#374151" }} axisLine={false} tickLine={false} width={60} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="perte" fill="#ef4444" radius={[0, 4, 4, 0]} name="% perdu" barSize={14} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Mobile Money */}
              <motion.div {...f(0.05)} className="bg-white rounded-2xl p-5 border border-gray-100">
                <h3 className="text-sm font-bold text-dark mb-1">Mobile Money au Cameroun</h3>
                <p className="text-[9px] text-muted mb-4">42,4% de penetration — 12M utilisateurs</p>
                <div className="space-y-3">
                  {mobileMoneyData.map((m) => (
                    <div key={m.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold" style={{ color: m.color }}>{m.name}</span>
                        <span className="text-xs font-bold text-dark">{m.users}M utilisateurs</span>
                      </div>
                      <div className="h-5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${(m.users / 12) * 100}%` }} viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full rounded-full" style={{ background: m.color }} />
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 border-t border-gray-50">
                    <span className="text-[10px] text-muted">100 000+ points de vente Orange Money</span>
                    <span className="text-[10px] text-muted">200 000+ emplois crees</span>
                  </div>
                </div>
                <p className="text-[8px] text-muted/50 mt-3 italic">Source : Business in Cameroon / Orange / MTN</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── DIASPORA + AGRITECH ── */}
        <section className="py-10 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid lg:grid-cols-2 gap-4">
              {/* Diaspora */}
              <motion.div {...f(0)} className="bg-warm rounded-2xl p-5 border border-gray-50">
                <h3 className="text-sm font-bold text-dark mb-1">Transferts diaspora (M$)</h3>
                <p className="text-[9px] text-muted mb-3">6M de Camerounais a l&apos;etranger — Banque Mondiale</p>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={diasporaTransferts}>
                      <defs>
                        <linearGradient id="oArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={O} stopOpacity={0.2} />
                          <stop offset="100%" stopColor={O} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="year" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={30} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="montant" stroke={O} fill="url(#oArea)" strokeWidth={2.5} name="M$" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[9px] text-muted mt-2">603 M$ en 2024 = 362 Mds FCFA, mais seulement 0,9% du PIB (PNUD)</p>
              </motion.div>

              {/* AgriTech Afrique */}
              <motion.div {...f(0.05)} className="bg-green-900 rounded-2xl p-5 border border-green-800">
                <h3 className="text-sm font-bold text-white mb-1">Ecosysteme AgriTech Afrique</h3>
                <p className="text-[9px] text-green-200/50 mb-3">+110% depuis 2016 — La Finance Digitale</p>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={croissanceAgritech}>
                      <XAxis dataKey="year" tick={{ fontSize: 8, fill: "#86efac" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 9, fill: "#86efac" }} axisLine={false} tickLine={false} width={25} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="startups" fill={GL} radius={[3, 3, 0, 0]} name="Startups" barSize={18} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="bg-white/[0.06] rounded-lg px-2.5 py-2">
                    <p className="text-base font-extrabold text-orange-400">1,56 Md$</p>
                    <p className="text-[8px] text-green-200/50">Leves en 2024</p>
                  </div>
                  <div className="bg-white/[0.06] rounded-lg px-2.5 py-2">
                    <p className="text-base font-extrabold text-orange-400">282M</p>
                    <p className="text-[8px] text-green-200/50">Africains a aider</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── RADAR : DIGITALISATION vs POTENTIEL ── */}
        <section className="py-10 bg-warm">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid lg:grid-cols-[320px_1fr] gap-6">
              <motion.div {...f(0)} className="bg-white rounded-2xl p-5 border border-gray-100">
                <h3 className="text-sm font-bold text-dark mb-1">Digitalisation agricole Cameroun</h3>
                <p className="text-[9px] text-muted mb-3">Etat actuel vs potentiel exploitable</p>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={agritechRadar}>
                      <PolarGrid stroke="#e5e7eb" />
                      <PolarAngleAxis dataKey="axis" tick={{ fontSize: 8, fill: "#6b7280" }} />
                      <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                      <Radar name="Actuel" dataKey="cameroun" stroke={O} fill={O} fillOpacity={0.15} strokeWidth={2} />
                      <Radar name="Potentiel" dataKey="potentiel" stroke={G} fill={G} fillOpacity={0.08} strokeWidth={2} strokeDasharray="4 4" />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-1">
                  <span className="flex items-center gap-1.5 text-[9px] text-muted"><span className="w-3 h-0.5 bg-orange-500 rounded" />Actuel</span>
                  <span className="flex items-center gap-1.5 text-[9px] text-muted"><span className="w-3 h-0.5 bg-green-700 rounded border-dashed" style={{ borderTop: '1.5px dashed #15803d', background: 'transparent' }} />Potentiel</span>
                </div>
              </motion.div>

              {/* Opportunites */}
              <div>
                <h3 className="text-sm font-bold text-dark mb-3">Opportunites de business identifiees</h3>
                <div className="grid sm:grid-cols-2 gap-2">
                  {opportunites.map((o, i) => (
                    <motion.div key={o.title} {...f(i * 0.04)}
                      className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-sm transition-shadow">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{o.icon}</span>
                        <h4 className="text-xs font-bold text-dark">{o.title}</h4>
                      </div>
                      <p className="text-[10px] text-muted leading-relaxed mb-2">{o.problem}</p>
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded-md ${o.color === "green" ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-600"}`}>{o.market}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── REGIONS ── */}
        <section className="py-10 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-lg font-extrabold text-dark mb-5">Regions <span className="text-orange-500">ciblees</span></h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {regions.map((r, i) => (
                <motion.div key={r.name} {...f(i * 0.05)}
                  className="bg-warm rounded-2xl p-4 border border-gray-50">
                  <span className="text-2xl">{r.emoji}</span>
                  <p className="text-base font-extrabold text-dark mt-1">{r.name}</p>
                  <p className="text-[9px] text-muted">{r.capital} — {r.pop}</p>
                  <p className="text-[9px] text-green-700 font-medium mt-2">{r.cultures}</p>
                  <p className="text-[9px] text-orange-600 mt-0.5">{r.atout}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SOURCES ── */}
        <section className="py-10 bg-cream">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-lg font-extrabold text-dark mb-1">Sources <span className="text-green-700">& references</span></h2>
            <p className="text-[10px] text-muted mb-4">Toutes les donnees sont verifiables. Cliquez pour acceder a la source originale.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
              {allSources.map((s, i) => (
                <a key={i} href={s.url} target="_blank" rel="noopener noreferrer"
                  className="flex gap-2 p-2.5 bg-white rounded-lg border border-gray-100 hover:border-green-200 transition-colors group">
                  <span className="text-[8px] font-bold text-green-600 mt-0.5">[{i + 1}]</span>
                  <span className="text-[9px] text-muted group-hover:text-green-700 transition-colors leading-relaxed">{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-10 bg-gradient-to-r from-green-700 to-green-800 text-center">
          <div className="max-w-md mx-auto px-5">
            <h3 className="text-lg font-bold text-white mb-2">Ces chiffres vous parlent ?</h3>
            <p className="text-xs text-green-200/70 mb-4">AgriMboa transforme ces opportunites en realite.</p>
            <div className="flex gap-2 justify-center">
              <Link href="/marketplace" className="px-4 py-2 bg-white text-green-800 text-sm font-semibold rounded-xl">Decouvrir</Link>
              <Link href="/" className="px-4 py-2 bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/20">Accueil</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
