'use client';

import React from 'react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-violet-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Pre-Order MagicPlay AI
          </h2>
          <p className="text-lg leading-relaxed text-slate-600">
            Be among the first to bring the magic of AI-powered play to your child. 
            Limited pre-order spots available at a special launch price.
          </p>
        </div>

        {/* Single Centered Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="rounded-3xl bg-white shadow-lg border border-stone-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
            {/* Badge */}
            <div className="inline-block bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6">
              Early Bird Special
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">$29</span>
                <span className="text-xl text-slate-500 line-through">$49</span>
              </div>
              <p className="text-slate-600 mt-2">One-time pre-order price</p>
            </div>

            {/* Features */}
            <ul className="space-y-4 mb-8">
              {[
                'AI-powered interactive storytelling',
                'Personalized learning adventures',
                'Safe, child-friendly content',
                'Voice-activated play modes',
                'Educational games & activities',
                'Parent dashboard & controls',
                'Free lifetime updates',
                'Priority customer support'
              ].map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-50 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-4 h-4 text-violet-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-slate-600 leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Pre-Order Now - $29
            </button>

            {/* Trust Indicators */}
            <div className="mt-6 pt-6 border-t border-stone-100">
              <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Ships Q2 2024</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <p className="text-center text-sm text-slate-500 mt-8">
            🎁 Limited to first 500 pre-orders • Money-back guarantee if not satisfied
          </p>
        </div>
      </div>
    </section>
  );
}
