import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle(
    'About — Saarthi AI',
    'Built around one simple idea: Everyone deserves to feel remembered. Learn about the purpose behind Saarthi AI.'
  );

  return (
    <div className="w-full px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A0FF]">
        About Saarthi AI
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F7F4FF] sm:text-5xl sm:leading-[1.15]">
        Built around one simple idea:
        <br />
        <span className="text-[#E7A8C8]">Everyone deserves to feel remembered.</span>
      </h1>

      <div className="mt-10 space-y-6 text-base leading-relaxed text-[#AAA3BA]">
        <p>
          Most AI tools are built like search engines with a chat box. You ask a question, get an answer, and the next time you open the app, it&apos;s as if you&apos;re meeting a stranger all over again.
        </p>
        <p>
          Saarthi AI started from a different question: what if technology could listen the way a close friend does? Not to replace human relationships, but to offer a warm, reliable space where your context isn&apos;t lost every time you close the screen.
        </p>
        <p>
          Whether you&apos;re venting in Hinglish after a long day, preparing for an exam, celebrating a career milestone, or just needing someone to check in when things feel quiet — Saarthi is designed to remember your story and meet you where you are.
        </p>
        <p>
          We&apos;re building Saarthi AI with a modern Indian sensibility: expressive, witty, emotionally intelligent, and respectful of your privacy.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-8">
        <Link
          to="/features"
          className="inline-flex items-center gap-2 rounded-lg bg-[#B9A0FF] px-5 py-2.5 text-sm font-semibold text-[#100D1C]"
        >
          Explore Features
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/privacy-policy"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#191429] px-5 py-2.5 text-sm font-semibold text-[#F7F4FF]"
        >
          Read Privacy Policy
        </Link>
      </div>
    </div>
  );
}
