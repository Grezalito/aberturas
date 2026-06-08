"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Send,
  SlidersHorizontal,
  Layers,
  GlassWater,
  Ruler,
  User,
} from "lucide-react";
import clsx from "clsx";

/* =============================================
   DATA
   ============================================= */
const STEPS = [
  { id: 1, title: "Tipo de Abertura", icon: SlidersHorizontal },
  { id: 2, title: "Línea de Aluminio", icon: Layers },
  { id: 3, title: "Tipo de Vidrio", icon: GlassWater },
  { id: 4, title: "Medidas", icon: Ruler },
  { id: 5, title: "Tus Datos", icon: User },
];

const TIPOS_ABERTURA = [
  {
    value: "corrediza",
    label: "Ventana Corrediza",
    desc: "Hojas que deslizan horizontalmente. Ideal para espacios reducidos.",
  },
  {
    value: "paño_fijo",
    label: "Paño Fijo",
    desc: "Panel fijo sin apertura. Máxima entrada de luz natural.",
  },
  {
    value: "puerta_abrir",
    label: "Puerta de Abrir",
    desc: "Apertura batiente clásica. Excelente hermeticidad.",
  },
  {
    value: "ventiluz",
    label: "Ventiluz",
    desc: "Abertura basculante. Perfecta para ventilación en baños y cocinas.",
  },
];

const LINEAS_ALUMINIO = [
  {
    value: "herrero",
    label: "Línea Herrero",
    desc: "Económica y funcional. La opción más accesible.",
    tag: "Económica",
  },
  {
    value: "modena",
    label: "Línea Modena",
    desc: "Diseño moderno con gran hermeticidad. La mejor relación calidad-precio.",
    tag: "Recomendada",
  },
  {
    value: "a30",
    label: "Línea A30 New",
    desc: "Alta prestación con RPT. Para proyectos que exigen lo mejor.",
    tag: "Premium",
  },
];

const TIPOS_VIDRIO = [
  {
    value: "float_4mm",
    label: "Vidrio Simple Float 4mm",
    desc: "Vidrio estándar transparente. Opción económica para climas templados.",
  },
  {
    value: "dvh",
    label: "DVH - Doble Vidriado Hermético",
    desc: "Máximo aislamiento térmico y acústico. Reduce un 70% la pérdida de calor.",
  },
];

/* =============================================
   COMPONENT
   ============================================= */
