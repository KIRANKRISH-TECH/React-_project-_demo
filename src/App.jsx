import { Routes, Route, Link } from "react-router-dom";
import Men from "./men.jsx";
import Women from "./women.jsx"; // ✅ Correct import
import "./App.css";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">FashionStore</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/men">Men</Link></li>
          <li><Link to="/women">Women</Link></li>
          <li><Link to="/kids">Kids</Link></li>
        </ul>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
      </Routes>
    </>
  );
}

function Home() {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Welcome to Fashion Store</h1>
      <p>Choose a category from the menu</p>
      <img src="https://i.pinimg.com/1200x/19/f3/65/19f36531d85250587a9253582a375ed3.jpg" alt="" />
    </div>
  );
}

export default App;                 

