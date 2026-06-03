

function ProductCard({ name, price, image, description }) {
  return (
    <div className="product-card">
      <img
        src={image}
        alt={name}
        className="product-image"
      />

      <h3>{name}</h3>
      <p className="product-description">{description}</p>
      <p>{price}</p>
      
      
    </div>
  );
}

export default ProductCard;