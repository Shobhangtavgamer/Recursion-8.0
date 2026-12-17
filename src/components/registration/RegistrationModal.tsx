import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2, Shield, X } from 'lucide-react';
import { HouseSigil } from '../../assets/sigils/HouseSigils';
import { Button } from '../ui/Button';
import { HOUSE_TRACKS } from '../../data/tracks';
import {
  modalBackdropVariants,
  modalPanelVariants,
} from '../../lib/animations/motionVariants';
import {
  submitRegistration,
  validateRegistration,
  type FieldErrors,
  type RegistrationResult,
} from '../../lib/registration/registerService';
import type { HouseSigilId, RegistrationPayload } from '../../types/hackathon';

interface RegistrationModalProps {
  isOpen: boolean;
  initialHouse?: HouseSigilId;
  onClose: () => void;
}

function createInitialForm(house: HouseSigilId): RegistrationPayload {
  return {
    fullName: '',
    email: '',
    organization: '',
    participationType: 'guild',
    teamName: '',
    teamSize: '4',
    preferredHouse: house,
    portfolioUrl: '',
    agreedToRules: false,
    websiteSeal: '',
  };
}

export function RegistrationModal({
  isOpen,
  initialHouse = 'aethelgard',
  onClose,
}: RegistrationModalProps) {
  const [form, setForm] = useState<RegistrationPayload>(() =>
    createInitialForm(initialHouse)
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<RegistrationResult | null>(null);

  const firstInputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Sync preferred house when modal opens
  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        preferredHouse: initialHouse,
      }));
      setErrors({});
      setServerError(null);
      if (status === 'success') {
        setStatus('idle');
        setReceipt(null);
      }
    }
  }, [isOpen, initialHouse]);

  // Body scroll lock, initial focus & Escape key handling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousActiveElement = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (firstInputRef.current) {
        firstInputRef.current.focus();
      } else {
        closeButtonRef.current?.focus();
      }
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && status !== 'submitting') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [isOpen, onClose, status]);

  const selectedHouse =
    HOUSE_TRACKS.find((h) => h.id === form.preferredHouse) ?? HOUSE_TRACKS[0];

  const updateField = <K extends keyof RegistrationPayload>(
    key: K,
    value: RegistrationPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validationErrors = validateRegistration(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    try {
      const result = await submitRegistration(form);
      setReceipt(result);
      setStatus('success');
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : 'Unable to seal your registration. Please retry.'
      );
      setStatus('error');
    }
  };

  const handleResetAndClose = () => {
    setForm(createInitialForm(initialHouse));
    setErrors({});
    setStatus('idle');
    setReceipt(null);
    setServerError(null);
    onClose();
  };

  const inputBaseClass =
    'w-full rounded-[3px] border bg-[#090A0E] px-3.5 py-2.5 text-sm text-[#F2ECE1] placeholder:text-[#857F75]/80 transition-colors focus:border-[#E3C580] focus:outline-none';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="presentation"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={modalBackdropVariants}
          onClick={(e) => {
            if (e.target === e.currentTarget && status !== 'submitting') {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/85 px-4 py-6 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-modal-title"
            variants={modalPanelVariants}
            className="relative my-auto w-full max-w-2xl rounded-[4px] border border-[#C8A45D]/40 bg-[#0E0F14] shadow-[0_32px_90px_rgba(0,0,0,0.88)] overflow-hidden"
          >
            {/* Top Forged Gold Accent Hairline */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full bg-gradient-to-r from-[#8F1D24] via-[#E3C580] to-[#8F1D24]"
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#C8A45D]/16 px-6 py-5 sm:px-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8A45D]">
                  Recursion 8.0 · Guild Ledger
                </p>
                <h2
                  id="registration-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.06em] text-[#F2ECE1]"
                >
                  {status === 'success' ? 'Oath Sealed' : 'Swear Your Oath'}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={status === 'success' ? handleResetAndClose : onClose}
                disabled={status === 'submitting'}
                aria-label="Close registration modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-[#C8A45D]/25 bg-[#161820] text-[#BEB6A7] transition-colors hover:border-[#E3C580] hover:text-[#F2ECE1] cursor-pointer disabled:opacity-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[78vh] overflow-y-auto px-6 py-6 sm:px-8">
              {status === 'success' && receipt ? (
                <div className="flex flex-col items-center text-center py-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-[4px] border border-[#E3C580]/55 bg-[#070709] text-[#E3C580] shadow-[0_0_28px_rgba(200,164,93,0.2)]">
                    <HouseSigil id={selectedHouse.id} size={40} />
                  </div>

                  <div className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E3C580]">
                    <CheckCircle2 className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                    <span>Application Recorded</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.06em] text-[#F2ECE1]">
                    Welcome to {selectedHouse.houseName}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#BEB6A7]">
                    Your guild dossier for <strong className="text-[#F2ECE1]">{form.fullName}</strong> has been logged for Council review. Watch <strong className="text-[#F2ECE1]">{form.email}</strong> for shortlist confirmation and Discord realm credentials.
                  </p>

                  <div className="mt-6 w-full max-w-sm rounded-[3px] border border-[#C8A45D]/30 bg-[#090A0E] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#857F75]">
                      Charter Reference ID
                    </p>
                    <p className="mt-1 font-mono text-lg font-medium tracking-[0.14em] text-[#E3C580]">
                      {receipt.referenceId}
                    </p>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleResetAndClose}
                    className="mt-8"
                  >
                    Return to the Citadel
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-[3px] border border-[#C43138]/60 bg-[#8F1D24]/20 px-4 py-3 text-xs sm:text-sm text-[#F2ECE1]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C43138]" aria-hidden="true" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  {/* Honeypot field hidden from assistive tech & humans */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website-seal">Leave this field empty</label>
                    <input
                      id="website-seal"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.websiteSeal}
                      onChange={(e) => updateField('websiteSeal', e.target.value)}
                    />
                  </div>

                  {/* Builder Identity */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="reg-fullname"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]"
                      >
                        Lead Builder Name *
                      </label>
                      <input
                        ref={firstInputRef}
                        id="reg-fullname"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Aarav Sharma"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-fullname' : undefined}
                        className={`${inputBaseClass} ${
                          errors.fullName ? 'border-[#C43138]' : 'border-[#C8A45D]/22'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="err-fullname" className="mt-1 text-xs text-[#E57378]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reg-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="builder@university.edu"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-[#C43138]' : 'border-[#C8A45D]/22'
                        }`}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1 text-xs text-[#E57378]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Institution & Portfolio */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="reg-org"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]"
                      >
                        University / Organization *
                      </label>
                      <input
                        id="reg-org"
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="Institute of Technology"
                        value={form.organization}
                        onChange={(e) => updateField('organization', e.target.value)}
                        aria-invalid={Boolean(errors.organization)}
                        aria-describedby={errors.organization ? 'err-org' : undefined}
                        className={`${inputBaseClass} ${
                          errors.organization ? 'border-[#C43138]' : 'border-[#C8A45D]/22'
                        }`}
                      />
                      {errors.organization && (
                        <p id="err-org" className="mt-1 text-xs text-[#E57378]">
                          {errors.organization}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reg-portfolio"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]"
                      >
                        GitHub / Portfolio URL
                      </label>
                      <input
                        id="reg-portfolio"
                        type="url"
                        placeholder="https://github.com/username"
                        value={form.portfolioUrl}
                        onChange={(e) => updateField('portfolioUrl', e.target.value)}
                        aria-invalid={Boolean(errors.portfolioUrl)}
                        aria-describedby={errors.portfolioUrl ? 'err-portfolio' : undefined}
                        className={`${inputBaseClass} ${
                          errors.portfolioUrl ? 'border-[#C43138]' : 'border-[#C8A45D]/22'
                        }`}
                      />
                      {errors.portfolioUrl && (
                        <p id="err-portfolio" className="mt-1 text-xs text-[#E57378]">
                          {errors.portfolioUrl}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Guild vs Solo Toggle */}
                  <div>
                    <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]">
                      Entry Format
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {(
                        [
                          { id: 'guild', label: 'Existing Guild (2–4)' },
                          { id: 'solo', label: 'Solo Builder (Match Me)' },
                        ] as const
                      ).map((option) => {
                        const active = form.participationType === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => updateField('participationType', option.id)}
                            className={`rounded-[3px] border px-3.5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                              active
                                ? 'border-[#E3C580]/70 bg-[#C8A45D]/16 text-[#E3C580]'
                                : 'border-[#C8A45D]/18 bg-[#090A0E] text-[#BEB6A7] hover:border-[#C8A45D]/40'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guild Name & Size (only when Guild selected) */}
                  {form.participationType === 'guild' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="reg-team"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]"
                        >
                          Guild Name *
                        </label>
                        <input
                          id="reg-team"
                          type="text"
                          required
                          placeholder="The Iron Compilers"
                          value={form.teamName}
                          onChange={(e) => updateField('teamName', e.target.value)}
                          aria-invalid={Boolean(errors.teamName)}
                          aria-describedby={errors.teamName ? 'err-team' : undefined}
                          className={`${inputBaseClass} ${
                            errors.teamName ? 'border-[#C43138]' : 'border-[#C8A45D]/22'
                          }`}
                        />
                        {errors.teamName && (
                          <p id="err-team" className="mt-1 text-xs text-[#E57378]">
                            {errors.teamName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="reg-size"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]"
                        >
                          Guild Size
                        </label>
                        <select
                          id="reg-size"
                          value={form.teamSize}
                          onChange={(e) =>
                            updateField(
                              'teamSize',
                              e.target.value as RegistrationPayload['teamSize']
                            )
                          }
                          className={`${inputBaseClass} border-[#C8A45D]/22`}
                        >
                          <option value="2">2 Builders</option>
                          <option value="3">3 Builders</option>
                          <option value="4">4 Builders</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Fantasy House Selector */}
                  <div>
                    <label
                      htmlFor="reg-house"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]"
                    >
                      Primary House Allegiance *
                    </label>
                    <select
                      id="reg-house"
                      value={form.preferredHouse}
                      onChange={(e) =>
                        updateField('preferredHouse', e.target.value as HouseSigilId)
                      }
                      className={`${inputBaseClass} border-[#C8A45D]/22`}
                    >
                      {HOUSE_TRACKS.map((house) => (
                        <option key={house.id} value={house.id}>
                          {house.houseName} — {house.realmTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Charter Agreement */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.agreedToRules}
                        onChange={(e) => updateField('agreedToRules', e.target.checked)}
                        aria-invalid={Boolean(errors.agreedToRules)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#C8A45D] rounded-[2px]"
                      />
                      <span className="text-xs leading-relaxed text-[#BEB6A7]">
                        I affirm the Recursion 8.0 Citadel Charter: all core project code will be built fresh during the 24-hour window, and our guild will uphold the Code of Conduct.
                      </span>
                    </label>
                    {errors.agreedToRules && (
                      <p className="mt-1.5 text-xs text-[#E57378]">{errors.agreedToRules}</p>
                    )}
                  </div>

                  {/* Submit Actions */}
                  <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 border-t border-[#C8A45D]/14 pt-5">
                    <Button
                      variant="ghost"
                      size="md"
                      onClick={onClose}
                      disabled={status === 'submitting'}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sealing Charter…</span>
                        </>
                      ) : (
                        <>
                          <Shield className="h-4 w-4" aria-hidden="true" />
                          <span>Seal Guild Application</span>
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
