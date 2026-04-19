import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="app">
          <Navbar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="*" element={
                <div className="text-center py-5 mt-5">
                  <div style={{ fontSize: "5rem" }}>🍬</div>
                  <h1 style={{ fontFamily: "Pacifico, cursive", color: "var(--candy-pink)", fontSize: "4rem" }}>404</h1>
                  <p style={{ color: "var(--text-mid)", fontWeight: 700 }}>Oops! This page got eaten by candy monsters.</p>
                  <a href="/" className="btn btn-candy mt-3" style={{ background: "var(--gradient-main)", color: "#fff", borderRadius: "50px", padding: "0.7rem 2rem", fontWeight: 800, textDecoration: "none", display: "inline-block" }}>
                    🏠 Back to Home
                  </a>
                </div>
              } />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="candy-footer">
            <div className="container">
              <div className="row">
                <div className="col-md-4 footer-brand">
                  <div className="footer-logo">🍭 SweetDrop</div>
                  <p>Your favorite online candy store. Sweet treats, fast delivery, endless smiles.</p>
                </div>
                <div className="col-md-2 footer-col">
                  <strong>Shop</strong>
                  <a href="/products?category=Lollipops">Lollipops</a>
                  <a href="/products?category=Chocolates">Chocolates</a>
                  <a href="/products?category=Gummies">Gummies</a>
                  <a href="/products?category=Hard Candy">Hard Candy</a>
                </div>
                <div className="col-md-2 footer-col">
                  <strong>Company</strong>
                  <a href="#">About Us</a>
                  <a href="#">Contact</a>
                  <a href="#">Privacy Policy</a>
                  <a href="#">Terms of Service</a>
                </div>
                <div className="col-md-2 footer-col">
                  <strong>Support</strong>
                  <a href="#">FAQ</a>
                  <a href="#">Shipping Info</a>
                  <a href="#">Returns</a>
                  <a href="#">Track Order</a>
                </div>
              </div>
              <div className="footer-bottom d-flex justify-content-between flex-wrap gap-2">
                <span>© 2025 SweetDrop. All rights reserved.</span>
                <span>Made with 💖 for sweet lovers</span>
              </div>
            </div>
          </footer>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
