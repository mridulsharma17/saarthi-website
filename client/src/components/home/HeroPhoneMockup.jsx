import { motion } from 'framer-motion';
import { CheckCheck } from 'lucide-react';

const messages = [
  {
    sender: 'user',
    text: 'Yaar, kal mera Java exam hai. Kuch yaad nahi ho raha 😭',
    time: '11:42 PM',
  },
  {
    sender: 'saarthi',
    text: "Brooo 😂 Pehle toh panic band kar. Remember how you handled your last DSA test? You've got this. Ek topic at a time, champion.",
    time: '11:42 PM',
  },
  {
    sender: 'user',
    text: 'Tu bhi na 😂',
    time: '11:43 PM',
  },
  {
    sender: 'saarthi',
    text: 'Main toh hoon hi. Chal, shuru karein?',
    time: '11:43 PM',
  },
];

export default function HeroPhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      {/* Android Phone Frame */}
      <div className="rounded-[2.25rem] border border-white/15 bg-[#191429] p-2.5 shadow-2xl">
        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#100D1C]">
          {/* Status Bar */}
          <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[11px] text-[#AAA3BA]">
            <span className="font-medium text-[#F7F4FF]">11:43</span>
            <div className="h-3.5 w-3.5 rounded-full bg-[#191429] border border-white/15" />
            <span>5G • 84%</span>
          </div>

          {/* Chat Header */}
          <div className="flex items-center gap-3 border-b border-white/10 bg-[#191429]/80 px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B9A0FF]/20 text-sm font-bold text-[#B9A0FF]">
              S
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F7F4FF]">Saarthi</p>
              <p className="text-[11px] text-[#E7A8C8]">online • remembers you</p>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="space-y-3 p-4">
            {messages.map((msg, idx) => {
              const isUser = msg.sender === 'user';
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 + idx * 0.2 }}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      isUser
                        ? 'rounded-br-sm bg-[#B9A0FF] text-[#100D1C] font-medium'
                        : 'rounded-bl-sm bg-[#191429] text-[#F7F4FF] border border-white/10'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                        isUser ? 'text-[#100D1C]/70' : 'text-[#AAA3BA]'
                      }`}
                    >
                      <span>{msg.time}</span>
                      {isUser && <CheckCheck className="h-3 w-3" />}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Input Bar */}
          <div className="border-t border-white/10 bg-[#191429]/60 px-3 py-2.5">
            <div className="flex items-center justify-between rounded-full border border-white/10 bg-[#100D1C] px-4 py-2 text-xs text-[#AAA3BA]">
              <span>Message Saarthi...</span>
              <span className="font-semibold text-[#B9A0FF]">Send</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
