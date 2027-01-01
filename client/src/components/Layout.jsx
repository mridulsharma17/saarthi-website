import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#100D1C] text-[#F7F4FF]">
      <Navbar onOpenDownload={() => setDownloadModalOpen(true)} />
      <main className="flex-1">{children}</main>
      <Footer />

      <AnimatePresence>
        {downloadModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
            onClick={() => setDownloadModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="download-modal-title"
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#191429] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B9A0FF]/15 text-[#B9A0FF]">
                  <Smartphone className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  onClick={() => setDownloadModalOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1.5 text-[#AAA3BA] hover:bg-white/5 hover:text-[#F7F4FF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <h2 id="download-modal-title" className="mt-4 text-xl font-bold text-[#F7F4FF]">
                Saarthi AI for Android
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#AAA3BA]">
                We&apos;re putting the finishing touches on Saarthi AI. The Android app is{' '}
                <span className="font-semibold text-[#E7A8C8]">Coming Soon</span> — no fake download links, just a real release around the corner.
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setDownloadModalOpen(false)}
                  className="rounded-lg bg-[#B9A0FF] px-4 py-2 text-sm font-semibold text-[#100D1C] hover:opacity-90 cursor-pointer"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
