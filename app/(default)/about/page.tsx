'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import PageHero from '@/components/ui/page-hero';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Custom Icons with better SVG
const CodeIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 18L22 12L16 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 6L2 12L8 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LightbulbIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 14C15.2 13 15.7 12.3 16.5 11.5C17.5 10.6 18 9.3 18 8C18 5.8 16.2 4 14 4C12.8 4 11.7 4.5 11 5.3C10.3 6.1 10 7.1 10 8C10 9.3 10.5 10.6 11.5 11.5C12.3 12.3 12.8 13 13 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 18H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 22H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const RocketIcon = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.5 16.5C3 17.76 2.5 21.5 2.5 21.5C6.24 21 7.5 19.5 8.5 18.5C9.21 17.66 9.2 16.37 8.41 15.59C7.62 14.8 6.33 14.79 5.5 15.5C4.79 16.16 4.5 16.5 4.5 16.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 15L9 12C9.5 10 10.5 8.5 12 7C13.5 5.5 15.5 4.5 18 4C18 6.72 17.22 11.5 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 12H4C4.55 8.97 6 6 8 5C9.62 3.92 13 5 13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 15V20C15.03 19.45 16 18 18 16C19.08 14.38 18 11 18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<(HTMLDivElement | null)[]>([]);
  const valuesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeJourney, setActiveJourney] = useState(0);

  const values = [
    {
      icon: <CodeIcon />,
      title: "Craftsmanship",
      description: "Every line of code matters. We build solutions with precision, care, and attention to detail.",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: <LightbulbIcon />,
      title: "Continuous Learning",
      description: "Technology evolves, and so do we. Staying curious and embracing new challenges drives our growth.",
      color: "from-purple-500 to-pink-400"
    },
    {
      icon: <RocketIcon />,
      title: "Impact-Driven",
      description: "We don't just build features—we create solutions that solve real problems and deliver measurable results.",
      color: "from-amber-500 to-orange-400"
    }
  ];

  const journey = [
    {
      image: "/about/photo_35_2025-12-30_00-46-56.jpg",
      title: "INNOVATION",
      alignment: "left"
    },
    {
      image: "/about/photo_52_2025-12-30_00-46-56.jpg",
      title: "FOCUS",
      alignment: "right"
    },
    {
      image: "/about/photo_68_2025-12-30_00-46-56.jpg",
      title: "LEARNING",
      alignment: "left"
    },
    {
      image: "/about/photo_77_2025-12-30_00-46-56.jpg",
      title: "STRATEGY",
      alignment: "right"
    },
    {
      image: "/about/photo_85_2025-12-30_00-46-56.jpg",
      title: "VISION",
      alignment: "left"
    },
    {
      image: "/about/photo_42_2025-12-30_00-46-56.jpg",
      title: "EXCELLENCE",
      alignment: "right"
    }
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Hero section entrance
      gsap.from('.hero-content', {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2
      });

      // Story section entrance animation
      const storySection = document.querySelector('.story-section');
      const storyText = document.querySelector('.story-text');
      
      gsap.fromTo(
        storyText,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: storySection,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Journey gallery with simple reveals
      journeyRef.current.forEach((item, index) => {
        if (!item) return;

        gsap.fromTo(
          item,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Values cards with floating animation
      valuesRef.current.forEach((value, index) => {
        if (!value) return;

        gsap.fromTo(
          value,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: value,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );

        // Continuous floating animation
        gsap.to(value, {
          y: -10,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.1
        });
      });

      // CTA section entrance
      const ctaSection = document.querySelector('.cta-section');
      gsap.fromTo(
        ctaSection,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaSection,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50">
      {/* Hero with GSAP animation */}
      <div className="relative overflow-hidden">
        <PageHero 
          title="Building Technology That Matters"
          description="Passionate about creating elegant solutions to complex problems. Driven by code, powered by coffee, inspired by impact."
          badge="About Us"
          className="hero-content"
        />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 -z-10 opacity-10">
          <div className="absolute inset-0 bg-grid-blue-900/[0.02] bg-[size:80px_80px]" />
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 bg-blue-400 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Story Section */}
      <section className="story-section relative bg-white overflow-hidden py-20">
        <div className="absolute inset-0">
          {/* Construction grid background */}
          <div className="absolute inset-0 bg-grid-gray-900/[0.02] bg-[size:60px_60px]" />
          
          {/* Animated construction lines */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent animate-line-sweep" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent animate-line-sweep animation-delay-1000" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="story-text max-w-4xl mx-auto bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-xl">
            {/* Animated construction header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg blur opacity-30" />
                <div className="relative h-12 w-12 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white font-bold">01</span>
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Our Journey
              </h2>
            </div>

            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p className="opacity-0 animate-fade-in-up">
                What started as late-night coding sessions and a passion for solving real-world problems has evolved into a mission to build technology that makes a difference.
              </p>
              <p className="opacity-0 animate-fade-in-up animation-delay-300">
                We're not just developers—we're <span className="font-semibold text-blue-600">problem solvers</span>, <span className="font-semibold text-purple-600">innovators</span>, and <span className="font-semibold text-amber-600">relentless optimizers</span>.
              </p>
              <p className="opacity-0 animate-fade-in-up animation-delay-600">
                From the quiet hours of focused development to collaborative brainstorming sessions, every project we undertake is driven by a commitment to excellence.
              </p>
            </div>

            {/* Animated stats */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: "24/7", label: "Development" },
                { value: "100%", label: "Dedication" },
                { value: "∞", label: "Curiosity" },
                { value: "∞", label: "Impact" },
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* Journey Gallery */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-500" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                Behind The Code
              </span>
              <div className="h-px w-12 bg-gradient-to-r from-blue-500 to-transparent" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Our Journey
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A glimpse into our world of development, innovation, and continuous growth
            </p>
          </div>

          <div className="space-y-20">
            {journey.map((item, index) => (
              <div
                key={index}
                ref={el => { journeyRef.current[index] = el; }}
                className="relative group"
              >
                {/* Decorative background glow */}
                <div className="absolute -inset-8 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className={`relative flex flex-col lg:flex-row items-center gap-10 lg:gap-16 ${
                  item.alignment === 'right' ? 'lg:flex-row-reverse' : ''
                }`}>
                  {/* Image container */}
                  <div className="flex-1 w-full">
                    <div className="relative">
                      {/* Gradient border effect */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl opacity-75 blur-sm group-hover:opacity-100 group-hover:blur-md transition-all duration-500" />
                      
                      {/* Main image container */}
                      <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={700}
                          height={500}
                          className="w-full h-auto object-cover aspect-[4/3] group-hover:scale-110 transition-transform duration-700"
                        />
                        
                        {/* Enhanced overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                        
                        {/* Floating badge */}
                        <div className="absolute top-6 right-6">
                          <div className="relative">
                            <div className="absolute -inset-2 bg-white/30 rounded-full blur-md" />
                            <div className="relative px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full border border-white/50 shadow-lg">
                              <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content - Single Word Display */}
                  <div className="flex-1 w-full flex items-center">
                    <div className={`w-full ${item.alignment === 'right' ? 'lg:text-right' : ''}`}>
                      {/* Massive background-style text - like "SYNC" on home page */}
                      <h3 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-black leading-none tracking-tighter select-none pointer-events-none">
                        <span className="text-gray-900/5 group-hover:text-gray-900/10 transition-colors duration-500">
                          {item.title}
                        </span>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-500" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                Our Foundation
              </span>
              <div className="h-px w-12 bg-gradient-to-r from-blue-500 to-transparent" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Core Values
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide every line of code we write
            </p>
          </div>

          {/* Values cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                ref={el => { valuesRef.current[index] = el; }}
                className="relative group"
              >
                {/* Main card */}
                <div className="relative bg-white rounded-xl shadow-lg border border-gray-200/50 p-6 hover:shadow-xl transition-shadow duration-300">
                  {/* Icon */}
                  <div className="relative mb-5">
                    <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center shadow-md`}>
                      <div className="text-white">
                        {value.icon}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section relative overflow-hidden py-20">
        {/* Parallax background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:80px_80px]" />
          
          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8">
              <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-white">Ready to Build</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Let's Create
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-white to-amber-300 bg-clip-text text-transparent">
                Something Extraordinary
              </span>
            </h2>
            
            <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
              Have a vision? Let's transform it into a digital masterpiece that exceeds expectations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group relative px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-100 group-hover:from-gray-100 group-hover:to-white transition-all duration-300" />
                <span className="relative flex items-center justify-center gap-3">
                  Start Your Project
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
              
              <button className="px-8 py-3 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                View Our Work
              </button>
            </div>
            
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        @keyframes line-sweep {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-line-sweep {
          animation: line-sweep 8s linear infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}