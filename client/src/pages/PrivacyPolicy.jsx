import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const sections = [
  {
    title: '1. Information Collected',
    content:
      'We collect information you provide directly when creating an account, chatting with Saarthi, or contacting support. [Developer Confirmation Required: List any automatic diagnostics, crash logs, or device metadata collected by the Android app.]',
  },
  {
    title: '2. Personal Information',
    content:
      'Personal information may include your name, email address, and account identifiers used to authenticate your profile and keep your memories scoped to your account.',
  },
  {
    title: '3. Chat Messages and Memories',
    content:
      'Your conversations and extracted personal memories (such as important people, milestones, and preferences you share) are stored to provide continuity across sessions. Where supported, you may choose between cloud and device-only storage options.',
  },
  {
    title: '4. Firebase Services',
    content:
      'Saarthi AI uses Google Firebase services for authentication and structured data storage. [Developer Confirmation Required: Specify exact Firebase products used, e.g., Firebase Authentication, Cloud Firestore, Firebase Cloud Messaging.]',
  },
  {
    title: '5. AI Processing and Third-Party AI Providers',
    content:
      'To generate responses, conversation context is processed through our secure backend API and routed to third-party AI model providers. API keys are never exposed in the Android application. [Developer Confirmation Required: Specify third-party AI provider(s) and their data-handling terms.]',
  },
  {
    title: '6. Data Storage',
    content:
      'Account data is stored in Firebase-managed infrastructure, while offline message queues are temporarily stored locally on your Android device until connectivity returns.',
  },
  {
    title: '7. Data Retention',
    content:
      'We retain your account data and memories for as long as your account remains active or as needed to provide the service. [Developer Confirmation Required: Specify exact retention period after account deletion or inactivity.]',
  },
  {
    title: '8. Data Deletion',
    content:
      'You can request deletion of your account and associated personal data at any time through our Account Deletion page. Submitting a request initiates verification and manual or scheduled processing.',
  },
  {
    title: '9. Security Measures',
    content:
      'We use a secure backend API architecture, HTTPS transport, and account-scoped access controls. While we take reasonable technical measures to protect your data, no system can guarantee absolute security.',
  },
  {
    title: '10. User Rights',
    content:
      'Depending on your jurisdiction, you may have the right to access, correct, export, or request deletion of your personal data.',
  },
  {
    title: '11. Contact Information',
    content:
      'For privacy-related questions or requests, please contact us at privacy@saarthiai.app [Developer Confirmation Required: Confirm official privacy contact email and legal entity address].',
  },
];

export default function PrivacyPolicy() {
  useDocumentTitle(
    'Privacy Policy — Saarthi AI',
    'Learn how Saarthi AI collects, stores, processes, and protects your personal information and memories.'
  );

  return (
    <div className="w-full px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A0FF]">Privacy</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F7F4FF] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-[#AAA3BA]">
        Last updated: [Developer Confirmation Required — Insert Effective Date]
      </p>

      <div className="mt-10 space-y-8">
        {sections.map((sec) => (
          <section key={sec.title} className="border-b border-white/10 pb-6 last:border-b-0">
            <h2 className="text-lg font-semibold text-[#F7F4FF]">{sec.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#AAA3BA]">{sec.content}</p>
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-white/10 bg-[#191429] p-5 text-sm text-[#AAA3BA]">
        Need to delete your account?{' '}
        <Link to="/delete-account" className="font-semibold text-[#B9A0FF] hover:underline">
          Submit an Account Deletion Request
        </Link>
        .
      </div>
    </div>
  );
}
