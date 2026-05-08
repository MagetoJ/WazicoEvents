'use client';

import { useState } from 'react';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'weddings', 'corporate', 'private'];

  const galleryItems = [
    { id: 1, category: 'weddings', title: 'Elegant Wedding Reception', emoji: '💒' },
    { id: 2, category: 'corporate', title: 'Corporate Gala Evening', emoji: '🎯' },
    { id: 3, category: 'private', title: 'Birthday Celebration', emoji: '🎂' },
    { id: 4, category: 'weddings', title: 'Garden Wedding Setup', emoji: '🌸' },
    { id: 5, category: 'corporate', title: 'Conference Dinner', emoji: '📊' },
    { id: 6, category: 'private', title: 'Family Reunion', emoji: '👨‍👩‍👧‍👦' },
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section className="py-20 md:py-28 bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 text-foreground text-balance">
            Featured Events
          </h2>
        </div>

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
        <div className="grid md:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative h-80 bg-linear-to-br from-primary/20 via-secondary/10 to-background rounded-xl overflow-hidden border border-border/50 hover:border-primary transition-all duration-300 cursor-pointer shadow-md hover:shadow-xl"
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300 flex items-center justify-center">
                <div className="text-6xl transform group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </div>
              </div>

              {/* Info on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                  <p className="text-white/80 text-sm capitalize mt-1">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <a
            href="/gallery"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition-opacity font-semibold"
          >
            View All Events
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
