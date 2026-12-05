import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { buildMailtoHref, buildTelHref } from '../utils/portfolioHelpers';

type CopyField = 'email' | 'phone';

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below when Clipboard API is restricted
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (field: CopyField, value: string) => {
    await copyTextToClipboard(value);
    setCopiedField(field);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopiedField(null);
    }, 2200);
  };

  const mailtoHref = buildMailtoHref(PROFILE.email, PROFILE.emailSubject);
  const telHref = buildTelHref(PROFILE.phone);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-10 dark:border-zinc-800/90 dark:bg-[#101216]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Intro & Direct CTA */}
            <div className="lg:col-span-6">
              <h2
                id="contact-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl dark:text-[#F4F5F7]"
              >
                Get in Touch
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                Always glad to connect on distributed systems architecture, cloud platforms, agentic AI workflows, and engineering collaborations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#111318] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-zinc-800 dark:bg-[#F4F5F7] dark:text-[#08090B] dark:hover:bg-zinc-200"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Me Directly
                </a>

                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111318] transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-[#14171D] dark:text-zinc-100 dark:hover:border-zinc-600"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </div>

            {/* Right One-Click Copy Details */}
            <div className="divide-y divide-zinc-200/80 rounded-xl border border-zinc-200/80 bg-[#FAFAFB] dark:divide-zinc-800/80 dark:border-zinc-800/80 dark:bg-[#0B0D11] lg:col-span-6">
              {/* Email Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-zinc-600 dark:text-zinc-300">Email</p>
                  <a
                    href={mailtoHref}
                    className="mt-0.5 block truncate font-mono text-sm font-medium text-[#111318] hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label={`Copy email address ${PROFILE.email}`}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:text-[#111318] dark:border-zinc-800 dark:bg-[#12151B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-zinc-600 dark:text-zinc-300">Phone</p>
                  <a
                    href={telHref}
                    className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-[#111318] tabular-nums hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                  >
                    <Phone className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-300" aria-hidden="true" />
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label={`Copy phone number ${PROFILE.phone}`}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:text-[#111318] dark:border-zinc-800 dark:bg-[#12151B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location & Social Profile Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                <div>
                  <p className="font-mono text-xs text-zinc-600 dark:text-zinc-300">Location</p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] dark:text-zinc-100">
                    <MapPin className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-300" aria-hidden="true" />
                    {PROFILE.location}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit LinkedIn profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-[#111318] dark:border-zinc-800 dark:bg-[#12151B] dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <span className="sr-only" aria-live="polite">
            {copiedField === 'email'
              ? 'Email address copied to clipboard'
              : copiedField === 'phone'
                ? 'Phone number copied to clipboard'
                : ''}
          </span>
        </div>
      </div>
    </section>
  );
}
