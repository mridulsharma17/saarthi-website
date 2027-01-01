import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  NaturalConversationVisual,
  SmartMemoryVisual,
  LifeJourneyVisual,
  EmotionalMotivationVisual,
  ProactiveCheckinVisual,
  OfflineQueueVisual,
} from '../components/home/FeatureVisuals';

const featureDetails = [
  {
    title: 'Natural Conversations',
    subtitle: 'Talk like yourself. Saarthi gets it.',
    body: 'Switch effortlessly between English, Hindi, and Hinglish. Saarthi adapts to your tone, understands nuance, and responds like a close friend rather than a scripted assistant.',
    Visual: NaturalConversationVisual,
  },
  {
    title: 'Smart Memory',
    subtitle: 'Your people. Your stories. Remembered.',
    body: 'Saarthi keeps track of the people, relationships, goals, and small details you share — so you never have to re-explain your life from scratch.',
    Visual: SmartMemoryVisual,
  },
  {
    title: 'Life Journey',
    subtitle: 'Your life deserves to be remembered.',
    body: 'Important moments across Education, Career, Relationships, Travel, and Milestones are organized into a personal timeline you can look back on.',
    Visual: LifeJourneyVisual,
  },
  {
    title: 'Emotional Motivation',
    subtitle: "On bad days, remember how far you've come.",
    body: 'When self-doubt hits, Saarthi can surface your own past wins and milestones to remind you of your progress.',
    Visual: EmotionalMotivationVisual,
  },
  {
    title: 'Proactive Check-ins',
    subtitle: 'Sometimes, the first text matters.',
    body: "After extended inactivity, Saarthi can send a gentle notification to check in — reminding you that you don't always have to start the conversation.",
    Visual: ProactiveCheckinVisual,
  },
  {
    title: 'Offline Message Queue',
    subtitle: 'Bad network? Your words still matter.',
    body: 'When connectivity drops, messages are queued locally on your device and processed once you are back online.',
    Visual: OfflineQueueVisual,
  },
];

export default function Features() {
  useDocumentTitle(
    'Features — Saarthi AI',
    'Explore Saarthi AI features: natural Hinglish conversations, smart memory, life journey timeline, emotional motivation, proactive check-ins, and offline queue.'
  );

  return (
    <div className="w-full px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A0FF]">
          Capabilities
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#F7F4FF] sm:text-5xl">
          Designed for continuity, not just replies.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#AAA3BA] sm:text-lg">
          Every feature in Saarthi AI is built around one goal: making conversations feel personal, contextual, and emotionally grounded.
        </p>
      </div>

      <div className="mt-16 space-y-20">
        {featureDetails.map((item) => {
          const { Visual } = item;
          return (
            <section
              key={item.title}
              className="grid grid-cols-1 items-center gap-10 border-t border-white/10 pt-14 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E7A8C8]">
                  {item.title}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#F7F4FF] sm:text-3xl">
                  {item.subtitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#AAA3BA]">{item.body}</p>
              </div>
              <div className="lg:col-span-7">
                <Visual />
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-20 rounded-2xl border border-white/10 bg-[#191429] p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold text-[#F7F4FF] sm:text-3xl">
          Ready to meet Saarthi?
        </h2>
        <p className="mt-3 text-sm text-[#AAA3BA]">
          The Android app is currently in final preparation — Coming Soon.
        </p>
        <Link
          to="/support"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#B9A0FF] px-6 py-3 text-sm font-semibold text-[#100D1C]"
        >
          Have a question? Contact Support
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
