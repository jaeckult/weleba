import PageHero from '@/components/ui/page-hero';

const CheckIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
    <path d="M20 6 9 17l-5-5"/>
  </svg>
);

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "299",
      description: "Perfect for small properties getting started",
      features: [
        "Up to 25 rooms",
        "PMS Core Features",
        "Channel Manager (5 channels)",
        "Basic Reporting",
        "Email Support",
        "Mobile App Access"
      ],
      gradient: "from-gray-50 to-gray-100",
      buttonStyle: "bg-gray-900 text-white hover:bg-gray-800"
    },
    {
      name: "Professional",
      price: "599",
      description: "For growing hotels needing advanced features",
      features: [
        "Up to 100 rooms",
        "Full PMS Suite",
        "Channel Manager (Unlimited)",
        "Booking Engine",
        "Advanced Analytics",
        "Guest Communication",
        "Priority Support",
        "API Access"
      ],
      gradient: "from-blue-50 to-purple-50",
      buttonStyle: "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for hotel groups",
      features: [
        "Unlimited rooms",
        "Multi-Property Management",
        "Custom Integrations",
        "Dedicated Account Manager",
        "24/7 Phone Support",
        "Custom Training",
        "SLA Guarantee",
        "White-label Options"
      ],
      gradient: "from-purple-50 to-pink-50",
      buttonStyle: "bg-purple-600 text-white hover:bg-purple-700"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHero 
        title="Simple, Transparent Pricing"
        description="Choose the perfect plan for your property. All plans include free setup, training, and ongoing support."
        badge="No Hidden Fees"
      />

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div 
                key={index}
                className={`relative p-8 rounded-2xl bg-gradient-to-br ${plan.gradient} border-2 ${plan.popular ? 'border-blue-500 shadow-2xl scale-105' : 'border-gray-200'} transition-all duration-300 hover:shadow-xl`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    {plan.price !== "Custom" && <span className="text-gray-600">$</span>}
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    {plan.price !== "Custom" && <span className="text-gray-600">/month</span>}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/request-demo"
                  className={`block w-full text-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${plan.buttonStyle}`}
                >
                  {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Is there a setup fee?
              </h3>
              <p className="text-gray-600">
                No, all plans include free setup and onboarding. We'll help you get started at no extra cost.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Can I change plans later?
              </h3>
              <p className="text-gray-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-600">
                We accept all major credit cards, bank transfers, and can set up custom billing for enterprise clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start your 14-day free trial today. No credit card required.
          </p>
          <a
            href="/request-demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-xl"
          >
            Start Free Trial
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
