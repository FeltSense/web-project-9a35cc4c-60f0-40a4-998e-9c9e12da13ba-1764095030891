'use client';

import { useState } from 'react';
import { Sparkles, Send, CheckCircle, AlertCircle, Mail, User, Phone, MessageSquare } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const formObject: any = {};
    formData.forEach((value, key) => { formObject[key] = value; });
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: '9a35cc4c-60f0-40a4-998e-9c9e12da13ba',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
    } catch (error) { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-to-br from-violet-50 via-purple-50 to-orange-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-violet-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-600 px-5 py-2 rounded-full font-semibold text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Let's Create Magic Together</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            Get in Touch with <span className="text-violet-600">MagicPlay AI</span>
          </h2>
          <p className="text-lg md:text-xl font-normal leading-relaxed text-slate-600">
            Have questions about our AI-powered toys? We'd love to hear from you and help bring more magic to your child's playtime.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left Side - Info Cards */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl bg-white shadow-lg border border-stone-100 p-8 hover:shadow-2xl transition-all duration-500">
              <div className="w-14 h-14 bg-violet-50 rounded-2xl flex items-center justify-center mb-5">
                <Mail className="w-7 h-7 text-violet-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-3">Email Us</h3>
              <p className="font-normal leading-relaxed text-slate-600 mb-4">
                Drop us a line anytime and we'll respond within 24 hours.
              </p>
              <a href="mailto:hello@magicplayai.com" className="text-violet-600 font-semibold hover:text-violet-700 transition-colors duration-300">
                hello@magicplayai.com
              </a>
            </div>

            <div className="rounded-3xl bg-white shadow-lg border border-stone-100 p-8 hover:shadow-2xl transition-all duration-500">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-5">
                <Phone className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-3">Call Us</h3>
              <p className="font-normal leading-relaxed text-slate-600 mb-4">
                Speak with our friendly team Monday to Friday, 9am-6pm EST.
              </p>
              <a href="tel:+18005551234" className="text-violet-600 font-semibold hover:text-violet-700 transition-colors duration-300">
                +1 (800) 555-1234
              </a>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-800 shadow-lg p-8 text-white">
              <Sparkles className="w-12 h-12 mb-5 text-orange-500" />
              <h3 className="text-xl md:text-2xl font-semibold mb-3">Join the Magic</h3>
              <p className="font-normal leading-relaxed text-violet-100">
                Subscribe to our newsletter for exclusive updates, parenting tips, and early access to new AI toy releases.
              </p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white shadow-2xl border border-stone-100 p-8 md:p-12">
              {status === 'success' ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-lg font-normal leading-relaxed text-slate-600 mb-8">
                    Thank you for reaching out! Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-2xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                        Your Name *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <User className="w-5 h-5 text-slate-400" />
                        </div>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="John Doe"
                          className="w-full rounded-xl border-2 border-stone-200 focus:border-violet-500 focus:ring-violet-500 py-4 pl-12 pr-5 text-slate-900 placeholder:text-slate-400 transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Mail className="w-5 h-5 text-slate-400" />
                        </div>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          placeholder="john@example.com"
                          className="w-full rounded-xl border-2 border-stone-200 focus:border-violet-500 focus:ring-violet-500 py-4 pl-12 pr-5 text-slate-900 placeholder:text-slate-400 transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Phone className="w-5 h-5 text-slate-400" />
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="+1 (555) 123-4567"
                        className="w-full rounded-xl border-2 border-stone-200 focus:border-violet-500 focus:ring-violet-500 py-4 pl-12 pr-5 text-slate-900 placeholder:text-slate-400 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
                      Your Message *
                    </label>
                    <div className="relative">
                      <div className="absolute top-4 left-4 pointer-events-none">
                        <MessageSquare className="w-5 h-5 text-slate-400" />
                      </div>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        placeholder="Tell us about your questions or how we can help bring magic to your child's playtime..."
                        className="w-full rounded-xl border-2 border-stone-200 focus:border-violet-500 focus:ring-violet-500 py-4 pl-12 pr-5 text-slate-900 placeholder:text-slate-400 transition-all duration-300 resize-none"
                      ></textarea>
                    </div>
                  </div>

                  {/* Error Message */}
                  {status === 'error' && (
                    <div className="flex items-center gap-3 bg-red-50 border-2 border-red-200 rounded-xl p-4">
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                      <p className="text-sm font-medium text-red-800">
                        Oops! Something went wrong. Please try again or email us directly.
                      </p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-2xl px-8 py-5 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>

                  <p className="text-sm text-slate-500 text-center">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-slate-600">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="font-medium">Trusted by over 50,000 families worldwide</span>
          </div>
        </div>
      </div>
    </section>
  );
}
