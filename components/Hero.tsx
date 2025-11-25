'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  const featuredToys = [
    {
      id: 1,
      name: 'Wonder Robot',
      category: 'AI Learning',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=1920&q=80',
      price: '$49'
    },
    {
      id: 2,
      name: 'Magic Castle',
      category: 'Interactive Play',
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1920&q=80',
      price: '$89'
    },
    {
      id: 3,
      name: 'Smart Blocks',
      category: 'Creative Building',
      image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=1920&q=80',
      price: '$39'
    }
  ]

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-800 overflow-hidden pt-20">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-violet-400/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2.5 mb-8">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="text-white/90 font-medium text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                AI-Powered Learning Toys
              </span>
            </div>

            {/* Headline */}
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Where Magic Meets
              <span className="block mt-2 bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text text-transparent">
                Learning
              </span>
            </h1>

            <p 
              className="text-xl md:text-2xl text-white/90 leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              Transform playtime into discovery with AI-powered toys that adapt to your child's imagination and spark endless creativity.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#contact"
                className="bg-white hover:bg-orange-50 text-violet-600 font-semibold rounded-2xl px-10 py-5 transition-all duration-300 shadow-2xl hover:shadow-orange-500/20 hover:scale-105"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                Get Started
              </Link>
              <Link
                href="#services"
                className="border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm font-semibold rounded-2xl px-10 py-5 transition-all duration-300"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                Learn More
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-8 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-3xl font-bold text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>50K+</div>
                <div className="text-white/70 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>Happy Families</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>100+</div>
                <div className="text-white/70 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>Smart Toys</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>4.9★</div>
                <div className="text-white/70 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>Parent Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content - Featured Toys Showcase */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {/* Large Featured Toy */}
              <div className="col-span-2 group">
                <div className="relative rounded-3xl overflow-hidden bg-white shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-80">
                    <Image
                      src={featuredToys[0].image}
                      alt={featuredToys[0].name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="inline-block bg-orange-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
                        {featuredToys[0].category}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
                        {featuredToys[0].name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
                          {featuredToys[0].price}
                        </span>
                        <Link
                          href="#contact"
                          className="bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-6 py-2.5 transition-all duration-300 text-sm"
                          style={{ fontFamily: 'Open Sans, sans-serif' }}
                        >
                          Learn More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Two Smaller Featured Toys */}
              {featuredToys.slice(1).map((toy) => (
                <div key={toy.id} className="group">
                  <div className="relative rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                    <div className="relative h-64">
                      <Image
                        src={toy.image}
                        alt={toy.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <div className="inline-block bg-violet-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                          {toy.category}
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Nunito, sans-serif' }}>
                          {toy.name}
                        </h3>
                        <span className="text-xl font-bold text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
                          {toy.price}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-6 -right-6 bg-orange-500 text-white rounded-2xl px-6 py-4 shadow-2xl rotate-6 hover:rotate-0 transition-transform duration-300">
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ fontFamily: 'Nunito, sans-serif' }}>NEW</div>
                <div className="text-xs font-medium" style={{ fontFamily: 'Open Sans, sans-serif' }}>Collection</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-24 fill-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  )
}
