import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  if (!item) return null;

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    } else {
      removeFromCart(item.id);
    }
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const totalPrice = ((item.price ?? 0) * (item.quantity ?? 0)).toFixed(2);
  const isMin = item.quantity === 1;

  return (
    <div
      className="card mb-3 border-0 shadow-sm"
      style={{ borderRadius: 18, overflow: "hidden" }}
    >
      <div className="card-body p-3">
        <div className="row align-items-center g-3">
          
          {/* Image */}
          <div className="col-3 col-md-2">
            <img
              src={item.image || "https://via.placeholder.com/70"}
              alt={item.name}
              style={{
                width: 70,
                height: 70,
                objectFit: "cover",
                borderRadius: 12,
              }}
            />
          </div>

          {/* Info */}
          <div className="col-9 col-md-4">
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#C471ED",
                textTransform: "uppercase",
              }}
            >
              {item.category}
            </div>

            <h6
              className="mb-0"
              style={{ fontWeight: 700, color: "#2D1B4E", fontSize: 15 }}
            >
              {item.name}
            </h6>

            <small style={{ color: "#6B4F7A" }}>
              ${item.price?.toFixed(2)} each
            </small>
          </div>

          {/* Quantity */}
          <div className="col-6 col-md-3">
            <div className="d-flex align-items-center gap-2">
              
              <button
                className="btn btn-sm"
                onClick={handleDecrease}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  border: "2px solid #FF6B9D",
                  color: "#FF6B9D",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#fff",
                  opacity: isMin ? 0.7 : 1,
                }}
              >
                −
              </button>

              <span
                style={{
                  fontWeight: 700,
                  fontSize: 16,
                  minWidth: 24,
                  textAlign: "center",
                  color: "#2D1B4E",
                }}
              >
                {item.quantity}
              </span>

              <button
                className="btn btn-sm"
                onClick={handleIncrease}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #FF6B9D, #C471ED)",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "none",
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Price + Remove */}
          <div className="col-6 col-md-3 text-end">
            <div
              style={{
                fontWeight: 800,
                fontSize: 18,
                color: "#FF6B9D",
              }}
            >
              ${totalPrice}
            </div>

            <button
              className="btn btn-sm mt-1 d-flex align-items-center gap-1 justify-content-end"
              onClick={() => removeFromCart(item.id)}
              style={{
                color: "#FF416C",
                background: "transparent",
                border: "none",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm4 0A.5.5 0 0 1 10 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5z" />
                <path
                  fillRule="evenodd"
                  d="M14 3.5A1.5 1.5 0 0 1 12.5 5h-9A1.5 1.5 0 0 1 2 3.5V3h12v.5zM4.5 2a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1V2h-7zM2.5 4h11l-.5 9a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2l-.5-9z"
                />
              </svg>
              Remove
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}