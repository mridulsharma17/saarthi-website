import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Terms() {
  useDocumentTitle(
    'Terms & Conditions — Saarthi AI',
    'Terms and Conditions governing the use of the Saarthi AI website and Android application.'
  );

  return (
    <div className="w-full px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A0FF]">Legal</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F7F4FF] sm:text-4xl">
        Terms &amp; Conditions
      </h1>
      <p className="mt-2 text-sm text-[#AAA3BA]">
        Last updated: [Developer Confirmation Required — Insert Effective Date]
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#AAA3BA]">
        <section>
          <h2 className="text-lg font-semibold text-[#F7F4FF]">1. Acceptance of Terms</h2>
          <p className="mt-2">
            By accessing the Saarthi AI website or using the Saarthi AI Android application, you agree to be bound by these Terms &amp; Conditions. If you do not agree, please discontinue use of the service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#F7F4FF]">2. Nature of the Service</h2>
          <p className="mt-2">
            Saarthi AI is an AI companion application designed for conversational support, personal memory organization, and daily check-ins. Saarthi AI is not a substitute for professional medical, psychological, legal, or financial advice.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#F7F4FF]">3. User Responsibilities</h2>
          <p className="mt-2">
            You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You agree not to misuse the service, attempt unauthorized access, or use the platform for unlawful purposes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#F7F4FF]">4. Intellectual Property</h2>
          <p className="mt-2">
            All branding, interface designs, and software components associated with Saarthi AI remain the intellectual property of Saarthi AI and its developers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#F7F4FF]">5. Limitation of Liability</h2>
          <p className="mt-2">
            The service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. To the extent permitted by applicable law, Saarthi AI shall not be liable for indirect, incidental, or consequential damages arising from your use of the service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#F7F4FF]">6. Contact</h2>
          <p className="mt-2">
            For questions regarding these Terms, contact{' '}
            <span className="text-[#F7F4FF]">support@saarthiai.app</span>{' '}
            [Developer Confirmation Required].
          </p>
        </section>
      </div>
    </div>
  );
}
