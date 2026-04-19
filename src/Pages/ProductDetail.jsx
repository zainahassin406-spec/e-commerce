import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import products from "../data/products.json";
import { useCart } from "../context/CartContext";
import ProductCard from "../Componant/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, cartItems } = useCart();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === parseInt(id));
  const inCart = cartItems.find((item) => item.id === product?.id);

  if (!product) {
    return (
      <div className="text-center py-5 mt-5">
        <div style={{ fontSize: "4rem" }}>🍬</div>
        <h2 style={{ fontFamily: "Pacifico, cursive", color: "#C471ED" }}>Product not found!</h2>
        <Link to="/products" className="btn mt-3" style={{
          background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
          color: "#fff", borderRadius: "50px", fontWeight: 800, padding: "0.7rem 2rem", textDecoration: "none"
        }}>
          ← Back to Products
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ background: "linear-gradient(135deg, #FFE4F0, #F5E6FF)", padding: "1rem 0" }}>
        <div className="container">
          <nav style={{ fontSize: "0.85rem", fontWeight: 600, color: "#6B4F7A" }}>
            <Link to="/" style={{ color: "#C471ED", textDecoration: "none" }}>Home</Link>
            <span className="mx-2">›</span>
            <Link to="/products" style={{ color: "#C471ED", textDecoration: "none" }}>Products</Link>
            <span className="mx-2">›</span>
            <Link to={`/products?category=${product.category}`} style={{ color: "#C471ED", textDecoration: "none" }}>
              {product.category}
            </Link>
            <span className="mx-2">›</span>
            <span style={{ color: "#2D1B4E" }}>{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-5 align-items-start">
          {/* Image */}
          <div className="col-lg-5">
            <div className="position-relative" style={{
              background: "linear-gradient(135deg, #FFE4F0, #F5E6FF)",
              borderRadius: "28px", overflow: "hidden", padding: "1.5rem"
            }}>
              {product.badge && (
                <span className="position-absolute" style={{
                  top: "16px", left: "16px", zIndex: 2,
                  background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
                  color: "#fff", fontSize: "0.75rem", fontWeight: 900,
                  padding: "4px 12px", borderRadius: "20px"
                }}>{product.badge}</span>
              )}
              <img
                src={product.image}
                alt={product.name}
                className="w-100"
                style={{ borderRadius: "20px", maxHeight: "380px", objectFit: "cover" }}
              />
            </div>

            {/* Trust Badges */}
            <div className="row g-2 mt-3">
              {[["🍬","100% Fresh"],["🚚","Fast Delivery"],["🔄","Easy Returns"],["🎁","Gift Ready"]].map(([icon, text]) => (
                <div key={text} className="col-6">
                  <div className="d-flex align-items-center gap-2 p-2" style={{
                    background: "rgba(255,255,255,0.8)",
                    borderRadius: "12px", border: "1px solid #F0E0F5"
                  }}>
                    <span style={{ fontSize: "1.2rem" }}>{icon}</span>
                    <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#2D1B4E" }}>{text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="col-lg-7">
            <span className="badge mb-2" style={{
              background: "#F5E6FF", color: "#C471ED", fontSize: "0.75rem", fontWeight: 800,
              padding: "0.4rem 0.8rem", borderRadius: "12px"
            }}>
              {product.category}
            </span>

            <h1 style={{ fontFamily: "Pacifico, cursive", fontSize: "2.2rem", color: "#2D1B4E", lineHeight: 1.2, marginBottom: "0.8rem" }}>
              {product.name}
            </h1>

            {/* Stars */}
            <div className="d-flex align-items-center gap-2 mb-3">
              <span style={{ color: "#FFD93D", fontSize: "1.2rem" }}>★★★★★</span>
              <span style={{ color: "#6B4F7A", fontSize: "0.85rem", fontWeight: 600 }}>(128 reviews)</span>
            </div>

            {/* Price */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <span style={{ fontFamily: "Pacifico, cursive", fontSize: "2.5rem", color: "#FF6B9D" }}>
                ${product.price.toFixed(2)}
              </span>
              <span className="badge" style={{
                background: product.stock > 50 ? "#E4F9E4" : product.stock > 0 ? "#FFF4E4" : "#FFE4E4",
                color: product.stock > 50 ? "#2D8A2D" : product.stock > 0 ? "#A05A00" : "#CC0000",
                fontSize: "0.78rem", fontWeight: 800, padding: "0.4rem 0.8rem", borderRadius: "12px"
              }}>
                {product.stock > 50 ? "✅ In Stock" : product.stock > 0 ? `⚠️ Only ${product.stock} left` : "❌ Out of Stock"}
              </span>
            </div>

            <p style={{ color: "#6B4F7A", lineHeight: 1.8, fontWeight: 600, fontSize: "1rem", marginBottom: "2rem" }}>
              {product.description}
            </p>

            {/* Buttons */}
            <div className="d-flex flex-wrap gap-3 mb-4">
              <button
                onClick={handleAdd}
                disabled={product.stock === 0}
                className="btn btn-lg"
                style={{
                  background: added || inCart
                    ? "linear-gradient(135deg, #43E97B, #00b09b)"
                    : "linear-gradient(135deg, #FF6B9D, #C471ED)",
                  color: "#fff",
                  borderRadius: "50px",
                  fontWeight: 900,
                  padding: "0.9rem 2.5rem",
                  border: "none",
                  boxShadow: "0 6px 20px rgba(196,113,237,0.4)",
                  transition: "all 0.25s cubic-bezier(.34,1.56,.64,1)"
                }}
              >
                {added ? "✅ Added to Cart!" : inCart ? "🛒 In Cart — Add More" : "🛒 Add to Cart"}
              </button>
              <Link to="/cart" className="btn btn-lg" style={{
                border: "2px solid #FF6B9D", color: "#FF6B9D",
                borderRadius: "50px", fontWeight: 800,
                padding: "0.9rem 2rem", textDecoration: "none"
              }}>
                View Cart 🛍️
              </Link>
            </div>

            {/* Meta */}
            <div style={{ background: "#FFF5F9", borderRadius: "16px", padding: "1.2rem" }}>
              {[
                ["Category", product.category],
                ["Availability", product.stock > 0 ? `${product.stock} units` : "Out of stock"],
                ["SKU", `SD-${String(product.id).padStart(4, "0")}`]
              ].map(([label, val]) => (
                <div key={label} className="d-flex justify-content-between py-2" style={{ borderBottom: "1px solid #F0E0F5" }}>
                  <span style={{ fontWeight: 700, color: "#6B4F7A", fontSize: "0.88rem" }}>{label}</span>
                  <span style={{ fontWeight: 800, color: "#2D1B4E", fontSize: "0.88rem" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-5 pt-4" style={{ borderTop: "2px dashed #F0E0F5" }}>
            <h2 style={{ fontFamily: "Pacifico, cursive", color: "#2D1B4E", marginBottom: "1.5rem" }}>
              🍬 More {product.category}
            </h2>
            <div className="row g-4">
              {related.map((p) => (
                <div key={p.id} className="col-6 col-md-3">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
