'use client'

import { Sparkles, Wand2, Palette, Rocket } from 'lucide-react';
import { useState } from 'react';

export default function Services() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      icon: Sparkles,
      title: "AI-Powered Toy Design",
      description: "Transform children's drawings and ideas into custom toy designs using advanced AI technology that brings imagination to life.",
      color: "violet"
    },
    {
      icon: Wand2,
      title: "Personalized Playmates",
      description: "Create unique, one-of-a-kind toys tailored to your child's preferences, personality, and favorite characters.",
      color: "orange"
    },
    {
      icon: Palette,
      title: "Interactive Customization",
      description: "Let kids choose colors, features, and accessories through our magical interface designed for young creators.",
      color: "violet"
    },
    {
      icon: Rocket,
      title: "Fast Production & Delivery",
      description: "From concept to doorstep in days. Watch your child's imagination become reality with our streamlined process.",
      color: "orange"
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
            Where Imagination Meets Innovation
          </h2>
          <p className="text-lg leading-relaxed text-slate-600">
            MagicPlay AI combines cutting-edge artificial intelligence with the boundless creativity of childhood to create truly magical toys.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredCard === index;
            
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative rounded-3xl bg-white shadow-lg border border-stone-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-500"
              >
                {/* Icon Container */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-500 ${
                  service.color === 'violet' ? 'bg-violet-50' : 'bg-orange-50'
                } ${isHovered ? 'scale-110 rotate-6' : ''}`}>
                  <Icon className={`w-8 h-8 transition-colors duration-500 ${
                    service.color === 'violet' 
                      ? isHovered ? 'text-violet-700' : 'text-violet-600'
                      : isHovered ? 'text-orange-600' : 'text-orange-500'
                  }`} />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* CTA Link */}
                <a 
                  href="#contact"
                  className={`inline-flex items-center font-semibold transition-all duration-300 ${
                    service.color === 'violet'
                      ? 'text-violet-600 hover:text-violet-700'
                      : 'text-orange-500 hover:text-orange-600'
                  }`}
                >
                  Get Started
                  <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>

                {/* Decorative gradient on hover */}
                <div className={`absolute inset-0 rounded-3xl transition-opacity duration-500 pointer-events-none ${
                  isHovered ? 'opacity-5' : 'opacity-0'
                } ${
                  service.color === 'violet' ? 'bg-gradient-to-br from-violet-600 to-purple-700' : 'bg-gradient-to-br from-orange-500 to-orange-600'
                }`} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a 
            href="#pricing"
            className="inline-block bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-2xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View Pricing Plans
          </a>
        </div>
      </div>
    </section>
  );
}
