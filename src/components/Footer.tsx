"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[rgba(12,13,14,0.6)]">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
              <span className="font-semibold text-white text-lg tracking-tight">
                Aberturas
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Fabricamos aberturas de aluminio a medida con los más altos
              estándares de calidad. Más de 10 años brindando soluciones para
              hogares y obras.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contacto
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+5491112345678"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Phone size={14} className="text-blue-400" />
                (011) 1234-5678
              </a>
              <a
                href="mailto:info@aberturas.com"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Mail size={14} className="text-blue-400" />
                info@aberturas.com
              </a>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin size={14} className="text-blue-400 flex-shrink-0" />
                Av. Industrial 1234, Buenos Aires
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Horarios
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Clock size={14} className="text-blue-400" />
                Lun - Vie: 8:00 - 17:00
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Clock size={14} className="text-blue-400" />
                Sáb: 8:00 - 13:00
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Aberturas de Aluminio. Todos los
            derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
            >
              Política de privacidad
            </a>
            <a
              href="#"
              className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
            >
              Términos de servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
