import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const MegaphoneIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 11 18-5v12L3 14v-3z"/>
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>
  </svg>
);

const MailIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const BarChartIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20V10"/>
    <path d="M18 20V4"/>
    <path d="M6 20v-4"/>
  </svg>
);

const ZapIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>
  </svg>
);

export default function DigitalMarketingPage() {
  const features = [
    {
      icon: <MegaphoneIcon />,
      title: "Multi-Channel Campaigns",
      description: "Reach guests across email, SMS, social media, and display ads from one unified platform."
    },
    {
      icon: <MailIcon />,
      title: "Email Marketing",
      description: "Create beautiful, responsive email campaigns with drag-and-drop templates and A/B testing."
    },
    {
      icon: <BarChartIcon />,
      title: "Performance Analytics",
      description: "Track campaign performance, ROI, and booking attribution with detailed analytics dashboards."
    },
    {
      icon: <ZapIcon />,
      title: "Marketing Automation",
      description: "Set up automated workflows for abandoned bookings, special offers, and seasonal promotions."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Digital Marketing Suite"
        description="Drive more direct bookings with data-driven marketing campaigns that reach the right guests at the right time."
        badge="Marketing"
        gradient="from-amber-600 to-yellow-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Grow Your Direct Bookings
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Powerful marketing tools designed specifically for hotels to increase visibility and drive revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-amber-50 to-yellow-50" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-amber-600 to-yellow-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Marketing Smarter
          </h2>
          <p className="text-xl text-amber-100 mb-8">
            Launch your first campaign in minutes and start seeing results.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-amber-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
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
