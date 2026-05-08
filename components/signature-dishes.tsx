export function SignatureDishes() {
  const dishes = [
    {
      name: '12-Hour Slow-Roasted Herb Chicken',
      description: 'Tender, succulent chicken infused with rosemary, thyme, and garlic. A signature dish that never fails to impress.',
      flavor: 'Rich & Aromatic',
      emoji: '🍗',
    },
    {
      name: 'Pan-Seared Salmon with Lemon Butter',
      description: 'Perfectly seared salmon fillet with a delicate lemon butter sauce and fresh seasonal vegetables.',
      flavor: 'Elegant & Fresh',
      emoji: '🐟',
    },
    {
      name: 'Grilled Ribeye Steak',
      description: 'Premium cut steak grilled to perfection, served with truffle mashed potatoes and seasonal greens.',
      flavor: 'Bold & Savory',
      emoji: '🥩',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Culinary Excellence</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 text-foreground text-balance">
            Our Signature Dishes
          </h2>
          <p className="text-foreground/60 mt-6 max-w-2xl mx-auto text-lg">
            Expertly crafted dishes that showcase our culinary mastery and commitment to quality.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <div
              key={index}
              className="bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-xl transition-shadow hover:border-primary group"
            >
              {/* Emoji Header */}
              <div className="h-40 bg-linear-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-300">
                {dish.emoji}
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-3">{dish.name}</h3>
                
                <p className="text-foreground/60 mb-6 leading-relaxed">{dish.description}</p>
                
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-primary font-medium text-sm">{dish.flavor}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-primary/5 rounded-xl p-8 border border-border/50 text-center">
          <p className="text-foreground/70 text-lg">
            All dishes can be customized to accommodate dietary requirements and preferences.
          </p>
          <p className="text-primary font-semibold mt-3">
            Ask us about our complete menu and seasonal specials
          </p>
        </div>
      </div>
    </section>
  );
}