export default function CotizadorSection() {
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    tipoAbertura: "",
    lineaAluminio: "",
    tipoVidrio: "",
    ancho: "",
    alto: "",
    nombre: "",
    telefono: "",
    email: "",
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
    }
  };

  const canAdvance = () => {
    switch (currentStep) {
      case 1:
        return formData.tipoAbertura !== "";
      case 2:
        return formData.lineaAluminio !== "";
      case 3:
        return formData.tipoVidrio !== "";
      case 4:
        return formData.ancho !== "" && formData.alto !== "";
      case 5:
        return (
          formData.nombre !== "" &&
          formData.telefono !== "" &&
          formData.email !== ""
        );
      default:
        return false;
    }
  };

  const handleSubmit = () => {
    if (canAdvance()) {
      setSubmitted(true);
    }
  };

  // Animation variants for step content
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 80 : -80,
      opacity: 0,
    }),
  };

  return (
    <section id="cotizador" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(59,130,246,0.02)] to-transparent" />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge mb-4 inline-flex">Cotizador Online</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mt-4">
            Configurá tu abertura
            <br />
            <span className="text-gray-500">en pocos pasos</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-md mx-auto text-sm md:text-base">
            Completá el formulario y recibí tu presupuesto personalizado por
            WhatsApp en minutos.
          </p>
        </motion.div>

        {/* Cotizador Card */}
        <motion.div
          className="glass-card p-6 md:p-8 hover:transform-none"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ transform: "none" }}
        >
          {submitted ? (
            /* Success State */
            <motion.div
              className="text-center py-10 md:py-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  delay: 0.2,
                }}
              >
                <CheckCircle2
                  size={72}
                  className="mx-auto text-green-400 mb-6"
                />
              </motion.div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                ¡Solicitud Enviada!
              </h3>
              <p className="mt-4 text-gray-400 max-w-md mx-auto leading-relaxed">
                Tu configuración fue enviada correctamente.{" "}
                <span className="text-white font-medium">
                  Una asesora te contactará por WhatsApp en los próximos 15
                  minutos
                </span>{" "}
                con el precio optimizado para tu proyecto.
              </p>

              {/* Summary */}
              <div className="mt-8 p-5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-left max-w-sm mx-auto">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Resumen de tu configuración
                </h4>
                <div className="space-y-2 text-sm">
                  <SummaryRow
                    label="Tipo"
                    value={
                      TIPOS_ABERTURA.find(
                        (t) => t.value === formData.tipoAbertura
                      )?.label || ""
                    }
                  />
                  <SummaryRow
                    label="Línea"
                    value={
                      LINEAS_ALUMINIO.find(
                        (l) => l.value === formData.lineaAluminio
                      )?.label || ""
                    }
                  />
                  <SummaryRow
                    label="Vidrio"
                    value={
                      TIPOS_VIDRIO.find((v) => v.value === formData.tipoVidrio)
                        ?.label || ""
                    }
                  />
                  <SummaryRow
                    label="Medidas"
                    value={`${formData.ancho} × ${formData.alto} cm`}
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setCurrentStep(1);
                  setFormData({
                    tipoAbertura: "",
                    lineaAluminio: "",
                    tipoVidrio: "",
                    ancho: "",
                    alto: "",
                    nombre: "",
                    telefono: "",
                    email: "",
                  });
                }}
                className="mt-8 btn-secondary text-sm"
                id="cotizador-reset"
              >
                Hacer otra cotización
              </button>
            </motion.div>
          ) : (
            <>
              {/* Step Indicators */}
              <div className="flex items-center justify-center gap-2 mb-8">
                {STEPS.map((step) => (
                  <div
                    key={step.id}
                    className={clsx("step-dot", {
                      active: step.id === currentStep,
                      completed: step.id < currentStep,
                    })}
                  />
                ))}
              </div>

              {/* Step Title */}
              <div className="text-center mb-8">
                <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                  Paso {currentStep} de 5
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white flex items-center justify-center gap-2">
                  {(() => {
                    const Icon = STEPS[currentStep - 1].icon;
                    return <Icon size={20} className="text-blue-400" />;
                  })()}
                  {STEPS[currentStep - 1].title}
                </h3>
              </div>

              {/* Animated Step Content */}
              <div className="min-h-[280px] md:min-h-[260px] relative overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentStep}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 },
                    }}
                    className="w-full"
                  >
                    {currentStep === 1 && (
                      <StepSelectionGrid
                        options={TIPOS_ABERTURA}
                        selected={formData.tipoAbertura}
                        onSelect={(v) => updateField("tipoAbertura", v)}
                      />
                    )}
                    {currentStep === 2 && (
                      <StepSelectionGrid
                        options={LINEAS_ALUMINIO}
                        selected={formData.lineaAluminio}
                        onSelect={(v) => updateField("lineaAluminio", v)}
                      />
                    )}
                    {currentStep === 3 && (
                      <StepSelectionGrid
                        options={TIPOS_VIDRIO}
                        selected={formData.tipoVidrio}
                        onSelect={(v) => updateField("tipoVidrio", v)}
                        columns={1}
                      />
                    )}
                    {currentStep === 4 && (
                      <StepMedidas
                        ancho={formData.ancho}
                        alto={formData.alto}
                        onChangeAncho={(v) => updateField("ancho", v)}
                        onChangeAlto={(v) => updateField("alto", v)}
                      />
                    )}
                    {currentStep === 5 && (
                      <StepDatos
                        nombre={formData.nombre}
                        telefono={formData.telefono}
                        email={formData.email}
                        onChange={updateField}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="mt-8 flex items-center justify-between gap-4">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className={clsx(
                    "flex items-center gap-2 text-sm font-medium py-3 px-5 rounded-xl transition-all duration-300",
                    currentStep === 1
                      ? "text-gray-600 cursor-not-allowed"
                      : "text-gray-300 hover:text-white hover:bg-white/[0.04]"
                  )}
                  id="cotizador-prev"
                >
                  <ArrowLeft size={16} />
                  Anterior
                </button>

                {currentStep < 5 ? (
                  <button
                    onClick={nextStep}
                    disabled={!canAdvance()}
                    className={clsx(
                      "flex items-center gap-2 text-sm font-semibold py-3 px-6 rounded-xl transition-all duration-300",
                      canAdvance()
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:shadow-[0_4px_20px_rgba(59,130,246,0.3)] hover:-translate-y-0.5"
                        : "bg-gray-800 text-gray-500 cursor-not-allowed"
                    )}
                    id="cotizador-next"
                  >
                    Siguiente
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!canAdvance()}
                    className={clsx(
                      "flex items-center gap-2 text-sm font-semibold py-3 px-6 rounded-xl transition-all duration-300",
                      canAdvance()
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:shadow-[0_4px_20px_rgba(249,115,22,0.35)] hover:-translate-y-0.5"
                        : "bg-gray-800 text-gray-500 cursor-not-allowed"
                    )}
                    id="cotizador-submit"
                  >
                    <Send size={16} />
                    Solicitar Presupuesto Exacto
                  </button>
                )}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* =============================================
   SUBCOMPONENTS
   ============================================= */

function StepSelectionGrid({
  options,
  selected,
  onSelect,
  columns = 2,
}: {
  options: { value: string; label: string; desc: string; tag?: string }[];
  selected: string;
  onSelect: (value: string) => void;
  columns?: number;
}) {
  return (
    <div
      className={clsx(
        "grid gap-3",
        columns === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
      )}
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onSelect(opt.value)}
          className={clsx("selection-card text-left relative", {
            selected: selected === opt.value,
          })}
          id={`opt-${opt.value}`}
        >
          {opt.tag && (
            <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">
              {opt.tag}
            </span>
          )}
          <div className="flex items-start gap-3">
            <div
              className={clsx(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300",
                selected === opt.value
                  ? "border-blue-500 bg-blue-500"
                  : "border-gray-600"
              )}
            >
              {selected === opt.value && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  <div className="w-2 h-2 bg-white rounded-full" />
                </motion.div>
              )}
            </div>
            <div>
              <div className="text-sm font-medium text-white">{opt.label}</div>
              <div className="text-xs text-gray-500 mt-1 leading-relaxed">
                {opt.desc}
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

function StepMedidas({
  ancho,
  alto,
  onChangeAncho,
  onChangeAlto,
}: {
  ancho: string;
  alto: string;
  onChangeAncho: (v: string) => void;
  onChangeAlto: (v: string) => void;
}) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-400 text-center">
        Ingresá las medidas aproximadas de la abertura en centímetros.
        <br />
        <span className="text-gray-500 text-xs">
          (No te preocupes por la exactitud, ajustaremos en la medición final)
        </span>
      </p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="input-ancho"
            className="block text-xs text-gray-500 uppercase tracking-wider mb-2 font-medium"
          >
            Ancho (cm)
          </label>
          <input
            type="number"
            id="input-ancho"
            placeholder="Ej: 150"
            value={ancho}
            onChange={(e) => onChangeAncho(e.target.value)}
            className="input-field text-center text-lg"
            min="0"
          />
        </div>
        <div>
          <label
            htmlFor="input-alto"
            className="block text-xs text-gray-500 uppercase tracking-wider mb-2 font-medium"
          >
            Alto (cm)
          </label>
          <input
            type="number"
            id="input-alto"
            placeholder="Ej: 120"
            value={alto}
            onChange={(e) => onChangeAlto(e.target.value)}
            className="input-field text-center text-lg"
            min="0"
          />
        </div>
      </div>

      {/* Visual reference */}
      {ancho && alto && (
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="relative bg-white/[0.03] border border-white/[0.08] rounded-lg p-4 flex items-center justify-center">
            <div
              className="border-2 border-dashed border-blue-500/40 rounded"
              style={{
                width: `${Math.min(Math.max(Number(ancho) / 2, 40), 200)}px`,
                height: `${Math.min(Math.max(Number(alto) / 2, 30), 150)}px`,
              }}
            />
            <div className="absolute -bottom-5 text-[10px] text-gray-500">
              {ancho} × {alto} cm
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function StepDatos({
  nombre,
  telefono,
  email,
  onChange,
}: {
  nombre: string;
  telefono: string;
  email: string;
  onChange: (field: string, value: string) => void;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400 text-center mb-2">
        Dejanos tus datos para enviarte el presupuesto personalizado.
      </p>
      <div>
        <label
          htmlFor="input-nombre"
          className="block text-xs text-gray-500 uppercase tracking-wider mb-2 font-medium"
        >
          Nombre completo
        </label>
        <input
          type="text"
          id="input-nombre"
          placeholder="Ej: María González"
          value={nombre}
          onChange={(e) => onChange("nombre", e.target.value)}
          className="input-field"
        />
      </div>
      <div>
        <label
          htmlFor="input-telefono"
          className="block text-xs text-gray-500 uppercase tracking-wider mb-2 font-medium"
        >
          Teléfono / WhatsApp
        </label>
        <input
          type="tel"
          id="input-telefono"
          placeholder="Ej: 11 2345-6789"
          value={telefono}
          onChange={(e) => onChange("telefono", e.target.value)}
          className="input-field"
        />
      </div>
      <div>
        <label
          htmlFor="input-email"
          className="block text-xs text-gray-500 uppercase tracking-wider mb-2 font-medium"
        >
          Email
        </label>
        <input
          type="email"
          id="input-email"
          placeholder="Ej: maria@gmail.com"
          value={email}
          onChange={(e) => onChange("email", e.target.value)}
          className="input-field"
        />
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-white/[0.04] last:border-0">
      <span className="text-gray-500">{label}</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  );
}
