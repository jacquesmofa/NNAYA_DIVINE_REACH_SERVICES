import { useState, type FormEvent, type ReactNode } from 'react';
import { CONTACT, WEB3FORMS_KEY } from '@/lib/contact';

export interface FieldDef {
  kind: 'text' | 'email' | 'tel' | 'select' | 'textarea' | 'checkboxes';
  name: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  defaultValue?: string;
  hint?: string;
}

interface Props {
  id: string;
  endpoint?: string;
  subject: string;
  submitLabel: string;
  fields: FieldDef[];
  trapName?: string;
  notice?: ReactNode;
  footerNote?: string;
  children?: ReactNode;
}

/* Shared inquiry form: each form is emailed to NDRS through Web3Forms (subject names the form).
   Without a key, or if the service cannot be reached, it opens the visitor's email app with the message filled in. */
export default function InquiryForm({
  id, subject, submitLabel, fields, trapName = 'website_alt', notice, footerNote, children,
}: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [counts, setCounts] = useState<Record<string, number>>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: silently accept without sending anything.
    if (String(data.get(trapName) || '').trim()) {
      setStatus('success');
      return;
    }
    data.delete(trapName);

    for (const field of fields) {
      if (!field.required || field.kind === 'checkboxes') continue;
      if (!String(data.get(field.name) || '').trim()) {
        setError('Please complete the required fields so we can help.');
        setStatus('error');
        return;
      }
    }
    if (!data.get('consent')) {
      setError('Please confirm we may contact you about this enquiry.');
      setStatus('error');
      return;
    }
    const message = String(data.get('message') || '');
    if (message.length > 500) {
      setError('Please keep your message under 500 characters.');
      setStatus('error');
      return;
    }

    const mailFallback = () => {
      const lines: string[] = [];
      data.forEach((value, key) => { if (!['subject', 'from_name', 'consent'].includes(key)) lines.push(`${key}: ${value}`); });
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    };
    if (!WEB3FORMS_KEY) { mailFallback(); return; }

    setStatus('loading');
    setError('');
    try {
      data.append('access_key', WEB3FORMS_KEY);
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const parsed: { success?: boolean; message?: string } = await response.json().catch(() => ({}));
      if (response.ok && parsed.success) {
        setStatus('success');
        form.reset();
        setCounts({});
      } else {
        setError(`We could not send this${parsed.message ? `: ${parsed.message}` : ''}. Please try again, or email us at ${CONTACT.email}.`);
        setStatus('error');
      }
    } catch {
      setError(`We could not reach the server. Please try again, or email us at ${CONTACT.email}.`);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="card p-6 md:p-10 flex flex-col items-center text-center gap-4" role="status">
        <span className="w-14 h-14 rounded-full bg-accent-300 text-background-950 flex items-center justify-center">
          <i className="ri-check-line text-3xl" aria-hidden="true" />
        </span>
        <p className="text-lg max-w-[34ch]">Thank you. Your message has been received. Our team will be in touch.</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} noValidate
      className="card p-5 md:p-7 !bg-background-950/70 backdrop-blur flex flex-col gap-4">
      <input type="hidden" name="subject" value={subject} />
      <input type="hidden" name="from_name" value="NDRS website" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {notice && <div className="text-xs leading-relaxed text-foreground-300 border-l-2 border-secondary-400/70 pl-3 py-1">{notice}</div>}

      <div className="grid sm:grid-cols-2 gap-4">
        {fields.map((field) => {
          const isWide = field.kind === 'textarea' || field.kind === 'checkboxes';
          const label = (
            <span className="text-sm">
              {field.label}{field.required ? ' *' : ''}
              {field.hint && <span className="block text-xs text-foreground-400 mt-0.5">{field.hint}</span>}
            </span>
          );
          if (field.kind === 'textarea') {
            const len = counts[field.name] || 0;
            return (
              <label key={field.name} className={`min-w-0 flex flex-col gap-1.5 ${isWide ? 'sm:col-span-2' : ''}`}>
                {label}
                <textarea name={field.name} required={field.required} maxLength={500} rows={4}
                  placeholder={field.placeholder} className="field resize-none"
                  onChange={(e) => setCounts((c) => ({ ...c, [field.name]: e.target.value.length }))} />
                <span className="text-xs text-foreground-400 self-end">{len}/500</span>
              </label>
            );
          }
          if (field.kind === 'checkboxes') {
            return (
              <fieldset key={field.name} className="min-w-0 sm:col-span-2 border-0 p-0 m-0">
                <legend className="text-sm mb-2">{field.label}{field.required ? ' *' : ''}</legend>
                <div className="flex flex-wrap gap-2">
                  {(field.options || []).map((opt) => (
                    <label key={opt} className="flex items-center gap-2 text-sm px-3 py-2 rounded-full border border-background-50/15 cursor-pointer hover:border-accent-300/60">
                      <input type="checkbox" name={field.name} value={opt} className="w-4 h-4" />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          }
          if (field.kind === 'select') {
            return (
              <label key={field.name} className="min-w-0 flex flex-col gap-1.5">
                {label}
                <select name={field.name} required={field.required} defaultValue={field.defaultValue || ''} className="field cursor-pointer">
                  <option value="" disabled>Please choose</option>
                  {(field.options || []).map((opt) => (
                    <option key={opt} value={opt} className="bg-background-950">{opt}</option>
                  ))}
                </select>
              </label>
            );
          }
          return (
            <label key={field.name} className="min-w-0 flex flex-col gap-1.5">
              {label}
              <input name={field.name} type={field.kind} required={field.required} placeholder={field.placeholder}
                maxLength={field.kind === 'text' ? 120 : 160} className="field" autoComplete="off" />
            </label>
          );
        })}
      </div>

      {children}

      <div className="field-wrap-alt">
        <label>Company
          <input type="text" name={trapName} tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly />
        </label>
      </div>

      <label className="flex items-start gap-3 text-sm cursor-pointer min-w-0">
        <input type="checkbox" name="consent" value="Yes, I consent to be contacted" required className="mt-0.5 w-4 h-4 shrink-0" />
        <span>I consent to Nnaya Divine Reach Services contacting me about this request. *</span>
      </label>

      {status === 'error' && error && <p className="text-sm text-secondary-200" role="alert">{error}</p>}

      <button type="submit" disabled={status === 'loading'} className="btn btn-gold justify-center w-full disabled:opacity-60">
        {status === 'loading' ? 'Sending…' : submitLabel} <i className="ri-send-plane-line" aria-hidden="true" />
      </button>
      <p className="text-xs text-foreground-400">{footerNote || 'We use your information only to respond to your request.'}</p>
    </form>
  );
}