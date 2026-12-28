import {RESUME_ASSETS, type EducationItem, type ResumeProfile} from '../data/resumeData';
import {ResilientImage} from './ResilientImage';

interface EducationSectionProps {
  profile: ResumeProfile;
  education: EducationItem[];
}

export function EducationSection({profile, education}: EducationSectionProps) {
  const featuredInstitution = education.find((e) => e.featured) ?? education[0];
  const secondaryEducation = education.filter((e) => e.id !== featuredInstitution?.id);

  return (
    <section
      id="formacion"
      className="border-b border-[#E4E7EC] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-[#1D4ED8]">
            02. Instituciones educativas
          </p>
          <h2 className="mt-2 font-display-serif text-3xl font-medium tracking-tight text-[#111318] sm:text-4xl">
            Formación académica y técnica
          </h2>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#475467]">
            Base educativa consolidada en una institución emblemática de Asunción, complementada con capacitación práctica en automatización, electrónica y soporte tecnológico.
          </p>
        </div>

        {/* Featured spotlight: Colegio Nacional E.M.D. Asunción Escalada */}
        {featuredInstitution && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white print-flat print-break-avoid">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ResilientImage
                  src={featuredInstitution.image || RESUME_ASSETS.colegioAsuncionEscalada}
                  alt="Fachada del Colegio Nacional E.M.D. Asunción Escalada en Asunción, Paraguay"
                  className="h-64 w-full object-cover object-center lg:h-full lg:min-h-[340px]"
                  fallbackLabel={profile.primaryInstitution}
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-9 lg:col-span-7">
                <p className="text-xs font-medium text-[#667085] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span>Institución destacada</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredInstitution.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[#344054]">
                    {profile.primaryPeriod}
                  </span>
                </p>

                <h3 className="mt-3 font-display-serif text-2xl font-medium tracking-tight text-[#111318] sm:text-[1.85rem] leading-tight">
                  {profile.primaryInstitution}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[#1D4ED8]">
                  {profile.primaryDegree}
                </p>

                <p className="mt-4 text-[15px] leading-[1.68] text-[#475467]">
                  {featuredInstitution.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#E4E7EC] pt-5 text-sm text-[#344054]">
                  {featuredInstitution.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]/70"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Secondary training & certifications */}
        <div className="mt-12">
          <h3 className="text-sm font-semibold text-[#111318]">
            Formación técnica complementaria
          </h3>
          <div className="mt-4 divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC]">
            {secondaryEducation.map((edu) => (
              <div
                key={edu.id}
                className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:gap-8 print-break-avoid"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs font-medium text-[#111318] tabular-nums">
                    {edu.period}
                  </p>
                  <p className="mt-1 text-xs text-[#667085]">{edu.location}</p>
                </div>

                <div className="lg:col-span-9">
                  <h4 className="text-base font-semibold text-[#111318]">
                    {edu.institution}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[#475467]">
                    {edu.degree}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475467] max-w-[68ch]">
                    {edu.description}
                  </p>
                  <p className="mt-3 text-xs text-[#667085]">
                    {edu.highlights.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
