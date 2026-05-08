import { MessageSquare, Palette, Hammer, Sparkles } from 'lucide-react';

export function ProcessTimeline() {
  const steps = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Consultation',
      description: 'We meet to understand your vision, budget, and preferences for your event.',
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Design & Planning',
      description: 'Our team creates custom designs and menus tailored to your event concept.',
    },
    {
      icon: <Hammer className="w-8 h-8" />,
      title: 'Setup & Preparation',
      description: 'Professional installation and preparation of all decorations and catering.',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'The Big Day',
      description: 'On-site coordination ensuring flawless execution of every detail.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Process</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 text-foreground text-balance">
            From Vision to Reality
          </h2>
          <p className="text-foreground/60 mt-6 max-w-2xl mx-auto text-lg">
            A seamless journey from your initial idea to the perfect event execution.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Card */}
              <div className="bg-card p-8 rounded-xl border border-border/50 h-full">
                {/* Icon */}
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center text-primary mb-6">
                  {step.icon}
                </div>

                {/* Step Number */}
                <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{step.description}</p>
              </div>

              {/* Connector Line (hidden on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/3 -right-4 w-8 h-0.5 bg-border/50" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
