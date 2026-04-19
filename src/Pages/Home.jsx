import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products.json";
import ProductCard from "../Componant/ProductCard";

const FEATURES = [
  { emoji: "🚚", title: "Free Delivery", desc: "On orders over $30" },
  { emoji: "🛡️", title: "100% Fresh", desc: "Quality guaranteed" },
  { emoji: "🎁", title: "Gift Wrapping", desc: "Special packaging available" },
  { emoji: "💬", title: "24/7 Support", desc: "We're always here" },
];

const CATEGORIES = [
  { name: "Lollipops", emoji: "🍭", bg: "linear-gradient(135deg, #FFE4F0, #FFC8E2)" },
  { name: "Chocolates", emoji: "🍫", bg: "linear-gradient(135deg, #F5E6D3, #E8C9A0)" },
  { name: "Gummies",    emoji: "🐻", bg: "linear-gradient(135deg, #E4F9E4, #B8F0B8)" },
  { name: "Hard Candy", emoji: "🍬", bg: "linear-gradient(135deg, #E4F0FF, #C8DEFF)" },
  { name: "Novelty",   emoji: "🎉", bg: "linear-gradient(135deg, #FFF4E4, #FFE4C8)" },
];

export default function Home() {
  const featured = products.slice(0, 8);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 50);
  }, []);

  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>

      {/* ── HERO ── */}
      <section style={{
        background: "linear-gradient(135deg, #FF6B9D 0%, #C471ED 50%, #12c2e9 100%)",
        minHeight: "92vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "4rem 0"
      }}>
        {/* Floating emoji decorations */}
        {["🍭","🍫","🍬","🧁","🍡","🎂"].map((emoji, i) => (
          <div key={i} style={{
            position: "absolute",
            fontSize: "2rem",
            opacity: 0.12,
            top: `${10 + i * 14}%`,
            right: `${2 + (i % 3) * 6}%`,
            animation: `bounce ${2 + i * 0.3}s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.4}s`
          }}>{emoji}</div>
        ))}

        <div className="container">
          <div className="row align-items-center gy-5">
            {/* Text */}
            <div className="col-lg-6">
              <span className="badge mb-3" style={{
                background: "rgba(255,255,255,0.25)",
                backdropFilter: "blur(10px)",
                color: "#fff",
                fontSize: "0.85rem",
                fontWeight: 700,
                padding: "0.5rem 1.2rem",
                borderRadius: "20px",
                border: "1px solid rgba(255,255,255,0.3)"
              }}>
                🍬 Welcome to SweetDrop!
              </span>

              <h1 style={{
                fontFamily: "Pacifico, cursive",
                fontSize: "clamp(2.8rem, 7vw, 5rem)",
                color: "#fff",
                lineHeight: 1.15,
                textShadow: "3px 3px 0 rgba(0,0,0,0.1)",
                marginBottom: "1.2rem"
              }}>
                Life is Better<br />
                <span style={{ color: "#FFD93D" }}>With Candy! 🎉</span>
              </h1>

              <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.1rem", fontWeight: 600, marginBottom: "2rem", maxWidth: "460px" }}>
                Browse 200+ premium candies, chocolates & gummies. From classic lollipops to artisan truffles — delivered sweet & fresh!
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link to="/products" className="btn btn-lg" style={{
                  background: "#FFD93D",
                  color: "#2D1B4E",
                  fontWeight: 900,
                  borderRadius: "50px",
                  padding: "0.9rem 2.5rem",
                  fontSize: "1rem",
                  border: "none",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                  textDecoration: "none"
                }}>
                  🛒 Shop Now
                </Link>
                <Link to="/products" className="btn btn-lg" style={{
                  background: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  fontWeight: 800,
                  borderRadius: "50px",
                  padding: "0.9rem 2.5rem",
                  fontSize: "1rem",
                  border: "2px solid rgba(255,255,255,0.5)",
                  textDecoration: "none"
                }}>
                  🍭 Browse Categories
                </Link>
              </div>

              {/* Stats */}
              <div className="d-flex gap-4 mt-4">
                {[["200+","Candies"],["50K+","Happy Customers"],["4.9★","Rating"]].map(([val, label]) => (
                  <div key={label} className="text-center">
                    <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "#FFD93D", lineHeight: 1 }}>{val}</div>
                    <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.8)", fontWeight: 700 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="col-lg-6 text-center">
              <div style={{ position: "relative", display: "inline-block" }}>
                <img
                  src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80"
                  alt="Candy Store"
                  style={{
                    width: "100%",
                    maxWidth: "460px",
                    borderRadius: "30px",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
                    animation: "float 4s ease-in-out infinite"
                  }}
                />
                {/* Floating Badges */}
                <div style={{
                  position: "absolute", top: "15%", left: "-10%",
                  background: "rgba(255,255,255,0.95)",
                  borderRadius: "20px", padding: "0.6rem 1.2rem",
                  fontWeight: 800, fontSize: "0.85rem", color: "#2D1B4E",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                  animation: "pulse 2s ease-in-out infinite"
                }}>
                  🎁 Gift Ready!
                </div>
                <div style={{
                  position: "absolute", bottom: "15%", right: "-8%",
                  background: "rgba(255,255,255,0.95)",
                  borderRadius: "20px", padding: "0.6rem 1.2rem",
                  fontWeight: 800, fontSize: "0.85rem", color: "#2D1B4E",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                  animation: "pulse 2s ease-in-out infinite",
                  animationDelay: "1s"
                }}>
                  ⚡ Fast Delivery
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
          @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.04)} }
          @keyframes bounce { from{transform:translateY(0)} to{transform:translateY(-15px)} }
        `}</style>
      </section>

      {/* ── FEATURES STRIP ── */}
      <section className="bg-white shadow-sm py-4">
        <div className="container">
          <div className="row justify-content-center gy-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="col-6 col-md-3">
                <div className="d-flex align-items-center gap-3">
                  <div style={{
                    width: "52px", height: "52px",
                    background: "linear-gradient(135deg, #FFE4F0, #F5E6FF)",
                    borderRadius: "14px", display: "flex",
                    alignItems: "center", justifyContent: "center",
                    fontSize: "1.5rem", flexShrink: 0
                  }}>
                    {f.emoji}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "#2D1B4E" }}>{f.title}</div>
                    <div style={{ fontSize: "0.75rem", color: "#6B4F7A" }}>{f.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 style={{ fontFamily: "Pacifico, cursive", fontSize: "2rem", color: "#2D1B4E", marginBottom: "0.2rem" }}>
                🍬 Shop by Category
              </h2>
              <p style={{ color: "#6B4F7A", fontWeight: 600, margin: 0 }}>Find your favorite sweet treat</p>
            </div>
            <Link to="/products" style={{
              fontWeight: 800, fontSize: "0.9rem", color: "#FF6B9D",
              textDecoration: "none", padding: "0.5rem 1.2rem",
              border: "2px solid #FF6B9D", borderRadius: "20px",
              transition: "all 0.2s"
            }}>
              All Products →
            </Link>
          </div>
          <div className="row g-3">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="col-6 col-md-4 col-lg-2">
                <Link
                  to={`/products?category=${cat.name}`}
                  className="d-block text-center p-4 text-decoration-none"
                  style={{
                    background: cat.bg,
                    borderRadius: "22px",
                    border: "2px solid transparent",
                    transition: "all 0.3s cubic-bezier(.34,1.56,.64,1)"
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px) scale(1.03)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.12)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.6rem", display: "block",
                    animation: "wiggle 3s ease-in-out infinite",
                    animationDelay: `${CATEGORIES.indexOf(cat) * 0.3}s`
                  }}>
                    {cat.emoji}
                  </div>
                  <div style={{ fontWeight: 900, fontSize: "0.9rem", color: "#2D1B4E" }}>{cat.name}</div>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes wiggle { 0%,100%{transform:rotate(-5deg)} 50%{transform:rotate(5deg)} }
        `}</style>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-5" style={{ background: "rgba(255,255,255,0.6)" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 style={{ fontFamily: "Pacifico, cursive", fontSize: "2rem", color: "#2D1B4E", marginBottom: "0.2rem" }}>
                ⭐ Featured Products
              </h2>
              <p style={{ color: "#6B4F7A", fontWeight: 600, margin: 0 }}>Our sweetest picks just for you</p>
            </div>
            <Link to="/products" style={{
              fontWeight: 800, fontSize: "0.9rem", color: "#FF6B9D",
              textDecoration: "none", padding: "0.5rem 1.2rem",
              border: "2px solid #FF6B9D", borderRadius: "20px"
            }}>
              See All →
            </Link>
          </div>
          <div className="row g-4">
            {featured.map((p) => (
              <div key={p.id} className="col-6 col-md-4 col-lg-3">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section className="py-5">
        <div className="container">
          <div className="p-5 text-center text-white" style={{
            background: "linear-gradient(135deg, #FF9A3C, #FF416C)",
            borderRadius: "28px",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.1, fontSize: "3rem", lineHeight: "1.8", letterSpacing: "1rem", userSelect: "none" }}>
              🍭🍫🍬🧁🍡🎂🍰🍦🍪🍩
            </div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <h2 style={{ fontFamily: "Pacifico, cursive", fontSize: "2.5rem", marginBottom: "0.8rem" }}>
                🎉 First Order Discount!
              </h2>
              <p style={{ fontSize: "1.1rem", fontWeight: 600, opacity: 0.9, marginBottom: "1.5rem" }}>
                Get 15% off your first sweet order. Use code <strong style={{ background: "rgba(255,255,255,0.3)", padding: "0.2rem 0.7rem", borderRadius: "8px" }}>SWEET15</strong> at checkout.
              </p>
              <Link to="/products" className="btn btn-lg" style={{
                background: "#fff",
                color: "#FF416C",
                fontWeight: 900,
                borderRadius: "50px",
                padding: "0.8rem 2.5rem",
                textDecoration: "none",
                boxShadow: "0 6px 20px rgba(0,0,0,0.15)"
              }}>
                🛒 Shop Now
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
