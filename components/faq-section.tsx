'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does it take to set up?",
      answer: "Most hotels are up and running within 24 hours. Our setup wizard guides you through connecting your channels, importing your rooms, and configuring your settings. Our support team is available to help if needed."
    },
    {
      question: "Do you integrate with my existing booking platforms?",
      answer: "Yes! We integrate with all major booking platforms including Airbnb, Booking.com, Expedia, Vrbo, Agoda, Hotels.com, and 500+ other channels. If you use a platform we don't currently support, let us know and we'll work on adding it."
    },
    {
      question: "What happens if there's a technical issue?",
      answer: "We maintain 99.9% uptime and have 24/7 customer support. Our team monitors the system continuously and will proactively reach out if we detect any issues. You can also contact us anytime via phone, email, or live chat."
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel anytime with no penalties or hidden fees. We offer month-to-month billing with no long-term contracts required. If you cancel, you'll have access until the end of your billing period."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-level encryption (256-bit SSL) for all data transmission and storage. We're PCI DSS compliant for payment processing and undergo regular security audits. Your data is backed up daily and stored in multiple secure locations."
    },
    {
      question: "Do you offer training for my staff?",
      answer: "Yes! We provide comprehensive onboarding training for you and your team. This includes live video sessions, recorded tutorials, and detailed documentation. We also offer ongoing training as we add new features."
    },
    {
      question: "What if I have multiple properties?",
      answer: "Our platform is designed to handle multiple properties seamlessly. You can manage all your properties from a single dashboard, with the ability to set different rules and pricing for each property while maintaining centralized oversight."
    },
    {
      question: "How does pricing work?",
      answer: "We offer transparent, tiered pricing based on the number of rooms you manage. All plans include a 14-day free trial with no credit card required. You can upgrade, downgrade, or cancel at any time."
    }
  ];

  return (
    <section className="relative">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="text-center mb-16">
            <h2 className="construction-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="construction-text text-xl text-gray-600">
              Everything you need to know about our platform
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="construction-item border border-gray-200 rounded-xl overflow-hidden bg-white"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-8">
                    {faq.question}
                  </span>
                  <svg 
                    className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
