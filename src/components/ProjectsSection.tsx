import {useEffect, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import type {ProjectItem, SkillGroup} from '../data/resumeData';
import {ResilientImage} from './ResilientImage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
}

export function ProjectsSection({projects, skillGroups}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  const featured = projects.find((p) => p.featured) ?? projects[0];
  const secondary = projects.filter((p) => p.id !== featured?.id);

  return (
    <section
      id="proyectos"
      className="border-b border-[#E4E7EC] bg-[#F8F9FA] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-[#1D4ED8]">
            03. Proyectos y capacidades
          </p>
          <h2 className="mt-2 font-display-serif text-3xl font-medium tracking-tight text-[#111318] sm:text-4xl">
            Trabajos destacados en ingeniería aplicada
          </h2>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#475467]">
            Selección de implementaciones en robótica educativa, domótica residencial y servicios tecnológicos. Selecciona cualquier proyecto para ver los detalles técnicos.
          </p>
        </div>

        {/* Media-first Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {featured && (
            <button
              type="button"
              onClick={() => setSelectedProject(featured)}
              className="group lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white text-left transition-colors hover:border-[#CBD2D9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 print-flat print-break-avoid"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF1F5]">
                <ResilientImage
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  fallbackLabel={featured.title}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs text-[#667085] flex items-center gap-2">
                    <span className="font-medium text-[#344054]">{featured.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{featured.year}</span>
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#111318] group-hover:text-[#1D4ED8] transition-colors">
                    {featured.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between pt-4 border-t border-[#E4E7EC]">
                  <span className="text-xs text-[#667085] truncate pr-4">
                    {featured.technologies.slice(0, 3).join(' · ')}
                  </span>
                  <span className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] whitespace-nowrap shrink-0">
                    <span>Ver ficha</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          )}

          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white text-left transition-colors hover:border-[#CBD2D9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 print-flat print-break-avoid"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 lg:grid-cols-1 flex-1">
                  <div className="sm:col-span-5 lg:col-span-1 h-44 sm:h-full lg:h-40 w-full overflow-hidden bg-[#EEF1F5]">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      fallbackLabel={project.title}
                    />
                  </div>
                  <div className="sm:col-span-7 lg:col-span-1 flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-[#667085] flex items-center gap-2">
                        <span className="font-medium text-[#344054]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </p>
                      <h3 className="mt-1.5 text-base font-semibold text-[#111318] leading-snug group-hover:text-[#1D4ED8] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                        {project.excerpt}
                      </p>
                    </div>
                    <div className="no-print mt-4 flex items-center justify-end">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] whitespace-nowrap">
                        <span>Ver ficha</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Clean 3-column Competencias Técnicas matrix */}
        <div className="mt-16 border-t border-[#E4E7EC] pt-12 print-break-avoid">
          <h3 className="font-display-serif text-2xl font-medium tracking-tight text-[#111318]">
            Competencias técnicas
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {skillGroups.map((group) => (
              <div key={group.id} className="border-t border-[#CBD2D9] pt-5">
                <h4 className="text-sm font-semibold text-[#111318]">
                  {group.title}
                </h4>
                <ul className="mt-4 space-y-2.5 text-sm text-[#475467]">
                  {group.items.map((skill, idx) => (
                    <li key={idx} className="leading-snug">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox / Project Detail Modal */}
      {selectedProject && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/75 p-4 sm:p-6 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Cerrar detalle del proyecto"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#111318] border border-[#E4E7EC] hover:bg-[#F2F4F7] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#EEF1F5]">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="h-full w-full object-cover"
                fallbackLabel={selectedProject.title}
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs text-[#667085] flex flex-wrap items-center gap-2">
                <span className="font-medium text-[#1D4ED8]">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.role}</span>
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 font-display-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#111318]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.7] text-[#475467]">
                {selectedProject.description}
              </p>

              <div className="mt-6 border-t border-[#E4E7EC] pt-5">
                <h4 className="text-sm font-semibold text-[#111318]">
                  Resultados clave
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#344054]">
                  {selectedProject.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#E4E7EC] pt-5">
                <p className="text-xs text-[#667085] leading-relaxed">
                  <span className="font-medium text-[#344054]">Tecnologías utilizadas:</span>{' '}
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
