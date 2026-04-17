export default function ProductCard({ product }) {
  return (
    <div className="card">
      
      {/* Image Section */}
      <div className="img-box">
        <img src={product.image} alt={product.title} />
        <span className="wishlist">♡</span>
      </div>

      {/* Product Info */}
      <div className="card-info">
        <h3>{product.title}</h3>
        <p>${product.price}</p>
      </div>

    </div>
  );
}