import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const TrendingUpIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 7-8.5 8.5-5-5L2 17"/>
    <path d="M16 7h6v6"/>
  </svg>
);

const BrainIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
  </svg>
);

const BarChartIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20V10"/>
    <path d="M18 20V4"/>
    <path d="M6 20v-4"/>
  </svg>
);

const TargetIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

export default function RevenueIntelligencePage() {
  const features = [
    {
      icon: <TrendingUpIcon />,
      title: "Dynamic Pricing",
      description: "AI-powered pricing recommendations that automatically adjust rates based on demand, competition, and market trends."
    },
    {
      icon: <BrainIcon />,
      title: "Demand Forecasting",
      description: "Predict future demand with machine learning models trained on historical data and market indicators."
    },
    {
      icon: <BarChartIcon />,
      title: "Performance Analytics",
      description: "Track KPIs like ADR, RevPAR, occupancy, and revenue with real-time dashboards and custom reports."
    },
    {
      icon: <TargetIcon />,
      title: "Competitive Intelligence",
      description: "Monitor competitor pricing and market positioning to stay ahead and maximize your revenue potential."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Revenue Intelligence"
        description="Maximize revenue with AI-powered pricing, demand forecasting, and competitive intelligence tools."
        badge="AI-Powered"
        gradient="from-emerald-600 to-teal-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Optimize Every Booking Decision
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Make smarter pricing decisions with data-driven insights and AI recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-emerald-50 to-teal-50" />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Proven Revenue Growth
            </h3>
            <p className="text-gray-600">
              Hotels using our revenue intelligence see significant improvements
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg text-center shadow-sm">
              <div className="text-4xl font-bold text-emerald-600 mb-2">+23%</div>
              <div className="text-gray-600">Average RevPAR Increase</div>
            </div>
            <div className="bg-white p-8 rounded-lg text-center shadow-sm">
              <div className="text-4xl font-bold text-emerald-600 mb-2">+18%</div>
              <div className="text-gray-600">ADR Growth</div>
            </div>
            <div className="bg-white p-8 rounded-lg text-center shadow-sm">
              <div className="text-4xl font-bold text-emerald-600 mb-2">15hrs</div>
              <div className="text-gray-600">Saved Per Week</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-600 to-teal-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Maximizing Revenue
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Let AI optimize your pricing strategy and boost your bottom line.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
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
