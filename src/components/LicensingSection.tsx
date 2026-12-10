import { useState } from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import {
  LICENSING_SERVICES,
  BUSINESS_PERMIT_GUIDES,
  buildWhatsAppUrl,
} from '../data/catalog';

export function LicensingSection() {
  const [selectedGuideId, setSelectedGuideId] = useState(BUSINESS_PERMIT_GUIDES[0].id);

  const activeGuide =
    BUSINESS_PERMIT_GUIDES.find((g) => g.id === selectedGuideId) ??
    BUSINESS_PERMIT_GUIDES[0];

  return (
    <section
      id="licencias"
      className="py-20 lg:py-24 bg-[#111924] border-y border-[#cfa857]/18"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Editorial Intro Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] text-[#cfa857] mb-3">
              Gestoría Especializada
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f4f6f9] leading-tight">
              Trámites de <span className="gold-gradient-text">permisos y licencias</span>{' '}
              para operar sin contratiempos
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#b4bfce] leading-relaxed">
              Nos encargamos de la integración técnica y gestoría ante dependencias municipales y
              estatales para que tu local, restaurante, clínica o planta industrial abra en
              regla desde el primer día.
            </p>
          </div>
        </div>

        {/* Numbered 2x2 Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {LICENSING_SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col p-7 sm:p-8 rounded-xl bg-[#141d29] border border-[#cfa857]/20 hover:border-[#cfa857]/45 transition-colors duration-200"
            >
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <span className="font-display text-2xl font-semibold gold-gradient-text tabular-nums">
                  {service.number}.
                </span>
                <span className="text-xs text-[#8494a7] tabular-nums whitespace-nowrap">
                  Estimado: {service.timeframe}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#f4f6f9] mb-3">
                {service.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#b4bfce] mb-6">
                {service.description}
              </p>

              <ul className="space-y-2.5 pt-5 border-t border-white/8 mb-7">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#d2dae6]"
                  >
                    <Check className="w-4 h-4 text-[#cfa857] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#f3e2ad] hover:text-[#cfa857] transition-colors whitespace-nowrap"
                >
                  Cotizar este trámite por WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Permit Checklist by Business Type (Separated by Hairline, No Nested Cards) */}
        <div className="pt-12 border-t border-[#cfa857]/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.16em] text-[#cfa857] mb-3">
                Guía Rápida por Giro
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#f4f6f9] mb-3">
                ¿Qué permisos requiere tu negocio?
              </h3>
              <p className="text-sm text-[#b4bfce] leading-relaxed mb-6">
                Selecciona el giro de tu proyecto para revisar la ruta crítica de trámites
                municipales y estatales antes de firmar contrato o inaugurar.
              </p>

              <div
                className="flex flex-col gap-2"
                role="tablist"
                aria-label="Seleccionar giro de negocio"
              >
                {BUSINESS_PERMIT_GUIDES.map((guide) => {
                  const active = guide.id === activeGuide.id;
                  return (
                    <button
                      key={guide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedGuideId(guide.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-lg border transition-colors flex items-center justify-between gap-4 ${
                        active
                          ? 'bg-[#192433] border-[#cfa857]/55 text-[#f3e2ad]'
                          : 'bg-transparent border-white/10 text-[#b4bfce] hover:border-[#cfa857]/30 hover:text-[#f4f6f9]'
                      }`}
                    >
                      <span className="text-sm font-semibold whitespace-nowrap truncate">
                        {guide.label}
                      </span>
                      <span className="text-xs text-[#8494a7] whitespace-nowrap shrink-0">
                        {guide.sector}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-[#cfa857]/18">
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 mb-6 border-b border-white/10">
                <div>
                  <p className="text-xs text-[#cfa857] font-medium mb-1">
                    {activeGuide.sector}
                  </p>
                  <h4 className="font-display text-2xl font-semibold text-[#f4f6f9]">
                    {activeGuide.label}
                  </h4>
                </div>
                <p className="text-xs text-[#b4bfce] tabular-nums">
                  Gestión estimada:{' '}
                  <span className="text-[#f3e2ad] font-semibold">
                    {activeGuide.estimatedDays}
                  </span>
                </p>
              </div>

              <ol className="space-y-3.5 mb-7">
                {activeGuide.permits.map((permit, index) => (
                  <li
                    key={permit}
                    className="flex items-start gap-3.5 text-sm text-[#e4e9f0]"
                  >
                    <span className="text-xs font-semibold text-[#cfa857] tabular-nums pt-0.5 w-5 shrink-0">
                      0{index + 1}
                    </span>
                    <span className="leading-relaxed">{permit}</span>
                  </li>
                ))}
              </ol>

              <p className="text-sm text-[#b4bfce] leading-relaxed mb-7 pt-4 border-t border-white/8">
                <span className="font-semibold text-[#f3e2ad]">Recomendación preventiva: </span>
                {activeGuide.advisoryNote}
              </p>

              <a
                href={buildWhatsAppUrl(activeGuide.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold bg-[#25d366] hover:bg-[#1ebe57] text-[#080c12] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                Cotizar paquete para {activeGuide.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
