import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/products/${id}/`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.log(err));
  }, [id]);

  if (!product) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h2>;
  }

  // ✅ fallback values
  const discount = product.discount || 10;
  const rating = product.rating || 4.3;
  const buyers = product.buyers || 500;
  const stock = product.stock || 10;
  const brand = product.brand || "TechVibe";

  const finalPrice = product.price - (product.price * discount / 100);

  return (
    <div style={styles.container}>
      
      {/* LEFT SIDE IMAGE */}
      <div style={styles.left}>
        <img
          src={product.image || "https://via.placeholder.com/300"}
          alt={product.name}
          style={styles.img}
        />

        <button style={styles.cartBtn} onClick={() => addToCart(product)}>
          🛒 ADD TO CART
        </button>

        <button style={styles.buyBtn}>
          ⚡ BUY NOW
        </button>
      </div>

      {/* RIGHT SIDE DETAILS */}
      <div style={styles.right}>
        <h1 style={styles.title}>{product.name}</h1>

        <p style={styles.rating}>
          ⭐ {rating} | {buyers}+ buyers
        </p>

        <div style={styles.priceRow}>
          <span style={styles.price}>₹{finalPrice}</span>
          <span style={styles.oldPrice}>₹{product.price}</span>
          <span style={styles.discount}>{discount}% off</span>
        </div>

        <p><b>Brand:</b> {brand}</p>
        <p><b>Category:</b> {product.category}</p>

        <p>
          <b>Status:</b>{" "}
          <span style={{ color: stock > 0 ? "green" : "red" }}>
            {stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </p>

        {/* DESCRIPTION */}
        <div style={styles.descBox}>
          <h3>Description</h3>
          <p>{product.description}</p>
        </div>

        {/* OFFERS */}
        <div style={styles.offerBox}>
          <h3>Available Offers</h3>
          <p>✔ 10% Instant Discount on Bank Cards</p>
          <p>✔ Free Delivery</p>
          <p>✔ No Cost EMI Available</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

const styles = {
  container: {
    display: "flex",
    gap: "40px",
    padding: "30px",
    flexWrap: "wrap",
    justifyContent: "center",
    fontFamily: "Poppins",
    background: "#f1f3f6",
    minHeight: "100vh",
  },

  left: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  img: {
    width: "320px",
    height: "350px",
    objectFit: "contain",
  },

  cartBtn: {
    marginTop: "15px",
    padding: "12px",
    width: "100%",
    background: "#ff9f00",
    border: "none",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "6px",
  },

  buyBtn: {
    marginTop: "10px",
    padding: "12px",
    width: "100%",
    background: "#fb641b",
    border: "none",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "6px",
  },

  right: {
    maxWidth: "500px",
  },

  title: {
    fontSize: "26px",
    fontWeight: "600",
  },

  rating: {
    color: "green",
    marginTop: "5px",
    fontWeight: "500",
  },

  priceRow: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginTop: "10px",
  },

  price: {
    fontSize: "28px",
    fontWeight: "bold",
  },

  oldPrice: {
    textDecoration: "line-through",
    color: "#999",
  },

  discount: {
    color: "green",
    fontWeight: "600",
  },

  descBox: {
    marginTop: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "8px",
  },

  offerBox: {
    marginTop: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "8px",
  },
};