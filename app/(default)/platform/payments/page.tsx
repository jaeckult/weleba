import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const CreditCardIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="5" rx="2"/>
    <path d="M2 10h20"/>
  </svg>
);

const LockIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const ZapIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>
  </svg>
);

const GlobeIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

export default function PaymentsPage() {
  const features = [
    {
      icon: <CreditCardIcon />,
      title: "Multiple Payment Methods",
      description: "Accept credit cards, debit cards, digital wallets, and local payment methods from guests worldwide."
    },
    {
      icon: <LockIcon />,
      title: "PCI Compliant Security",
      description: "Bank-level encryption and PCI DSS compliance ensure your guests' payment data is always protected."
    },
    {
      icon: <ZapIcon />,
      title: "Instant Processing",
      description: "Real-time payment authorization and settlement with automatic reconciliation to your PMS."
    },
    {
      icon: <GlobeIcon />,
      title: "Multi-Currency Support",
      description: "Process payments in 135+ currencies with competitive exchange rates and transparent fees."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Secure Payment Processing"
        description="Streamline your payment operations with our integrated, PCI-compliant payment gateway designed specifically for hotels."
        badge="Secure & Fast"
        gradient="from-green-600 to-emerald-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Payment Processing Made Simple
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Accept payments seamlessly with our secure, integrated payment solution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-green-50 to-emerald-50" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Processing Payments Today
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Get set up in minutes with our simple onboarding process.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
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
