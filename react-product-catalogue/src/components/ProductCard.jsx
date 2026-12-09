function ProductCard({ name, price }) {
  return (
    <article className="product-card">
      <h2>{name}</h2>
      <p className="price">KSh {price.toLocaleString('en-KE')}</p>
    </article>
  );
}

export default ProductCard;
