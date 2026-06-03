import heroImage from "../assets/hero.jpg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Fresh Bread Everyday</h1>

          <p>
            Handmade artisan breads baked with passion and tradition.
          </p>

          <Link to="/products">
                <button>Order Now</button>
            </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;