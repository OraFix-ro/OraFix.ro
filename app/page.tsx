"use client";

import Link from "next/link";
import { Users, Calendar, MapPin, Zap, Shield, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
      
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <span className="inline-block mb-4 px-4 py-1 rounded-full bg-blue-500/30 text-blue-100 text-sm">
          🚀 Lansare în curând
        </span>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Găsește și programează <br className="hidden md:block" />
          servicii locale, instant
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-blue-100 mb-10">
          Frizerii, saloane, clinici, săli de sport și multe altele.
          Fără telefoane. Fără așteptare.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/auth?type=business"
            className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold px-8 py-4 rounded-xl transition shadow-xl"
          >
            Sunt business
            <ArrowRight className="w-5 h-5" />
          </Link>

          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 px-8 py-4 rounded-xl transition"
          >
            Vreau să fiu notificat
          </a>
        </div>
      </section>

      {/* BENEFICII */}
      <section className="bg-white text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <div className="text-center">
            <MapPin className="w-10 h-10 mx-auto text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Servicii locale</h3>
            <p className="text-gray-600">
              Găsești rapid business-uri din orașul tău.
            </p>
          </div>

          <div className="text-center">
            <Calendar className="w-10 h-10 mx-auto text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Programări instant</h3>
            <p className="text-gray-600">
              Vezi disponibilitatea și rezervă în câteva secunde.
            </p>
          </div>

          <div className="text-center">
            <Shield className="w-10 h-10 mx-auto text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Fără stres</h3>
            <p className="text-gray-600">
              Confirmări automate, fără apeluri sau mesaje.
            </p>
          </div>

        </div>
      </section>

      {/* BUSINESS CTA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 bg-blue-800 rounded-3xl p-12 text-center shadow-2xl">
          <Users className="w-12 h-12 mx-auto text-blue-300 mb-4" />

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ai un business?
          </h2>

          <p className="text-blue-200 text-lg mb-8">
            Atrage mai mulți clienți și gestionează programările online.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex items-center gap-2 text-blue-200">
              <Zap className="w-5 h-5" />
              Setup rapid
            </div>
            <div className="flex items-center gap-2 text-blue-200">
              <Shield className="w-5 h-5" />
              Gratuit la început
            </div>
          </div>

          <Link
            href="/auth?type=business"
            className="inline-block mt-8 bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold px-10 py-4 rounded-xl transition shadow-xl"
          >
            Creează cont gratuit
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-blue-200 text-sm">
        © {new Date().getFullYear()} • Platformă de programări servicii locale
      </footer>
    </div>
  );
}
