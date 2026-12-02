import { useState, type FormEvent } from 'react';
import { Lock, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

export default function OwnerAuthModal() {
  const { ownerPromptOpen, setOwnerPromptOpen, verifyOwnerAccess } = useSiteContent();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!ownerPromptOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = verifyOwnerAccess(email);
    if (!ok) {
      setError('Solo la propietaria y creadora autorizada puede activar el modo edición.');
      return;
    }
    setEmail('');
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Acceso de propietaria"
      onClick={() => setOwnerPromptOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#DFD5C8] bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
              style={{ backgroundColor: 'var(--app-primary)' }}
            >
              <Lock className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#1C1B19]">
                Acceso de Propietaria
              </h2>
              <p className="text-xs text-[#5E5850]">
                Edición exclusiva para la creadora del sitio
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOwnerPromptOpen(false)}
            aria-label="Cerrar"
            className="rounded-lg border border-[#D7CEC2] p-1.5 text-[#3F3B36]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="owner-email-input"
              className="block text-xs font-semibold text-[#5E5850]"
            >
              Ingresa tu correo electrónico de propietaria
            </label>
            <input
              id="owner-email-input"
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
              placeholder="correo@ejemplo.com"
              className="mt-1.5 w-full rounded-lg border border-[#D7CEC2] px-3 py-2.5 text-sm text-[#1C1B19] focus:border-[#0E5A5A] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setOwnerPromptOpen(false)}
              className="rounded-lg border border-[#D4C9BA] px-4 py-2 text-xs font-semibold text-[#1C1B19]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg px-4 py-2 text-xs font-semibold text-white"
              style={{ backgroundColor: 'var(--app-primary)' }}
            >
              Desbloquear edición
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
