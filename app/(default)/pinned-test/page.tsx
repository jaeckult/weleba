'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FeaturesPinnedDemo from "@/components/features-pinned-demo";

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PinnedScrollPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const infoSectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Hero section entrance animation
      gsap.from(heroRef.current, {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out",
      });

      // Pinned construction sections
      infoSectionsRef.current.forEach((section, index) => {
        if (!section) return;

        const sectionContent = section.querySelector('.section-content');
        const bgText = section.querySelector('.bg-text');
        const cards = section.querySelectorAll('.construction-card');

        // Create pin timeline for each section
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=150%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onEnter: () => {
              gsap.to(bgText, {
                opacity: 0.03,
                duration: 1,
                ease: "power2.out",
              });
            },
            onLeaveBack: () => {
              gsap.to(bgText, {
                opacity: 0,
                duration: 0.5,
                ease: "power2.in",
              });
            },
          },
        });

        // Animate background text building
        tl.fromTo(
          bgText,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: "power2.inOut" },
          0
        );

        // Animate content sliding in
        tl.fromTo(
          sectionContent,
          { y: 80, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" },
          0.3
        );

        // Stagger card animations
        tl.fromTo(
          cards,
          { y: 60, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.2)",
          },
          0.6
        );

        // Add subtle parallax to cards on scroll
        cards.forEach((card, cardIndex) => {
          gsap.to(card, {
            y: cardIndex % 2 === 0 ? -20 : 20,
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });

      // Reveal line animation for headers
      const headers = gsap.utils.toArray('.reveal-header');
      headers.forEach((header: any) => {
        gsap.fromTo(
          header.querySelector('.header-line'),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: header,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section with Construction Animation */}
      <section 
        ref={heroRef}
        className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900"
      >
        {/* Animated construction grid */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 bg-blue-400/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4">
          {/* Animated title with character reveal */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 leading-none">
            <span className="inline-block overflow-hidden">
              <span className="inline-block animate-[slideUp_1s_ease-out]">P</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_0.1s]">i</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_0.2s]">n</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_0.3s]">n</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_0.4s]">e</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_0.5s]">d</span>
            </span>
            <br />
            <span className="inline-block overflow-hidden mt-2">
              <span className="inline-block animate-[slideUp_1s_ease-out_0.6s]">C</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_0.7s]">o</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_0.8s]">n</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_0.9s]">s</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_1s]">t</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_1.1s]">r</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_1.2s]">u</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_1.3s]">c</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_1.4s]">t</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_1.5s]">i</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_1.6s]">o</span>
              <span className="inline-block animate-[slideUp_1s_ease-out_1.7s]">n</span>
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-cyan-100/80 mb-10 max-w-3xl mx-auto">
            Experience architectural scroll mechanics with GSAP-powered pinned construction.
            Watch sections build themselves as you journey through.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-3">
              <span>Begin Construction</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </button>
            <button className="px-8 py-4 border-2 border-cyan-400/30 text-cyan-300 font-semibold rounded-full hover:bg-cyan-400/10 transition-colors">
              View Documentation
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-cyan-300/60 text-sm font-mono">SCROLL TO CONSTRUCT</span>
            <div className="h-12 w-px bg-gradient-to-b from-cyan-400 to-transparent" />
          </div>
        </div>
      </section>

      {/* Pinned Feature Demo */}
      <FeaturesPinnedDemo />

      {/* Construction Section 1: Mechanics */}
      <section 
        ref={el => { infoSectionsRef.current[0] = el; }}
        className="min-h-screen relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-950 overflow-hidden construction-scroll-section"
      >
        {/* Background decorative text - CONSTRUCTION */}
        <div className="bg-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 font-black text-[20vw] leading-none pointer-events-none select-none z-0">
          MECHANICS
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="section-content max-w-6xl mx-auto">
            {/* Header with animated line */}
            <div className="reveal-header mb-16">
              <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Engineering Precision
                <div className="header-line h-1 w-48 mt-6 bg-gradient-to-r from-cyan-500 to-blue-500 transform origin-left" />
              </h2>
              <p className="text-xl text-cyan-100/70 max-w-3xl">
                Advanced scroll-triggered mechanics that build your experience piece by piece.
                Each component constructs itself at the perfect moment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: "⚙️",
                  title: "Pin-Lock Sync",
                  description: "Sections lock precisely at viewport entry, creating cinematic pauses",
                  color: "from-blue-500 to-cyan-400",
                },
                {
                  icon: "📐",
                  title: "Architectural Reveal",
                  description: "Elements build sequentially like architectural blueprints coming to life",
                  color: "from-purple-500 to-pink-400",
                },
                {
                  icon: "⏱️",
                  title: "Temporal Stagger",
                  description: "Perfectly timed animations with intelligent delay sequencing",
                  color: "from-amber-500 to-orange-400",
                },
                {
                  icon: "🔗",
                  title: "Scroll-Coupled Motion",
                  description: "Animations directly tied to scroll position for buttery smoothness",
                  color: "from-emerald-500 to-teal-400",
                },
                {
                  icon: "🎚️",
                  title: "Velocity Control",
                  description: "Intelligent speed adaptation based on user scroll behavior",
                  color: "from-rose-500 to-red-400",
                },
                {
                  icon: "🧩",
                  title: "Modular Assembly",
                  description: "Components assemble and disassemble on command",
                  color: "from-violet-500 to-indigo-400",
                },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="construction-card bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] group"
                >
                  <div className={`text-4xl mb-6 p-4 rounded-xl bg-gradient-to-br ${item.color} w-fit group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 text-sm text-cyan-300">
                      <span>SCROLL-TRIGGERED</span>
                      <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-transparent rounded-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Construction Section 2: Implementation */}
      <section 
        ref={el => { infoSectionsRef.current[1] = el; }}
        className="min-h-screen relative bg-gradient-to-b from-slate-950 to-gray-900 overflow-hidden construction-scroll-section"
      >
        {/* Background decorative text - IMPLEMENTATION */}
        <div className="bg-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 font-black text-[20vw] leading-none pointer-events-none select-none z-0">
          BUILDING
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="section-content max-w-6xl mx-auto">
            <div className="reveal-header mb-16">
              <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Blueprint to Reality
                <div className="header-line h-1 w-48 mt-6 bg-gradient-to-r from-amber-500 to-orange-500 transform origin-left" />
              </h2>
              <p className="text-xl text-amber-100/70 max-w-3xl">
                Watch ideas transform into interactive experiences through systematic construction.
              </p>
            </div>

            <div className="space-y-12">
              {[
                {
                  phase: "Phase 01",
                  title: "Foundation Pinning",
                  description: "Establishing the structural scroll anchors that lock sections in place",
                  steps: ["Viewport Detection", "Pin Trigger", "Scroll Capture"],
                  color: "border-l-4 border-blue-500",
                },
                {
                  phase: "Phase 02",
                  title: "Component Assembly",
                  description: "Sequential building of UI elements with staggered animations",
                  steps: ["Element Stagger", "Timeline Sync", "Positional Animation"],
                  color: "border-l-4 border-purple-500",
                },
                {
                  phase: "Phase 03",
                  title: "Motion Engineering",
                  description: "Precision-timing of scroll-coupled movement and transitions",
                  steps: ["Velocity Mapping", "Ease Curves", "Scroll Scrubbing"],
                  color: "border-l-4 border-emerald-500",
                },
                {
                  phase: "Phase 04",
                  title: "Performance Optimization",
                  description: "Ensuring buttery smooth performance across all devices",
                  steps: ["GPU Acceleration", "Debounced Events", "Memory Management"],
                  color: "border-l-4 border-amber-500",
                },
              ].map((phase, index) => (
                <div 
                  key={index}
                  className={`construction-card bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 group ${phase.color}`}
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-8">
                    <div className="flex-1">
                      <div className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-mono text-cyan-300 mb-4">
                        {phase.phase}
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-4">{phase.title}</h3>
                      <p className="text-gray-300 text-lg">{phase.description}</p>
                    </div>
                    <div className="flex-1">
                      <div className="space-y-4">
                        {phase.steps.map((step, stepIndex) => (
                          <div key={stepIndex} className="flex items-center gap-4 p-4 bg-black/20 rounded-xl">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm">
                              {stepIndex + 1}
                            </div>
                            <span className="text-white font-medium">{step}</span>
                            <div className="ml-auto h-2 w-16 bg-gradient-to-r from-blue-500/30 to-transparent rounded-full group-hover:w-24 transition-all duration-500" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Construction Section 3: Showcase */}
      <section 
        ref={el => { infoSectionsRef.current[2] = el; }}
        className="min-h-screen relative bg-gradient-to-b from-gray-900 to-slate-950 overflow-hidden construction-scroll-section"
      >
        {/* Background decorative text - SHOWCASE */}
        <div className="bg-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 font-black text-[20vw] leading-none pointer-events-none select-none z-0">
          SHOWCASE
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="section-content max-w-6xl mx-auto">
            <div className="reveal-header mb-16">
              <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Engineering Marvels
                <div className="header-line h-1 w-48 mt-6 bg-gradient-to-r from-violet-500 to-purple-500 transform origin-left" />
              </h2>
              <p className="text-xl text-violet-100/70 max-w-3xl">
                Real-world applications of scroll-triggered construction mechanics.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="construction-card bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-sm rounded-3xl p-8 border border-cyan-500/20">
                  <div className="text-5xl mb-6">🏗️</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Architectural Websites</h3>
                  <p className="text-gray-300 mb-6">
                    Construction firms using scroll-based building animations to showcase projects.
                  </p>
                  <div className="flex items-center gap-2">
                    {["GSAP", "ScrollTrigger", "Three.js"].map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-black/30 rounded-full text-sm text-cyan-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="construction-card bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm rounded-3xl p-8 border border-purple-500/20">
                  <div className="text-5xl mb-6">🎬</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Cinematic Portfolios</h3>
                  <p className="text-gray-300 mb-6">
                    Designers creating movie-like scroll journeys through their work.
                  </p>
                  <div className="flex items-center gap-2">
                    {["Timeline", "Stagger", "Parallax"].map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-black/30 rounded-full text-sm text-purple-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="construction-card bg-gradient-to-br from-emerald-900/30 to-teal-900/30 backdrop-blur-sm rounded-3xl p-8 border border-emerald-500/20">
                  <div className="text-5xl mb-6">📊</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Data Visualization</h3>
                  <p className="text-gray-300 mb-6">
                    Interactive reports that build charts and graphs as you scroll.
                  </p>
                  <div className="flex items-center gap-2">
                    {["D3.js", "Scroll-linked", "Animated"].map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-black/30 rounded-full text-sm text-emerald-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="construction-card bg-gradient-to-br from-amber-900/30 to-orange-900/30 backdrop-blur-sm rounded-3xl p-8 border border-amber-500/20">
                  <div className="text-5xl mb-6">🎮</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Interactive Stories</h3>
                  <p className="text-gray-300 mb-6">
                    Narrative experiences where the story constructs around the reader.
                  </p>
                  <div className="flex items-center gap-2">
                    {["Narrative", "Interactive", "Sequential"].map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-black/30 rounded-full text-sm text-amber-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="min-h-screen relative flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 to-black overflow-hidden">
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="text-8xl mb-8 animate-pulse">✨</div>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 text-white">
            Construction Complete
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            You've witnessed the power of scroll-triggered construction. 
            Every section built itself around your journey. Ready to build something extraordinary?
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-2xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-4">
              <span className="text-lg">Start Your Build</span>
              <svg className="w-6 h-6 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19V5m0 14l-7-7m7 7l7-7" />
              </svg>
            </button>
            <button className="px-10 py-5 border-2 border-cyan-500/30 text-cyan-300 font-bold rounded-2xl hover:bg-cyan-500/10 transition-all duration-300">
              Explore Documentation
            </button>
          </div>

          <div className="mt-20 pt-12 border-t border-white/10">
            <p className="text-gray-400 text-sm font-mono">
              SCROLL-CONSTRUCTED WITH GSAP • PERFORMANCE OPTIMIZED • RESPONSIVE ARCHITECTURE
            </p>
          </div>
        </div>

        {/* Animated construction grid in background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:80px_80px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/5 via-transparent to-transparent" />
        </div>
      </section>

      <style jsx global>{`
        @keyframes slideUp {
          0% {
            transform: translateY(100%);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}