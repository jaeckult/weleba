import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const MousePointerIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
    <path d="m13 13 6 6"/>
  </svg>
);

const SmartphoneIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
    <path d="M12 18h.01"/>
  </svg>
);

const PaletteIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r=".5"/>
    <circle cx="17.5" cy="10.5" r=".5"/>
    <circle cx="8.5" cy="7.5" r=".5"/>
    <circle cx="6.5" cy="12.5" r=".5"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
  </svg>
);

const PercentIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 5 5 19"/>
    <circle cx="6.5" cy="6.5" r="2.5"/>
    <circle cx="17.5" cy="17.5" r="2.5"/>
  </svg>
);

export default function BookingEnginePage() {
  const features = [
    {
      icon: <MousePointerIcon />,
      title: "High-Converting Design",
      description: "Beautiful, conversion-optimized booking flow that turns visitors into confirmed reservations."
    },
    {
      icon: <SmartphoneIcon />,
      title: "Mobile-First Experience",
      description: "Fully responsive design that works flawlessly on all devices, from desktop to mobile."
    },
    {
      icon: <PaletteIcon />,
      title: "Customizable Branding",
      description: "Match your hotel's brand with customizable colors, fonts, and imagery for a seamless experience."
    },
    {
      icon: <PercentIcon />,
      title: "Zero Commission",
      description: "Keep 100% of your revenue with direct bookings. No OTA commissions, just pure profit."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Direct Booking Engine"
        description="Drive more direct bookings with our commission-free, conversion-optimized booking engine that integrates seamlessly with your website."
        badge="New"
        gradient="from-blue-600 to-cyan-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Increase Direct Bookings by 40%
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our booking engine is designed to maximize conversions and reduce dependency on OTAs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-blue-50 to-cyan-50" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Accepting Direct Bookings
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Set up your booking engine in minutes and start saving on commissions today.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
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
