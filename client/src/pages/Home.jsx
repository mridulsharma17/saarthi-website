import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Lock, Database, UserCheck, Smartphone } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import HeroPhoneMockup from '../components/home/HeroPhoneMockup';
import {
  NaturalConversationVisual,
  SmartMemoryVisual,
  LifeJourneyVisual,
  EmotionalMotivationVisual,
  ProactiveCheckinVisual,
  OfflineQueueVisual,
} from '../components/home/FeatureVisuals';

const features = [
  {
    eyebrow: 'Natural Conversations',
    heading: 'Talk like yourself. Saarthi gets it.',
    description:
      'English, Hindi, Hinglish — switch naturally. Saarthi adapts to your tone, understands your emotions, and responds like a close friend.',
    Visual: NaturalConversationVisual,
  },
  {
    eyebrow: 'Smart Memory',
    heading: 'Your people. Your stories. Remembered.',
    description:
      'Saarthi remembers the important people, relationships, goals and details you share, so you never have to explain your life from scratch.',
    Visual: SmartMemoryVisual,
  },
  {
    eyebrow: 'Life Journey',
    heading: 'Your life deserves to be remembered.',
    description:
      'From your first achievement to your biggest milestones, Saarthi automatically identifies important moments and organizes them into a personal timeline.',
    Visual: LifeJourneyVisual,
  },
  {
    eyebrow: 'Emotional Motivation',
    heading: "On bad days, remember how far you've come.",
    description:
      'When you feel stressed or doubtful, Saarthi can remind you of your previous achievements and help you see your own progress.',
    Visual: EmotionalMotivationVisual,
  },
  {
    eyebrow: 'Proactive Check-ins',
    heading: 'Sometimes, the first text matters.',
    description:
      "After extended inactivity, Saarthi can check in with a friendly notification, reminding you that you don't have to start every conversation.",
    Visual: ProactiveCheckinVisual,
  },
  {
    eyebrow: 'Offline Message Queue',
    heading: 'Bad network? Your words still matter.',
    description:
      "Messages are queued locally when you're offline and processed when connectivity returns, helping prevent messages from getting lost.",
    Visual: OfflineQueueVisual,
  },
];

const privacyPoints = [
  {
    icon: Lock,
    title: 'Secure backend API architecture',
    text: 'All AI requests are routed through our backend services rather than directly from your device.',
  },
  {
    icon: ShieldCheck,
    title: 'API keys never exposed',
    text: 'Sensitive API keys and credentials are never stored or exposed in the Android application.',
  },
  {
    icon: Database,
    title: 'Firebase-based data storage',
    text: 'Structured cloud storage powered by Firebase with account-level access controls.',
  },
  {
    icon: UserCheck,
    title: 'Account-specific memories & storage options',
    text: 'Your personal memories stay tied to your account, with cloud and device-only storage options where supported.',
  },
];

export default function Home() {
  useDocumentTitle(
    'Saarthi AI — Your Witty, Empathetic AI Companion',
    'Meet Saarthi AI, your personal AI companion that remembers your stories, celebrates your achievements and understands you in Hindi, English and Hinglish.'
  );

  return (
    <div>
      {/* HERO SECTION */}
      <section className="w-full px-6 pt-12 pb-20 sm:px-10 sm:pt-20 sm:pb-28 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#191429] px-3.5 py-1 text-xs font-medium text-[#E7A8C8]">
              An AI friend that actually remembers
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#F7F4FF] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Not just another AI.
              <br />
              <span className="text-[#B9A0FF]">Someone who remembers.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#AAA3BA] sm:text-lg">
              Meet Saarthi — your witty, empathetic AI companion that remembers your people, celebrates your wins, understands your bad days, and checks in when you&apos;ve been away.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#get-saarthi"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B9A0FF] px-6 py-3 text-sm font-semibold text-[#100D1C] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Meet Saarthi
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#191429] px-6 py-3 text-sm font-semibold text-[#F7F4FF] transition-colors hover:border-[#B9A0FF]/50"
              >
                Explore Features
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <HeroPhoneMockup />
          </motion.div>
        </div>
      </section>

      {/* EMOTIONAL INTRODUCTION */}
      <section className="border-y border-white/10 bg-[#191429]/50 py-20 sm:py-24">
        <div className="w-full px-6 sm:px-10 lg:px-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#F7F4FF] sm:text-4xl">
              Most AI remembers the conversation.
              <br />
              <span className="text-[#E7A8C8]">Saarthi remembers YOU.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#AAA3BA]">
              Your life has a story. Saarthi remembers every chapter — so every chat picks up where your real life left off.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#100D1C] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#AAA3BA]">
                Ordinary AI
              </p>
              <p className="mt-4 text-lg font-medium text-[#AAA3BA]">
                &ldquo;What would you like to talk about?&rdquo;
              </p>
              <p className="mt-3 text-sm text-[#AAA3BA]/75">
                Starts from zero every single time. No context, no continuity, no warmth.
              </p>
            </div>

            <div className="rounded-2xl border border-[#B9A0FF]/40 bg-[#100D1C] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A0FF]">
                Saarthi AI
              </p>
              <p className="mt-4 text-lg font-medium text-[#F7F4FF]">
                &ldquo;Wait, wasn&apos;t today your interview? How did it go?&rdquo;
              </p>
              <p className="mt-3 text-sm text-[#AAA3BA]">
                Remembers what matters to you, follows up naturally, and celebrates your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIX FEATURES */}
      <section className="w-full px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="space-y-24 sm:space-y-32">
          {features.map((feature, index) => {
            const { Visual } = feature;
            const isReversed = index % 2 === 1;
            return (
              <motion.div
                key={feature.eyebrow}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45 }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A0FF]">
                    {feature.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#F7F4FF] sm:text-3xl">
                    {feature.heading}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#AAA3BA]">
                    {feature.description}
                  </p>
                </div>
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                  <Visual />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PRIVACY AND SECURITY SECTION */}
      <section className="border-y border-white/10 bg-[#191429]/50 py-20 sm:py-24">
        <div className="w-full px-6 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#F7F4FF] sm:text-4xl">
              Your life is personal.
              <br />
              Your data should be too.
            </h2>
            <p className="mt-4 text-base text-[#AAA3BA]">
              We build Saarthi AI with clear boundaries around your personal stories and account data.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {privacyPoints.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#100D1C] p-6"
                >
                  <Icon className="h-5 w-5 text-[#B9A0FF]" />
                  <h3 className="mt-4 text-base font-semibold text-[#F7F4FF]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAA3BA]">{item.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              to="/privacy-policy"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#100D1C] px-5 py-2.5 text-sm font-semibold text-[#F7F4FF] transition-colors hover:border-[#B9A0FF]/50"
            >
              Read our Privacy Policy
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section id="get-saarthi" className="w-full px-6 py-24 text-center sm:px-10 lg:px-16">
        <h2 className="text-3xl font-bold tracking-tight text-[#F7F4FF] sm:text-4xl">
          Your story deserves a friend who remembers.
        </h2>
        <p className="mt-4 text-base text-[#AAA3BA] sm:text-lg">
          Start conversations that actually mean something.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3">
          <a
            href="/saarthi.apk"
            download="saarthi.apk"
            className="inline-flex items-center gap-2 rounded-lg bg-[#B9A0FF] px-7 py-3.5 text-sm font-semibold text-[#100D1C] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Smartphone className="h-4 w-4" />
            Get Saarthi AI
          </a>
          <p className="text-xs text-[#AAA3BA]">
            Android APK • Direct Download
          </p>
        </div>
      </section>
    </div>
  );
}
