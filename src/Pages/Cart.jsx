import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../Componant/CartItem";

export default function Cart() {
  const { cartItems, totalPrice, totalItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-5 mt-3">
        <div style={{ fontSize: "5rem", marginBottom: "1rem" }}>🛒</div>
        <h2 style={{ fontFamily: "Pacifico, cursive", color: "#C471ED", marginBottom: "0.8rem" }}>
          Your cart is empty!
        </h2>
        <p style={{ color: "#6B4F7A", fontWeight: 600 }}>Looks like you haven't added any sweets yet.</p>
        <Link to="/products" className="btn btn-lg mt-3" style={{
          background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
          color: "#fff", borderRadius: "50px", fontWeight: 900,
          padding: "0.9rem 2.5rem", textDecoration: "none"
        }}>
          🍬 Browse Candies
        </Link>
      </div>
    );
  }

  const shipping = totalPrice >= 30 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  return (
    <div>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #FF6B9D, #C471ED)", padding: "2.5rem 0" }}>
        <div className="container text-white">
          <h1 style={{ fontFamily: "Pacifico, cursive", fontSize: "2.5rem", marginBottom: "0.2rem" }}>
            🛒 Shopping Cart
          </h1>
          <p style={{ opacity: 0.9, fontWeight: 600, margin: 0 }}>
            {totalItems} sweet item{totalItems !== 1 ? "s" : ""} in your cart
          </p>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
            <Link to="/products" style={{
              color: "#C471ED", fontWeight: 800, textDecoration: "none",
              display: "flex", alignItems: "center", gap: "0.4rem",
              marginTop: "1rem", fontSize: "0.9rem"
            }}>
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm" style={{ borderRadius: "22px", overflow: "hidden" }}>
              <div className="card-header border-0 py-3 px-4" style={{
                background: "linear-gradient(135deg, #FF6B9D, #C471ED)"
              }}>
                <h5 className="mb-0 text-white" style={{ fontFamily: "Pacifico, cursive" }}>
                  🧾 Order Summary
                </h5>
              </div>
              <div className="card-body p-4">
                {[
                  [`Subtotal (${totalItems} items)`, `$${totalPrice.toFixed(2)}`],
                  ["Shipping", shipping === 0 ? "Free 🎉" : `$${shipping.toFixed(2)}`],
                  ["Tax (8%)", `$${tax.toFixed(2)}`]
                ].map(([label, val]) => (
                  <div key={label} className="d-flex justify-content-between py-2" style={{ borderBottom: "1px solid #F0E0F5" }}>
                    <span style={{ fontWeight: 600, color: "#6B4F7A" }}>{label}</span>
                    <span style={{ fontWeight: 700, color: val.includes("Free") ? "#43E97B" : "#2D1B4E" }}>{val}</span>
                  </div>
                ))}
                {shipping > 0 && (
                  <div className="mt-2 text-center" style={{
                    background: "#FFF4E4", borderRadius: "10px", padding: "0.5rem 0.8rem",
                    fontSize: "0.78rem", fontWeight: 700, color: "#A05A00"
                  }}>
                    🚚 Add ${(30 - totalPrice).toFixed(2)} more for free shipping!
                  </div>
                )}
                <div className="d-flex justify-content-between pt-3 mt-2">
                  <span style={{ fontWeight: 900, fontSize: "1.1rem", color: "#2D1B4E" }}>Total</span>
                  <span style={{ fontWeight: 900, fontSize: "1.4rem", color: "#FF6B9D" }}>${total.toFixed(2)}</span>
                </div>

                <Link to="/checkout" className="btn btn-lg w-100 mt-3" style={{
                  background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
                  color: "#fff", borderRadius: "50px", fontWeight: 900,
                  border: "none", boxShadow: "0 6px 20px rgba(196,113,237,0.4)",
                  textDecoration: "none", display: "block", textAlign: "center"
                }}>
                  💳 Proceed to Checkout →
                </Link>

                <div className="text-center mt-3" style={{ fontSize: "0.78rem", color: "#6B4F7A", fontWeight: 600 }}>
                  🔒 Secure checkout · 256-bit SSL
                </div>
                <div className="d-flex justify-content-center gap-2 mt-2" style={{ fontSize: "1.4rem" }}>
                  <span>💳</span><span>🏦</span><span>📱</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
