'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'weddings', 'corporate', 'private'];

  const galleryItems = [
    { id: 1, category: 'weddings', title: 'Elegant Wedding Reception', emoji: '💒', description: 'Classic elegance with floral arrangements and ambient lighting' },
    { id: 2, category: 'corporate', title: 'Corporate Gala Evening', emoji: '🎯', description: 'Professional setup for 500+ guests with premium catering' },
    { id: 3, category: 'private', title: 'Birthday Celebration', emoji: '🎂', description: 'Fun and colorful setup with custom decorations' },
    { id: 4, category: 'weddings', title: 'Garden Wedding Setup', emoji: '🌸', description: 'Romantic outdoor setting with botanical arrangements' },
    { id: 5, category: 'corporate', title: 'Conference Dinner', emoji: '📊', description: 'Modern minimalist design for business events' },
    { id: 6, category: 'private', title: 'Family Reunion', emoji: '👨‍👩‍👧‍👦', description: 'Warm gathering setup for extended families' },
    { id: 7, category: 'weddings', title: 'Luxury Wedding Venue', emoji: '💎', description: 'Premium decoration with crystal chandeliers' },
    { id: 8, category: 'corporate', title: 'Product Launch', emoji: '🚀', description: 'Contemporary setup showcasing brand identity' },
    { id: 9, category: 'private', title: 'Engagement Party', emoji: '💍', description: 'Intimate celebration with personalized touches' },
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-secondary/5 to-background py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Work</span>
              <h1 className="text-5xl md:text-6xl font-serif font-bold mt-4 text-foreground text-balance">
                Gallery of Excellence
              </h1>
              <p className="text-lg text-foreground/60 mt-6 max-w-2xl mx-auto">
                Explore our portfolio of beautifully executed events across different categories and occasions.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    activeCategory === category
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'bg-card text-foreground border border-border hover:border-primary'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid md:grid-cols-3 gap-6 auto-rows-[300px]">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative bg-gradient-to-br from-primary/20 via-secondary/10 to-background rounded-xl overflow-hidden border border-border/50 hover:border-primary transition-all duration-300 cursor-pointer shadow-md hover:shadow-xl flex items-center justify-center"
                >
                  {/* Emoji */}
                  <div className="text-6xl transform group-hover:scale-110 transition-transform duration-300 absolute z-10">
                    {item.emoji}
                  </div>

                  {/* Info on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-end p-6">
                    <h3 className="text-white font-semibold text-lg text-right">{item.title}</h3>
                    <p className="text-white/90 text-sm capitalize mt-2 text-right">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <p className="text-foreground/60 text-lg">No events found in this category</p>
              </div>
            )}
          </div>
        </section>

        {/* Featured Stats */}
        <section className="py-20 md:py-28 bg-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">500+</p>
                <p className="text-foreground/60">Events Hosted</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">100+</p>
                <p className="text-foreground/60">Happy Couples</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">50K+</p>
                <p className="text-foreground/60">Guests Served</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">4.9★</p>
                <p className="text-foreground/60">Average Rating</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
