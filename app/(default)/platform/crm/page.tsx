import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const UsersIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const HeartIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
  </svg>
);

const TagIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/>
    <path d="M7 7h.01"/>
  </svg>
);

const TargetIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

export default function CRMPage() {
  const features = [
    {
      icon: <UsersIcon />,
      title: "360° Guest Profiles",
      description: "Build comprehensive guest profiles with booking history, preferences, special requests, and lifetime value tracking."
    },
    {
      icon: <HeartIcon />,
      title: "Loyalty Programs",
      description: "Create and manage custom loyalty programs with points, rewards, and exclusive perks to drive repeat bookings."
    },
    {
      icon: <TagIcon />,
      title: "Smart Segmentation",
      description: "Segment guests by behavior, demographics, and preferences for targeted marketing campaigns."
    },
    {
      icon: <TargetIcon />,
      title: "Automated Campaigns",
      description: "Set up automated email campaigns for pre-arrival, post-stay, and re-engagement to maximize guest lifetime value."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Guest CRM & Loyalty"
        description="Build lasting relationships with your guests through personalized experiences, targeted marketing, and powerful loyalty programs."
        badge="Engagement"
        gradient="from-rose-600 to-orange-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Turn First-Time Guests into Loyal Advocates
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our CRM helps you understand, engage, and retain your most valuable guests.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-rose-50 to-orange-50" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-rose-600 to-orange-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Building Guest Relationships
          </h2>
          <p className="text-xl text-rose-100 mb-8">
            Increase repeat bookings by 35% with personalized guest engagement.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-rose-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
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
