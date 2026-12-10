import { FormEvent, useState } from 'react';
import { Check, Copy, MessageCircle, Phone, MapPin, Clock, RotateCcw } from 'lucide-react';
import {
  CONTACT_LINES,
  PRIMARY_CONTACT,
  SECONDARY_CONTACT,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../data/catalog';

interface FormErrors {
  nombre?: string;
  telefono?: string;
  mensaje?: string;
}

const SERVICE_OPTIONS = [
  'Comprar una propiedad',
  'Rentar una propiedad',
  'Promover mi propiedad (Venta/Renta)',
  'Trámite de Licencias y Permisos',
];

const ZONE_OPTIONS = [
  'Querétaro Centro / Centro Sur',
  'Juriquilla',
  'Zibatá',
  'Corregidora',
  'El Marqués / Parques Industriales',
  'Otra zona de Querétaro',
];

export function ContactSection() {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [servicio, setServicio] = useState(SERVICE_OPTIONS[0]);
  const [zona, setZona] = useState(ZONE_OPTIONS[0]);
  const [mensaje, setMensaje] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (nombre.trim().length < 2) {
      nextErrors.nombre = 'Ingresa tu nombre completo.';
    }
    if (telefono.trim().length > 0) {
      const digits = telefono.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) {
        nextErrors.telefono = 'Ingresa un número válido de 10 dígitos (ej. 442 139 6356).';
      }
    }
    if (mensaje.trim().length < 8) {
      nextErrors.mensaje = 'Cuéntanos brevemente qué propiedad o licencia necesitas.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const phonePart = telefono.trim() ? ` Mi teléfono: ${telefono.trim()}.` : '';
    const formatted = `Hola CG Bienes Raíces, soy ${nombre.trim()}.${phonePart} Me interesa: ${servicio} en ${zona}. Detalles: ${mensaje.trim()}`;
    setSubmittedText(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directChatMessage = 'Hola CG Bienes Raíces, deseo hablar con un asesor.';

  return (
    <section
      id="contacto"
      className="py-20 lg:py-24 bg-[#111924] border-t border-[#cfa857]/18"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Direct Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#cfa857] mb-3">
              Atención Personalizada
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f4f6f9] leading-tight mb-4">
              ¿Listo para comprar, rentar o{' '}
              <span className="gold-gradient-text">tramitar tus licencias?</span>
            </h2>
            <p className="text-sm sm:text-base text-[#b4bfce] leading-relaxed mb-8">
              Contamos con dos líneas de atención directa por WhatsApp o llamada telefónica
              para brindarte asesoría inmediata sobre propiedades y trámites.
            </p>

            {/* Clean Hairline Contact Details (No Nested Cards) */}
            <dl className="divide-y divide-[#cfa857]/15 border-t border-b border-[#cfa857]/15 mb-8">
              {CONTACT_LINES.map((line) => (
                <div key={line.id} className="py-4 flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#cfa857] shrink-0 mt-1" />
                  <div className="flex-1 min-w-0">
                    <dt className="text-xs font-semibold text-[#f3e2ad]">{line.label}</dt>
                    <dd className="text-base font-semibold text-[#f4f6f9] tabular-nums mt-0.5">
                      {line.display}
                    </dd>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl(directChatMessage, line.e164)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#25d366] hover:bg-[#1ebe57] text-[#080c12] transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href={buildTelUrl(line.e164)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium border border-[#cfa857]/35 text-[#f3e2ad] hover:bg-[#192433] hover:border-[#cfa857]/60 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Llamar
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              <div className="py-4 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#cfa857] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-semibold text-[#f3e2ad]">Cobertura</dt>
                  <dd className="text-sm text-[#b4bfce] mt-0.5">
                    Querétaro, Juriquilla, Zibatá, Corregidora y El Marqués
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#cfa857] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-semibold text-[#f3e2ad]">Horario de atención</dt>
                  <dd className="text-sm text-[#b4bfce] tabular-nums mt-0.5">
                    Lunes a Sábado · 9:00 a 19:00 hrs
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-9 rounded-xl bg-[#141d29] border border-[#cfa857]/25">
            {submittedText ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#cfa857] mb-2">
                    SOLICITUD LISTA PARA ENVIAR
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#f4f6f9] mb-2">
                    Tu mensaje de asesoría está preparado
                  </h3>
                  <p className="text-sm text-[#b4bfce]">
                    Elige a qué línea deseas abrir el chat de WhatsApp con toda tu información
                    ya prellenada.
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[#0c121a] border border-[#cfa857]/20 text-sm text-[#e4e9f0] leading-relaxed">
                  {submittedText}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedText, PRIMARY_CONTACT.e164)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md text-sm font-semibold bg-[#25d366] hover:bg-[#1ebe57] text-[#080c12] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Principal · {PRIMARY_CONTACT.local}
                  </a>

                  <a
                    href={buildWhatsAppUrl(submittedText, SECONDARY_CONTACT.e164)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md text-sm font-semibold border border-[#25d366]/55 text-[#86efac] hover:bg-[#25d366]/10 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Secundaria · {SECONDARY_CONTACT.local}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/8">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-medium border border-[#cfa857]/35 text-[#f3e2ad] hover:bg-[#192433] transition-colors whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#25d366]" />
                        Mensaje copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar texto
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedText(null)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#8494a7] hover:text-[#f4f6f9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Editar solicitud
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="mb-2">
                  <h3 className="font-display text-2xl font-semibold text-[#f4f6f9]">
                    Prepara tu consulta directa
                  </h3>
                  <p className="text-sm text-[#8494a7] mt-1">
                    Completa estos datos para generar tu mensaje personalizado de WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-nombre"
                      className="block text-xs font-semibold text-[#f3e2ad] mb-1.5"
                    >
                      Nombre completo *
                    </label>
                    <input
                      id="contact-nombre"
                      type="text"
                      value={nombre}
                      onChange={(e) => {
                        setNombre(e.target.value);
                        if (errors.nombre) setErrors((prev) => ({ ...prev, nombre: undefined }));
                      }}
                      placeholder="Ej. Carlos González"
                      aria-invalid={Boolean(errors.nombre)}
                      className="w-full px-3.5 py-3 rounded-md bg-[#0c121a] border border-[#cfa857]/25 text-sm text-[#f4f6f9] placeholder:text-[#66768a] focus:border-[#cfa857] focus:outline-none transition-colors"
                    />
                    {errors.nombre && (
                      <p className="text-xs text-[#f87171] mt-1.5">{errors.nombre}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-telefono"
                      className="block text-xs font-semibold text-[#f3e2ad] mb-1.5"
                    >
                      Teléfono de contacto (opcional)
                    </label>
                    <input
                      id="contact-telefono"
                      type="tel"
                      value={telefono}
                      onChange={(e) => {
                        setTelefono(e.target.value);
                        if (errors.telefono)
                          setErrors((prev) => ({ ...prev, telefono: undefined }));
                      }}
                      placeholder="Ej. 442 139 6356"
                      aria-invalid={Boolean(errors.telefono)}
                      className="w-full px-3.5 py-3 rounded-md bg-[#0c121a] border border-[#cfa857]/25 text-sm text-[#f4f6f9] placeholder:text-[#66768a] tabular-nums focus:border-[#cfa857] focus:outline-none transition-colors"
                    />
                    {errors.telefono && (
                      <p className="text-xs text-[#f87171] mt-1.5">{errors.telefono}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-servicio"
                      className="block text-xs font-semibold text-[#f3e2ad] mb-1.5"
                    >
                      ¿En qué podemos ayudarte?
                    </label>
                    <select
                      id="contact-servicio"
                      value={servicio}
                      onChange={(e) => setServicio(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-md bg-[#0c121a] border border-[#cfa857]/25 text-sm text-[#f4f6f9] focus:border-[#cfa857] focus:outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-zona"
                      className="block text-xs font-semibold text-[#f3e2ad] mb-1.5"
                    >
                      Zona o municipio
                    </label>
                    <select
                      id="contact-zona"
                      value={zona}
                      onChange={(e) => setZona(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-md bg-[#0c121a] border border-[#cfa857]/25 text-sm text-[#f4f6f9] focus:border-[#cfa857] focus:outline-none transition-colors"
                    >
                      {ZONE_OPTIONS.map((z) => (
                        <option key={z} value={z}>
                          {z}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-mensaje"
                    className="block text-xs font-semibold text-[#f3e2ad] mb-1.5"
                  >
                    Detalles de tu solicitud *
                  </label>
                  <textarea
                    id="contact-mensaje"
                    rows={4}
                    value={mensaje}
                    onChange={(e) => {
                      setMensaje(e.target.value);
                      if (errors.mensaje)
                        setErrors((prev) => ({ ...prev, mensaje: undefined }));
                    }}
                    placeholder="Indícanos presupuesto aproximado, superficie requerida o el giro de tu negocio para tus licencias..."
                    aria-invalid={Boolean(errors.mensaje)}
                    className="w-full px-3.5 py-3 rounded-md bg-[#0c121a] border border-[#cfa857]/25 text-sm text-[#f4f6f9] placeholder:text-[#66768a] focus:border-[#cfa857] focus:outline-none transition-colors resize-y"
                  />
                  {errors.mensaje && (
                    <p className="text-xs text-[#f87171] mt-1.5">{errors.mensaje}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold gold-gradient-bg text-[#0c121a] hover:brightness-105 transition-all"
                >
                  Preparar mensaje para WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
