import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("ALL");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data); // ✅ debug
        setProducts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // ✅ SAFE FILTER
  const filteredProducts =
    category === "ALL"
      ? products
      : products.filter(
          (p) =>
            p.category &&
            p.category.toLowerCase() === category.toLowerCase()
        );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🛍️ Products</h2>

      {/* CATEGORY */}
      <div style={styles.categoryBar}>
        {["ALL", "MOBILE", "LAPTOP", "EARBUDS"].map((cat) => (
          <button
            key={cat}
            style={{
              ...styles.catBtn,
              background: category === cat ? "#2874f0" : "#fff",
              color: category === cat ? "#fff" : "#333",
            }}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      <div style={styles.grid}>
        {filteredProducts.map((p) => (
          <div key={p.id} style={styles.card}>
            
            {/* ✅ IMAGE CLICK → DETAILS */}
            <img
              src={p.image || "https://via.placeholder.com/150"} // fallback
              alt={p.name}
              style={styles.img}
              onClick={() => {
                console.log("Clicked ID:", p.id); // debug
                navigate(`/product/${p.id}`);
              }}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/150"; // fallback if broken
              }}
            />

            {/* DETAILS */}
            <div style={styles.info}>
              <h3 style={styles.name}>{p.name}</h3>

              <p style={styles.price}>₹{p.price}</p>

              <p style={styles.rating}>⭐ 4.5</p>

              <button
                style={styles.btn}
                onClick={() => addToCart(p)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "20px",
    maxWidth: "1100px",
    margin: "auto",
    fontFamily: "Poppins",
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "30px",
    fontWeight: "600",
  },

  categoryBar: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "25px",
    flexWrap: "wrap",
  },

  catBtn: {
    padding: "8px 16px",
    borderRadius: "20px",
    border: "1px solid #ddd",
    cursor: "pointer",
    fontWeight: "500",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "0.3s",
  },

  img: {
    width: "100%",
    height: "160px",
    objectFit: "contain",
    cursor: "pointer",
  },

  info: {
    marginTop: "10px",
  },

  name: {
    fontSize: "16px",
    fontWeight: "600",
  },

  price: {
    color: "#388e3c",
    fontWeight: "bold",
    margin: "5px 0",
  },

  rating: {
    fontSize: "13px",
    color: "#555",
  },

  btn: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    background: "linear-gradient(135deg, #00c853, #009624)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
};