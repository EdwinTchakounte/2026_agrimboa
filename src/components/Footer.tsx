"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-950 pt-14 pb-6">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Image src="/logo.jpeg" alt="AgriMboa" width={32} height={32} className="rounded-lg" />
              <span className="text-base font-bold text-white">AgriMboa</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              La plateforme AgriTech camerounaise qui connecte producteurs,
              acheteurs et la diaspora.
            </p>
          </div>

          {/* Solution */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Solution</h4>
            <div className="flex flex-col gap-2">
              {["Marketplace", "Transport", "Stockage", "IA Agronomique", "Vitrine Diaspora", "Formations"].map((l) => (
                <a key={l} href="#fonctionnalites" className="text-xs text-gray-500 hover:text-green-400 transition-colors">{l}</a>
              ))}
            </div>
          </div>

          {/* Acteurs */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Acteurs</h4>
            <div className="flex flex-col gap-2">
              {["Producteurs", "Acheteurs", "Transporteurs", "Stockeurs", "Experts", "Transitaires"].map((l) => (
                <a key={l} href="#" className="text-xs text-gray-500 hover:text-green-400 transition-colors">{l}</a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Contact</h4>
            <div className="flex flex-col gap-2 text-xs text-gray-500">
              <span>contact@agrimboa.cm</span>
              <span>+237 691 234 567</span>
              <span>Douala, Cameroun</span>
            </div>

            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-3 py-2 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
            >
              <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.3 2.3-8.636-8.632z" />
              </svg>
              <div>
                <p className="text-[9px] text-gray-600">GET IT ON</p>
                <p className="text-[11px] font-bold text-gray-300 -mt-0.5">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-600">
          <p>&copy; 2026 AgriMboa. Tous droits reserves. Made in Cameroun 🇨🇲</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-400 transition-colors">Confidentialite</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
