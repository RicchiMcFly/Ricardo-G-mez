import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandMark';
import { buildWhatsAppUrl } from '../data/catalog';

const NAV_LINKS = [
  { href: '#propiedades', label: 'Propiedades' },
  { href: '#licencias', label: 'Licencias' },
  { href: '#empresas', label: 'Casos de Éxito' },
  { href: '#contacto', label: 'Contacto' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hola CG Bienes Raíces, me gustaría recibir asesoría sobre propiedades o trámites de licencias.'
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0c121a]/95 backdrop-blur-md border-b border-[#cfa857]/25">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 sm:h-22 flex items-center justify-between gap-8">
        {/* Zone 1: Prominent Official Brand Logo */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label="CG Bienes Raíces — Inicio"
        >
          <BrandLogo className="h-12 sm:h-[72px] w-auto rounded-md object-contain border border-[#cfa857]/20 group-hover:border-[#cfa857]/50 transition-colors" />
          <span className="hidden lg:inline font-display text-lg font-semibold tracking-tight text-[#f4f6f9] group-hover:text-[#f3e2ad] transition-colors">
            CG Bienes Raíces
          </span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#b4bfce] hover:text-[#f3e2ad] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[#cfa857] after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-semibold bg-[#cfa857] hover:bg-[#dfba6b] text-[#0c121a] transition-colors whitespace-nowrap shrink-0"
          >
            WhatsApp Directo
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#cfa857]/30 text-[#f3e2ad] hover:bg-[#141d29] transition-colors"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#cfa857]/20 bg-[#0c121a] px-5 py-5">
          <nav className="flex flex-col gap-3" aria-label="Menú móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#f4f6f9] hover:text-[#f3e2ad] transition-colors border-b border-[#cfa857]/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-md text-sm font-semibold bg-[#cfa857] text-[#0c121a] hover:bg-[#dfba6b] transition-colors"
            >
              WhatsApp Directo · 442 139 6356
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
