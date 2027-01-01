import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#100D1C]">
      <div className="w-full px-6 py-12 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="text-lg font-semibold text-[#F7F4FF]">
              Saarthi <span className="text-[#B9A0FF]">AI</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#AAA3BA]">
              An AI friend that actually remembers. Your life has a story — Saarthi remembers every chapter.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F7F4FF]">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#AAA3BA]">
              <li>
                <Link to="/" className="hover:text-[#F7F4FF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-[#F7F4FF] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F7F4FF] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-[#F7F4FF] transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F7F4FF]">
              Legal &amp; Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#AAA3BA]">
              <li>
                <Link to="/privacy-policy" className="hover:text-[#F7F4FF] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#F7F4FF] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/delete-account" className="hover:text-[#F7F4FF] transition-colors">
                  Account Deletion
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#AAA3BA] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Saarthi AI. All rights reserved.</p>
          <p>Built for Android. Coming Soon.</p>
        </div>
      </div>
    </footer>
  );
}
