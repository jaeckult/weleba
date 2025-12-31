import PageHero from '@/components/ui/page-hero';

const CheckIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
    <path d="M20 6 9 17l-5-5"/>
  </svg>
);

export default function RequestDemoPage() {
  const benefits = [
    "Personalized 30-minute demo tailored to your property",
    "See how Weleba can solve your specific challenges",
    "Get answers to all your questions from our experts",
    "No commitment required - just valuable insights"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="See Weleba in Action"
        description="Schedule a personalized demo and discover how Weleba can transform your hotel operations."
        badge="Request Demo"
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Benefits */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What to Expect
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our product specialists will walk you through Weleba's features and show you how it can help your property thrive.
              </p>

              <ul className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Join 10,000+ Hotels Worldwide
                </h3>
                <p className="text-gray-600 mb-4">
                  See why leading hotels trust Weleba to power their operations and drive direct bookings.
                </p>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">4.9/5</div>
                    <div className="text-sm text-gray-600">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">99.9%</div>
                    <div className="text-sm text-gray-600">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">24/7</div>
                    <div className="text-sm text-gray-600">Support</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div>
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-xl">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Schedule Your Demo
                </h2>
                
                <form className="space-y-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="john@hotel.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="hotelName" className="block text-sm font-medium text-gray-700 mb-2">
                      Hotel Name *
                    </label>
                    <input
                      type="text"
                      id="hotelName"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Grand Hotel"
                    />
                  </div>

                  <div>
                    <label htmlFor="rooms" className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Rooms *
                    </label>
                    <select
                      id="rooms"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select range</option>
                      <option value="1-25">1-25 rooms</option>
                      <option value="26-50">26-50 rooms</option>
                      <option value="51-100">51-100 rooms</option>
                      <option value="100+">100+ rooms</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Tell us about your needs (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      placeholder="What challenges are you looking to solve?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg"
                  >
                    Schedule My Demo
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    By submitting this form, you agree to our privacy policy.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Trusted by Hotels Worldwide
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of properties already using Weleba
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-40">
            <div className="text-center text-xl font-bold text-gray-400">Marriott</div>
            <div className="text-center text-xl font-bold text-gray-400">Hilton</div>
            <div className="text-center text-xl font-bold text-gray-400">Hyatt</div>
            <div className="text-center text-xl font-bold text-gray-400">IHG</div>
          </div>
        </div>
      </section>
    </div>
  );
}
