import {useEffect, useState, type FormEvent} from 'react';
import {RotateCcw, X} from 'lucide-react';
import type {ResumeProfile} from '../data/resumeData';

interface EditResumeModalProps {
  isOpen: boolean;
  profile: ResumeProfile;
  onClose: () => void;
  onSave: (updated: ResumeProfile) => void;
  onReset: () => void;
}

export function EditResumeModal({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset,
}: EditResumeModalProps) {
  const [formState, setFormState] = useState<ResumeProfile>(profile);

  useEffect(() => {
    setFormState(profile);
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSave(formState);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/70 p-4 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-resume-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4E7EC] px-6 py-5">
          <div>
            <h2
              id="edit-resume-title"
              className="font-display-serif text-xl font-medium text-[#111318]"
            >
              Personalizar datos del currículum
            </h2>
            <p className="mt-0.5 text-xs text-[#667085]">
              Los cambios se guardan en tu navegador y se aplican al imprimir en PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#475467] hover:bg-[#F2F4F7] hover:text-[#111318] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#344054]">Nombre completo</span>
              <input
                type="text"
                required
                value={formState.fullName}
                onChange={(e) => setFormState({...formState, fullName: e.target.value})}
                className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#344054]">Ubicación</span>
              <input
                type="text"
                required
                value={formState.location}
                onChange={(e) => setFormState({...formState, location: e.target.value})}
                className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#344054]">Título profesional</span>
            <input
              type="text"
              required
              value={formState.roleTitle}
              onChange={(e) => setFormState({...formState, roleTitle: e.target.value})}
              className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#344054]">Resumen profesional</span>
            <textarea
              rows={3}
              required
              value={formState.summary}
              onChange={(e) => setFormState({...formState, summary: e.target.value})}
              className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#344054]">Correo electrónico</span>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({...formState, email: e.target.value})}
                className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#344054]">Teléfono</span>
              <input
                type="text"
                required
                value={formState.phone}
                onChange={(e) => setFormState({...formState, phone: e.target.value})}
                className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <label className="block sm:col-span-8">
              <span className="text-xs font-medium text-[#344054]">Institución educativa principal</span>
              <input
                type="text"
                required
                value={formState.primaryInstitution}
                onChange={(e) =>
                  setFormState({...formState, primaryInstitution: e.target.value})
                }
                className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </label>

            <label className="block sm:col-span-4">
              <span className="text-xs font-medium text-[#344054]">Periodo</span>
              <input
                type="text"
                required
                value={formState.primaryPeriod}
                onChange={(e) =>
                  setFormState({...formState, primaryPeriod: e.target.value})
                }
                className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 font-mono text-sm text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#344054]">Título o bachillerato</span>
            <input
              type="text"
              required
              value={formState.primaryDegree}
              onChange={(e) =>
                setFormState({...formState, primaryDegree: e.target.value})
              }
              className="mt-1.5 w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
            />
          </label>

          <div className="flex flex-col-reverse gap-3 border-t border-[#E4E7EC] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 text-xs font-medium text-[#475467] hover:text-[#111318] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restaurar valores iniciales</span>
            </button>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-sm font-medium text-[#344054] hover:bg-[#F2F4F7] transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Guardar cambios
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
