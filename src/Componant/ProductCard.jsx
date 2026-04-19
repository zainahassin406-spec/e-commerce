import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CATEGORY_EMOJIS = {
  "Lollipops": "🍭",
  "Chocolates": "🍫",
  "Gummies": "🐻",
  "Hard Candy": "🍬",
  "Novelty": "🎉"
};

const CARD_COLORS = {
  "Lollipops": "linear-gradient(135deg, #FFE4F0, #FFC8E2)",
  "Chocolates": "linear-gradient(135deg, #F5E6D3, #E8C9A0)",
  "Gummies": "linear-gradient(135deg, #E4F9E4, #B8F0B8)",
  "Hard Candy": "linear-gradient(135deg, #E4F0FF, #C8DEFF)",
  "Novelty": "linear-gradient(135deg, #FFF4E4, #FFE4C8)"
};

export default function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart();
  const inCart = cartItems.find((item) => item.id === product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div className="card h-100 border-0 shadow-sm" style={{
      borderRadius: "22px",
      overflow: "hidden",
      transition: "all 0.3s cubic-bezier(.34,1.56,.64,1)",
      cursor: "pointer"
    }}
    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-10px)"}
    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      {/* Badge */}
      {product.badge && (
        <div className="position-absolute" style={{
          top: "12px", left: "12px", zIndex: 2,
          background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
          color: "#fff", fontSize: "0.68rem", fontWeight: 900,
          padding: "3px 10px", borderRadius: "20px",
          textTransform: "uppercase", letterSpacing: "0.5px"
        }}>
          {product.badge}
        </div>
      )}

      {/* Image */}
      <Link to={`/product/${product.id}`} style={{ textDecoration: "none" }}>
        <div style={{
          height: "200px",
          background: CARD_COLORS[product.category] || "linear-gradient(135deg, #FFF0F5, #F5E6FF)",
          overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative"
        }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
            onMouseEnter={e => e.target.style.transform = "scale(1.08)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}
          />
        </div>
      </Link>

      {/* Body */}
      <div className="card-body d-flex flex-column p-3">
        <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#C471ED", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "0.25rem" }}>
          {CATEGORY_EMOJIS[product.category] || "🍬"} {product.category}
        </div>
        <Link to={`/product/${product.id}`} style={{ textDecoration: "none" }}>
          <h6 className="card-title mb-2" style={{ fontWeight: 800, color: "#2D1B4E", fontSize: "0.98rem", lineHeight: 1.3 }}>
            {product.name}
          </h6>
        </Link>
        <p className="card-text text-muted small mb-3" style={{ fontSize: "0.78rem", flexGrow: 1 }}>
          {product.description.substring(0, 70)}...
        </p>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span style={{ fontSize: "1.3rem", fontWeight: 900, color: "#FF6B9D" }}>
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className="btn btn-sm"
            style={{
              background: inCart
                ? "linear-gradient(135deg, #43E97B, #00b09b)"
                : "linear-gradient(135deg, #FF6B9D, #C471ED)",
              color: "#fff",
              borderRadius: "50px",
              fontWeight: 800,
              fontSize: "0.8rem",
              padding: "0.4rem 1rem",
              border: "none",
              boxShadow: "0 4px 12px rgba(196,113,237,0.35)",
              transition: "all 0.2s cubic-bezier(.34,1.56,.64,1)"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.08)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            {inCart ? "✅ Added" : "🛒 Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
