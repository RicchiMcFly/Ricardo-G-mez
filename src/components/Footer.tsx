import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandMark';
import { CONTACT_LINES, buildTelUrl, buildWhatsAppUrl } from '../data/catalog';

const FLOATING_MESSAGE =
  'Hola CG Bienes Raíces, me gustaría solicitar información sobre propiedades o licencias.';

export function Footer() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <>
      <footer className="bg-[#080c12] border-t border-[#cfa857]/20 py-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/8">
            <div className="flex items-center gap-4">
              <BrandLogo className="h-16 sm:h-20 w-auto rounded-md object-contain border border-[#cfa857]/25 shrink-0" />
              <div>
                <p className="font-display text-lg font-semibold gold-gradient-text leading-tight">
                  CG Bienes Raíces
                </p>
                <p className="text-xs text-[#8494a7] mt-0.5">
                  Venta, Renta y Gestoría Integral de Licencias · Querétaro
                </p>
              </div>
            </div>

            <nav
              className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#b4bfce]"
              aria-label="Enlaces de pie de página"
            >
              <a href="#propiedades" className="hover:text-[#f3e2ad] transition-colors">
                Propiedades
              </a>
              <a href="#licencias" className="hover:text-[#f3e2ad] transition-colors">
                Licencias y Permisos
              </a>
              <a href="#empresas" className="hover:text-[#f3e2ad] transition-colors">
                Casos de Éxito
              </a>
              <a href="#contacto" className="hover:text-[#f3e2ad] transition-colors">
                Contacto
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#8494a7]">
            <p>© 2026 CG Bienes Raíces. Todos los derechos reservados.</p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 tabular-nums">
              {CONTACT_LINES.map((line) => (
                <div key={line.id} className="inline-flex items-center gap-2">
                  <span className="text-[#f3e2ad] font-medium">{line.shortLabel}:</span>
                  <a
                    href={buildTelUrl(line.e164)}
                    className="text-[#d2dae6] hover:text-[#f3e2ad] transition-colors whitespace-nowrap"
                    aria-label={`Llamar a ${line.label} ${line.display}`}
                  >
                    {line.display}
                  </a>
                  <span aria-hidden="true" className="text-white/20">
                    ·
                  </span>
                  <a
                    href={buildWhatsAppUrl(FLOATING_MESSAGE, line.e164)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25d366] hover:text-[#4ade80] transition-colors whitespace-nowrap"
                  >
                    WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Compact Floating Contact Menu (2 Lines: WhatsApp + Call) */}
      <div
        ref={menuContainerRef}
        className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3"
      >
        {menuOpen && (
          <div
            id="floating-contact-panel"
            role="dialog"
            aria-label="Líneas de atención de CG Bienes Raíces"
            className="w-[292px] rounded-xl bg-[#111924] border border-[#cfa857]/35 shadow-2xl shadow-black/70 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-[#cfa857]/20 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#f3e2ad]">
                  Líneas de Atención
                </p>
                <p className="text-[11px] text-[#8494a7]">
                  Elige WhatsApp o llamada directa
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#8494a7] hover:text-[#f4f6f9] hover:bg-white/5 transition-colors"
                aria-label="Cerrar menú de líneas de atención"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-white/8 px-4">
              {CONTACT_LINES.map((line) => (
                <div key={line.id} className="py-3.5">
                  <div className="flex items-baseline justify-between gap-2 mb-2.5">
                    <span className="text-xs font-medium text-[#cfa857]">
                      {line.label}
                    </span>
                    <span className="text-sm font-semibold text-[#f4f6f9] tabular-nums">
                      {line.local}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={buildWhatsAppUrl(FLOATING_MESSAGE, line.e164)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold bg-[#25d366] hover:bg-[#1ebe57] text-[#080c12] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={buildTelUrl(line.e164)}
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium border border-[#cfa857]/35 text-[#f3e2ad] hover:bg-[#192433] transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Llamar
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="floating-contact-panel"
          aria-label="Abrir líneas de atención por WhatsApp y teléfono"
          className="inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:px-5 rounded-full bg-[#25d366] hover:bg-[#1ebe57] text-[#080c12] font-semibold text-sm shadow-lg shadow-[#080c12]/60 transition-transform duration-150 hover:scale-[1.03]"
        >
          {menuOpen ? (
            <X className="w-5 h-5 shrink-0" />
          ) : (
            <MessageCircle className="w-5 h-5 shrink-0" />
          )}
          <span className="hidden sm:inline whitespace-nowrap">
            {menuOpen ? 'Cerrar' : 'Atención Directa'}
          </span>
        </button>
      </div>
    </>
  );
}
