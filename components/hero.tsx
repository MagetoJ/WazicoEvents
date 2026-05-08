import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative bg-linear-to-br from-background via-secondary/5 to-background py-20 md:py-32 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full -ml-48 -mb-48 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">
                Premium Event Services
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-serif font-bold text-balance leading-tight text-foreground">
              Creating Unforgettable Moments
            </h1>

            <p className="text-lg text-foreground/70 max-w-md leading-relaxed">
              Through exquisite decoration and gourmet catering, we transform your vision into reality. Every detail crafted with precision and passion.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition-opacity font-semibold text-center"
              >
                View Our Gallery
                <ArrowRight size={20} />
              </Link>

              <a
                href="https://wa.me/254725903290?text=Hi%2C%20I%27m%20interested%20in%20your%20decoration%20and%20catering%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/5 transition-colors font-semibold text-center"
              >
                Get a Quote
              </a>
            </div>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden bg-linear-to-br from-secondary via-primary/10 to-background border border-border/50 shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <p className="text-foreground/50 font-serif text-2xl">Elegant Events</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-20 pt-12 border-t border-border/50">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">500+</p>
            <p className="text-foreground/60 text-sm mt-1">Events Hosted</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">4.9★</p>
            <p className="text-foreground/60 text-sm mt-1">Client Rating</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">10+</p>
            <p className="text-foreground/60 text-sm mt-1">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}
