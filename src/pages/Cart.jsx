import { useNavigate } from "react-router-dom";

const Cart = ({ cart, removeFromCart }) => {
  const navigate = useNavigate();

  const totalItems = cart.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const goToCheckout = () => {
    // ✅ cart empty na checkout pogakudathu
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    navigate("/checkout");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* LEFT SIDE */}
        <div style={styles.left}>
          <h2 style={styles.heading}>
            My Cart ({totalItems})
          </h2>

          {cart.length === 0 ? (
            <div style={styles.emptyContainer}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
                alt="empty"
                style={styles.emptyImg}
              />

              <h3 style={styles.emptyTitle}>
                Your cart is empty
              </h3>

              <p style={styles.emptyText}>
                Add products to continue shopping
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} style={styles.card}>

                {/* IMAGE */}
                <img
                  src={item.image || item.img}
                  alt={item.name}
                  style={styles.img}
                />

                {/* DETAILS */}
                <div style={styles.details}>
                  <h3 style={styles.name}>
                    {item.name}
                  </h3>

                  <p style={styles.price}>
                    ₹{item.price}
                  </p>

                  <p style={styles.delivery}>
                    Free Delivery
                  </p>

                  <p style={styles.qty}>
                    Quantity: {item.quantity || 1}
                  </p>

                  <button
                    style={styles.removeBtn}
                    onClick={() => removeFromCart(item.id)}
                  >
                    REMOVE
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.right}>
          <h3 style={styles.summaryTitle}>
            PRICE DETAILS
          </h3>

          <div style={styles.row}>
            <span>Price ({totalItems} items)</span>
            <span>₹{totalAmount}</span>
          </div>

          <div style={styles.row}>
            <span>Delivery Charges</span>
            <span style={{ color: "green", fontWeight: "600" }}>
              FREE
            </span>
          </div>

          <hr style={styles.hr} />

          <div style={styles.totalRow}>
            <strong>Total Amount</strong>
            <strong>₹{totalAmount}</strong>
          </div>

          {/* ✅ EMPTY CART BUTTON DISABLED */}
          <button
            style={{
              ...styles.checkoutBtn,
              background:
                cart.length === 0
                  ? "#bdbdbd"
                  : "#fb641b",
              cursor:
                cart.length === 0
                  ? "not-allowed"
                  : "pointer",
              opacity: cart.length === 0 ? 0.7 : 1,
            }}
            disabled={cart.length === 0}
            onClick={goToCheckout}
          >
            {cart.length === 0
              ? "CART EMPTY"
              : "PLACE ORDER"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

const styles = {
  page: {
    background: "#f1f3f6",
    minHeight: "100vh",
    padding: "25px",
  },

  container: {
    display: "flex",
    gap: "22px",
    maxWidth: "1200px",
    margin: "0 auto",
    alignItems: "flex-start",
  },

  left: {
    flex: 2,
  },

  right: {
    flex: 1,
    background: "#fff",
    padding: "22px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    position: "sticky",
    top: "100px",
  },

  heading: {
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#212121",
  },

  emptyContainer: {
    background: "#fff",
    padding: "60px 20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },

  emptyImg: {
    width: "160px",
    marginBottom: "20px",
    opacity: 0.9,
  },

  emptyTitle: {
    fontSize: "28px",
    marginBottom: "10px",
    color: "#212121",
  },

  emptyText: {
    color: "#777",
    fontSize: "16px",
  },

  card: {
    display: "flex",
    gap: "20px",
    background: "#fff",
    padding: "18px",
    marginBottom: "18px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    transition: "0.3s",
  },

  img: {
    width: "140px",
    height: "140px",
    objectFit: "contain",
    background: "#f8f8f8",
    borderRadius: "10px",
    padding: "10px",
  },

  details: {
    flex: 1,
  },

  name: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "8px",
    color: "#212121",
  },

  price: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#111",
    marginBottom: "6px",
  },

  delivery: {
    color: "green",
    fontSize: "15px",
    fontWeight: "600",
  },

  qty: {
    marginTop: "12px",
    fontSize: "15px",
    color: "#555",
  },

  removeBtn: {
    marginTop: "15px",
    padding: "10px 16px",
    border: "none",
    background: "#eef4ff",
    color: "#2874f0",
    fontWeight: "700",
    borderRadius: "6px",
    cursor: "pointer",
  },

  summaryTitle: {
    fontSize: "20px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#555",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
    fontSize: "16px",
    color: "#333",
  },

  hr: {
    border: "none",
    borderTop: "1px solid #e0e0e0",
    margin: "18px 0",
  },

  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "22px",
    fontWeight: "700",
    color: "#111",
  },

  checkoutBtn: {
    marginTop: "25px",
    width: "100%",
    padding: "15px",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "700",
    fontSize: "16px",
    transition: "0.3s",
  },
};