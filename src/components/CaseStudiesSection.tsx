import { CASE_STUDIES } from '../data/catalog';

export function CaseStudiesSection() {
  return (
    <section id="empresas" className="py-20 lg:py-24 bg-[#0c121a]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-[0.16em] text-[#cfa857] mb-3">
            Casos de Éxito
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f4f6f9] leading-tight">
            Empresas que ya operan{' '}
            <span className="gold-gradient-text">con nuestro respaldo</span>
          </h2>
          <p className="text-sm sm:text-base text-[#b4bfce] mt-3 leading-relaxed">
            Resultados concretos con comercios, industrias y clínicas en Querétaro a los que
            acompañamos en la selección de su inmueble y autorización de sus licencias.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="flex flex-col p-7 rounded-xl bg-[#141d29] border border-[#cfa857]/20"
            >
              {/* Client Header */}
              <div className="flex items-center gap-3.5 pb-5 border-b border-white/8 mb-6">
                <div
                  className="w-11 h-11 rounded-lg bg-[#0c121a] border border-[#cfa857]/35 flex items-center justify-center font-display text-base font-semibold gold-gradient-text shrink-0"
                  aria-hidden="true"
                >
                  {study.monogram}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-[#f4f6f9] leading-snug truncate">
                    {study.client}
                  </h3>
                  <p className="text-xs text-[#8494a7] truncate">
                    {study.sector} · {study.municipality}
                  </p>
                </div>
              </div>

              {/* Quantified Outcome */}
              <div className="mb-5">
                <p className="font-display text-3xl font-semibold gold-gradient-text tabular-nums leading-none">
                  {study.metricValue}
                </p>
                <p className="text-xs font-medium text-[#f3e2ad] mt-1.5">
                  {study.metricLabel}
                </p>
                <p className="text-xs text-[#8494a7] mt-1">{study.statusLine}</p>
              </div>

              {/* Narrative */}
              <p className="text-sm text-[#b4bfce] leading-relaxed mb-5">
                {study.outcome}
              </p>

              {/* Unboxed Permits List (Zero-Pill Discipline) */}
              <div className="py-4 border-t border-white/8 mb-5">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#cfa857] mb-1.5">
                  TRÁMITES COMPLETADOS
                </p>
                <p className="text-xs leading-relaxed text-[#d2dae6]">
                  {study.permits.join(' · ')}
                </p>
              </div>

              {/* Attributable Quote */}
              <blockquote className="mt-auto pt-4 border-t border-white/8">
                <p className="text-sm italic text-[#e4e9f0] leading-relaxed mb-2">
                  “{study.quote}”
                </p>
                <footer className="text-xs text-[#8494a7]">{study.spokesperson}</footer>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
