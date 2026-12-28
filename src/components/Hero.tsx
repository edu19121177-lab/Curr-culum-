import {ArrowDownRight, Pencil} from 'lucide-react';
import {RESUME_ASSETS, type ResumeProfile} from '../data/resumeData';
import {ResilientImage} from './ResilientImage';

interface HeroProps {
  profile: ResumeProfile;
  onEditClick: () => void;
}

export function Hero({profile, onEditClick}: HeroProps) {
  return (
    <section
      id="perfil"
      className="border-b border-[#E4E7EC] bg-[#F8F9FA] pt-12 pb-12 lg:pt-16 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Split-screen hero with equal-height alignment */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: typographic hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7 py-1">
            <div>
              <p className="text-sm font-medium text-[#475467] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>{profile.location}</span>
                <span aria-hidden="true" className="text-[#98A2B3]">
                  ·
                </span>
                <span>{profile.availability}</span>
              </p>

              <h1 className="mt-5 font-display-serif text-[clamp(2.1rem,4.1vw,3.45rem)] font-medium leading-[1.08] tracking-tight text-[#111318]">
                {profile.fullName}
              </h1>

              <p className="mt-4 text-lg font-medium text-[#1D4ED8] leading-snug max-w-xl">
                {profile.roleTitle}
              </p>

              <p className="mt-6 text-[15.5px] leading-[1.7] text-[#475467] max-w-[60ch]">
                {profile.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 no-print">
              <a
                href="#contacto"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <span>Contactar</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#experiencia"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#111318] border-b border-[#CBD2D9] hover:border-[#111318] pb-0.5 transition-colors whitespace-nowrap shrink-0"
              >
                Ver trayectoria
              </a>

              <button
                type="button"
                onClick={onEditClick}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#475467] hover:text-[#111318] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded-sm"
              >
                <Pencil className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Personalizar datos</span>
              </button>
            </div>

            {/* Print-only direct contact details */}
            <div className="hidden print:block mt-6 pt-4 border-t border-[#E4E7EC] text-sm text-[#344054]">
              <p>
                {profile.email} · {profile.phone} · {profile.location}
              </p>
            </div>
          </div>

          {/* Right column: editorial photography container matching height */}
          <div className="lg:col-span-5 flex">
            <div className="w-full overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white print-flat">
              <ResilientImage
                src={RESUME_ASSETS.heroWorkbench}
                alt="Mesa de trabajo de ingeniería con brazo robótico articulado de aluminio, placa microcontroladora y calibrador de precisión"
                className="h-72 w-full object-cover sm:h-80 lg:h-full lg:min-h-[380px]"
                fallbackLabel="Laboratorio de Robótica y Domótica"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4E7EC] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="print-break-avoid">
            <p className="text-xs font-medium text-[#667085]">
              Institución principal
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#111318] leading-snug">
              {profile.primaryInstitution}
            </p>
            <p className="mt-1 font-mono text-xs text-[#667085] tabular-nums">
              {profile.primaryPeriod}
            </p>
          </div>

          <div className="print-break-avoid">
            <p className="text-xs font-medium text-[#667085]">
              Especialidad principal
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#111318] leading-snug">
              Robótica y Control
            </p>
            <p className="mt-1 text-xs text-[#667085]">
              Arduino, ESP32, sensores y actuadores
            </p>
          </div>

          <div className="print-break-avoid">
            <p className="text-xs font-medium text-[#667085]">
              Automatización
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#111318] leading-snug">
              Domótica e IoT Residencial
            </p>
            <p className="mt-1 text-xs text-[#667085]">
              Home Assistant, Zigbee y escenas
            </p>
          </div>

          <div className="print-break-avoid">
            <p className="text-xs font-medium text-[#667085]">
              Infraestructura
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#111318] leading-snug">
              Servicios Tecnológicos
            </p>
            <p className="mt-1 text-xs text-[#667085]">
              Diagnóstico, redes y soporte técnico
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
