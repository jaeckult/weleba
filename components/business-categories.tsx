'use client';

import { useState, useRef } from "react";

// Main platform data - organized in circular pattern
const mainPlatforms = [
  { id: "airbnb", name: "Airbnb", color: "#FF5A5F", icon: "🏠" },
  { id: "booking", name: "Booking.com", color: "#003580", icon: "🔵" },
  { id: "expedia", name: "Expedia", color: "#FF8000", icon: "✈️" },
  { id: "vrbo", name: "Vrbo", color: "#00A591", icon: "🏡" },
  { id: "agoda", name: "Agoda", color: "#E22129", icon: "🔴" },
  { id: "hotels", name: "Hotels.com", color: "#0066CC", icon: "🏨" },
  { id: "tripadvisor", name: "TripAdvisor", color: "#00A680", icon: "🟢" },
  { id: "google", name: "Google Travel", color: "#4285F4", icon: "🔷" },
];

// Secondary platforms for the horizontal marquee
const marqueePlatforms = [
  { id: "kayak", name: "Kayak", color: "#0078D2", icon: "🛫" },
  { id: "orbitz", name: "Orbitz", color: "#0056D2", icon: "🌐" },
  { id: "travelocity", name: "Travelocity", color: "#00848C", icon: "🌍" },
  { id: "priceline", name: "Priceline", color: "#0066CC", icon: "💸" },
  { id: "mrandmrssmith", name: "Mr & Mrs Smith", color: "#8B4513", icon: "🤵" },
  { id: "hometogo", name: "HomeToGo", color: "#FF6B35", icon: "🧳" },
  { id: "travelbook", name: "TravelBook", color: "#4B0082", icon: "📘" },
  { id: "despegar", name: "Despegar", color: "#00A859", icon: "🌴" },
  { id: "trivago", name: "Trivago", color: "#FF5A5F", icon: "🔍" },
  { id: "cheapflights", name: "Cheapflights", color: "#FF9900", icon: "🎫" },
];

// Position coordinates for circular layout
const getCircularPosition = (index: number, total: number, radius: number) => {
  const angle = (index * 2 * Math.PI) / total;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;
  return { x, y };
};

