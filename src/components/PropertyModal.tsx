import { useEffect, useState } from 'react';
import { X, MessageCircle, ShieldCheck } from 'lucide-react';
import { PropertyItem, buildWhatsAppUrl, WHATSAPP_LOCAL } from '../data/catalog';
import { CadastralParcelDiagram } from './BrandMark';

interface PropertyModalProps {
  property: PropertyItem | null;
  onClose: () => void;
}

export function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  const operationLabel = property.operation === 'venta' ? 'En Venta' : 'En Renta';
  const segmentLabel =
    property.segment === 'residencial'
      ? 'Residencial'
      : property.segment === 'comercial'
        ? 'Comercial'
        : 'Industrial';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080c12]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#111924] border border-[#cfa857]/30 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0c121a]/85 border border-[#cfa857]/30 text-[#f4f6f9] hover:text-[#f3e2ad] hover:border-[#cfa857]/60 transition-colors"
          aria-label="Cerrar ficha de propiedad"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media header */}
        <div className="aspect-[16/9] w-full bg-[#0c121a] border-b border-[#cfa857]/20 overflow-hidden">
          {property.visualType === 'cadastral' ? (
            <CadastralParcelDiagram />
          ) : property.imageUrl && !imgError ? (
            <img
              src={property.imageUrl}
              alt={property.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#b4bfce] text-sm">
              {property.title}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#b4bfce] mb-2">
            <span className="font-semibold text-[#f3e2ad]">{operationLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{segmentLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{property.location}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Clave {property.code}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-5">
            <h3
              id="property-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#f4f6f9]"
            >
              {property.title}
            </h3>
            <p className="text-xl sm:text-2xl font-bold gold-gradient-text tabular-nums whitespace-nowrap shrink-0">
              {property.priceDisplay}
            </p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#b4bfce] mb-6">
            {property.summary}
          </p>

          {/* Specifications Grid */}
          <div className="border-t border-b border-[#cfa857]/18 py-5 mb-6">
            <h4 className="text-xs font-semibold tracking-[0.14em] text-[#cfa857] mb-4">
              ESPECIFICACIONES PRINCIPALES
            </h4>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {property.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 py-1.5 border-b border-white/5"
                >
                  <dt className="text-xs text-[#8494a7]">{spec.label}</dt>
                  <dd className="text-sm font-medium text-[#f4f6f9] text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Licensing & Legal Readiness */}
          <div className="flex items-start gap-3 mb-7 text-sm text-[#b4bfce]">
            <ShieldCheck className="w-5 h-5 text-[#cfa857] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#f3e2ad] mb-1">
                Estatus legal y viabilidad de licencias
              </p>
              <p className="leading-relaxed">{property.licensingNote}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-md text-sm font-medium border border-[#cfa857]/30 text-[#b4bfce] hover:text-[#f4f6f9] hover:border-[#cfa857]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Volver al catálogo
            </button>

            <a
              href={buildWhatsAppUrl(property.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold bg-[#25d366] hover:bg-[#1ebe57] text-[#080c12] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Agendar visita por WhatsApp ({WHATSAPP_LOCAL})
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
