import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const CheckIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5"/>
  </svg>
);

const SettingsIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 1v6m0 6v6M5.6 5.6l4.2 4.2m4.2 4.2 4.2 4.2M1 12h6m6 0h6M5.6 18.4l4.2-4.2m4.2-4.2 4.2-4.2"/>
  </svg>
);

const UsersIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
    <path d="M16 2v4M8 2v4M3 10h18"/>
  </svg>
);

const ChartIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18"/>
    <path d="m19 9-5 5-4-4-3 3"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
  </svg>
);

export default function PMSPage() {
  const features = [
    {
      icon: <CalendarIcon />,
      title: "Reservation Management",
      description: "Streamline bookings with intuitive calendar views, automated confirmations, and real-time availability updates."
    },
    {
      icon: <UsersIcon />,
      title: "Guest Profiles",
      description: "Build comprehensive guest profiles with preferences, history, and personalized service notes for exceptional experiences."
    },
    {
      icon: <SettingsIcon />,
      title: "Housekeeping Management",
      description: "Coordinate cleaning schedules, track room status, and optimize staff workflows with mobile-friendly tools."
    },
    {
      icon: <ChartIcon />,
      title: "Revenue Analytics",
      description: "Make data-driven decisions with detailed reports on occupancy, ADR, RevPAR, and performance trends."
    },
    {
      icon: <CheckIcon />,
      title: "Front Desk Operations",
      description: "Speed up check-ins and check-outs with integrated payment processing and digital registration."
    },
    {
      icon: <ShieldIcon />,
      title: "Secure & Compliant",
      description: "Enterprise-grade security with PCI compliance, data encryption, and automated backups for peace of mind."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Property Management System"
        description="Complete hotel operations platform designed to streamline your daily workflows, enhance guest experiences, and maximize revenue."
        badge="Core Platform"
      />

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Run Your Property
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our PMS brings together all essential hotel operations into one powerful, easy-to-use platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of hotels already using our PMS to deliver exceptional guest experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/request-demo"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
            >
              Request a Demo
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white hover:bg-white/10 transition-all duration-200"
            >
              View Pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
