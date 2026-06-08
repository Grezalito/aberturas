"use client";

import Image from "next/image";
import { ArrowRight, Layers } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Aberturas de aluminio premium"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(12,13,14,0.85)] via-[rgba(12,13,14,0.7)] to-[rgba(12,13,14,0.95)]" />
        {/* Subtle blue radial from top-right */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.08),transparent_60%)]" />
      </div>

      {/* Grain texture */}
      <div className="grain-overlay absolute inset-0 pointer-events-none z-[2]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-8 text-center pt-20 pb-32">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span className="badge mb-6 inline-flex">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Presupuestos online en 15 min
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          className="text-[2.5rem] leading-[1.1] md:text-6xl lg:text-7xl font-bold tracking-tight text-white mt-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Aberturas de Aluminio
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
            a Medida
          </span>{" "}
          para tu Proyecto
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-6 md:mt-8 text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Fabricamos ventanas, puertas y cerramientos en las mejores líneas del
          mercado argentino. Configurá tu abertura ideal y recibí un presupuesto
          personalizado al instante.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <a
            href="#cotizador"
            className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center animate-pulse-glow"
            id="hero-cta-cotizar"
          >
            Cotizar mi Proyecto
            <ArrowRight size={18} />
          </a>
          <a
            href="#catalogo"
            className="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-center"
            id="hero-cta-catalogo"
          >
            <Layers size={18} />
            Ver Catálogo Estándar
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="mt-16 flex flex-wrap items-center justify-center gap-6 md:gap-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {[
            { value: "+500", label: "Obras realizadas" },
            { value: "15 min", label: "Tiempo de cotización" },
            { value: "10 años", label: "De experiencia" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-xl md:text-2xl font-bold text-white">
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#141517] to-transparent z-10" />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-gray-500 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
}
