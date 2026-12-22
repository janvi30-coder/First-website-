import React, { useState } from 'react';
import { CheckCircle2, Paperclip, AlertCircle } from 'lucide-react';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';
import { Link } from '../utils/router';

interface QuoteFormProps {
  defaultService?: string;
  compact?: boolean;
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = ['.pdf', '.dwg'];

export const QuoteForm: React.FC<QuoteFormProps> = ({ defaultService = '', compact = false }) => {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [serviceRequired, setServiceRequired] = useState(defaultService);
  const [projectType, setProjectType] = useState('New installation');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setAttachment(null);
      return;
    }
    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setError('Please upload only PDF or DWG drawings/specifications.');
      e.target.value = '';
      setAttachment(null);
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError('Attachment exceeds the 10MB size limit.');
      e.target.value = '';
      setAttachment(null);
      return;
    }
    setError('');
    setAttachment(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Honeypot anti-spam trap
    if (honeypot.trim().length > 0) {
      setSubmittedRef('USBG-RECEIVED');
      return;
    }

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setError('Please complete Full Name, Phone, and Email fields.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (!consent) {
      setError('Please confirm consent under our Privacy Policy before submitting.');
      return;
    }

    setSubmitting(true);

    // Configurable endpoint placeholder (VITE_QUOTE_FORM_ENDPOINT).
    // reCAPTCHA v3 placeholder: invoke grecaptcha.execute(import.meta.env.VITE_RECAPTCHA_SITE_KEY, { action: 'quote' })
    // once valid keys are provisioned for production.
    const endpoint = import.meta.env.VITE_QUOTE_FORM_ENDPOINT;

    try {
      if (endpoint) {
        const formData = new FormData();
        formData.append('fullName', fullName.trim());
        formData.append('companyName', companyName.trim());
        formData.append('phone', phone.trim());
        formData.append('email', email.trim());
        formData.append('city', city.trim());
        formData.append('serviceRequired', serviceRequired);
        formData.append('projectType', projectType);
        formData.append('timeline', timeline.trim());
        formData.append('message', message.trim());
        if (attachment) formData.append('attachment', attachment);

        const res = await fetch(endpoint, { method: 'POST', body: formData });
        if (!res.ok) {
          throw new Error('Submission failed');
        }
      }
      const refCode = `USBG-${String(Date.now()).slice(-6)}`;
      setSubmittedRef(refCode);
    } catch {
      setError(
        `Unable to reach the configured submission endpoint right now. Please email us directly at ${COMPANY.email} or call ${COMPANY.phonePrimary}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-[#F5F7FA] border border-slate-200 rounded-lg p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#0B2545] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold text-[#0B2545]">Enquiry Recorded</h3>
            <p className="text-sm text-slate-600 mt-1">
              Reference: <span className="font-semibold text-[#0B2545] tabular-nums">{submittedRef}</span>
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          Thank you, <span className="font-semibold">{fullName}</span>.{' '}
          {import.meta.env.VITE_QUOTE_FORM_ENDPOINT
            ? 'Your enquiry has been transmitted to USBG Composite Solutions. Our engineering team will review your details and contact you shortly.'
            : `This preview form has captured your enquiry locally. For immediate response, please email ${COMPANY.email} or call ${COMPANY.phonePrimary}.`}
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={COMPANY.phonePrimaryHref}
            className="px-4 py-2.5 text-sm font-semibold rounded-md bg-[#0B2545] text-white hover:bg-[#071A33] transition-colors"
          >
            Call {COMPANY.phonePrimary}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setFullName('');
              setCompanyName('');
              setPhone('');
              setEmail('');
              setCity('');
              setTimeline('');
              setMessage('');
              setAttachment(null);
              setConsent(false);
            }}
            className="px-4 py-2.5 text-sm font-semibold rounded-md border border-slate-300 text-slate-700 hover:bg-white transition-colors cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field hidden from human visitors */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website_hp">Leave this field empty</label>
        <input
          id="website_hp"
          name="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#F5F7FA] border border-[#C8102E]/40 text-sm text-[#C8102E]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'sm:grid-cols-2'} gap-5`}>
        <div>
          <label htmlFor="quote-name" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
            Full Name <span className="text-[#C8102E]">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm focus:border-[#0B2545]"
          />
        </div>

        <div>
          <label htmlFor="quote-company" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
            Company Name
          </label>
          <input
            id="quote-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Organization or plant name"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm focus:border-[#0B2545]"
          />
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
            Phone Number <span className="text-[#C8102E]">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm tabular-nums focus:border-[#0B2545]"
          />
        </div>

        <div>
          <label htmlFor="quote-email" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
            Work Email <span className="text-[#C8102E]">*</span>
          </label>
          <input
            id="quote-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm focus:border-[#0B2545]"
          />
        </div>

        <div>
          <label htmlFor="quote-city" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
            Project City / State
          </label>
          <input
            id="quote-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Bharuch, Gujarat"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm focus:border-[#0B2545]"
          />
        </div>

        <div>
          <label htmlFor="quote-service" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
            Service Required
          </label>
          <select
            id="quote-service"
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm focus:border-[#0B2545]"
          >
            <option value="">Select a service</option>
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.name}>
                {svc.categoryCode}. {svc.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quote-type" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
            Project Type
          </label>
          <select
            id="quote-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm focus:border-[#0B2545]"
          >
            <option>New installation</option>
            <option>Repair &amp; rehabilitation</option>
            <option>Plant shutdown maintenance</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="quote-timeline" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
            Project Timeline
          </label>
          <input
            id="quote-timeline"
            type="text"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            placeholder="e.g., Immediate / Next quarter shutdown"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm focus:border-[#0B2545]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="quote-message" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
          Project Details &amp; Scope
        </label>
        <textarea
          id="quote-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share approximate line sizes, tank capacity, chemical service, or shutdown schedule..."
          className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-[#1D2733] text-sm focus:border-[#0B2545]"
        />
      </div>

      <div>
        <label htmlFor="quote-file" className="block text-sm font-semibold text-[#0B2545] mb-1.5">
          Drawings or Specifications (Optional · PDF / DWG, max 10MB)
        </label>
        <label
          htmlFor="quote-file"
          className="flex items-center gap-3 px-4 py-3 rounded-md border border-dashed border-slate-300 bg-[#F5F7FA] hover:border-[#0B2545] transition-colors cursor-pointer text-sm text-slate-700"
        >
          <Paperclip className="w-4 h-4 text-[#0B2545] shrink-0" aria-hidden="true" />
          <span className="truncate">
            {attachment
              ? `${attachment.name} (${(attachment.size / (1024 * 1024)).toFixed(2)} MB)`
              : 'Attach isometric drawing, BOQ, or technical specification'}
          </span>
        </label>
        <input
          id="quote-file"
          type="file"
          accept=".pdf,.dwg"
          onChange={handleFileChange}
          className="sr-only"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 w-4 h-4 rounded border-slate-300 text-[#0B2545] accent-[#0B2545]"
        />
        <span>
          I consent to USBG Composite Solutions using this contact information solely to respond to
          my project enquiry, in accordance with the{' '}
          <Link to="/privacy-policy/" className="font-semibold text-[#0B2545] underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="min-h-[48px] px-7 py-3 rounded-md bg-[#C8102E] hover:bg-[#B80F2A] disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          {submitting ? 'Submitting...' : 'Submit Quote Request'}
        </button>
        <span className="text-xs text-[#5B6777]">
          WhatsApp:{' '}
          <a href={COMPANY.phonePrimaryHref} className="font-semibold text-[#0B2545] tabular-nums">
            {COMPANY.phonePrimary}
          </a>
        </span>
      </div>
    </form>
  );
};
