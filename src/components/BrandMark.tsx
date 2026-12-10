import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';

export function BrandLogo({
  className = 'h-14 w-auto',
  alt = 'CG Bienes Raíces — Venta y Renta',
}: {
  className?: string;
  alt?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <BrandEmblem className={className} />;
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function BrandEmblem({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cgGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3e2ad" />
          <stop offset="52%" stopColor="#cfa857" />
          <stop offset="100%" stopColor="#8e6b2b" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="8"
        fill="#111924"
        stroke="url(#cgGoldGrad)"
        strokeWidth="2"
      />
      <path
        d="M12 46V27L22 19V13L33 8V22L44 29H52V46"
        stroke="url(#cgGoldGrad)"
        strokeWidth="1.75"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fill="url(#cgGoldGrad)"
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="1"
      >
        CG
      </text>
    </svg>
  );
}

export function CadastralParcelDiagram() {
  return (
    <div className="relative w-full h-full bg-[#0f1722] overflow-hidden flex items-center justify-center">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Plano catastral de terreno comercial e industrial de 1,500 metros cuadrados sobre Carretera 57"
      >
        <defs>
          <pattern id="cadastralGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#cfa857"
              strokeOpacity="0.1"
              strokeWidth="0.75"
            />
          </pattern>
          <linearGradient id="parcelFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#cfa857" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#8e6b2b" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill="#0d141e" />
        <rect width="400" height="300" fill="url(#cadastralGrid)" />

        {/* Surrounding context lines */}
        <path
          d="M 0 238 L 400 218"
          stroke="#b4bfce"
          strokeOpacity="0.3"
          strokeWidth="12"
        />
        <path
          d="M 0 238 L 400 218"
          stroke="#f3e2ad"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="8 6"
        />

        {/* Parcel boundary 30m x 50m */}
        <polygon
          points="95,62 295,52 308,214 108,224"
          fill="url(#parcelFill)"
          stroke="#cfa857"
          strokeWidth="2"
        />

        {/* Setback dashed inner boundary */}
        <polygon
          points="109,76 282,67 293,200 120,209"
          fill="none"
          stroke="#f3e2ad"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Dimension markers */}
        <g stroke="#f3e2ad" strokeOpacity="0.7" strokeWidth="0.9">
          <line x1="95" y1="42" x2="295" y2="32" />
          <line x1="95" y1="37" x2="95" y2="47" />
          <line x1="295" y1="27" x2="295" y2="37" />

          <line x1="322" y1="52" x2="335" y2="214" />
          <line x1="317" y1="52" x2="327" y2="52" />
          <line x1="330" y1="214" x2="340" y2="214" />
        </g>

        {/* Dimension & zoning typography */}
        <text
          x="195"
          y="30"
          textAnchor="middle"
          fill="#f3e2ad"
          fontSize="10"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          50.00 m
        </text>
        <text
          x="356"
          y="136"
          textAnchor="middle"
          fill="#f3e2ad"
          fontSize="10"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
        >
          30.00 m
        </text>
        <text
          x="202"
          y="134"
          textAnchor="middle"
          fill="#f4f6f9"
          fontSize="17"
          fontFamily="Playfair Display, Georgia, serif"
          fontWeight="600"
        >
          1,500 m²
        </text>
        <text
          x="202"
          y="153"
          textAnchor="middle"
          fill="#cfa857"
          fontSize="9.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1.4"
        >
          USO MIXTO · COMERCIAL / INDUSTRIAL
        </text>

        <text
          x="202"
          y="264"
          textAnchor="middle"
          fill="#b4bfce"
          fontSize="9.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1.8"
        >
          CORREDOR CARRETERA 57 · QUERÉTARO
        </text>

        {/* Minimalist North Compass */}
        <g transform="translate(46, 48)">
          <circle cx="0" cy="0" r="14" fill="#0c121a" stroke="#cfa857" strokeOpacity="0.45" />
          <path d="M 0 -9 L 3.5 4 L 0 1.5 L -3.5 4 Z" fill="#cfa857" />
          <text
            x="0"
            y="-18"
            textAnchor="middle"
            fill="#f3e2ad"
            fontSize="8.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
          >
            N
          </text>
        </g>
      </svg>
    </div>
  );
}
