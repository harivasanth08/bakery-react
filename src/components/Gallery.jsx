import bread1 from "../assets/products/bread1.jpg";
import bread2 from "../assets/products/bread2.jpg";
import bread3 from "../assets/products/bread3.jpg";

function Gallery() {
  const galleryImages = [
    bread1,
    bread2,
    bread3,
    bread1,
    bread2,
    bread3,
  ];

  return (
    <section className="gallery">
      <div className="gallery-header">
            <h2>From Our Oven</h2>

            <p>
                Freshly baked breads and pastries crafted with care every day.
            </p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Gallery ${index + 1}`}
            className="gallery-image"
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;