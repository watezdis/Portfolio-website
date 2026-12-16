import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolio';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [validationError, setValidationError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const formspreeEndpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '').trim();
  const isEndpointConfigured =
    Boolean(formspreeEndpoint) &&
    formspreeEndpoint.startsWith('https://') &&
    !formspreeEndpoint.includes('YOUR_FORM_ID');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    if (honeypot.trim().length > 0) {
      return;
    }

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setValidationError('Please complete all required fields before sending.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    setValidationError(null);

    if (!isEndpointConfigured) {
      setStatus('unconfigured');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          subject: trimmedSubject,
          _subject: trimmedSubject,
          message: trimmedMessage,
          _to: PROFILE.email,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFullName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="pt-20 sm:pt-28 pb-12 px-5 sm:px-8 max-w-6xl mx-auto border-t border-[#161922]/10 dark:border-white/10"
    >
      {/* Balanced Two-Column Layout (42% Left Info / 58% Right Form) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 lg:gap-12 md:items-center pb-16">
        {/* Left Column: Contact Information & Introduction */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <div>
            <p className="text-[13px] font-medium text-[#17324D] dark:text-[#F1F5F9] mb-3">
              Contact
            </p>
            <h2
              className="text-[1.875rem] sm:text-[2.25rem] font-semibold tracking-tight leading-[1.15] text-[#17324D] dark:text-[#F1F5F9]"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Start a Conversation.
            </h2>
            <p className="text-[15px] sm:text-base font-normal leading-[1.7] text-[#4B5160] dark:text-[#B4BAC4] mt-4 max-w-[44ch]">
              Interested in Biology education, curriculum development, digital learning or academic
              collaboration? I&apos;d be happy to hear from you. Send me a message and I&apos;ll
              get back to you.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#161922]/10 dark:border-white/10 space-y-5">
            <div>
              <span className="block text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1]">
                Direct Email
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-[16px] font-medium text-[#17324D] dark:text-[#F1F5F9] hover:text-[#0F766E] dark:hover:text-[#5EEAD4] transition-colors mt-1.5 break-all"
              >
                <Mail
                  className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4] shrink-0"
                  aria-hidden="true"
                />
                <span>{PROFILE.email}</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-[13.5px] font-normal text-[#5C6270] dark:text-[#9CA3AF]">
              <MapPin
                className="w-4 h-4 text-[#0F766E] dark:text-[#5EEAD4] shrink-0"
                aria-hidden="true"
              />
              <span>{PROFILE.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[#161922]/15 dark:border-white/15 bg-[#FCFCFA] dark:bg-[#101A29] hover:border-[#0F766E]/50 dark:hover:border-[#2DD4BF]/50 hover:shadow-[var(--glow-hover-shadow)] px-4 py-2 text-[13px] font-medium text-[#17324D] dark:text-[#F1F5F9] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]"
                      aria-hidden="true"
                    />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#161922]/15 dark:border-white/15 bg-[#FCFCFA] dark:bg-[#101A29] hover:border-[#0F766E]/50 dark:hover:border-[#2DD4BF]/50 hover:shadow-[var(--glow-hover-shadow)] px-4 py-2 text-[13px] font-medium text-[#17324D] dark:text-[#F1F5F9] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
        </div>

        {/* Right Column: Contact Form Card */}
        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#161922]/10 dark:border-white/10 bg-[#FCFCFA]/95 dark:bg-[#101A29]/90 p-6 sm:p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)] space-y-4 sm:space-y-5"
          >
            {/* Unobtrusive honeypot field for spam prevention */}
            <input
              type="text"
              name="_gotcha"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1] mb-1.5"
                >
                  Full Name <span className="text-[#0F766E] dark:text-[#5EEAD4]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (validationError) setValidationError(null);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[#161922]/15 dark:border-white/15 bg-white dark:bg-[#0B1320] px-3.5 py-2.5 text-[15px] font-normal text-[#17324D] dark:text-[#F1F5F9] placeholder:text-[#5C6270]/70 dark:placeholder:text-[#9CA3AF]/70 transition-colors duration-150 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#0F766E]/15 dark:focus:ring-[#2DD4BF]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1] mb-1.5"
                >
                  Email Address <span className="text-[#0F766E] dark:text-[#5EEAD4]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (validationError) setValidationError(null);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Your email address"
                  className="w-full rounded-lg border border-[#161922]/15 dark:border-white/15 bg-white dark:bg-[#0B1320] px-3.5 py-2.5 text-[15px] font-normal text-[#17324D] dark:text-[#F1F5F9] placeholder:text-[#5C6270]/70 dark:placeholder:text-[#9CA3AF]/70 transition-colors duration-150 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#0F766E]/15 dark:focus:ring-[#2DD4BF]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1] mb-1.5"
              >
                Subject <span className="text-[#0F766E] dark:text-[#5EEAD4]">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (validationError) setValidationError(null);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="What would you like to discuss?"
                className="w-full rounded-lg border border-[#161922]/15 dark:border-white/15 bg-white dark:bg-[#0B1320] px-3.5 py-2.5 text-[15px] font-normal text-[#17324D] dark:text-[#F1F5F9] placeholder:text-[#5C6270]/70 dark:placeholder:text-[#9CA3AF]/70 transition-colors duration-150 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#0F766E]/15 dark:focus:ring-[#2DD4BF]/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1] mb-1.5"
              >
                Message <span className="text-[#0F766E] dark:text-[#5EEAD4]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (validationError) setValidationError(null);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Write your message here..."
                className="w-full rounded-lg border border-[#161922]/15 dark:border-white/15 bg-white dark:bg-[#0B1320] px-3.5 py-2.5 text-[15px] font-normal leading-relaxed text-[#17324D] dark:text-[#F1F5F9] placeholder:text-[#5C6270]/70 dark:placeholder:text-[#9CA3AF]/70 transition-colors duration-150 focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#0F766E]/15 dark:focus:ring-[#2DD4BF]/20 resize-y"
              />
            </div>

            {/* Validation / Submission Feedback */}
            {validationError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-amber-600/30 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-950/20 px-3.5 py-3 text-[13.5px] text-amber-900 dark:text-amber-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{validationError}</span>
              </div>
            )}

            {status === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-2.5 rounded-lg border border-[#0F766E]/30 dark:border-[#2DD4BF]/30 bg-[#0F766E]/[0.06] dark:bg-[#2DD4BF]/[0.08] px-3.5 py-3 text-[13.5px] text-[#0F766E] dark:text-[#5EEAD4]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Thank you for reaching out! Your message has been sent successfully. I&apos;ll
                  get back to you as soon as possible.
                </span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-rose-600/30 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-950/20 px-3.5 py-3 text-[13.5px] text-rose-800 dark:text-rose-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Your message could not be sent. Please try again or contact me directly by email.
                </span>
              </div>
            )}

            {status === 'unconfigured' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-amber-600/30 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-950/20 px-3.5 py-3 text-[13.5px] leading-relaxed text-amber-900 dark:text-amber-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Direct form delivery is not yet configured. Please set{' '}
                  <code className="font-medium">VITE_FORMSPREE_ENDPOINT</code> in your environment
                  to enable form submissions, or reach me directly via email.
                </span>
              </div>
            )}

            <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F766E] dark:bg-[#14B8A6] text-white dark:text-[#0B1320] hover:opacity-90 hover:shadow-[var(--glow-hover-shadow)] disabled:opacity-60 disabled:cursor-not-allowed px-6 py-2.5 text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:focus-visible:ring-[#2DD4BF]"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <span className="text-[12.5px] text-[#5C6270] dark:text-[#9CA3AF]">
                Replies sent to your email address
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Minimalist Bottom Footer */}
      <div className="pt-8 border-t border-[#161922]/10 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#5C6270] dark:text-[#9CA3AF]">
        <div className="flex flex-wrap items-center gap-2">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-1.5 font-medium text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F766E] dark:hover:text-[#5EEAD4] transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.footer>
  );
}
