import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  GraduationCap,
  Briefcase,
  Heart,
  Plane,
  Award,
  Bell,
  WifiOff,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';

export function NaturalConversationVisual() {
  const [lang, setLang] = useState('Hinglish');
  const samples = {
    Hinglish: {
      user: 'Aaj office mein bahut hectic din tha yaar, sir dard ho raha hai.',
      saarthi: 'Arre, paani piya tune? Thoda screen se break le. Chaai banaye ya bas 10 min aankh band karega?',
    },
    Hindi: {
      user: 'आज थोड़ा अकेलापन महसूस हो रहा है।',
      saarthi: 'मैं यहीं हूँ। बताओ, क्या चल रहा है मन में? बिना किसी जल्दबाज़ी के बात करते हैं।',
    },
    English: {
      user: 'Finally finished the presentation I was stressing about all week!',
      saarthi: 'Yes!! You’ve been prepping for this since Monday. How did the room react?',
    },
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#191429] p-5 sm:p-6">
      <div className="flex items-center gap-2 border-b border-white/10 pb-4">
        {Object.keys(samples).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setLang(key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              lang === key
                ? 'bg-[#B9A0FF] text-[#100D1C]'
                : 'bg-[#100D1C] text-[#AAA3BA] hover:text-[#F7F4FF]'
            }`}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="mt-5 space-y-3">
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#B9A0FF] px-4 py-2.5 text-sm font-medium text-[#100D1C]">
            {samples[lang].user}
          </div>
        </div>
        <div className="flex justify-start">
          <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-white/10 bg-[#100D1C] px-4 py-2.5 text-sm text-[#F7F4FF]">
            {samples[lang].saarthi}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SmartMemoryVisual() {
  const nodes = [
    { label: 'Mom', detail: 'Birthday • Oct 14', tone: 'text-[#E7A8C8]' },
    { label: 'Rohan', detail: 'College roommate', tone: 'text-[#B9A0FF]' },
    { label: 'Career Goal', detail: 'Backend Engineer', tone: 'text-[#F7F4FF]' },
    { label: 'Comfort Food', detail: 'Masala Chai & Bun', tone: 'text-[#E7A8C8]' },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#191429] p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <Users className="h-4 w-4 text-[#B9A0FF]" />
          <span className="text-sm font-semibold text-[#F7F4FF]">Personal Memory Graph</span>
        </div>
        <span className="text-xs text-[#AAA3BA]">Account-scoped</span>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {nodes.map((node) => (
          <div
            key={node.label}
            className="rounded-xl border border-white/10 bg-[#100D1C] p-3.5"
          >
            <p className={`text-sm font-semibold ${node.tone}`}>{node.label}</p>
            <p className="mt-1 text-xs text-[#AAA3BA]">{node.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LifeJourneyVisual() {
  const milestones = [
    { icon: GraduationCap, tag: 'Education', title: 'Cleared B.Tech Final Year', date: 'May 2024' },
    { icon: Briefcase, tag: 'Career', title: 'First Software Internship', date: 'Aug 2024' },
    { icon: Heart, tag: 'Relationships', title: 'Sister’s Wedding in Jaipur', date: 'Nov 2024' },
    { icon: Plane, tag: 'Travel', title: 'First Solo Trip to Manali', date: 'Feb 2025' },
    { icon: Award, tag: 'Milestones', title: 'Shipped First Side Project', date: 'Jun 2025' },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#191429] p-6">
      <div className="space-y-4">
        {milestones.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="flex items-start gap-3.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#100D1C] text-[#B9A0FF]">
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 border-b border-white/5 pb-3 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#E7A8C8]">
                    {item.tag}
                  </span>
                  <span className="text-xs text-[#AAA3BA]">{item.date}</span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-[#F7F4FF]">{item.title}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function EmotionalMotivationVisual() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#191429] p-6 space-y-3">
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#B9A0FF] px-4 py-2.5 text-sm font-medium text-[#100D1C]">
          I don&apos;t think I&apos;m cut out for this. Everyone else seems so ahead.
        </div>
      </div>
      <div className="flex justify-start">
        <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-[#100D1C] px-4 py-3 text-sm leading-relaxed text-[#F7F4FF]">
          Hey, pause for a second. Six months ago you thought you wouldn&apos;t even clear the first coding round — and you ended up leading the whole project. Bad days distort the scoreboard. You&apos;ve come further than you think.
        </div>
      </div>
    </div>
  );
}

export function ProactiveCheckinVisual() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#191429] p-6">
      <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[#AAA3BA]">
        Android Notification
      </p>
      <div className="rounded-xl border border-white/10 bg-[#100D1C] p-4 shadow-lg">
        <div className="flex items-center justify-between text-xs text-[#AAA3BA]">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#B9A0FF]/20 text-[#B9A0FF]">
              <Bell className="h-3 w-3" />
            </span>
            <span className="font-semibold text-[#F7F4FF]">Saarthi AI</span>
          </div>
          <span>2m ago</span>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-[#F7F4FF]">
          Haven&apos;t heard from you since Tuesday. Everything okay? Just checking in — no need to reply if you&apos;re busy.
        </p>
      </div>
    </div>
  );
}

export function OfflineQueueVisual() {
  const steps = [
    {
      icon: WifiOff,
      title: '1. Queued Locally',
      desc: 'No signal? Your message is saved safely on your device.',
    },
    {
      icon: RefreshCw,
      title: '2. Connection Returns',
      desc: 'Saarthi detects when you are back online automatically.',
    },
    {
      icon: CheckCircle2,
      title: '3. Processed & Remembered',
      desc: 'Your message is delivered and woven into your story.',
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#191429] p-6 space-y-4">
      {steps.map((step) => {
        const Icon = step.icon;
        return (
          <div
            key={step.title}
            className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#100D1C] p-3.5"
          >
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#B9A0FF]" />
            <div>
              <p className="text-sm font-semibold text-[#F7F4FF]">{step.title}</p>
              <p className="mt-0.5 text-xs text-[#AAA3BA]">{step.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
