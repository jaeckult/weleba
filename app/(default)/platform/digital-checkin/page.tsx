import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const SmartphoneIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
    <path d="M12 18h.01"/>
  </svg>
);

const ClockIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 6v6l4 2"/>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

const KeyIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="7.5" cy="15.5" r="5.5"/>
    <path d="m21 2-9.6 9.6"/>
    <path d="m15.5 7.5 3 3L22 7l-3-3"/>
  </svg>
);

export default function DigitalCheckinPage() {
  const features = [
    {
      icon: <SmartphoneIcon />,
      title: "Contactless Check-in",
      description: "Let guests check in from their mobile device before arrival, reducing front desk queues and wait times."
    },
    {
      icon: <ClockIcon />,
      title: "24/7 Self-Service",
      description: "Enable guests to check in and out at any time, even outside of front desk hours."
    },
    {
      icon: <ShieldCheckIcon />,
      title: "ID Verification",
      description: "Automated identity verification and document scanning for secure, compliant guest registration."
    },
    {
      icon: <KeyIcon />,
      title: "Digital Room Keys",
      description: "Issue mobile room keys instantly, allowing guests to bypass the front desk entirely."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Digital Check-in & Check-out"
        description="Deliver a seamless, contactless arrival experience that saves time for your staff and delights your guests."
        badge="Contactless"
        gradient="from-teal-600 to-cyan-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Modernize Your Guest Arrival Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Reduce check-in time by 80% and improve guest satisfaction with digital self-service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-teal-50 to-cyan-50" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-teal-600 to-cyan-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Go Contactless Today
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Join the future of hospitality with seamless digital check-in.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-teal-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
          >
            Request a Demo
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
