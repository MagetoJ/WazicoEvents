import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah & James',
      event: 'Wedding',
      quote: 'Wazico Events transformed our wedding into a fairytale. The attention to detail was extraordinary, and their catering was absolutely divine.',
      rating: 5,
      image: '👰',
    },
    {
      name: 'Corporate Events Ltd',
      event: 'Corporate Gala',
      quote: 'Professional, reliable, and exceptionally creative. They managed our 300-person gala flawlessly. Highly recommended for any corporate event.',
      rating: 5,
      image: '🎯',
    },
    {
      name: 'The Murithi Family',
      event: 'Birthday Celebration',
      quote: 'Our daughter&apos;s birthday was unforgettable! The decorations were stunning, and the food had everyone asking for the recipes.',
      rating: 5,
      image: '🎂',
    },
    {
      name: 'Peter & Lisa',
      event: 'Intimate Wedding',
      quote: 'Every moment was perfect. From the first consultation to the final dance, Wazico Events made our special day truly magical.',
      rating: 5,
      image: '💍',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">What Clients Say</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 text-foreground text-balance">
            Stories from Our Clients
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-card rounded-xl border border-border/50 hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-2xl font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60 mt-1">{testimonial.event}</p>
                </div>
                <span className="text-4xl">{testimonial.image}</span>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/70 italic leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
