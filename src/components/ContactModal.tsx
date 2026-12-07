import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Mail } from 'lucide-react';
import { getGmailComposeUrl, personalInfo } from '../data/personal';
import { useUI } from '../context/UIContext';
import { CloseXIcon, Eyebrow, LogoMark, PillButton } from './UIPrimitives';

export function ContactModal() {
  const { contactModalOpen, setContactModalOpen, lockScroll, unlockScroll } = useUI();
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedGmailUrl, setPreparedGmailUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!contactModalOpen) return;
    lockScroll();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setContactModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
    };
  }, [contactModalOpen, lockScroll, unlockScroll, setContactModalOpen]);

  const handleClose = () => {
    setContactModalOpen(false);
    window.setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setError(null);
      setPreparedGmailUrl(null);
    }, 300);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all fields so I can prepare your email draft.');
      return;
    }
    setError(null);
    const subject = `Portfolio Inquiry from ${name.trim()}`;
    const body = `Hi Talha,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
    setPreparedGmailUrl(getGmailComposeUrl({ subject, body }));
  };

  return (
    <AnimatePresence>
      {contactModalOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-[110] flex items-end justify-center bg-[#111111]/35 p-4 backdrop-blur-md sm:items-center"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-[32rem] overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-[#e6e5e2] sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact dialog"
              className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-[#f1f0ee] text-[#111111]/60 transition-colors hover:bg-[#e3e2df] hover:text-[#111111]"
            >
              <CloseXIcon className="h-4 w-4" />
            </button>

            {preparedGmailUrl ? (
              <div className="flex flex-col items-center gap-4 py-6 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-[#0a0a0a] text-[#cf8047]">
                  <LogoMark className="h-6 w-6" />
                </div>
                <h2
                  id="contact-modal-title"
                  className="text-2xl font-semibold tracking-[-0.015em] text-[#111111]"
                >
                  Draft ready to send
                </h2>
                <p className="max-w-[34ch] text-sm leading-relaxed text-[#111111]/60">
                  This static portfolio does not store form entries on a server. Open your
                  pre-filled email in Gmail below to reach Talha directly.
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                  <PillButton
                    href={preparedGmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="dark"
                    withArrow
                    arrow="up-right"
                  >
                    Open in Gmail
                  </PillButton>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-full px-4 py-2 text-sm text-[#111111]/60 transition-colors hover:text-[#111111]"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-6 flex flex-col gap-1.5">
                  <Eyebrow dotAccent>Let&apos;s Connect</Eyebrow>
                  <h2
                    id="contact-modal-title"
                    className="text-2xl font-semibold tracking-[-0.015em] text-[#111111] sm:text-3xl"
                  >
                    Tell me what you&apos;re building.
                  </h2>
                </div>

                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium uppercase tracking-[0.04em] text-[#111111]/50">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-[0.875rem] border border-[#e6e5e2] bg-[#f1f0ee]/55 px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111]/35 focus:bg-white"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium uppercase tracking-[0.04em] text-[#111111]/50">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-[0.875rem] border border-[#e6e5e2] bg-[#f1f0ee]/55 px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111]/35 focus:bg-white"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium uppercase tracking-[0.04em] text-[#111111]/50">
                      Message
                    </span>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Internship opportunity, collaboration, or project idea."
                      className="w-full resize-none rounded-[0.875rem] border border-[#e6e5e2] bg-[#f1f0ee]/55 px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111]/35 focus:bg-white"
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#b15f2c]">
                      {error}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={getGmailComposeUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#111111]/55 transition-colors hover:text-[#111111]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#b15f2c]" aria-hidden="true" />
                      <span>{personalInfo.email}</span>
                    </a>

                    <PillButton type="submit" variant="dark" withArrow arrow="up-right">
                      Prepare Draft
                    </PillButton>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
