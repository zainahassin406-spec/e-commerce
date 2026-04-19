import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/products.json";
import ProductCard from "../Componant/ProductCard";

const CATEGORIES = ["All", "Lollipops", "Chocolates", "Gummies", "Hard Candy", "Novelty"];

export default function Products() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    setCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  let filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || p.category === category;
    return matchSearch && matchCat;
  });

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "name") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #FF6B9D, #C471ED)", padding: "3rem 0" }}>
        <div className="container text-white text-center">
          <h1 style={{ fontFamily: "Pacifico, cursive", fontSize: "2.8rem", marginBottom: "0.5rem" }}>
            🍬 All Candies
          </h1>
          <p style={{ opacity: 0.9, fontWeight: 600, fontSize: "1.05rem" }}>
            {filtered.length} sweet treat{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-md-3">
            <div className="card border-0 shadow-sm mb-3" style={{ borderRadius: "18px" }}>
              <div className="card-body p-4">
                <h6 style={{ fontWeight: 900, color: "#2D1B4E", marginBottom: "1rem", fontSize: "1rem" }}>
                  🏷️ Categories
                </h6>
                <div className="d-flex flex-column gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className="btn btn-sm d-flex justify-content-between align-items-center"
                      style={{
                        background: category === cat
                          ? "linear-gradient(135deg, #FF6B9D, #C471ED)"
                          : "transparent",
                        color: category === cat ? "#fff" : "#2D1B4E",
                        border: `2px solid ${category === cat ? "transparent" : "#F0E0F5"}`,
                        borderRadius: "12px",
                        fontWeight: 700,
                        textAlign: "left",
                        padding: "0.5rem 0.8rem",
                        transition: "all 0.2s"
                      }}
                    >
                      <span>{cat}</span>
                      <span className="badge" style={{
                        background: category === cat ? "rgba(255,255,255,0.3)" : "#F5E6FF",
                        color: category === cat ? "#fff" : "#C471ED",
                        borderRadius: "10px", fontSize: "0.7rem"
                      }}>
                        {cat === "All" ? products.length : products.filter(p => p.category === cat).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm" style={{ borderRadius: "18px" }}>
              <div className="card-body p-4">
                <h6 style={{ fontWeight: 900, color: "#2D1B4E", marginBottom: "1rem" }}>📊 Sort By</h6>
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ borderRadius: "12px", border: "2px solid #F0E0F5", fontWeight: 700, color: "#2D1B4E" }}
                >
                  <option value="default">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name A–Z</option>
                </select>
              </div>
            </div>
          </div>

         
          <div className="col-md-9">
            {/* Search */}
            <div className="position-relative mb-3">
              <span style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", fontSize: "1.2rem" }}>🔍</span>
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Search candies by name or flavor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  paddingLeft: "3rem",
                  borderRadius: "50px",
                  border: "2px solid #F0E0F5",
                  fontWeight: 600,
                  boxShadow: "0 4px 15px rgba(196,113,237,0.1)"
                }}
              />
              {search && (
                <button
                  className="btn btn-sm position-absolute"
                  style={{ right: "0.8rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#C471ED", fontWeight: 800 }}
                  onClick={() => setSearch("")}
                >✕</button>
              )}
            </div>

      
            {(category !== "All" || search) && (
              <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
                {category !== "All" && (
                  <span className="badge d-flex align-items-center gap-1" style={{
                    background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
                    color: "#fff", borderRadius: "20px", padding: "0.4rem 0.8rem", fontWeight: 700
                  }}>
                    {category}
                    <button onClick={() => setCategory("All")} style={{ background: "none", border: "none", color: "#fff", padding: 0, marginLeft: "4px" }}>✕</button>
                  </span>
                )}
                {search && (
                  <span className="badge d-flex align-items-center gap-1" style={{
                    background: "#FFE4F0", color: "#FF6B9D", borderRadius: "20px", padding: "0.4rem 0.8rem", fontWeight: 700
                  }}>
                    "{search}"
                    <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: "#FF6B9D", padding: 0 }}>✕</button>
                  </span>
                )}
                <button className="btn btn-sm" onClick={() => { setCategory("All"); setSearch(""); }}
                  style={{ color: "#C471ED", border: "none", background: "none", fontWeight: 700, fontSize: "0.82rem" }}>
                  Clear All
                </button>
              </div>
            )}

    
            {filtered.length > 0 ? (
              <div className="row g-4">
                {filtered.map((p) => (
                  <div key={p.id} className="col-6 col-lg-4">
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🔍</div>
                <h4 style={{ fontFamily: "Pacifico, cursive", color: "#C471ED" }}>No candies found!</h4>
                <p style={{ color: "#6B4F7A", fontWeight: 600 }}>Try adjusting your search or filter.</p>
                <button
                  className="btn"
                  onClick={() => { setSearch(""); setCategory("All"); }}
                  style={{ background: "linear-gradient(135deg, #FF6B9D, #C471ED)", color: "#fff", borderRadius: "50px", fontWeight: 800, padding: "0.7rem 2rem" }}
                >
                  🔄 Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
