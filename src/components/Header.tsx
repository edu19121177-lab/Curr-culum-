import {useState} from 'react';
import {Menu, Printer, X} from 'lucide-react';

interface HeaderProps {
  fullName: string;
  onPrint: () => void;
}

const NAV_LINKS = [
  {href: '#perfil', label: 'Perfil'},
  {href: '#experiencia', label: 'Experiencia'},
  {href: '#formacion', label: 'Formación'},
  {href: '#proyectos', label: 'Proyectos'},
] as const;

export function Header({fullName, onPrint}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E4E7EC] bg-[#F8F9FA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#perfil"
          className="font-display-serif text-[15px] sm:text-base lg:text-[17px] font-medium tracking-tight text-[#111318] whitespace-nowrap truncate max-w-[230px] sm:max-w-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded-sm"
        >
          {fullName}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#475467] hover:text-[#111318] border-b border-transparent hover:border-[#111318] pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPrint}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#111318] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Imprimir CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#E4E7EC] bg-white p-2.5 text-[#111318] hover:bg-[#F2F4F7] transition-colors cursor-pointer min-h-[44px] min-w-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4E7EC] bg-white px-6 py-4">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#344054] hover:text-[#111318] border-b border-[#F2F4F7] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onPrint();
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#111318] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Imprimir CV</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
