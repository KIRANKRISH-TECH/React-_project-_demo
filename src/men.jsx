import "./Men.css";

function Men() {
  return (
    <div className="men-page">

      {/* Banner Section */}
      <div className="men-banner">
        <h1>Men’s Collection</h1>
        <p>Classic · Stylish · Comfortable</p>
      </div>

      {/* Product Section */}
      <section className="men-products">
        <h2>Trending Men's Fashion</h2>

        <div className="men-grid">

          <div className="men-card">
            <img src="https://via.placeholder.com/300x400" alt="" />
            <h3>Casual Shirt</h3>
            <p>₹799</p>
            <button>Add to Cart</button>
          </div>

          <div className="men-card">
            <img src="https://via.placeholder.com/300x400" alt="" />
            <h3>Denim Jeans</h3>
            <p>₹1,299</p>
            <button>Add to Cart</button>
          </div>

          <div className="men-card">
            <img src="https://via.placeholder.com/300x400" alt="" />
            <h3>Winter Jacket</h3>
            <p>₹1,999</p>
            <button>Add to Cart</button>
          </div>

          <div className="men-card">
            <img src="https://via.placeholder.com/300x400" alt="" />
            <h3>Sports T-Shirt</h3>
            <p>₹499</p>
            <button>Add to Cart</button>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Men;
