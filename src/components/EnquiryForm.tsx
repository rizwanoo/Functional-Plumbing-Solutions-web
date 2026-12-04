import { useEffect, useState } from 'react';
import { Check, Copy, ImagePlus, Trash2 } from 'lucide-react';
import { BRAND, SERVICE_FORM_OPTIONS } from '../data/brand';

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  service?: string;
  description?: string;
  photos?: string;
}

interface SubmissionResult {
  deliveryStatus: 'sent' | 'awaiting_smtp_configuration';
  referenceId: string;
  message: string;
  photoCount: number;
}

export function EnquiryForm() {
  const [csrfToken, setCsrfToken] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState<string>(SERVICE_FORM_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const fetchToken = async () => {
    try {
      const res = await fetch('/api/csrf-token', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { csrfToken: string };
        setCsrfToken(data.csrfToken);
      }
    } catch {
      // Handled smoothly on submit retry
    }
  };

  useEffect(() => {
    void fetchToken();
  }, []);

  useEffect(() => {
    const objectUrls = photos.map((file) => URL.createObjectURL(file));
    setPreviews(objectUrls);
    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [photos]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(e.target.files || []);
    if (incoming.length === 0) return;

    const validTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
    const nextErrors: FormErrors = { ...errors };
    delete nextErrors.photos;

    const filtered: File[] = [];
    for (const file of incoming) {
      if (!validTypes.has(file.type)) {
        nextErrors.photos = 'Only JPEG, PNG, and WebP photographs are supported.';
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        nextErrors.photos = 'Each photograph must be 5 MB or smaller.';
        continue;
      }
      filtered.push(file);
    }

    const combined = [...photos, ...filtered].slice(0, 5);
    if (photos.length + filtered.length > 5) {
      nextErrors.photos = 'Up to 5 project photographs may be attached.';
    }
    setErrors(nextErrors);
    setPhotos(combined);
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validateClient = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[+\d\s().-]{7,40}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid telephone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (location.trim().length < 2) {
      next.location = 'Please enter your location or project area.';
    }
    if (!service) {
      next.service = 'Please choose the plumbing service required.';
    }
    if (description.trim().length < 15) {
      next.description = 'Please describe the plumbing work needed (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      let tokenToUse = csrfToken;
      if (!tokenToUse) {
        const tokenRes = await fetch('/api/csrf-token', { cache: 'no-store' });
        if (tokenRes.ok) {
          const data = (await tokenRes.json()) as { csrfToken: string };
          tokenToUse = data.csrfToken;
          setCsrfToken(tokenToUse);
        }
      }

      const formData = new FormData();
      formData.append('csrfToken', tokenToUse);
      formData.append('companyWebsite', companyWebsite);
      formData.append('name', name.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('location', location.trim());
      formData.append('service', service);
      formData.append('description', description.trim());
      photos.forEach((file) => formData.append('photos', file));

      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: formData,
      });

      const payload = (await response.json()) as {
        ok: boolean;
        error?: string;
        fieldErrors?: FormErrors;
        deliveryStatus?: 'sent' | 'awaiting_smtp_configuration';
        referenceId?: string;
        message?: string;
        photoCount?: number;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(payload.error || 'Could not submit enquiry. Please review your entries.');
        return;
      }

      setResult({
        deliveryStatus: payload.deliveryStatus || 'awaiting_smtp_configuration',
        referenceId: payload.referenceId || 'FPS-VERIFIED',
        message: payload.message || '',
        photoCount: payload.photoCount || 0,
      });
      void fetchToken();
    } catch {
      setServerError(
        'Network error while submitting. You can reach Functional Plumbing Solutions directly via Instagram DM.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copySummaryText = async () => {
    const summary = [
      `Functional Plumbing Solutions — Project Enquiry (${result?.referenceId || ''})`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Location: ${location}`,
      `Service: ${service}`,
      `Details: ${description}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  if (result) {
    return (
      <div className="py-10 hairline-top hairline-bottom">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2869B2] mb-3 tabular-nums">
          Reference {result.referenceId} · {result.photoCount} Photo(s) Validated
        </p>
        <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#17476D] uppercase tracking-tight mb-4">
          {result.deliveryStatus === 'sent'
            ? 'Enquiry Dispatched'
            : 'Details Validated — Direct Instagram Delivery Ready'}
        </h3>
        <p className="text-base text-[#2E3C49] leading-relaxed max-w-2xl mb-8">
          {result.message}
        </p>

        <div className="flex flex-wrap items-center gap-8">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-borderless text-[#17476D] hover:text-[#2869B2]"
          >
            Message on Instagram <span className="cta-arrow" aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={copySummaryText}
            className="cta-borderless cta-borderless-aqua text-[#2869B2] hover:text-[#17476D]"
          >
            {copiedSummary ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" /> Copied Project Summary
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" /> Copy Summary for Instagram DM
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setResult(null);
              setName('');
              setPhone('');
              setEmail('');
              setLocation('');
              setDescription('');
              setPhotos([]);
            }}
            className="cta-borderless text-[#2E3C49] hover:text-[#17476D]"
          >
            Submit Another Enquiry <span className="cta-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="py-4 hairline-top hairline-bottom text-sm font-medium text-[#9B2C2C]"
        >
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
        {/* Name */}
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D] mb-2"
          >
            Your Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full bg-transparent border-0 border-b border-[#17476D]/25 focus:border-[#2869B2] py-3 text-base text-[#17476D] placeholder:text-[#2E3C49]/45 focus:outline-none transition-colors"
          />
          {errors.name && (
            <p className="mt-2 text-xs font-medium text-[#9B2C2C]">{errors.name}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D] mb-2"
          >
            Phone Number
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Best number to reach you"
            className="w-full bg-transparent border-0 border-b border-[#17476D]/25 focus:border-[#2869B2] py-3 text-base text-[#17476D] placeholder:text-[#2E3C49]/45 focus:outline-none transition-colors"
          />
          {errors.phone && (
            <p className="mt-2 text-xs font-medium text-[#9B2C2C]">{errors.phone}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D] mb-2"
          >
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-transparent border-0 border-b border-[#17476D]/25 focus:border-[#2869B2] py-3 text-base text-[#17476D] placeholder:text-[#2E3C49]/45 focus:outline-none transition-colors"
          />
          {errors.email && (
            <p className="mt-2 text-xs font-medium text-[#9B2C2C]">{errors.email}</p>
          )}
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="enquiry-location"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D] mb-2"
          >
            Project Location
          </label>
          <input
            id="enquiry-location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City or neighborhood"
            className="w-full bg-transparent border-0 border-b border-[#17476D]/25 focus:border-[#2869B2] py-3 text-base text-[#17476D] placeholder:text-[#2E3C49]/45 focus:outline-none transition-colors"
          />
          {errors.location && (
            <p className="mt-2 text-xs font-medium text-[#9B2C2C]">{errors.location}</p>
          )}
        </div>
      </div>

      {/* Plumbing Service Required */}
      <div>
        <label
          htmlFor="enquiry-service"
          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D] mb-2"
        >
          Plumbing Service Required
        </label>
        <select
          id="enquiry-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full bg-transparent border-0 border-b border-[#17476D]/25 focus:border-[#2869B2] py-3 text-base text-[#17476D] focus:outline-none transition-colors cursor-pointer"
        >
          {SERVICE_FORM_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-[#FAF8F2] text-[#17476D]">
              {opt}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="mt-2 text-xs font-medium text-[#9B2C2C]">{errors.service}</p>
        )}
      </div>

      {/* Project Description */}
      <div>
        <label
          htmlFor="enquiry-description"
          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D] mb-2"
        >
          Project Description
        </label>
        <textarea
          id="enquiry-description"
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the plumbing issue, installation scope, access details, or preferred timing..."
          className="w-full bg-transparent border-0 border-b border-[#17476D]/25 focus:border-[#2869B2] py-3 text-base text-[#17476D] placeholder:text-[#2E3C49]/45 focus:outline-none transition-colors resize-y"
        />
        {errors.description && (
          <p className="mt-2 text-xs font-medium text-[#9B2C2C]">{errors.description}</p>
        )}
      </div>

      {/* Optional Project Photographs */}
      <div className="pt-2">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#17476D]/15">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#17476D]">
              Optional Project Photographs
            </p>
            <p className="text-xs text-[#2E3C49]/75 mt-1">
              Attach up to 5 JPEG, PNG, or WebP site photos (max 5 MB each).
            </p>
          </div>
          <label className="cta-borderless text-[#2869B2] hover:text-[#17476D] cursor-pointer">
            <ImagePlus className="w-4 h-4" aria-hidden="true" />
            <span>Attach Photographs</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handlePhotoChange}
              className="sr-only"
            />
          </label>
        </div>

        {errors.photos && (
          <p className="mt-2 text-xs font-medium text-[#9B2C2C]">{errors.photos}</p>
        )}

        {previews.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-5">
            {previews.map((src, idx) => (
              <div key={src} className="relative group w-28">
                <img
                  src={src}
                  alt={`Uploaded project reference ${idx + 1}`}
                  className="w-28 h-20 object-cover"
                />
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#2E3C49]">
                  <span className="truncate max-w-[80px]">{photos[idx]?.name}</span>
                  <button
                    type="button"
                    onClick={() => removePhoto(idx)}
                    aria-label={`Remove photograph ${idx + 1}`}
                    className="p-1 border-0 bg-transparent text-[#9B2C2C] cursor-pointer hover:opacity-75"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pt-4 flex flex-wrap items-center justify-between gap-6">
        <button
          type="submit"
          disabled={submitting}
          className="cta-borderless text-[#17476D] hover:text-[#2869B2] text-base disabled:opacity-50"
        >
          {submitting ? 'Validating & Sending...' : 'Send Project Enquiry'}
          <span className="cta-arrow" aria-hidden="true">→</span>
        </button>

        <p className="text-xs text-[#2E3C49]/75 max-w-sm">
          Protected with CSRF verification, file validation, and rate limiting.
        </p>
      </div>
    </form>
  );
}
