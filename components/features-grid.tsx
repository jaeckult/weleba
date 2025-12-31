'use client';

import { useEffect, useRef } from 'react';
import { Zap, Shield, DollarSign, MessageSquare, BarChart3, Building2 } from 'lucide-react';

export default function FeaturesGrid() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const features = [
    {
      title: "Real-Time Synchronization",
      description: "Instant updates across all channels. When a booking comes in from Airbnb, your Booking.com calendar updates immediately.",
      Icon: Zap,
      gradient: "from-amber-400 to-orange-500",
      bgGlow: "bg-amber-500/20"
    },
    {
      title: "Zero Overbookings",
      description: "Our intelligent system prevents double bookings by maintaining a single source of truth across all platforms.",
      Icon: Shield,
      gradient: "from-emerald-400 to-teal-500",
      bgGlow: "bg-emerald-500/20"
    },
    {
      title: "Automated Pricing",
      description: "Dynamic pricing rules that adjust rates based on demand, seasonality, and competitor analysis.",
      Icon: DollarSign,
      gradient: "from-green-400 to-emerald-500",
      bgGlow: "bg-green-500/20"
    },
    {
      title: "Guest Communication",
      description: "Unified inbox for all guest messages from every platform. Never miss a message again.",
      Icon: MessageSquare,
      gradient: "from-blue-400 to-indigo-500",
      bgGlow: "bg-blue-500/20"
    },
    {
      title: "Analytics Dashboard",
      description: "Comprehensive insights into occupancy rates, revenue, and booking patterns across all channels.",
      Icon: BarChart3,
      gradient: "from-violet-400 to-purple-500",
      bgGlow: "bg-violet-500/20"
    },
    {
      title: "Multi-Property Support",
      description: "Manage multiple properties from a single dashboard. Perfect for growing hotel chains.",
      Icon: Building2,
      gradient: "from-rose-400 to-pink-500",
      bgGlow: "bg-rose-500/20"
    }
  ];

  useEffect(() => {
    // Staggered entrance animation
    cardsRef.current.forEach((card, index) => {
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        
        setTimeout(() => {
          card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 100 + index * 100);
      }
    });
  }, []);

  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-16 md:py-24">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
              Features
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Hotels
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to run a successful hotel operation, all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="group relative p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Hover glow effect */}
                <div className={`absolute inset-0 rounded-3xl ${feature.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10`} />
                
                {/* Icon container with gradient */}
                <div className={`relative w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  
                  {/* Animated ring on hover */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-40 group-hover:scale-150 transition-all duration-500`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-8 right-8 h-1 rounded-full bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
