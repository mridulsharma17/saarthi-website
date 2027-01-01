import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const faqs = [
  {
    q: 'When will the Saarthi AI Android app be available?',
    a: 'Saarthi AI is currently in final preparation and will be available on Android soon.',
  },
  {
    q: 'Which languages does Saarthi understand?',
    a: 'Saarthi understands English, Hindi, and natural Hinglish — you can switch between them mid-conversation.',
  },
  {
    q: 'What happens if I send a message without internet?',
    a: 'Your message is queued locally on your device and processed automatically once your connection returns.',
  },
  {
    q: 'How do I delete my account or memories?',
    a: 'You can submit a request anytime on our Account Deletion page. Our team will verify ownership and process your request.',
  },
];

export default function Support() {
  useDocumentTitle(
    'Support — Saarthi AI',
    'Get help with Saarthi AI: FAQs, troubleshooting, account and privacy help, bug reporting, and contact form.'
  );

  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General Inquiry',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: 'error',
          message: data.error || 'Could not send your message. Please check your input.',
        });
      } else {
        setStatus({ type: 'success', message: data.message });
        setForm({ name: '', email: '', topic: 'General Inquiry', message: '' });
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
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A0FF]">Support</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F7F4FF] sm:text-4xl">
          How can we help?
        </h1>
        <p className="mt-4 text-base text-[#AAA3BA]">
          Reach out directly at{' '}
          <a
            href="mailto:support@saarthiai.app"
            className="inline-flex items-center gap-1.5 font-medium text-[#B9A0FF] hover:underline"
          >
            <Mail className="h-4 w-4" />
            support@saarthiai.app
          </a>{' '}
          or send us a message below.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: FAQs & Help */}
        <div className="space-y-8 lg:col-span-6">
          <div>
            <h2 className="text-xl font-bold text-[#F7F4FF]">Frequently Asked Questions</h2>
            <div className="mt-5 space-y-4">
              {faqs.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-white/10 bg-[#191429] p-5"
                >
                  <h3 className="text-sm font-semibold text-[#F7F4FF]">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAA3BA]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#191429] p-5 space-y-3 text-sm text-[#AAA3BA]">
            <h3 className="font-semibold text-[#F7F4FF]">Reporting a Bug</h3>
            <p>
              If something isn&apos;t working as expected, please include your Android device model, OS version, and steps to reproduce the issue in the contact form.
            </p>
            <p>
              For account deletion, visit{' '}
              <Link to="/delete-account" className="text-[#B9A0FF] hover:underline">
                Account Deletion
              </Link>
              . For data practices, see our{' '}
              <Link to="/privacy-policy" className="text-[#B9A0FF] hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#191429] p-6 sm:p-8"
          >
            <h2 className="text-lg font-semibold text-[#F7F4FF]">Send us a message</h2>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-[#F7F4FF]">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#100D1C] px-4 py-2.5 text-sm text-[#F7F4FF] placeholder-[#AAA3BA]/60 focus:border-[#B9A0FF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#F7F4FF]">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#100D1C] px-4 py-2.5 text-sm text-[#F7F4FF] placeholder-[#AAA3BA]/60 focus:border-[#B9A0FF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-[#F7F4FF]">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#100D1C] px-4 py-2.5 text-sm text-[#F7F4FF] focus:border-[#B9A0FF] focus:outline-none"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Account Help">Account Help</option>
                  <option value="Privacy Question">Privacy Question</option>
                  <option value="Bug Report">Bug Report</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#F7F4FF]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help?"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#100D1C] px-4 py-2.5 text-sm text-[#F7F4FF] placeholder-[#AAA3BA]/60 focus:border-[#B9A0FF] focus:outline-none"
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
                className="w-full rounded-lg bg-[#B9A0FF] px-6 py-3 text-sm font-semibold text-[#100D1C] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
