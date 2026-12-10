import { useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  PROPERTIES,
  PropertyItem,
  OperationType,
  PropertySegment,
  buildWhatsAppUrl,
} from '../data/catalog';
import { CadastralParcelDiagram } from './BrandMark';
import { PropertyModal } from './PropertyModal';

type OperationFilter = 'todas' | OperationType;
type SegmentFilter = 'todos' | PropertySegment;
type SortOrder = 'featured' | 'price-asc' | 'price-desc';

function PropertyCard({
  property,
  onSelect,
}: {
  property: PropertyItem;
  onSelect: (item: PropertyItem) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const operationLabel = property.operation === 'venta' ? 'En Venta' : 'En Renta';

  return (
    <article className="group flex flex-col rounded-xl overflow-hidden bg-[#141d29] border border-[#cfa857]/20 hover:border-[#cfa857]/45 transition-colors duration-200">
      {/* Clickable 4:3 visual */}
      <button
        type="button"
        onClick={() => onSelect(property)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0e151f] text-left focus-visible:outline-offset-[-2px]"
        aria-label={`Ver ficha técnica de ${property.title}`}
      >
        {property.visualType === 'cadastral' ? (
          <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
            <CadastralParcelDiagram />
          </div>
        ) : property.imageUrl && !imgError ? (
          <img
            src={property.imageUrl}
            alt={property.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#192433] to-[#0c121a] text-center">
            <span className="text-xs font-medium text-[#cfa857] mb-1">{operationLabel}</span>
            <span className="font-display text-lg text-[#f4f6f9]">{property.title}</span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Clean Unboxed Metadata Line */}
        <div className="flex items-center gap-2 text-xs text-[#b4bfce] mb-2">
          <span className="font-semibold text-[#f3e2ad]">{operationLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{property.location}</span>
        </div>

        {/* Price */}
        <p className="text-xl font-bold gold-gradient-text tabular-nums mb-1.5">
          {property.priceDisplay}
        </p>

        {/* Title */}
        <h3 className="font-display text-xl font-semibold text-[#f4f6f9] leading-snug mb-3">
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="text-left hover:text-[#f3e2ad] transition-colors"
          >
            {property.title}
          </button>
        </h3>

        {/* Unboxed Spec Strip */}
        <div className="py-3 border-t border-b border-white/8 text-xs text-[#b4bfce] flex flex-wrap items-center gap-x-2 gap-y-1 mb-5 tabular-nums">
          {property.highlights.map((feat, idx) => (
            <span key={feat} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#cfa857]/60">
                  ·
                </span>
              )}
              <span>{feat}</span>
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-semibold border border-[#cfa857]/35 text-[#f3e2ad] hover:bg-[#192433] hover:border-[#cfa857]/65 transition-colors whitespace-nowrap shrink-0"
          >
            Ver ficha
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <a
            href={buildWhatsAppUrl(property.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-semibold bg-[#25d366] hover:bg-[#1ebe57] text-[#080c12] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export function PropertiesSection() {
  const [operationFilter, setOperationFilter] = useState<OperationFilter>('todas');
  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>('todos');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(null);

  const filteredProperties = useMemo(() => {
    const base = PROPERTIES.filter((item) => {
      const matchesOperation =
        operationFilter === 'todas' || item.operation === operationFilter;
      const matchesSegment = segmentFilter === 'todos' || item.segment === segmentFilter;
      return matchesOperation && matchesSegment;
    });

    if (sortOrder === 'price-asc') {
      return [...base].sort((a, b) => a.priceValue - b.priceValue);
    }
    if (sortOrder === 'price-desc') {
      return [...base].sort((a, b) => b.priceValue - a.priceValue);
    }
    return base;
  }, [operationFilter, segmentFilter, sortOrder]);

  const resetFilters = () => {
    setOperationFilter('todas');
    setSegmentFilter('todos');
    setSortOrder('featured');
  };

  return (
    <section id="propiedades" className="py-20 lg:py-24 bg-[#0c121a]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#cfa857] mb-3">
              Catálogo Inmobiliario
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f4f6f9] leading-tight">
              Propiedades en <span className="gold-gradient-text">venta y renta</span>
            </h2>
            <p className="text-sm sm:text-base text-[#b4bfce] mt-3 leading-relaxed">
              Inmuebles residenciales, oficinas corporativas, locales y naves industriales en
              Querétaro con documentación verificada y listas para escriturar u operar.
            </p>
          </div>

          <p className="text-sm text-[#8494a7] tabular-nums whitespace-nowrap shrink-0">
            Mostrando <span className="text-[#f3e2ad] font-semibold">{filteredProperties.length}</span>{' '}
            de {PROPERTIES.length} propiedades
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#cfa857]/18">
          <div className="flex flex-wrap items-center gap-3">
            {/* Operation Segmented Control */}
            <div
              className="inline-flex items-center p-1 rounded-lg bg-[#141d29] border border-[#cfa857]/20"
              role="group"
              aria-label="Filtrar por tipo de operación"
            >
              {(
                [
                  { id: 'todas', label: 'Todas' },
                  { id: 'venta', label: 'En Venta' },
                  { id: 'renta', label: 'En Renta' },
                ] as const
              ).map((tab) => {
                const active = operationFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setOperationFilter(tab.id)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#cfa857] text-[#0c121a]'
                        : 'text-[#b4bfce] hover:text-[#f4f6f9]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Segment Segmented Control */}
            <div
              className="inline-flex items-center p-1 rounded-lg bg-[#141d29] border border-[#cfa857]/20 overflow-x-auto max-w-full"
              role="group"
              aria-label="Filtrar por segmento inmobiliario"
            >
              {(
                [
                  { id: 'todos', label: 'Todos los giros' },
                  { id: 'residencial', label: 'Residencial' },
                  { id: 'comercial', label: 'Comercial' },
                  { id: 'industrial', label: 'Industrial' },
                ] as const
              ).map((seg) => {
                const active = segmentFilter === seg.id;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setSegmentFilter(seg.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1f2d40] text-[#f3e2ad]'
                        : 'text-[#8494a7] hover:text-[#f4f6f9]'
                    }`}
                  >
                    {seg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2.5 shrink-0">
            <label htmlFor="property-sort" className="text-xs text-[#8494a7] whitespace-nowrap">
              Ordenar por
            </label>
            <select
              id="property-sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="px-3.5 py-2 rounded-md text-xs font-medium bg-[#141d29] border border-[#cfa857]/25 text-[#f4f6f9] hover:border-[#cfa857]/50 transition-colors"
            >
              <option value="featured">Destacadas</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        {/* Property Grid or Empty State */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={setSelectedProperty}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center rounded-xl bg-[#141d29] border border-[#cfa857]/20 px-6">
            <p className="font-display text-xl text-[#f4f6f9] mb-2">
              No encontramos propiedades con esa combinación de filtros
            </p>
            <p className="text-sm text-[#b4bfce] mb-6">
              Contamos con propiedades privadas fuera de catálogo. Ajusta tus filtros o
              escríbenos por WhatsApp.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-md text-xs font-semibold bg-[#cfa857] text-[#0c121a] hover:bg-[#dfba6b] transition-colors"
            >
              Mostrar todas las propiedades
            </button>
          </div>
        )}
      </div>

      <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
    </section>
  );
}
