import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Heart, Lightbulb, Target, Award } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Passion',
      description: 'We pour our hearts into every event, treating each one as special as our own celebrations.',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Precision',
      description: 'Meticulous attention to detail ensures flawless execution of your vision.',
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Creativity',
      description: 'Innovative designs and unique concepts that make your event unforgettable.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description: 'Consistently delivering premium quality across all aspects of our services.',
    },
  ];

  const team = [
    { name: 'Grace Mwangi', role: 'Founder & Creative Director', years: '10+ years' },
    { name: 'David Kipchoge', role: 'Head Chef', years: '8+ years' },
    { name: 'Sarah Njeri', role: 'Event Coordinator', years: '6+ years' },
    { name: 'James Ochieng', role: 'Decoration Specialist', years: '7+ years' },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-linear-to-br from-background via-secondary/5 to-background py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Story</span>
              <h1 className="text-5xl md:text-6xl font-serif font-bold mt-4 text-foreground text-balance">
                About Wazico Events
              </h1>
              <p className="text-lg text-foreground/60 mt-6 max-w-2xl mx-auto">
                Creating unforgettable moments for over a decade through exceptional service and attention to detail.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Our Journey</h2>
                <p className="text-lg text-foreground/70 leading-relaxed mb-4">
                  Wazico Events was founded on a simple belief: every event should be extraordinary. What started as a small decoration service has grown into a full-service event company renowned for excellence across Kenya.
                </p>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  Over the past decade, we have had the privilege of being part of countless celebrations—from intimate gatherings to grand galas. Each event has taught us something new and strengthened our commitment to delivering exceptional experiences.
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Our Mission</h2>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  To transform ordinary spaces into extraordinary venues through innovative design, impeccable service, and culinary artistry. We believe that every moment deserves to be celebrated beautifully.
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Our Vision</h2>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  To be Kenya&apos;s most trusted and innovative event service provider, known for creating magical moments that people cherish for a lifetime.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 md:py-28 bg-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
                Our Core Values
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card p-8 rounded-xl border border-border/50 hover:shadow-lg transition-shadow"
                >
                  <div className="text-primary mb-4">{value.icon}</div>
                  <h3 className="text-2xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-foreground/60">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
                Meet Our Team
              </h2>
              <p className="text-foreground/60 mt-6 max-w-2xl mx-auto text-lg">
                Talented professionals dedicated to making your event perfect.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-linear-to-br from-primary/5 to-secondary/5 p-8 rounded-xl border border-border/50"
                >
                  <div className="w-16 h-16 bg-primary/20 rounded-full mb-4 flex items-center justify-center text-3xl">
                    👤
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-1">{member.role}</p>
                  <p className="text-foreground/60">{member.years}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground text-balance mb-6">
              Let&apos;s Create Magic Together
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Connect with us to start planning your unforgettable event.
            </p>
            <a
              href="https://wa.me/254725903290?text=Hi%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-lg hover:opacity-90 transition-opacity font-semibold text-lg"
            >
              Get In Touch
              <span>→</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
