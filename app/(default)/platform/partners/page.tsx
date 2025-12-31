import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const PlugIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22v-5"/>
    <path d="M9 8V2"/>
    <path d="M15 8V2"/>
    <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>
  </svg>
);

const LayersIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/>
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>
  </svg>
);

const CodeIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m18 16 4-4-4-4"/>
    <path d="m6 8-4 4 4 4"/>
    <path d="m14.5 4-5 16"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
  </svg>
);

export default function PartnersPage() {
  const features = [
    {
      icon: <PlugIcon />,
      title: "Pre-Built Integrations",
      description: "Connect with 200+ hospitality partners including payment processors, accounting software, and guest services."
    },
    {
      icon: <LayersIcon />,
      title: "Marketplace",
      description: "Browse and install integrations from our partner marketplace with one-click setup."
    },
    {
      icon: <CodeIcon />,
      title: "Open API",
      description: "Build custom integrations with our comprehensive REST API and developer documentation."
    },
    {
      icon: <ShieldIcon />,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with OAuth 2.0, encrypted data transfer, and 99.9% uptime SLA."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Integrations & Partners"
        description="Connect your favorite tools and services with our extensive integration ecosystem and open API platform."
        badge="Ecosystem"
        gradient="from-violet-600 to-purple-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Extend Your Platform
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Seamlessly integrate with the tools you already use to create a unified hospitality ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-violet-50 to-purple-50" />
            ))}
          </div>
        </div>
      </section>

      {/* Partner Categories */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Integration Categories
            </h3>
            <p className="text-gray-600">
              Connect with leading providers across multiple categories
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg text-center shadow-sm">
              <div className="text-lg font-semibold text-gray-900">Payments</div>
              <div className="text-sm text-gray-600 mt-1">Stripe, PayPal, Square</div>
            </div>
            <div className="bg-white p-6 rounded-lg text-center shadow-sm">
              <div className="text-lg font-semibold text-gray-900">Accounting</div>
              <div className="text-sm text-gray-600 mt-1">QuickBooks, Xero</div>
            </div>
            <div className="bg-white p-6 rounded-lg text-center shadow-sm">
              <div className="text-lg font-semibold text-gray-900">Marketing</div>
              <div className="text-sm text-gray-600 mt-1">Mailchimp, HubSpot</div>
            </div>
            <div className="bg-white p-6 rounded-lg text-center shadow-sm">
              <div className="text-lg font-semibold text-gray-900">Analytics</div>
              <div className="text-sm text-gray-600 mt-1">Google Analytics, Mixpanel</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-violet-600 to-purple-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Explore Our Integration Marketplace
          </h2>
          <p className="text-xl text-violet-100 mb-8">
            Discover 200+ integrations to power your hotel operations.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-violet-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
          >
            Browse Integrations
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
