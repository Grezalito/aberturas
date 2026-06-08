"use client";

import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const lineas = [
  {
    nombre: "Línea Herrero",
    slug: "herrero",
    descripcion: "Económica y tradicional. Ideal para proyectos de bajo presupuesto.",
    imagen: "/linea-herrero.png",
    badge: "Más vendida",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    features: ["Corrediza y de abrir", "Aluminio natural o anodizado", "Ideal para departamentos"],
    precio: "Desde $85.000",
  },
  {
    nombre: "Línea Modena",
    slug: "modena",
    descripcion: "Excelente relación calidad-precio. Diseño moderno y gran hermeticidad.",
    imagen: "/linea-modena.png",
    badge: "Recomendada",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    features: ["Sistema de cierre multipunto", "Doble burlete de EPDM", "Apta para DVH"],
    precio: "Desde $145.000",
  },
  {
    nombre: "Línea A30 New",
    slug: "a30",
    descripcion: "Alta gama. Máxima resistencia y aislamiento termoacústico para grandes ventanales.",
    imagen: "/linea-a30.png",
    badge: "Premium",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    features: ["Rotura de puente térmico", "Máxima hermeticidad", "Grandes dimensiones"],
    precio: "Desde $280.000",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export default function CatalogoSection() {
  return (
    <section id="catalogo" className="section-padding relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.03),transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge mb-4 inline-flex">Nuestras Líneas</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mt-4">
            Elegí la línea ideal
            <br className="hidden sm:block" />
            <span className="text-gray-500"> para tu proyecto</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto text-sm md:text-base">
            Trabajamos con las tres líneas principales del mercado argentino,
            cada una pensada para diferentes necesidades y presupuestos.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {lineas.map((linea) => (
            <motion.div
              key={linea.slug}
              variants={cardVariants}
              className="glass-card group flex flex-col overflow-hidden"
              id={`card-${linea.slug}`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-gray-800/50 to-gray-900/50">
                <Image
                  src={linea.imagen}
                  alt={linea.nombre}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${linea.badgeColor}`}
                  >
                    {linea.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold text-white">
                  {linea.nombre}
                </h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  {linea.descripcion}
                </p>

                {/* Features */}
                <ul className="mt-5 space-y-2.5 flex-1">
                  {linea.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-sm text-gray-300"
                    >
                      <div className="w-4 h-4 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                        <Check size={10} className="text-blue-400" />
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">
                      Referencia
                    </div>
                    <div className="text-lg font-bold text-white mt-0.5">
                      {linea.precio}
                    </div>
                  </div>
                  <a
                    href="#cotizador"
                    className="flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group/link"
                  >
                    Cotizar
                    <ArrowRight
                      size={14}
                      className="group-hover/link:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
