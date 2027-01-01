import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function DeleteAccount() {
  useDocumentTitle(
    'Account Deletion — Saarthi AI',
    'Request deletion of your Saarthi AI account and learn what data is removed or retained.'
  );

  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const res = await fetch('/api/delete-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, reason }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: 'error',
          message: data.error || 'Could not submit your request. Please check your input.',
        });
      } else {
        setStatus({ type: 'success', message: data.message });
        setEmail('');
        setReason('');
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#E7A8C8]">Account</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F7F4FF] sm:text-4xl">
        Account Deletion Request
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#AAA3BA]">
        You can request permanent deletion of your Saarthi AI account using the form below. Submitting this form logs a deletion request for ownership verification and processing — it does not automatically purge Firebase records instantaneously.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#191429] p-6">
          <h2 className="text-base font-semibold text-[#F7F4FF]">What gets deleted</h2>
          <ul className="mt-3 space-y-2 text-sm text-[#AAA3BA]">
            <li>• Your account profile and authentication record</li>
            <li>• Stored chat history and personal memories</li>
            <li>• Life Journey timeline entries and preferences</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#191429] p-6">
          <h2 className="text-base font-semibold text-[#F7F4FF]">What may be retained</h2>
          <ul className="mt-3 space-y-2 text-sm text-[#AAA3BA]">
            <li>• Minimal audit logs required for fraud prevention or legal compliance</li>
            <li>• Aggregated, non-identifying diagnostics (if applicable)</li>
          </ul>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 rounded-2xl border border-white/10 bg-[#191429] p-6 sm:p-8"
      >
        <h2 className="text-lg font-semibold text-[#F7F4FF]">Submit deletion request</h2>

        <div className="mt-6 space-y-5">
          <div>
            <label htmlFor="delete-email" className="block text-sm font-medium text-[#F7F4FF]">
              Registered Email Address <span className="text-[#E7A8C8]">*</span>
            </label>
            <input
              id="delete-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg border border-white/15 bg-[#100D1C] px-4 py-2.5 text-sm text-[#F7F4FF] placeholder-[#AAA3BA]/60 focus:border-[#B9A0FF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="delete-reason" className="block text-sm font-medium text-[#F7F4FF]">
              Reason for deletion <span className="text-xs text-[#AAA3BA]">(optional)</span>
            </label>
            <textarea
              id="delete-reason"
              rows={4}
              maxLength={1000}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Let us know if there is anything we could have done better."
              className="mt-2 w-full rounded-lg border border-white/15 bg-[#100D1C] px-4 py-2.5 text-sm text-[#F7F4FF] placeholder-[#AAA3BA]/60 focus:border-[#B9A0FF] focus:outline-none"
            />
          </div>

          {status.type !== 'idle' && (
            <div
              role="alert"
              className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                status.type === 'success'
                  ? 'border-[#B9A0FF]/40 bg-[#B9A0FF]/10 text-[#F7F4FF]'
                  : 'border-red-400/40 bg-red-400/10 text-red-200'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A0FF]" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-lg bg-[#E7A8C8] px-6 py-3 text-sm font-semibold text-[#100D1C] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {submitting ? 'Submitting...' : 'Submit Deletion Request'}
          </button>
        </div>
      </form>
    </div>
  );
}
