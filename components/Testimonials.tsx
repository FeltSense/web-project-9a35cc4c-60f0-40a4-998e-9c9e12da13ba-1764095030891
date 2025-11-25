'use client'

import Image from 'next/image'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Mother of Two",
      avatar: "https://i.pravatar.cc/150?img=47",
      content: "MagicPlay AI has transformed playtime in our home! My kids are creating their own toy stories with the AI companion. It's like having a creative playmate that never runs out of imagination.",
      rating: 5
    },
    {
      name: "David Chen",
      role: "Father & Educator",
      avatar: "https://i.pravatar.cc/150?img=12",
      content: "As an educator, I'm impressed by how MagicPlay AI encourages problem-solving and storytelling. My daughter's creativity has blossomed, and she's learning while having the time of her life!",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Parent of Three",
      avatar: "https://i.pravatar.cc/150?img=32",
      content: "Best toy investment we've made! The AI adapts to each child's age and interests. Safe, engaging, and educational. My kids ask to play with it every single day!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-violet-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Loved by Families Everywhere
          </h2>
          <p className="text-lg leading-relaxed text-slate-600">
            See what parents are saying about MagicPlay AI
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-3xl bg-white shadow-lg border border-stone-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-orange-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <p className="font-normal leading-relaxed text-slate-600 mb-8">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-violet-600">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
