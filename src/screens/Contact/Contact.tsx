import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  Maximize2,
  Phone,
  Share2,
  X,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'hold';

const DELIVERY_ON_HOLD = true;

interface ContactProps {
  onOpenResume?: () => void;
}

const RESUME_PDF_URL = './Samara_Resume.pdf';

export function Contact({ onOpenResume }: ContactProps) {
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [sharedResume, setSharedResume] = useState(false);

  const shareResume = async () => {
    const fullUrl = new URL(RESUME_PDF_URL, window.location.href).href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${PROFILE.name} — Resume`,
          text: `${PROFILE.name} · ${PROFILE.role}`,
          url: fullUrl,
        });
        return;
      } catch {
        // User cancelled or share unavailable — fall through to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(fullUrl);
      setSharedResume(true);
      window.setTimeout(() => setSharedResume(false), 2000);
    } catch {
      // Ignore in restricted WebViews
    }
  };

  const webhookUrl = (import.meta.env.VITE_CONTACT_WEBHOOK_URL as string | undefined) || '/api/contact';
  const web3Key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
  const canSend = contact.trim().length > 0 && message.trim().length > 0;

  const fetchWithTimeout = async (url: string, options: RequestInit, timeoutMs = 10000) => {
    const controller = new AbortController();
    const id = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      window.clearTimeout(id);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored in restricted WebViews
    }
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored in restricted WebViews
    }
  };

  const clearForm = () => {
    setContact('');
    setMessage('');
    setStatus('idle');
    setFeedback('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Spam bot trap

    const senderContact = contact.trim();
    const senderMessage = message.trim();

    if (!senderContact || !senderMessage) {
      setStatus('error');
      setFeedback('Please enter a message and your email or phone number.');
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderContact);
    const digitsOnly = senderContact.replace(/[\s\-()+]/g, '');
    const isPhone = /^\d{7,15}$/.test(digitsOnly);

    if (!isEmail && !isPhone) {
      setStatus('error');
      setFeedback('Please enter a valid email address or phone number.');
      return;
    }

    if (DELIVERY_ON_HOLD) {
      setStatus('hold');
      setFeedback(
        `This feature is temporarily on hold and will work in the next update. Please contact me via ${PROFILE.email} or ${PROFILE.phone} above.`
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    // Silent backend delivery via /api/contact (forwards to your WhatsApp & Gmail without opening any app)
    try {
      const res = await fetchWithTimeout(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          contact: senderContact,
          type: isEmail ? 'email' : 'phone',
          message: senderMessage,
          source: 'portfolio',
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? ((await res.json()) as { ok?: boolean; error?: string })
        : {};

      if (res.ok && data.ok) {
        setStatus('success');
        setFeedback(`Message sent! I will reach back out to ${senderContact}.`);
        setContact('');
        setMessage('');
        return;
      }

      // If /api/contact isn't running on pure local vite dev or static host, allow optional client-side Web3Forms
      if (res.status === 404 && web3Key) {
        const w3Res = await fetchWithTimeout('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            name: isEmail ? senderContact.split('@')[0] || 'Visitor' : 'Phone Visitor',
            ...(isEmail ? { email: senderContact, replyto: senderContact } : { phone: senderContact }),
            subject: `New portfolio message from ${senderContact}`,
            message: `Contact: ${senderContact}\n\n${senderMessage}`,
            from_name: 'Samara Portfolio',
          }),
        });
        const w3Data = (await w3Res.json()) as { success?: boolean; message?: string };
        if (w3Data.success) {
          setStatus('success');
          setFeedback(`Message sent! I will reach back out to ${senderContact}.`);
          setContact('');
          setMessage('');
          return;
        }
      }

      if (res.status === 404) {
        setStatus('error');
        setFeedback(
          'Backend endpoint /api/contact is active once deployed on Vercel (or add VITE_WEB3FORMS_KEY for local testing).'
        );
        return;
      }

      setStatus('error');
      setFeedback(
        data.error || `Could not send right now. Please email ${PROFILE.email} directly.`
      );
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError';
      setStatus('error');
      setFeedback(
        timedOut
          ? `Request timed out. Please email ${PROFILE.email} or call ${PROFILE.phone}.`
          : `Network error. Please email ${PROFILE.email} directly.`
      );
    }
  };

  return (
    <section id="contact" className="py-2.5 sm:py-8">
      <div className="mb-2 sm:mb-5">
        <h2 data-perch className="arpit-section-title inline-block text-[var(--ink)]">
          Contact Me
        </h2>
        <p className="hidden sm:block mt-1.5 arpit-body text-[var(--ink-secondary)] max-w-2xl">
          Reach out with opportunities, ideas, or engineering discussions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-stretch">
        {/* Left Column: Wider intro + contact details + taller Send a Message card */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="space-y-4">
            <p className="font-mono text-[12px] sm:text-[13.5px] leading-[1.55] sm:leading-[1.7] text-[var(--ink)]/90">
              <span className="sm:hidden">
                Open to opportunities, ideas &amp; mobile/web projects.
              </span>
              <span className="hidden sm:inline">
                Don&apos;t hesitate to reach out with any questions, opportunities, or ideas.
                I&apos;m here to listen, share insights, and build great mobile &amp; web products.
              </span>
            </p>

            {/* Mobile: grouped surface card matching the Resume bar below; Desktop: inline horizontal row */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-0 sm:gap-x-6 sm:gap-y-2 rounded-[16px] sm:rounded-none border sm:border-0 border-[var(--border)] bg-[var(--surface)] sm:bg-transparent divide-y sm:divide-y-0 divide-[var(--border)] overflow-hidden sm:overflow-visible text-[12px] sm:text-[13px] font-mono">
              <div className="flex items-center justify-between sm:justify-start gap-2.5 sm:gap-2 px-3.5 py-2.5 sm:p-0 text-[var(--ink-secondary)]">
                <div className="flex items-center gap-2.5 sm:gap-2 min-w-0">
                  <span className="inline-flex h-7 w-7 sm:h-auto sm:w-auto shrink-0 items-center justify-center rounded-lg sm:rounded-none bg-[var(--surface-muted)] sm:bg-transparent text-[var(--ink)]">
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:underline truncate sm:break-all text-[var(--ink)] sm:text-[var(--ink-secondary)]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 sm:ml-0.5 inline-flex h-7 w-7 sm:h-auto sm:w-auto items-center justify-center rounded-full sm:rounded border sm:border-0 border-[var(--border)] sm:p-1 hover:bg-black/5 dark:hover:bg-white/10 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-2.5 sm:gap-2 px-3.5 py-2.5 sm:p-0 text-[var(--ink-secondary)]">
                <div className="flex items-center gap-2.5 sm:gap-2 min-w-0">
                  <span className="inline-flex h-7 w-7 sm:h-auto sm:w-auto shrink-0 items-center justify-center rounded-lg sm:rounded-none bg-[var(--surface-muted)] sm:bg-transparent text-[var(--ink)]">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                  </span>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="hover:underline whitespace-nowrap text-[var(--ink)] sm:text-[var(--ink-secondary)]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyPhone}
                  aria-label="Copy phone number"
                  className="shrink-0 sm:ml-0.5 inline-flex h-7 w-7 sm:h-auto sm:w-auto items-center justify-center rounded-full sm:rounded border sm:border-0 border-[var(--border)] sm:p-1 hover:bg-black/5 dark:hover:bg-white/10 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer transition-colors"
                >
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <form
            data-no-bird
            onSubmit={handleSubmit}
            className="hidden sm:flex flex-1 flex-col rounded-[24px] bg-[var(--surface)] dark:bg-zinc-900/90 border border-[var(--border)]/70 p-6 sm:p-7 shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
            noValidate
          >
              {/* Invisible honeypot spam trap */}
              <input
                type="text"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* Header: Curved Arrow + Green Eye Badge + Handwritten "Send a message" + Clear × */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 28 22"
                    className="w-6 h-5 text-[var(--ink-muted)] shrink-0 -mb-1"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M26 3C16 2.5 8 7.5 6 19M6 19L1.5 14M6 19L11.5 14.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* Tiny green eye-squircle badge */}
                  <span
                    aria-hidden="true"
                    className="inline-flex h-[18px] w-[20px] items-center justify-center gap-[2.5px] rounded-[7px] bg-[#22c55e] shadow-2xs"
                  >
                    <span className="h-[5px] w-[2.5px] rounded-full bg-white" />
                    <span className="h-[5px] w-[2.5px] rounded-full bg-white" />
                  </span>

                  <span
                    className="text-[1.45rem] sm:text-[1.55rem] leading-none text-[var(--ink-secondary)] select-none"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Send a message
                  </span>
                </div>

                <button
                  type="button"
                  onClick={clearForm}
                  disabled={!canSend}
                  aria-label="Clear message form"
                  title="Clear"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-muted)] hover:bg-[var(--border)]/70 text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-[var(--surface-muted)] disabled:hover:text-[var(--ink-muted)]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Clean borderless inputs: description first, email/phone below */}
              <div className="flex-1 flex flex-col gap-3">
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    const nextMessage = e.target.value;
                    setMessage(nextMessage);
                    if (status === 'error' && contact.trim() && nextMessage.trim()) {
                      setStatus('idle');
                      setFeedback('');
                    }
                  }}
                  placeholder="How can I help you?"
                  aria-label="Message"
                  className="w-full flex-1 bg-transparent px-0 py-1 text-[0.95rem] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/80 focus:outline-none resize-none"
                  required
                />

                <input
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    const nextContact = e.target.value;
                    setContact(nextContact);
                    if (status === 'error' && nextContact.trim() && message.trim()) {
                      setStatus('idle');
                      setFeedback('');
                    }
                  }}
                  placeholder="Your email or phone number"
                  aria-label="Your email or phone number"
                  className="w-full bg-transparent px-0 py-1 text-[0.95rem] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/80 focus:outline-none"
                  required
                />
              </div>

              {/* Thin horizontal hairline rule */}
              <div className="mt-2 border-t border-[var(--ink)]/25 dark:border-white/20" />

              {feedback && (
                <p
                  role="status"
                  className={`mt-3 text-xs font-mono px-3 py-2 rounded-lg border ${
                    status === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : status === 'hold'
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {feedback}
                </p>
              )}

              {/* Bottom bar: subtle reply note on left, circular ↑ send button on right */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-[0.8rem] text-[var(--ink-muted)]">
                  Let&apos;s build something great together.
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  aria-label="Send message"
                  title="Send message"
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all cursor-pointer disabled:opacity-60 ${
                    canSend
                      ? 'bg-[var(--ink)] text-[var(--bg)] hover:scale-105 shadow-sm'
                      : 'bg-zinc-300 dark:bg-zinc-700 text-white dark:text-zinc-300 hover:bg-zinc-400 dark:hover:bg-zinc-600'
                  }`}
                >
                  {status === 'submitting' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ArrowUp className="w-4 h-4 stroke-[2.2]" />
                  )}
                </button>
              </div>
          </form>
        </div>

        {/* Right Column: Live Embedded PDF Resume Preview in compact A4 portrait proportion */}
        <div
          data-no-bird
          className="lg:col-span-4 flex flex-col rounded-[16px] sm:rounded-[18px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_6px_28px_rgba(0,0,0,0.06)] overflow-hidden w-full max-w-none sm:max-w-[310px] mx-auto lg:ml-auto lg:mr-0 self-start"
        >
          {/* Compact Top Toolbar — Icon-only actions: Share, Full screen, Download */}
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:border-b border-[var(--border)] bg-[var(--surface)] shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <FileText className="w-3.5 h-3.5 shrink-0 text-rose-500" />
              <span className="text-[0.8rem] font-semibold text-[var(--ink)] truncate">
                {PROFILE.name}_Resume.pdf
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={shareResume}
                aria-label="Share resume"
                title="Share resume"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink-muted)] transition-colors cursor-pointer"
              >
                {sharedResume ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" />
                )}
              </button>

              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  aria-label="Open full-screen resume viewer"
                  title="Full screen"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink-muted)] transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 sm:hidden" />
                  <Maximize2 className="w-3.5 h-3.5 hidden sm:block" />
                </button>
              )}

              <a
                href={RESUME_PDF_URL}
                download={`${PROFILE.name}_Resume.pdf`}
                aria-label="Download resume PDF"
                title="Download"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--bg)] hover:opacity-88 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewer locked to exact A4 aspect ratio (desktop/tablet only; mobile keeps compact action bar above) */}
          <div className="hidden sm:block w-full aspect-[210/297] bg-white">
            <iframe
              src={`${RESUME_PDF_URL}#view=Fit&toolbar=0&navpanes=0`}
              title={`${PROFILE.name} Resume Preview`}
              className="w-full h-full border-0 bg-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
