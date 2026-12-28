import {useState} from 'react';
import {Check, Copy, Mail, Printer} from 'lucide-react';
import type {ResumeProfile} from '../data/resumeData';

interface ContactSectionProps {
  profile: ResumeProfile;
  onPrint: () => void;
}

export function ContactSection({profile, onPrint}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Contacto desde currículum — ${profile.fullName}`,
  )}`;

  return (
    <>
      <section
        id="contacto"
        className="bg-white py-16 lg:py-20 print-break-avoid"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#1D4ED8]">
                04. Contacto
              </p>
              <h2 className="mt-2 font-display-serif text-3xl font-medium tracking-tight text-[#111318] sm:text-4xl">
                Conversemos sobre tu próximo proyecto
              </h2>
              <p className="mt-4 max-w-[50ch] text-[15px] leading-relaxed text-[#475467]">
                Disponible para colaboraciones en robótica aplicada, instalaciones de domótica residencial y soporte o servicios tecnológicos en Asunción y alrededores.
              </p>

              <div className="no-print mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enviar correo</span>
                </a>

                <button
                  type="button"
                  onClick={onPrint}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#CBD2D9] bg-white px-5 py-2.5 text-sm font-medium text-[#111318] hover:bg-[#F2F4F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Guardar en PDF</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-[#E4E7EC] border-t border-b border-[#E4E7EC]">
              <div className="flex items-center justify-between gap-4 py-5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#667085]">
                    Correo electrónico
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#111318] truncate">
                    {profile.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#E4E7EC] bg-white px-3 py-2 text-xs font-medium text-[#344054] hover:bg-[#F2F4F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#667085]">
                    Teléfono
                  </p>
                  <p className="mt-1 font-mono text-sm sm:text-base font-medium text-[#111318] tabular-nums">
                    {profile.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#E4E7EC] bg-white px-3 py-2 text-xs font-medium text-[#344054] hover:bg-[#F2F4F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-5">
                <p className="text-xs font-medium text-[#667085]">Ubicación</p>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#111318]">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="no-print border-t border-[#E4E7EC] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="text-xs text-[#667085]">
            © {new Date().getFullYear()} {profile.fullName} · {profile.primaryInstitution}
          </p>
          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap items-center gap-6 text-xs text-[#475467]">
            <a href="#perfil" className="hover:text-[#111318] transition-colors">
              Perfil
            </a>
            <a href="#experiencia" className="hover:text-[#111318] transition-colors">
              Experiencia
            </a>
            <a href="#formacion" className="hover:text-[#111318] transition-colors">
              Formación
            </a>
            <a href="#proyectos" className="hover:text-[#111318] transition-colors">
              Proyectos
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
