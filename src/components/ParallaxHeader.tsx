'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxHeader() {
  const headerRef = useRef<HTMLDivElement>(null);
  const layer1 = useRef<HTMLDivElement>(null);
  const layer2 = useRef<HTMLDivElement>(null);
  const layer3 = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Parallax effect for layers
    gsap.to(layer1.current, {
      scrollTrigger: {
        trigger: headerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        markers: false,
      },
      y: 100,
      ease: 'none',
    });

    gsap.to(layer2.current, {
      scrollTrigger: {
        trigger: headerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      y: 50,
      ease: 'none',
    });

    gsap.to(layer3.current, {
      scrollTrigger: {
        trigger: headerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      y: 25,
      ease: 'none',
    });

    // Text animations
    gsap.from(titleRef.current, {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power2.out',
    });

    gsap.from(subtitleRef.current, {
      opacity: 0,
      y: 30,
      duration: 1,
      delay: 0.2,
      ease: 'power2.out',
    });

    // Fade out on scroll
    gsap.to(titleRef.current, {
      scrollTrigger: {
        trigger: headerRef.current,
        start: 'top top',
        end: '60% top',
        scrub: true,
      },
      opacity: 0,
      y: -20,
      ease: 'none',
    });

    gsap.to(subtitleRef.current, {
      scrollTrigger: {
        trigger: headerRef.current,
        start: 'top top',
        end: '60% top',
        scrub: true,
      },
      opacity: 0,
      y: -20,
      ease: 'none',
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={headerRef}
      className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-slate-900 via-blue-900 to-slate-950"
    >
      {/* Background layers with parallax effect */}
      <div
        ref={layer1}
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
        }}
      />

      <div
        ref={layer2}
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)',
        }}
      />

      <div
        ref={layer3}
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(15, 23, 42, 0.5) 0%, transparent 30%),
            linear-gradient(-135deg, rgba(15, 23, 42, 0.5) 70%, transparent 100%)
          `,
        }}
      />

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-10 blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 opacity-10 blur-3xl animate-pulse" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 max-w-4xl">
          <h1
            ref={titleRef}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent tracking-tight"
          >
            Parallax Header
          </h1>

          <h2
            ref={subtitleRef}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white"
          >
            React Studio
          </h2>

          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Experience smooth, immersive parallax scrolling with GSAP and modern React techniques
          </p>

          {/* CTA Button */}
          <div className="pt-8">
            <button className="px-8 py-3 sm:px-10 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Explore Now
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <svg
            className="w-6 h-6 text-cyan-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
