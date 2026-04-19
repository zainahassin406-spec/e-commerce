import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const INITIAL_FORM = { fullName: "", email: "", phone: "", address: "", city: "", zip: "" };

export default function Checkout() {
  const { cartItems, totalPrice, totalItems, clearCart } = useCart();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);
  const [loading, setLoading] = useState(false);

  const shipping = totalPrice >= 30 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.address.trim()) errs.address = "Address is required";
    if (!form.city.trim()) errs.city = "City is required";
    if (!form.zip.trim()) errs.zip = "ZIP code is required";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPlaced(true);
      clearCart();
    }, 1500);
  };

  if (cartItems.length === 0 && !placed) {
    return (
      <div className="text-center py-5 mt-3">
        <div style={{ fontSize: "5rem" }}>🛒</div>
        <h2 style={{ fontFamily: "Pacifico, cursive", color: "#C471ED" }}>Cart is empty!</h2>
        <p style={{ color: "#6B4F7A", fontWeight: 600 }}>Add some sweets before checking out.</p>
        <Link to="/products" className="btn mt-3" style={{
          background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
          color: "#fff", borderRadius: "50px", fontWeight: 800,
          padding: "0.7rem 2rem", textDecoration: "none"
        }}>🍬 Browse Candies</Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="container py-5 text-center" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div style={{
          width: "100px", height: "100px",
          background: "linear-gradient(135deg, #43E97B, #00b09b)",
          borderRadius: "50%", margin: "0 auto 2rem",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "3rem",
          boxShadow: "0 10px 30px rgba(67,233,123,0.4)",
          animation: "pulse 2s ease-in-out infinite"
        }}>
          ✅
        </div>
        <h1 style={{ fontFamily: "Pacifico, cursive", color: "#2D1B4E", fontSize: "2.5rem", marginBottom: "1rem" }}>
          Order Placed! 🎉
        </h1>
        <p style={{ color: "#6B4F7A", fontWeight: 600, fontSize: "1rem", marginBottom: "2rem" }}>
          Thank you, <strong>{form.fullName}</strong>! Your sweets are on their way to <strong>{form.address}</strong>.
        </p>
        <div className="row g-3 mb-4">
          {[
            ["📧", "Confirmation Email", `Sent to ${form.email}`],
            ["🚚", "Estimated Delivery", "2–4 business days"],
            ["📦", "Order ID", `#SD${Math.floor(100000 + Math.random() * 900000)}`]
          ].map(([icon, title, val]) => (
            <div key={title} className="col-4">
              <div style={{
                background: "#FFF5F9", borderRadius: "18px", padding: "1.2rem 0.8rem",
                border: "1px solid #F0E0F5"
              }}>
                <div style={{ fontSize: "1.8rem", marginBottom: "0.4rem" }}>{icon}</div>
                <div style={{ fontWeight: 800, fontSize: "0.82rem", color: "#2D1B4E" }}>{title}</div>
                <div style={{ fontSize: "0.74rem", color: "#6B4F7A", fontWeight: 600 }}>{val}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <Link to="/" className="btn btn-lg" style={{
            background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
            color: "#fff", borderRadius: "50px", fontWeight: 900,
            padding: "0.8rem 2rem", textDecoration: "none"
          }}>🏠 Back to Home</Link>
          <Link to="/products" className="btn btn-lg" style={{
            border: "2px solid #C471ED", color: "#C471ED",
            borderRadius: "50px", fontWeight: 800,
            padding: "0.8rem 2rem", textDecoration: "none", background: "transparent"
          }}>🍬 Keep Shopping</Link>
        </div>
        <style>{`@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}`}</style>
      </div>
    );
  }

  const inputStyle = (name) => ({
    borderRadius: "12px",
    border: `2px solid ${errors[name] ? "#FF416C" : "#F0E0F5"}`,
    fontWeight: 600,
    color: "#2D1B4E",
    padding: "0.7rem 1rem"
  });

  return (
    <div>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #FF6B9D, #C471ED)", padding: "2.5rem 0" }}>
        <div className="container text-white text-center">
          <h1 style={{ fontFamily: "Pacifico, cursive", fontSize: "2.5rem", margin: 0 }}>
            💳 Checkout
          </h1>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-4">
          {/* Form */}
          <div className="col-lg-7">
            {/* Steps */}
            <div className="d-flex align-items-center gap-3 mb-4">
              {[["1","Shipping"],["2","Payment"],["3","Confirm"]].map(([num, label], i) => (
                <div key={label} className="d-flex align-items-center gap-2">
                  <div style={{
                    width: "32px", height: "32px", borderRadius: "50%",
                    background: i === 0 ? "linear-gradient(135deg, #FF6B9D, #C471ED)" : "#F0E0F5",
                    color: i === 0 ? "#fff" : "#6B4F7A",
                    fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem"
                  }}>{num}</div>
                  <span style={{ fontWeight: 700, color: i === 0 ? "#2D1B4E" : "#6B4F7A", fontSize: "0.9rem" }}>{label}</span>
                  {i < 2 && <div style={{ width: "30px", height: "2px", background: "#F0E0F5" }} />}
                </div>
              ))}
            </div>

            {/* Shipping Info */}
            <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "22px" }}>
              <div className="card-body p-4">
                <h5 style={{ fontWeight: 900, color: "#2D1B4E", marginBottom: "1.5rem" }}>📦 Shipping Information</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label" style={{ fontWeight: 700, color: "#6B4F7A" }}>Full Name *</label>
                    <input type="text" name="fullName" className="form-control" placeholder="John Doe"
                      value={form.fullName} onChange={handleChange} style={inputStyle("fullName")} />
                    {errors.fullName && <div style={{ color: "#FF416C", fontSize: "0.8rem", fontWeight: 700, marginTop: "4px" }}>{errors.fullName}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" style={{ fontWeight: 700, color: "#6B4F7A" }}>Phone</label>
                    <input type="tel" name="phone" className="form-control" placeholder="+1 (555) 000-0000"
                      value={form.phone} onChange={handleChange} style={inputStyle("phone")} />
                  </div>
                  <div className="col-12">
                    <label className="form-label" style={{ fontWeight: 700, color: "#6B4F7A" }}>Email *</label>
                    <input type="email" name="email" className="form-control" placeholder="john@example.com"
                      value={form.email} onChange={handleChange} style={inputStyle("email")} />
                    {errors.email && <div style={{ color: "#FF416C", fontSize: "0.8rem", fontWeight: 700, marginTop: "4px" }}>{errors.email}</div>}
                  </div>
                  <div className="col-12">
                    <label className="form-label" style={{ fontWeight: 700, color: "#6B4F7A" }}>Street Address *</label>
                    <input type="text" name="address" className="form-control" placeholder="123 Candy Lane"
                      value={form.address} onChange={handleChange} style={inputStyle("address")} />
                    {errors.address && <div style={{ color: "#FF416C", fontSize: "0.8rem", fontWeight: 700, marginTop: "4px" }}>{errors.address}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" style={{ fontWeight: 700, color: "#6B4F7A" }}>City *</label>
                    <input type="text" name="city" className="form-control" placeholder="Sweet City"
                      value={form.city} onChange={handleChange} style={inputStyle("city")} />
                    {errors.city && <div style={{ color: "#FF416C", fontSize: "0.8rem", fontWeight: 700, marginTop: "4px" }}>{errors.city}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label" style={{ fontWeight: 700, color: "#6B4F7A" }}>ZIP Code *</label>
                    <input type="text" name="zip" className="form-control" placeholder="12345"
                      value={form.zip} onChange={handleChange} style={inputStyle("zip")} />
                    {errors.zip && <div style={{ color: "#FF416C", fontSize: "0.8rem", fontWeight: 700, marginTop: "4px" }}>{errors.zip}</div>}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="card border-0 shadow-sm" style={{ borderRadius: "22px" }}>
              <div className="card-body p-4">
                <h5 style={{ fontWeight: 900, color: "#2D1B4E", marginBottom: "1.5rem" }}>💳 Payment Method</h5>
                <div className="d-flex flex-column gap-2">
                  {[["💳","Credit / Debit Card","Visa, Mastercard, Amex",true],
                    ["🏦","Bank Transfer","Direct bank payment",false],
                    ["💵","Cash on Delivery","Pay when received",false]
                  ].map(([icon, title, sub, def]) => (
                    <label key={title} style={{
                      display: "flex", alignItems: "center", gap: "0.8rem",
                      padding: "0.9rem 1rem", borderRadius: "14px",
                      border: `2px solid ${def ? "#FF6B9D" : "#F0E0F5"}`,
                      background: def ? "#FFF5F9" : "#fff",
                      cursor: "pointer"
                    }}>
                      <input type="radio" name="payment" defaultChecked={def} readOnly style={{ accentColor: "#FF6B9D" }} />
                      <span style={{ fontSize: "1.4rem" }}>{icon}</span>
                      <div>
                        <div style={{ fontWeight: 800, color: "#2D1B4E", fontSize: "0.9rem" }}>{title}</div>
                        <div style={{ fontSize: "0.75rem", color: "#6B4F7A" }}>{sub}</div>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="mt-3 p-3 text-center" style={{ background: "#FFF5F9", borderRadius: "12px", fontSize: "0.8rem", color: "#6B4F7A", fontWeight: 600 }}>
                  🔒 Demo checkout — no real payment will be processed
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm" style={{ borderRadius: "22px", overflow: "hidden", position: "sticky", top: "5rem" }}>
              <div className="card-header border-0 py-3 px-4" style={{ background: "linear-gradient(135deg, #FF6B9D, #C471ED)" }}>
                <h5 className="mb-0 text-white" style={{ fontFamily: "Pacifico, cursive" }}>🧾 Order Summary</h5>
              </div>
              <div className="card-body p-4">
                {/* Items */}
                <div className="mb-3" style={{ maxHeight: "200px", overflowY: "auto" }}>
                  {cartItems.map((item) => (
                    <div key={item.id} className="d-flex align-items-center gap-3 mb-3">
                      <img src={item.image} alt={item.name}
                        style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "10px" }} />
                      <div className="flex-grow-1">
                        <div style={{ fontWeight: 800, fontSize: "0.85rem", color: "#2D1B4E" }}>{item.name}</div>
                        <div style={{ fontSize: "0.75rem", color: "#6B4F7A" }}>Qty: {item.quantity}</div>
                      </div>
                      <div style={{ fontWeight: 900, color: "#FF6B9D" }}>${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: "2px dashed #F0E0F5", paddingTop: "1rem" }}>
                  {[
                    [`Subtotal (${totalItems} items)`, `$${totalPrice.toFixed(2)}`],
                    ["Shipping", shipping === 0 ? "Free 🎉" : `$${shipping.toFixed(2)}`],
                    ["Tax (8%)", `$${tax.toFixed(2)}`]
                  ].map(([label, val]) => (
                    <div key={label} className="d-flex justify-content-between py-2" style={{ borderBottom: "1px solid #F0E0F5" }}>
                      <span style={{ color: "#6B4F7A", fontWeight: 600 }}>{label}</span>
                      <span style={{ fontWeight: 700, color: val.includes("Free") ? "#43E97B" : "#2D1B4E" }}>{val}</span>
                    </div>
                  ))}
                  <div className="d-flex justify-content-between pt-3">
                    <span style={{ fontWeight: 900, fontSize: "1.1rem" }}>Total</span>
                    <span style={{ fontWeight: 900, fontSize: "1.5rem", color: "#FF6B9D" }}>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  className="btn btn-lg w-100 mt-4"
                  onClick={handleSubmit}
                  disabled={loading}
                  style={{
                    background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
                    color: "#fff", borderRadius: "50px", fontWeight: 900,
                    border: "none", padding: "1rem",
                    boxShadow: "0 6px 20px rgba(196,113,237,0.4)",
                    fontSize: "1rem"
                  }}
                >
                  {loading ? (
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      <div className="spinner-border spinner-border-sm" style={{ color: "#fff" }} />
                      Processing...
                    </div>
                  ) : "✅ Place Order"}
                </button>

                <div className="text-center mt-3" style={{ fontSize: "0.78rem", color: "#6B4F7A", fontWeight: 600 }}>
                  🔒 Secure checkout · SSL Encrypted
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
