import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  getGmailComposeUrl,
  getWhatsAppUrl,
  isWhatsAppConfigured,
  personalInfo,
} from '../data/personal';
import { Reveal } from './Reveal';
import {
  ArrowUpRightIcon,
  Eyebrow,
  LineReveal,
  PillButton,
} from './UIPrimitives';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialFormState: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Static frontend Contact section.
 * Connect Formspree, Web3Forms, or Resend inside `handleFormSubmit` when you want
 * automated form submissions; until then it builds a pre-filled Gmail compose draft.
 */
export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState<ContactFormState>(initialFormState);
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedGmailUrl, setPreparedGmailUrl] = useState<string | null>(null);

  const whatsAppReady = isWhatsAppConfigured();
  const whatsAppUrl = getWhatsAppUrl();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setFormError('Please fill in all fields before preparing your draft.');
      setPreparedGmailUrl(null);
      return;
    }

    setFormError(null);
    const bodyText = `Hi Talha,\n\n${message}\n\n— ${name} (${email})`;
    setPreparedGmailUrl(getGmailComposeUrl({ subject, body: bodyText }));
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#ffffff]"
    >
      <div className="shell px-5 pt-10 pb-20 sm:px-8 lg:pb-28">
        <Eyebrow dotAccent>Contact</Eyebrow>
        <LineReveal
          id="contact-heading"
          lines={["Let's Connect"]}
          delay={0.08}
          className="mt-4 text-4xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-5xl"
        />
        <p className="mt-3 max-w-xl text-base text-[#111111]/60">
          Have an opportunity, idea or project in mind? Feel free to reach out.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left — Direct Channels */}
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            {/* Email Card */}
            <div className="rounded-[2rem] bg-[#f1f0ee] p-7">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#111111]">
                <Mail className="h-4 w-4 text-[#b15f2c]" aria-hidden="true" />
                <h3>Email</h3>
              </div>
              <p className="mt-2 font-mono text-sm text-[#111111]/75 break-all">
                {personalInfo.email}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <PillButton
                  href={getGmailComposeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark"
                  withArrow
                  arrow="up-right"
                >
                  Send an Email
                </PillButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#e6e5e2] bg-white px-4 py-2 text-xs font-medium text-[#111111]/75 transition-colors hover:border-[#111111]/40 hover:text-[#111111]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#b15f2c]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* WhatsApp Card (safeguarded when placeholder) */}
            <div className="rounded-[2rem] bg-[#f1f0ee] p-7">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#111111]">
                <MessageCircle className="h-4 w-4 text-[#b15f2c]" aria-hidden="true" />
                <h3>WhatsApp</h3>
              </div>

              {whatsAppReady && whatsAppUrl ? (
                <>
                  <p className="mt-2 text-sm text-[#111111]/60">
                    Start a direct conversation on WhatsApp.
                  </p>
                  <div className="mt-5">
                    <PillButton
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      withArrow
                      arrow="up-right"
                    >
                      Message on WhatsApp
                    </PillButton>
                  </div>
                </>
              ) : (
                <>
                  <p className="mt-2 text-xs leading-relaxed text-[#111111]/60">
                    WhatsApp contact is currently inactive. Set{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#111111]">
                      WHATSAPP_NUMBER
                    </code>{' '}
                    in{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#111111]">
                      src/data/personal.ts
                    </code>{' '}
                    to enable this link.
                  </p>
                  <div className="mt-5">
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex min-h-[44px] cursor-not-allowed items-center rounded-full border border-[#e6e5e2] bg-white/70 px-5 py-2.5 text-xs font-medium text-[#111111]/40"
                    >
                      WhatsApp (Not Configured)
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* LinkedIn & GitHub */}
            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4">
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[1.5rem] bg-[#f1f0ee] p-4 transition-colors duration-200 hover:bg-[#0a0a0a] hover:text-white sm:p-5"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[1.5rem] bg-[#f1f0ee] p-4 transition-colors duration-200 hover:bg-[#0a0a0a] hover:text-white sm:p-5"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          {/* Right — Optional Frontend Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="h-full rounded-[2rem] border border-[#e6e5e2] bg-white p-6 sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#111111]">
                  Draft a Message
                </h3>
                <span className="text-xs text-[#111111]/45">
                  Static frontend form · Opens in Gmail
                </span>
              </div>

              <form onSubmit={handleFormSubmit} noValidate className="mt-7 flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium uppercase tracking-[0.04em] text-[#111111]/50">
                      Name
                    </span>
                    <input
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, name: e.target.value }));
                        setPreparedGmailUrl(null);
                      }}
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
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, email: e.target.value }));
                        setPreparedGmailUrl(null);
                      }}
                      placeholder="you@example.com"
                      className="w-full rounded-[0.875rem] border border-[#e6e5e2] bg-[#f1f0ee]/55 px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111]/35 focus:bg-white"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-[0.04em] text-[#111111]/50">
                    Subject
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, subject: e.target.value }));
                      setPreparedGmailUrl(null);
                    }}
                    placeholder="Internship opportunity, collaboration, or question"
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
                    value={formData.message}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, message: e.target.value }));
                      setPreparedGmailUrl(null);
                    }}
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-[0.875rem] border border-[#e6e5e2] bg-[#f1f0ee]/55 px-4 py-3 text-sm text-[#111111] outline-none transition-colors focus:border-[#111111]/35 focus:bg-white"
                  />
                </label>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#b15f2c]">
                    {formError}
                  </p>
                )}

                {preparedGmailUrl && (
                  <div
                    role="status"
                    className="rounded-[1.25rem] border border-[#e6e5e2] bg-[#f1f0ee] p-5 text-sm"
                  >
                    <p className="font-medium text-[#111111]">
                      Your draft is ready to send via Gmail.
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#111111]/60">
                      Since this is a static frontend site with no backend mail server, click below
                      to open this pre-filled message in Gmail.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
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
                        onClick={() => {
                          setFormData(initialFormState);
                          setPreparedGmailUrl(null);
                        }}
                        className="text-xs text-[#111111]/60 underline-offset-4 hover:text-[#111111] hover:underline"
                      >
                        Clear draft
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#111111]/45">
                    Ready for Formspree or Web3Forms integration later.
                  </p>
                  <PillButton type="submit" variant="dark" withArrow arrow="up-right">
                    Prepare Email Draft
                  </PillButton>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
