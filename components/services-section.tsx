import { Sparkles, UtensilsCrossed, ClipboardList } from 'lucide-react';
import Link from 'next/link';

export function ServicesSection() {
  const services = [
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Bespoke Decorations',
      description: 'Floral arrangements, lighting design, themed styling, and seating plans tailored to your vision.',
      highlights: ['Floral Arrangements', 'Lighting Design', 'Themed Styling', 'Custom Installations'],
    },
    {
      icon: <UtensilsCrossed className="w-12 h-12" />,
      title: 'Gourmet Catering',
      description: 'Customized menus with buffet services and plated dinners for every dietary preference.',
      highlights: ['Buffet Services', 'Plated Dinners', 'Menu Customization', 'Dietary Accommodations'],
    },
    {
      icon: <ClipboardList className="w-12 h-12" />,
      title: 'Event Coordination',
      description: 'Complete on-site management ensuring seamless execution of your event.',
      highlights: ['Setup & Coordination', 'Timeline Management', 'Vendor Liaison', 'Day-of Support'],
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">What We Offer</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 text-foreground text-balance">
            Services Designed for Your Event
          </h2>
          <p className="text-foreground/60 mt-6 max-w-2xl mx-auto text-lg">
            We provide comprehensive event services that cover every detail, from initial design to final execution.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border border-border/50 bg-card hover:shadow-xl transition-shadow hover:border-border"
            >
              <div className="text-primary mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-foreground/60 mb-6">{service.description}</p>

              <ul className="space-y-2">
                {service.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-foreground/70">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
          >
            Explore All Services
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
