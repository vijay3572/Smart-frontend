import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaUser,
  FaCreditCard,
  FaMoneyBillWave,
  FaGooglePay,
  FaLock,
} from "react-icons/fa";

function Checkout({ cartItems, setCart }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  const totalItems = cartItems.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOrder = async () => {
    setError("");

    // VALIDATION
    if (
      !formData.name ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.pincode
    ) {
      setError("Please fill all fields");
      return;
    }

    if (!paymentMethod) {
      setError("Please select payment method");
      return;
    }

    try {
      setLoading(true);

      // =========================
      // CREATE ORDER
      // =========================
      const response = await fetch(
        "http://127.0.0.1:8000/api/create-order/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            total_price: totalAmount,

            payment_method: paymentMethod,

            name: formData.name,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            pincode: formData.pincode,

            items: cartItems.map((item) => ({
              id: item.id,
              quantity: item.quantity || 1,
            })),
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        throw new Error(data.error || "Order Failed");
      }

      // =========================
      // UPI PAYMENT
      // =========================
      if (paymentMethod === "UPI") {
        window.location.href = `upi://pay?pa=test@upi&pn=TechVibe&am=${totalAmount}&cu=INR`;
      }

      // =========================
      // CLEAR CART
      // =========================
      setCart([]);

      // =========================
      // SUCCESS PAGE
      // =========================
      navigate("/order-success");

    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* LEFT */}
        <div style={styles.left}>

          <div style={styles.section}>
            <h2 style={styles.title}>Delivery Address</h2>

            {error && <p style={styles.error}>{error}</p>}

            <div style={styles.inputGroup}>
              <FaUser style={styles.icon} />

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <FaPhoneAlt style={styles.icon} />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <FaMapMarkerAlt style={styles.icon} />

              <textarea
                name="address"
                placeholder="Full Address"
                value={formData.address}
                onChange={handleChange}
                style={styles.textarea}
              />
            </div>

            <div style={styles.row}>

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                style={styles.smallInput}
              />

              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                style={styles.smallInput}
              />

            </div>
          </div>

          {/* PAYMENT */}
          <div style={styles.section}>

            <h2 style={styles.title}>Payment Method</h2>

            <div style={styles.paymentContainer}>

              {/* UPI */}
              <div
                style={{
                  ...styles.paymentBox,
                  border:
                    paymentMethod === "UPI"
                      ? "2px solid #2874f0"
                      : "2px solid transparent",
                }}
                onClick={() => setPaymentMethod("UPI")}
              >
                <FaGooglePay style={styles.paymentIcon} />
                <span>UPI Payment</span>
              </div>

              {/* CARD */}
              <div
                style={{
                  ...styles.paymentBox,
                  border:
                    paymentMethod === "Card"
                      ? "2px solid #2874f0"
                      : "2px solid transparent",
                }}
                onClick={() => setPaymentMethod("Card")}
              >
                <FaCreditCard style={styles.paymentIcon} />
                <span>Card Payment</span>
              </div>

              {/* COD */}
              <div
                style={{
                  ...styles.paymentBox,
                  border:
                    paymentMethod === "COD"
                      ? "2px solid #2874f0"
                      : "2px solid transparent",
                }}
                onClick={() => setPaymentMethod("COD")}
              >
                <FaMoneyBillWave style={styles.paymentIcon} />
                <span>Cash on Delivery</span>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.right}>

          <h2 style={styles.summaryTitle}>Order Summary</h2>

          <div style={styles.products}>
            {cartItems.map((item, i) => (
              <div key={i} style={styles.product}>

                <img
                  src={item.image || item.img}
                  alt={item.name}
                  style={styles.productImg}
                />

                <div>
                  <h4 style={styles.productName}>{item.name}</h4>

                  <p style={styles.productQty}>
                    Qty: {item.quantity || 1}
                  </p>
                </div>

                <h4>₹{item.price}</h4>

              </div>
            ))}
          </div>

          <div style={styles.priceBox}>

            <div style={styles.priceRow}>
              <span>Items ({totalItems})</span>
              <span>₹{totalAmount}</span>
            </div>

            <div style={styles.priceRow}>
              <span>Delivery</span>
              <span style={{ color: "green" }}>FREE</span>
            </div>

            <div style={styles.total}>
              <span>Total Amount</span>
              <span>₹{totalAmount}</span>
            </div>

          </div>

          <button
            onClick={handleOrder}
            disabled={loading}
            style={{
              ...styles.orderBtn,
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Processing..." : "PLACE ORDER"}
          </button>

          <div style={styles.safe}>
            <FaLock />
            <span>100% Secure Payments</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f1f3f6",
    padding: "30px",
    fontFamily: "Arial",
  },

  container: {
    maxWidth: "1300px",
    margin: "0 auto",
    display: "flex",
    gap: "25px",
    alignItems: "flex-start",
  },

  left: {
    flex: 2,
  },

  right: {
    flex: 1,
    background: "#fff",
    borderRadius: "14px",
    padding: "25px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    position: "sticky",
    top: "100px",
  },

  section: {
    background: "#fff",
    padding: "25px",
    borderRadius: "14px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },

  title: {
    marginBottom: "20px",
    fontSize: "22px",
    color: "#222",
  },

  inputGroup: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "18px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "0 15px",
    background: "#fafafa",
  },

  icon: {
    color: "#2874f0",
    fontSize: "16px",
  },

  input: {
    width: "100%",
    height: "50px",
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "15px",
  },

  textarea: {
    width: "100%",
    height: "90px",
    border: "none",
    outline: "none",
    background: "transparent",
    paddingTop: "15px",
    resize: "none",
    fontSize: "15px",
  },

  row: {
    display: "flex",
    gap: "15px",
  },

  smallInput: {
    flex: 1,
    height: "50px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    padding: "0 15px",
    outline: "none",
    fontSize: "15px",
    background: "#fafafa",
  },

  paymentContainer: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },

  paymentBox: {
    flex: 1,
    minWidth: "180px",
    padding: "18px",
    borderRadius: "12px",
    background: "#f8f9fb",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontWeight: "600",
    transition: "0.3s",
  },

  paymentIcon: {
    color: "#2874f0",
    fontSize: "22px",
  },

  summaryTitle: {
    marginBottom: "20px",
    fontSize: "22px",
  },

  products: {
    marginBottom: "20px",
  },

  product: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "18px",
    paddingBottom: "15px",
    borderBottom: "1px solid #eee",
  },

  productImg: {
    width: "70px",
    height: "70px",
    objectFit: "contain",
  },

  productName: {
    margin: 0,
    fontSize: "15px",
  },

  productQty: {
    margin: "5px 0 0",
    color: "#666",
    fontSize: "13px",
  },

  priceBox: {
    borderTop: "1px solid #eee",
    paddingTop: "15px",
  },

  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    color: "#444",
  },

  total: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
    fontSize: "20px",
    fontWeight: "bold",
  },

  orderBtn: {
    width: "100%",
    height: "52px",
    background: "#fb641b",
    border: "none",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "10px",
    marginTop: "25px",
    cursor: "pointer",
  },

  safe: {
    marginTop: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    color: "#666",
    fontSize: "14px",
  },

  error: {
    color: "red",
    marginBottom: "15px",
    fontWeight: "600",
  },
};