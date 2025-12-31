import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const NetworkIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4.5 16.5-1-5 1-5M19.5 16.5l1-5-1-5"/>
    <path d="M4 12h16"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

const SyncIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
  </svg>
);

const TrendingIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 7-8.5 8.5-5-5L2 17"/>
    <path d="M16 7h6v6"/>
  </svg>
);

const ClockIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 6v6l4 2"/>
  </svg>
);

export default function ChannelManagerPage() {
  const features = [
    {
      icon: <NetworkIcon />,
      title: "500+ Channel Connections",
      description: "Connect to Booking.com, Airbnb, Expedia, and 500+ other OTAs and distribution channels instantly."
    },
    {
      icon: <SyncIcon />,
      title: "Real-Time Synchronization",
      description: "Automatic two-way sync of rates, availability, and reservations across all channels in real-time."
    },
    {
      icon: <TrendingIcon />,
      title: "Rate Optimization",
      description: "Dynamic pricing tools and parity management to maximize revenue across all distribution channels."
    },
    {
      icon: <ClockIcon />,
      title: "Instant Updates",
      description: "Eliminate overbookings with instant inventory updates across all connected channels."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Channel Manager"
        description="Distribute your inventory across 500+ booking channels with real-time synchronization and centralized management."
        badge="Distribution"
        gradient="from-purple-600 to-pink-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Maximize Your Distribution Reach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Connect to the world's leading OTAs and manage everything from one central platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-purple-50 to-pink-50" />
            ))}
          </div>
        </div>
      </section>

      {/* Channel Logos Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Connect to Leading OTAs
            </h3>
            <p className="text-gray-600">
              Seamless integration with the world's top booking platforms
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="text-center text-2xl font-bold text-gray-400">Booking.com</div>
            <div className="text-center text-2xl font-bold text-gray-400">Airbnb</div>
            <div className="text-center text-2xl font-bold text-gray-400">Expedia</div>
            <div className="text-center text-2xl font-bold text-gray-400">Agoda</div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-purple-600 to-pink-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Expand Your Reach Today
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Start distributing on 500+ channels with just a few clicks.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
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
