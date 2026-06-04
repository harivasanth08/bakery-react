import ProductCard from "./ProductCard";

import bread1 from "../assets/products/bread1.jpg";
import bread2 from "../assets/products/bread2.jpg";
import bread3 from "../assets/products/bread3.jpg";
import cake from "../assets/products/cake.jpg";

function Products() {
  const products = [
  {
    id: 1,
    name: "Sourdough Bread",
    price: "$8",
    image: bread1,
    description: "Crispy crust with a soft and flavorful interior."
  },
  {
    id: 2,
    name: "Croissant",
    price: "$4",
    image: bread2,
    description: "Buttery, flaky, and freshly baked every morning."
  },
  {
    id: 3,
    name: "Bagel",
    price: "$3",
    image: bread3,
    description: "Perfectly chewy and handcrafted daily."
  },
  
  {
  id: 4,
  name: "Chocolate Cake",
  price: "$12",
  image: cake,
  description: "Rich chocolate flavor and soft texture."
  }

];

  return (
    <section className="products">
      <h2>Our Products</h2>

      <div className="products-grid">
        {products.map((product) => (
  <ProductCard
  key={product.id}
  name={product.name}
  price={product.price}
  image={product.image}
  description={product.description}
/>
))}
      </div>
    </section>
  );
}

export default Products;