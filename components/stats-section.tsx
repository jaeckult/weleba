'use client';

import { useEffect, useRef } from 'react';

export default function StatsSection() {
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Stats ordered ascending by visual "weight" for bar chart effect
  const stats = [
    {
      number: "500+",
      label: "Hotels",
      description: "Using Our Platform",
      height: "40%",
      trend: "+12%"
    },
    {
      number: "24/7",
      label: "Support",
      description: "Always Available",
      height: "55%",
      trend: "100%"
    },
    {
      number: "99.9%",
      label: "Uptime",
      description: "Guaranteed",
      height: "75%",
      trend: "+0.2%"
    },
    {
      number: "1M+",
      label: "Bookings",
      description: "Processed",
      height: "100%",
      trend: "+45%"
    }
  ];

  useEffect(() => {
    // Simple fade-in animation in ascending order
    barsRef.current.forEach((bar, index) => {
      if (bar) {
        bar.style.opacity = '0';
        bar.style.transition = 'opacity 0.5s ease-out';
        
        setTimeout(() => {
          bar.style.opacity = '1';
        }, index * 200);
      }
    });
  }, []);

  return (
    <section className="relative bg-gradient-to-b from-blue-600 via-blue-400 to-white snap-start snap-always min-h-screen flex flex-col">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 w-full pt-24 pb-12 flex flex-col flex-1">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Trusted by Hotels Worldwide
          </h2>
          <p className="text-xl text-blue-50 max-w-3xl mx-auto">
            Join hundreds of successful hotels that have transformed their operations with our platform.
          </p>
        </div>

        {/* Bar Chart Container */}
        <div className="flex-1 flex items-end justify-center gap-4 md:gap-8 pb-8 px-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={(el) => { barsRef.current[index] = el; }}
              className="relative flex flex-col items-center"
              style={{ height: stat.height, minWidth: '140px', maxWidth: '200px', flex: 1 }}
            >
              {/* Trend Arrow */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
                <svg 
                  className="w-6 h-6 text-green-300 drop-shadow-lg" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" 
                    clipRule="evenodd" 
                  />
                </svg>
                <span className="text-green-300 text-sm font-bold whitespace-nowrap">{stat.trend}</span>
              </div>

              {/* Bar */}
              <div className="w-full h-full rounded-t-2xl bg-gradient-to-t from-white/20 to-white/40 backdrop-blur-sm border border-white/30 shadow-xl flex flex-col justify-start items-center p-4 md:p-6 hover:from-white/30 hover:to-white/50 transition-all duration-300 group">
                {/* Number */}
                <div className="text-3xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
                  {stat.number}
                </div>
                {/* Label */}
                <div className="text-lg md:text-xl font-semibold text-white mb-1">
                  {stat.label}
                </div>
                {/* Description */}
                <p className="text-sm text-blue-50 text-center">
                  {stat.description}
                </p>
              </div>

              {/* Base line indicator */}
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-white/40 rounded-full" />
            </div>
          ))}
        </div>

        {/* X-axis baseline */}
        <div className="mx-auto w-full max-w-4xl h-1 bg-white/30 rounded-full" />
      </div>
    </section>
  );
}
