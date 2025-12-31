import PageHero from '@/components/ui/page-hero';
import Link from 'next/link';

const SparkleIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
  </svg>
);

export default function PlatformPage() {
  const categories = [
    {
      title: "Operations",
      description: "Core tools to run your property efficiently",
      features: [
        { name: "PMS", href: "/platform/pms", description: "Complete property management" },
        { name: "Payments", href: "/platform/payments", description: "Secure payment processing" }
      ]
    },
    {
      title: "Distribution",
      description: "Expand your reach across all channels",
      features: [
        { name: "Channel Manager", href: "/platform/channel-manager", description: "Connect to 500+ channels" },
        { name: "Booking Engine", href: "/platform/booking-engine", description: "Direct bookings engine", badge: "New" },
        { name: "Distribution Partners", href: "/platform/partners", description: "Global partnerships" }
      ]
    },
    {
      title: "Guest Experience",
      description: "Delight guests at every touchpoint",
      features: [
        { name: "Guest Communication", href: "/platform/guest-comms", description: "Automated messaging" },
        { name: "Digital Check-in", href: "/platform/digital-checkin", description: "Contactless arrival" }
      ]
    },
    {
      title: "Revenue & Marketing",
      description: "Maximize revenue and guest loyalty",
      features: [
        { name: "Revenue Intelligence", href: "/platform/revenue-intelligence", description: "AI-powered insights" },
        { name: "Guest Marketing CRM", href: "/platform/crm", description: "Loyalty & retention" },
        { name: "Digital Marketing", href: "/platform/digital-marketing", description: "Targeted campaigns" },
        { name: "Websites", href: "/platform/websites", description: "Convert-optimized sites" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Complete Hotel Platform"
        description="Everything you need to manage, grow, and delight guests in one unified platform. From operations to marketing, we've got you covered."
        badge="Platform Overview"
      />

      {/* Categories Grid */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <div key={index} className="p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-white text-blue-600">
                    <SparkleIcon />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                </div>
                
                <p className="text-gray-600 mb-6">{category.description}</p>
                
                <div className="space-y-3">
                  {category.features.map((feature, featureIndex) => (
                    <Link
                      key={featureIndex}
                      href={feature.href}
                      className="block p-4 rounded-xl bg-white hover:shadow-lg transition-all duration-200 group"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {feature.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                        </div>
                        {feature.badge && (
                          <span className="shrink-0 text-xs bg-gradient-to-r from-green-100 to-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                            {feature.badge}
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to See It in Action?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Schedule a personalized demo and discover how our platform can transform your operations.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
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
