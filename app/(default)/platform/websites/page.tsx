import PageHero from '@/components/ui/page-hero';
import FeatureCard from '@/components/ui/feature-card';

const LayoutIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
    <path d="M3 9h18"/>
    <path d="M9 21V9"/>
  </svg>
);

const SmartphoneIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
    <path d="M12 18h.01"/>
  </svg>
);

const SearchIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <path d="m21 21-4.3-4.3"/>
  </svg>
);

const ZapIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>
  </svg>
);

export default function WebsitesPage() {
  const features = [
    {
      icon: <LayoutIcon />,
      title: "Beautiful Templates",
      description: "Choose from professionally designed templates specifically created for hotels, resorts, and vacation rentals."
    },
    {
      icon: <SmartphoneIcon />,
      title: "Mobile-Optimized",
      description: "Every website is fully responsive and optimized for perfect display on all devices and screen sizes."
    },
    {
      icon: <SearchIcon />,
      title: "SEO-Ready",
      description: "Built-in SEO optimization with meta tags, structured data, and fast loading times to rank higher in search results."
    },
    {
      icon: <ZapIcon />,
      title: "Instant Booking",
      description: "Integrated booking engine allows guests to check availability and book directly from your website."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Hotel Website Builder"
        description="Create a stunning, conversion-optimized website for your property in minutes with our drag-and-drop builder."
        badge="No Code"
        gradient="from-sky-600 to-blue-600"
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Perfect Website, No Coding Required
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Build a professional website that showcases your property and drives direct bookings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} gradient="from-sky-50 to-blue-50" />
            ))}
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Everything You Need
            </h3>
            <p className="text-gray-600">
              Powerful features to help you stand out online
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="font-semibold text-gray-900 mb-2">Photo Galleries</div>
              <div className="text-sm text-gray-600">Showcase your property with stunning image galleries</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="font-semibold text-gray-900 mb-2">Room Pages</div>
              <div className="text-sm text-gray-600">Detailed pages for each room type with amenities</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="font-semibold text-gray-900 mb-2">Reviews Widget</div>
              <div className="text-sm text-gray-600">Display guest reviews from multiple platforms</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="font-semibold text-gray-900 mb-2">Contact Forms</div>
              <div className="text-sm text-gray-600">Custom forms for inquiries and special requests</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="font-semibold text-gray-900 mb-2">Multi-Language</div>
              <div className="text-sm text-gray-600">Serve international guests in their language</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="font-semibold text-gray-900 mb-2">Analytics</div>
              <div className="text-sm text-gray-600">Track visitor behavior and conversion rates</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-sky-600 to-blue-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Launch Your Website Today
          </h2>
          <p className="text-xl text-sky-100 mb-8">
            Get online in minutes with our easy-to-use website builder.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-sky-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
          >
            Start Building
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
