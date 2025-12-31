import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const MessageCircleIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
  </svg>
);

const BellIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
  </svg>
);

const ClockIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 6v6l4 2"/>
  </svg>
);

const LanguagesIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 8 6 6"/>
    <path d="m4 14 6-6 2-3"/>
    <path d="M2 5h12"/>
    <path d="M7 2h1"/>
    <path d="m22 22-5-10-5 10"/>
    <path d="M14 18h6"/>
  </svg>
);

export default function GuestCommsPage() {
  const features = [
    {
      icon: <MessageCircleIcon />,
      title: "Unified Inbox",
      description: "Manage all guest messages from email, SMS, WhatsApp, and social media in one centralized inbox."
    },
    {
      icon: <BellIcon />,
      title: "Automated Messaging",
      description: "Send pre-arrival instructions, check-in details, and post-stay follow-ups automatically."
    },
    {
      icon: <ClockIcon />,
      title: "Real-Time Chat",
      description: "Provide instant support with live chat on your website and mobile app for immediate guest assistance."
    },
    {
      icon: <LanguagesIcon />,
      title: "Multi-Language Support",
      description: "Communicate with international guests in their preferred language with automatic translation."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Guest Communications"
        description="Stay connected with your guests throughout their journey with automated messaging and real-time communication tools."
        badge="Communication"
        gradient="from-indigo-600 to-blue-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Keep Guests Informed and Engaged
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Deliver timely, personalized communication that enhances the guest experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-indigo-50 to-blue-50" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-indigo-600 to-blue-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Improve Guest Satisfaction
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Respond faster and communicate better with automated guest messaging.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
          >
            Get Started
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
