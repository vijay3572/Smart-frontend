import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTruck,
  FaShieldAlt,
  FaTags,
  FaArrowRight,
  FaMobileAlt,
  FaLaptop,
  FaHeadphones,
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    name: "Mobile Phones",
    img: "/images/phone.jpg",
    type: "mobile",
    icon: <FaMobileAlt />,
  },
  {
    id: 2,
    name: "Laptops",
    img: "/images/laptop.jpg",
    type: "laptop",
    icon: <FaLaptop />,
  },
  {
    id: 3,
    name: "Earbuds",
    img: "/images/airpods.jpg",
    type: "earbuds",
    icon: <FaHeadphones />,
  },
];

const sliderProducts = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    price: "₹1,19,999",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab",
  },
  {
    id: 2,
    title: "MacBook Air M2",
    price: "₹89,999",
    image:
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
  },
  {
    id: 3,
    title: "AirPods Pro",
    price: "₹19,999",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.background = "#f1f3f6";

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === sliderProducts.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleCategoryClick = (type) => {
    navigate(`/products?category=${type}`);
  };

  const currentProduct = sliderProducts[currentSlide];

  return (
    <div style={styles.page}>
      {/* HERO SECTION */}
      <section style={styles.heroSection}>
        {/* LEFT */}
        <div style={styles.leftContent}>
          <div style={styles.badge}>
            ⚡ India's Smartest Electronics Store
          </div>

          <h1 style={styles.title}>
            Upgrade Your <br />
            Digital Lifestyle
          </h1>

          <p style={styles.subtitle}>
            Explore premium mobiles, laptops and accessories
            with best offers and lightning fast delivery.
          </p>

          <div style={styles.buttonGroup}>
            <button style={styles.shopBtn}>
              Shop Now
            </button>

            <button style={styles.exploreBtn}>
              Explore Deals
            </button>
          </div>

          {/* FEATURES */}
          <div style={styles.features}>
            <div style={styles.featureCard}>
              <FaTruck />
              <span>Fast Delivery</span>
            </div>

            <div style={styles.featureCard}>
              <FaShieldAlt />
              <span>Secure Payment</span>
            </div>

            <div style={styles.featureCard}>
              <FaTags />
              <span>Best Offers</span>
            </div>
          </div>
        </div>

        {/* RIGHT SLIDER */}
        <div style={styles.sliderCard}>
          <img
            src={currentProduct.image}
            alt="product"
            style={styles.sliderImage}
          />

          <div style={styles.overlay}></div>

          <div style={styles.sliderContent}>
            <p style={styles.offerText}>LIMITED OFFER</p>

            <h2 style={styles.bigTitle}>
              {currentProduct.title}
            </h2>

            <p style={styles.price}>
              Starting from {currentProduct.price}
            </p>

            <button style={styles.buyBtn}>
              Buy Now <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section style={styles.categorySection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.categoryTitle}>
            Shop by Category
          </h2>

          <button style={styles.viewAllBtn}>
            View All
          </button>
        </div>

        <div style={styles.categoryGrid}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              style={styles.categoryCard}
              onClick={() =>
                handleCategoryClick(cat.type)
              }
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-8px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0)";
              }}
            >
              <div style={styles.categoryTop}>
                <img
                  src={cat.img}
                  alt={cat.name}
                  style={styles.categoryImage}
                />
              </div>

              <div style={styles.categoryBottom}>
                <div style={styles.iconBox}>
                  {cat.icon}
                </div>

                <div>
                  <h3 style={styles.categoryName}>
                    {cat.name}
                  </h3>

                  <p style={styles.categoryDesc}>
                    Premium collection available
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    background: "#f1f3f6",
    padding: "30px 40px",
    boxSizing: "border-box",
    overflowX: "hidden",
  },

  heroSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "50px",
    marginTop: "40px",
    flexWrap: "wrap",
  },

  leftContent: {
    flex: 1,
    minWidth: "320px",
  },

  badge: {
    display: "inline-block",
    padding: "12px 28px",
    borderRadius: "999px",
    background: "#e8f0ff",
    color: "#2563eb",
    fontWeight: "700",
    marginBottom: "28px",
    fontSize: "18px",
  },

  title: {
    fontSize: "48px",
    lineHeight: "58px",
    margin: 0,
    fontWeight: "800",
    color: "#111827",
  },

  subtitle: {
    marginTop: "18px",
    fontSize: "16px",
    color: "#6b7280",
    lineHeight: "28px",
    maxWidth: "500px",
  },

  buttonGroup: {
    display: "flex",
    gap: "20px",
    marginTop: "35px",
  },

  shopBtn: {
    padding: "18px 38px",
    border: "none",
    borderRadius: "16px",
    background: "#2874f0",
    color: "#fff",
    fontWeight: "700",
    fontSize: "20px",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(40,116,240,0.3)",
  },

  exploreBtn: {
    padding: "18px 38px",
    borderRadius: "16px",
    border: "2px solid #2874f0",
    background: "#fff",
    color: "#2874f0",
    fontWeight: "700",
    fontSize: "20px",
    cursor: "pointer",
  },

  features: {
    display: "flex",
    gap: "20px",
    marginTop: "45px",
    flexWrap: "wrap",
  },

  featureCard: {
    background: "#fff",
    padding: "18px 28px",
    borderRadius: "18px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontWeight: "700",
    fontSize: "18px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
  },

  sliderCard: {
    width: "420px",
    height: "500px",
    borderRadius: "30px",
    background:
      "linear-gradient(135deg,#2874f0,#5b9cff)",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 25px 50px rgba(40,116,240,0.35)",
  },

  sliderImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.1))",
  },

  sliderContent: {
    position: "absolute",
    bottom: "40px",
    left: "40px",
    color: "#fff",
  },

  offerText: {
    fontSize: "20px",
    fontWeight: "700",
    letterSpacing: "1px",
  },

  bigTitle: {
    fontSize: "28px",
    margin: "0 0 10px 0",
    fontWeight: "800",
  },

  price: {
    fontSize: "16px",
    marginBottom: "18px",
  },

  buyBtn: {
    padding: "14px 28px",
    border: "none",
    borderRadius: "14px",
    background: "#fff",
    color: "#2874f0",
    fontWeight: "700",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "16px",
  },

  categorySection: {
    marginTop: "80px",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  categoryTitle: {
    fontSize: "30px",
    margin: 0,
    color: "#111827",
    fontWeight: "800",
  },

  viewAllBtn: {
    border: "none",
    background: "#2874f0",
    color: "#fff",
    padding: "12px 24px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700",
  },

  categoryGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
  },

  categoryCard: {
    background: "#fff",
    borderRadius: "24px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },

  categoryTop: {
    position: "relative",
    height: "200px",
    background: "#f3f7ff",
  },

  categoryImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  categoryBottom: {
    padding: "24px",
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  iconBox: {
    width: "60px",
    height: "60px",
    borderRadius: "16px",
    background: "#eff6ff",
    color: "#2874f0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "26px",
  },

  categoryName: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "700",
    color: "#111827",
  },

  categoryDesc: {
    marginTop: "6px",
    color: "#6b7280",
    fontSize: "15px",
  },
};

export default Home;