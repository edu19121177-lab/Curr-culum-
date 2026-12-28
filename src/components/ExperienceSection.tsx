import {useState} from 'react';
import {ChevronDown, ChevronUp} from 'lucide-react';
import type {ExperienceCategory, ExperienceItem} from '../data/resumeData';

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
}

const CATEGORIES: ExperienceCategory[] = [
  'Todas',
  'Robótica',
  'Domótica',
  'Servicios Tecnológicos',
];

export function ExperienceSection({experiences}: ExperienceSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ExperienceCategory>('Todas');
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const filtered =
    selectedCategory === 'Todas'
      ? experiences
      : experiences.filter((item) => item.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="experiencia"
      className="border-b border-[#E4E7EC] bg-[#F8F9FA] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-[#667085]">
              01. Trayectoria
            </p>
            <h2 className="mt-1.5 font-display-serif text-2xl font-medium tracking-tight text-[#111318] sm:text-[1.9rem]">
              Experiencia práctica
            </h2>
            <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[#667085]">
              Actividades y colaboraciones en robótica, domótica y soporte tecnológico. Haz clic en cada fila para ver más detalle.
            </p>
          </div>

          {/* Subtle interactive filter tabs */}
          <div
            role="tablist"
            aria-label="Filtrar experiencia por área"
            className="no-print inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EEF1F5] p-0.5 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-[#111318] shadow-2xs'
                      : 'text-[#667085] hover:text-[#111318]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quiet, compact hairline-divided rows (collapsed by default) */}
        <div className="mt-8 divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC]">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#667085]">
              No hay registros en esta categoría.
            </div>
          ) : (
            filtered.map((item) => {
              const isExpanded = expandedIds.includes(item.id);
              return (
                <article key={item.id} className="py-5 print-break-avoid">
                  <div className="grid grid-cols-1 gap-2 lg:grid-cols-12 lg:items-baseline lg:gap-8">
                    <div className="lg:col-span-3 flex flex-wrap items-baseline gap-x-2.5 lg:block">
                      <p className="font-mono text-xs text-[#667085] tabular-nums">
                        {item.period}
                      </p>
                      <p className="lg:mt-0.5 text-xs text-[#667085]">
                        {item.category}
                      </p>
                    </div>

                    <div className="lg:col-span-9">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <div className="min-w-0">
                          <h3 className="text-[15.5px] font-medium text-[#111318] leading-snug">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#667085]">
                            {item.organization}
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            {item.location}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleExpand(item.id)}
                          aria-expanded={isExpanded}
                          className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#667085] hover:text-[#111318] border-b border-transparent hover:border-[#98A2B3] self-start py-0.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-xs"
                        >
                          <span>{isExpanded ? 'Ocultar' : 'Ver detalle'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <div className={`${isExpanded ? 'block' : 'hidden print:block'} mt-3.5 pt-3 border-t border-[#EAECEF]`}>
                        <p className="text-sm leading-relaxed text-[#475467] max-w-[66ch]">
                          {item.summary}
                        </p>

                        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#475467]">
                          {item.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#98A2B3]"
                              />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>

                        <p className="mt-3 text-xs text-[#667085] leading-relaxed">
                          {item.tools.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
