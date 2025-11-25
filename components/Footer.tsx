import React from 'react';
import { Sparkles, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Heart } from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    {
      title: "Products",
      links: [
        { name: "AI Toy Designer", href: "#services" },
        { name: "Smart Playsets", href: "#services" },
        { name: "Interactive Games", href: "#services" },
        { name: "View All", href: "#services" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#about" },
        { name: "Our Story", href: "#about" },
        { name: "Testimonials", href: "#testimonials" },
        { name: "Contact", href: "#contact" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "#contact" },
        { name: "Safety Guide", href: "#contact" },
        { name: "Pricing", href: "#pricing" },
        { name: "FAQ", href: "#contact" }
      ]
    }
  ];

  const contactInfo = [
    { icon: Phone, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
    { icon: Mail, text: "hello@magicplayai.com", href: "mailto:hello@magicplayai.com" },
    { icon: MapPin, text: "123 Innovation Lane, San Francisco, CA 94107", href: "#contact" }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#contact", label: "Facebook" },
    { icon: Twitter, href: "#contact", label: "Twitter" },
    { icon: Instagram, href: "#contact", label: "Instagram" },
    { icon: Youtube, href: "#contact", label: "Youtube" }
  ];

  return (
    <footer className="bg-slate-950 text-white relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-orange-500/10 pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand Section - Takes up more space */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'Nunito, sans-serif' }}>
                MagicPlay AI
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 text-lg max-w-md" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Transforming imagination into reality with AI-powered toys that inspire creativity, learning, and endless joy for children everywhere.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-start gap-3 text-slate-400 hover:text-violet-400 transition-colors duration-300 group"
                >
                  <item.icon className="w-5 h-5 text-violet-500 mt-0.5 group-hover:text-orange-500 transition-colors duration-300" />
                  <span className="text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>{item.text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
            {footerLinks.map((section, index) => (
              <div key={index}>
                <h3 className="text-white font-bold text-lg mb-5 tracking-tight" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-violet-400 transition-colors duration-300 text-sm inline-block hover:translate-x-1 transform transition-transform"
                        style={{ fontFamily: 'Open Sans, sans-serif' }}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-slate-800 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2 tracking-tight" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Stay Updated with Magic
              </h3>
              <p className="text-slate-400 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Get the latest toy innovations and special offers delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-5 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all duration-300"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              />
              <button className="bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-6 py-3 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-slate-400 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              <span>© 2024 MagicPlay AI. Made with</span>
              <Heart className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span>for children everywhere.</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-slate-900 hover:bg-violet-600 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-slate-500">
            <a href="#contact" className="hover:text-violet-400 transition-colors duration-300" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Privacy Policy
            </a>
            <span className="text-slate-700">•</span>
            <a href="#contact" className="hover:text-violet-400 transition-colors duration-300" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Terms of Service
            </a>
            <span className="text-slate-700">•</span>
            <a href="#contact" className="hover:text-violet-400 transition-colors duration-300" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Cookie Policy
            </a>
            <span className="text-slate-700">•</span>
            <a href="#contact" className="hover:text-violet-400 transition-colors duration-300" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Child Safety
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
