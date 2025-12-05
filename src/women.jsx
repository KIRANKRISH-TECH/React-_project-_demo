import "./women.css";

function Women() {
  return (
    <div className="women-page">

      {/* Banner Section */}
      <div className="women-banner">
        <h1>Women’s Collection</h1>
        <p>Elegant · Trendy · Premium</p>
      </div>

      {/* Product Section */}
      <section className="women-products">
        <h2>Trending Women's Fashion</h2>

        <div className="women-grid">

          <div className="women-card">
            <img src="https://via.placeholder.com/300x400" alt="" />
            <h3>Floral Dress</h3>
            <p>₹1,299</p>
            <button>Add to Cart</button>
          </div>

          <div className="women-card">
            <img src="https://via.placeholder.com/300x400" alt="" />
            <h3>Kurti Set</h3>
            <p>₹899</p>
            <button>Add to Cart</button>
          </div>

          <div className="women-card">
            <img src="https://via.placeholder.com/300x400" alt="" />
            <h3>Designer Saree</h3>
            <p>₹2,499</p>
            <button>Add to Cart</button>
          </div>

          <div className="women-card">
            <img src="https://via.placeholder.com/300x400" alt="" />
            <h3>Western Top</h3>
            <p>₹699</p>
            <button>Add to Cart</button>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Women;