export default function PlatformIntegrationHub() {
  const [hoveredPlatform, setHoveredPlatform] = useState<string | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const circleRadius = 200; // Fixed radius for circular layout

  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-white to-blue-50/10">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-blue-900/[0.02] bg-[size:60px_60px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Global Platform Network
            </span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
            Seamlessly integrated with industry-leading platforms
          </p>
        </div>

        {/* Static Circular Layout */}
        <div className="relative h-[500px] md:h-[600px] flex items-center justify-center mb-20">
          {/* Background Circle */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-[450px] h-[450px] rounded-full border border-gray-200/50" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-blue-100/50" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full border border-purple-100/50" />
          </div>

          {/* Central Hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 shadow-2xl shadow-blue-500/30 flex flex-col items-center justify-center">
              <div className="text-center px-4">
                <div className="text-white text-3xl font-bold tracking-tight leading-tight">
                  Hotel
                </div>
                <div className="text-white text-2xl font-semibold mt-1">
                  Platform Hub
                </div>
                <div className="text-white/80 text-sm mt-2">
                  Central Sync Point
                </div>
              </div>
              
              {/* Live Status */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                  <div className="relative">
                    <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                    <div className="absolute -inset-1 bg-green-500/30 rounded-full animate-ping" />
                  </div>
                  <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">
                    Live Sync Active
                  </span>
                </div>
              </div>

              {/* Connection Count */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                {mainPlatforms.length}+
              </div>
            </div>
          </div>

          {/* Platform Nodes - Organized Circular Pattern */}
          {mainPlatforms.map((platform, index) => {
            const position = getCircularPosition(index, mainPlatforms.length, circleRadius);
            
            return (
              <div
                key={platform.id}
                className="absolute left-1/2 top-1/2 z-20"
                style={{
                  transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
                }}
                onMouseEnter={() => setHoveredPlatform(platform.id)}
                onMouseLeave={() => setHoveredPlatform(null)}
              >
                <div
                  className={`h-20 w-20 rounded-full bg-white transition-all duration-300 flex flex-col items-center justify-center cursor-pointer border-2 shadow-lg ${
                    hoveredPlatform === platform.id 
                      ? 'shadow-2xl scale-110 border-white ring-2 ring-offset-2 ring-offset-white' 
                      : 'border-gray-100'
                  }`}
                  style={{
                    backgroundColor: hoveredPlatform === platform.id ? `${platform.color}08` : 'white',
                    boxShadow: hoveredPlatform === platform.id 
                      ? `0 20px 40px ${platform.color}30`
                      : '0 10px 25px rgba(0, 0, 0, 0.1)',
                    borderColor: hoveredPlatform === platform.id ? platform.color : '#f3f4f6',
                  }}
                >
                  {/* Platform Icon */}
                  <div 
                    className="text-2xl mb-1"
                    style={{ color: platform.color }}
                  >
                    {platform.icon}
                  </div>
                  
                  {/* Platform Name */}
                  <span 
                    className="font-bold text-sm text-center px-1 leading-tight"
                    style={{ color: platform.color }}
                  >
                    {platform.name}
                  </span>

                  {/* Connection Status */}
                  <div className="absolute -top-1 -right-1">
                    <div className="relative">
                      <div 
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: platform.color }}
                      />
                    </div>
                  </div>
                </div>

                {/* Connection Line */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
                  <svg className="absolute inset-0 w-full h-full overflow-visible">
                    <line
                      x1="50%"
                      y1="50%"
                      x2="0"
                      y2="0"
                      stroke={hoveredPlatform === platform.id ? platform.color : "rgba(59, 130, 246, 0.15)"}
                      strokeWidth={hoveredPlatform === platform.id ? "2" : "1.5"}
                      className="transition-all duration-300"
                    />
                  </svg>
                </div>

                {/* Hover Tooltip */}
                {hoveredPlatform === platform.id && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-2 px-3 rounded-lg whitespace-nowrap shadow-lg z-50">
                    <div className="relative">
                      <div className="font-bold">{platform.name}</div>
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-gray-900" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Horizontal Marquee Section */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Also Partnered With
            </h3>
            <p className="text-gray-600">
              And dozens more industry-leading platforms
            </p>
          </div>

          <div className="relative overflow-hidden py-8">
            {/* Gradient Fades */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
            
            {/* Marquee Container */}
            <div 
              ref={marqueeRef}
              className="flex gap-8 animate-marquee whitespace-nowrap"
            >
              {/* Double the items for seamless loop */}
              {[...marqueePlatforms, ...marqueePlatforms].map((platform, index) => (
                <div
                  key={`${platform.id}-${index}`}
                  className="inline-flex items-center gap-3 bg-white rounded-xl px-6 py-4 shadow-lg border border-gray-100 min-w-[200px] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div 
                    className="text-2xl"
                    style={{ color: platform.color }}
                  >
                    {platform.icon}
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">{platform.name}</div>
                    <div className="text-xs text-gray-500">Partner Platform</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            { label: "Integration Speed", value: "< 30s", desc: "Average setup", color: "from-blue-500 to-cyan-500" },
            { label: "Sync Frequency", value: "Real-time", desc: "Instant updates", color: "from-purple-500 to-pink-500" },
            { label: "Platform Coverage", value: "15+", desc: "Direct integrations", color: "from-amber-500 to-orange-500" },
            { label: "API Reliability", value: "99.99%", desc: "Service uptime", color: "from-emerald-500 to-green-500" },
          ].map((stat, i) => (
            <div 
              key={i}
              className="bg-white rounded-xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-gray-900 font-semibold text-lg mt-2">{stat.label}</div>
              <div className="text-gray-600 text-sm mt-1">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center gap-8">
            <button className="group relative overflow-hidden">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              <div className="relative inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold px-10 py-4 rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300">
                <span>Start Integrating Today</span>
                <svg 
                  className="w-5 h-5 group-hover:translate-x-2 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </button>
            
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span>Active Connection</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span>Direct Integration</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-purple-500" />
                <span>API Partner</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
        }

        @keyframes pulse {
          0%, 100% { 
            opacity: 1;
          }
          50% { 
            opacity: 0.5;
          }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        .animate-ping {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .bg-grid-blue-900\\/\\[0\\.02\\] {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(30 58 138 / 0.02)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
        }

        /* Pause animation on hover */
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
