"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function CTA() {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-green-700 via-green-800 to-green-900">
      {/* Subtle circle accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src="/logo.jpeg"
            alt="AgriMboa"
            width={64}
            height={64}
            className="rounded-xl mx-auto mb-6 shadow-lg"
          />

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Rejoignez la revolution<br />agricole camerounaise.
          </h2>
          <p className="text-sm text-green-200/70 mb-8 max-w-md mx-auto">
            Que vous soyez producteur, acheteur, transporteur ou membre de la diaspora —
            AgriMboa est fait pour vous. Gratuit.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-white text-dark text-sm font-bold rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.3 2.3-8.636-8.632z" />
              </svg>
              Telecharger sur Google Play
            </a>
            <a
              href="mailto:contact@agrimboa.cm"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/15 transition-colors"
            >
              Nous contacter
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-green-200/50 text-xs">
            <span>✓ Gratuit</span>
            <span>✓ Securise</span>
            <span>✓ Mobile Money</span>
            <span>✓ Made in Cameroun 🇨🇲</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
