export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Connect Your Channels",
      description: "Link your Airbnb, Booking.com, Expedia, Vrbo, and other platforms effortlessly with our guided setup wizard.",
    },
    {
      number: "02",
      title: "Sync Your Inventory",
      description: "Automatically synchronize availability, rates, and reservations across all connected channels in real-time.",
    },
    {
      number: "03",
      title: "Manage from One Dashboard",
      description: "Handle bookings, messages, pricing, and performance analytics from a single, intuitive central dashboard.",
    },
    {
      number: "04",
      title: "Grow Your Revenue",
      description: "Leverage smart pricing tools and insights to optimize rates, boost occupancy, and maximize earnings.",
    },
  ];

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-gray-900/[0.02] bg-[size:60px_60px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get your properties synced and optimized in four simple steps
          </p>
        </div>

        {/* Steps Grid - 2x2 layout for compact, one-view visibility */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
            >
              {/* Gradient top border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600" />

              <div className="p-8 md:p-10">
                {/* Number + Icon Row */}
                <div className="flex items-center gap-5 mb-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-md">
                    {step.number}
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent opacity-50" />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-lg text-gray-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Subtle icon at bottom */}
                <div className="mt-8 flex justify-end">
                  <svg
                    className="w-12 h-12 text-blue-500/20 group-hover:text-blue-500/40 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {index === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 10.5L21 3m0 0L13.5 18m7.5-15H3" />}
                    {index === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v16h16V4H4zm8 12l-3-3 3-3m4 6l3-3-3-3" />}
                    {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2a4 4 0 018 0v2m-4-8v4m6 4H6a2 2 0 01-2-2V6a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2z" />}
                    {index === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />}
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional subtle CTA at bottom */}
        <div className="text-center mt-16">
          <p className="text-gray-500">
            Ready to simplify your property management?{' '}
            <span className="text-blue-600 font-semibold hover:underline cursor-pointer">
              Start free trial →
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}