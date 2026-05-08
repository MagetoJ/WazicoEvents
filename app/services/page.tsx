import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Sparkles, UtensilsCrossed, ClipboardList, Lightbulb, Trophy, Users } from 'lucide-react';

export default function ServicesPage() {
  const mainServices = [
    {
      icon: <Sparkles className="w-16 h-16" />,
      title: 'Bespoke Decorations',
      description: 'Transform any space into a magical venue with our custom decoration services.',
      features: [
        'Floral arrangements and installations',
        'Custom lighting design and setup',
        'Themed styling and decor planning',
        'Table settings and centerpieces',
        'Backdrop and stage design',
        'Specialized equipment and rentals',
      ],
    },
    {
      icon: <UtensilsCrossed className="w-16 h-16" />,
      title: 'Gourmet Catering',
      description: 'Delight your guests with exquisite cuisine tailored to your event.',
      features: [
        'Customized menu design',
        'Buffet and plated service options',
        'Dietary accommodation (vegetarian, vegan, allergies)',
        'Professional service staff',
        'Premium tableware and linens',
        'Beverage and bar services',
      ],
    },
    {
      icon: <ClipboardList className="w-16 h-16" />,
      title: 'Event Coordination',
      description: 'Seamless management from concept to execution of your event.',
      features: [
        'Full event planning and consultation',
        'Vendor coordination and management',
        'Timeline and logistics planning',
        'On-site setup and coordination',
        'Day-of event management',
        'Guest experience management',
      ],
    },
  ];

  const additionalServices = [
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: 'Custom Concepts',
      description: 'Unique and creative event concepts tailored to your vision and budget.',
    },
    {
      icon: <Trophy className="w-12 h-12" />,
      title: 'Premium Packages',
      description: 'All-inclusive packages designed for different event scales and types.',
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Team Services',
      description: 'Professional staff including coordinators, chefs, and service personnel.',
    },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}

        <section className="bg-linear-to-br from-background via-secondary/5 to-background py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Services</span>
              <h1 className="text-5xl md:text-6xl font-serif font-bold mt-4 text-foreground text-balance">
                Complete Event Solutions
              </h1>
              <p className="text-lg text-foreground/60 mt-6 max-w-2xl mx-auto">
                From intimate gatherings to grand celebrations, we provide comprehensive event services that bring your vision to life.
              </p>
            </div>
          </div>
        </section>

        {/* Main Services */}
        <section className="py-20 md:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {mainServices.map((service, index) => (
                <div
                  key={index}
                  className={`grid md:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'md:grid-flow-dense' : ''
                  }`}
                >
                  {/* Icon */}
                  <div className={`flex ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                    <div className="text-primary bg-primary/10 p-8 rounded-2xl">
                      {service.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-foreground/60 mb-6">{service.description}</p>

                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-primary mt-1">✓</span>
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-20 md:py-28 bg-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
                Additional Services
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {additionalServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-card p-8 rounded-xl border border-border/50 hover:shadow-lg transition-shadow"
                >
                  <div className="text-primary mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-foreground/60">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground text-balance mb-6">
              Ready to Plan Your Event?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss how we can make your event unforgettable.
            </p>
            <a
              href="https://wa.me/254725903290?text=Hi%2C%20I%27m%20interested%20in%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-lg hover:opacity-90 transition-opacity font-semibold text-lg"
            >
              Contact Us Now
              <span>→</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
