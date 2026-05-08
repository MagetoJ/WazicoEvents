'use client';

import { useState } from 'react';
import { Download, Copy, Check } from 'lucide-react';

export function MenuBuilder() {
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const menuItems = {
    appetizers: [
      'Shrimp Tempura',
      'Spring Rolls',
      'Bruschetta Trio',
      'Chicken Satay',
    ],
    mains: [
      '12-Hour Slow-Roasted Herb Chicken',
      'Pan-Seared Salmon',
      'Grilled Ribeye Steak',
      'Vegetarian Wellington',
    ],
    desserts: [
      'Chocolate Lava Cake',
      'Tiramisu',
      'Fruit Tart',
      'Macarons Selection',
    ],
  };

  const toggleDish = (dish: string) => {
    setSelectedDishes(prev =>
      prev.includes(dish)
        ? prev.filter(d => d !== dish)
        : [...prev, dish]
    );
  };

  const handleCopy = () => {
    const message = `Hi, I'm interested in these menu items:\n\n${selectedDishes.join('\n')}\n\nPlease send me a quote.`;
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Customization</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 text-foreground text-balance">
            Build Your Perfect Menu
          </h2>
          <p className="text-foreground/60 mt-6 max-w-2xl mx-auto text-lg">
            Select the dishes you love and send us your preferences. We&apos;ll create a custom quote for you.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {Object.entries(menuItems).map(([category, items]) => (
            <div key={category} className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground capitalize mb-6 pb-3 border-b-2 border-primary">
                {category}
              </h3>

              <div className="space-y-3">
                {items.map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 p-4 rounded-lg border border-border/50 cursor-pointer hover:bg-card/50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedDishes.includes(item)}
                      onChange={() => toggleDish(item)}
                      className="w-5 h-5 rounded cursor-pointer accent-primary"
                    />
                    <span className="text-foreground font-medium">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Items Summary */}
        {selectedDishes.length > 0 && (
          <div className="bg-secondary/10 rounded-xl p-8 border border-border/50 mb-8">
            <h3 className="font-semibold text-foreground mb-4">Your Selection ({selectedDishes.length} items)</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedDishes.map((dish) => (
                <div
                  key={dish}
                  className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2"
                >
                  {dish}
                  <button
                    onClick={() => toggleDish(dish)}
                    className="hover:opacity-70 transition-opacity"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity font-semibold"
              >
                {copied ? (
                  <>
                    <Check size={20} />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={20} />
                    Copy to Share
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/254725903290?text=Hi%2C%20I%27m%20interested%20in%20these%20menu%20items%3A%20${encodeURIComponent(selectedDishes.join(', '))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary/5 transition-colors font-semibold"
              >
                <Download size={20} />
                Get Quote on WhatsApp
              </a>
            </div>
          </div>
        )}

        {selectedDishes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-foreground/60 text-lg">Select items above to build your custom menu</p>
          </div>
        )}
      </div>
    </section>
  );
}
