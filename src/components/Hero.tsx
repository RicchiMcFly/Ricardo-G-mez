import { useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT_LINES,
  HERO_IMAGE,
  WHATSAPP_LOCAL,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../data/catalog';
import { BrandLogo } from './BrandMark';

export function Hero() {
  const [bgError, setBgError] = useState(false);

  const heroWhatsAppMessage =
    'Hola CG Bienes Raíces, quiero información sobre propiedades disponibles y trámites de licencias.';
  const heroWhatsAppUrl = buildWhatsAppUrl(heroWhatsAppMessage);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0c121a] border-b border-[#cfa857]/20 pt-12 pb-16 lg:pt-16 lg:pb-20"
    >
      {/* Subtle Architectural Backdrop with Measured Navy Scrim */}
      {!bgError && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={HERO_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="w-full h-full object-cover opacity-18"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c121a] via-[#0c121a]/92 to-[#0c121a]/75" />
        </div>
      )}

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.16em] text-[#cfa857] mb-5">
              Inmobiliaria y Gestoría de Licencias · Querétaro
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.1vw,3.6rem)] leading-[1.1] font-semibold tracking-tight text-[#f4f6f9] mb-6">
              Encuentra tu propiedad ideal y{' '}
              <span className="gold-gradient-text">pon tu negocio en operación</span> sin
              complicaciones
            </h1>

            <p className="text-base leading-relaxed text-[#b4bfce] max-w-[54ch] mb-8">
              Acompañamos la compra, venta y renta de inmuebles residenciales, comerciales e
              industriales en Querétaro, integrando desde el primer día la gestión completa de
              uso de suelo, Protección Civil y licencias municipales.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#propiedades"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold gold-gradient-bg text-[#0c121a] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
              >
                Ver propiedades
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md text-sm font-medium border border-[#cfa857]/35 bg-[#0c121a]/70 text-[#f3e2ad] hover:bg-[#141d29] hover:border-[#cfa857]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#25d366]" />
                WhatsApp · {WHATSAPP_LOCAL}
              </a>
            </div>
          </div>

          {/* Right Large Official Logo Showcase */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] rounded-xl overflow-hidden border border-[#cfa857]/35 bg-[#121923] shadow-2xl shadow-black/50 flex flex-col items-center justify-between p-4 sm:p-6">
              <div className="flex-1 w-full flex items-center justify-center">
                <BrandLogo
                  alt="Logotipo oficial CG Bienes Raíces Venta y Renta"
                  className="w-full h-full max-h-[340px] sm:max-h-[380px] object-contain"
                />
              </div>

              <div className="w-full pt-4 mt-3 border-t border-[#cfa857]/20 space-y-3 px-1">
                <p className="text-xs font-medium text-[#f3e2ad]">
                  Querétaro · Juriquilla · Zibatá · Corregidora · El Marqués
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {CONTACT_LINES.map((line) => (
                    <div
                      key={line.id}
                      className="flex flex-col gap-1.5 pt-2 border-t border-white/8"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] font-medium text-[#8494a7]">
                          {line.label}
                        </span>
                        <span className="text-xs font-semibold text-[#f4f6f9] tabular-nums whitespace-nowrap">
                          {line.local}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <a
                          href={buildWhatsAppUrl(heroWhatsAppMessage, line.e164)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#25d366] hover:text-[#4ade80] transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                        <span aria-hidden="true" className="text-white/20">
                          ·
                        </span>
                        <a
                          href={buildTelUrl(line.e164)}
                          className="inline-flex items-center gap-1 font-medium text-[#f3e2ad] hover:text-[#cfa857] transition-colors whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Llamar
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Proof Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#cfa857]/18 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <p className="font-display text-3xl font-semibold gold-gradient-text tabular-nums">
              +120
            </p>
            <p className="text-sm text-[#b4bfce] mt-1">
              Propiedades activas en cartera residencial, comercial e industrial
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold gold-gradient-text tabular-nums">
              100%
            </p>
            <p className="text-sm text-[#b4bfce] mt-1">
              Negocios y plantas operando con permisos municipales y estatales vigentes
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold gold-gradient-text tabular-nums">
              15–35 días
            </p>
            <p className="text-sm text-[#b4bfce] mt-1">
              Gestión integral desde factibilidad de giro hasta licencia de funcionamiento
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
