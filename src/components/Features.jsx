function Features() {
  const features = [
    "Fresh Ingredients",
    "Daily Baking",
    "Traditional Recipes",
    "Fast Delivery",
    "Organic Flour"
  ];

  return (
    <section className="features">
      <h2>Why Choose Us?</h2>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <h3>{feature}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;