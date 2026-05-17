import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaBoxOpen,
  FaEnvelope,
  FaShoppingCart,
  FaClipboardList,
  FaBolt,
} from "react-icons/fa";

const Navbar = ({ cartCount }) => {
  const links = [
    {
      text: "Home",
      path: "/",
      icon: <FaHome />,
    },
    {
      text: "Products",
      path: "/products",
      icon: <FaBoxOpen />,
    },
    {
      text: "Contact",
      path: "/contact",
      icon: <FaEnvelope />,
    },
    {
      text: `Cart (${cartCount})`,
      path: "/cart",
      icon: <FaShoppingCart />,
    },
    {
      text: "My Orders",
      path: "/orders",
      icon: <FaClipboardList />,
    },
  ];

  return (
    <nav style={styles.navbar}>
      {/* LEFT LOGO */}
      <div style={styles.logoSection}>
        <div style={styles.logoIcon}>
          <FaBolt />
        </div>

        <div>
          <h2 style={styles.logoText}>TechVibe</h2>
          <p style={styles.logoSub}>Smart Shopping</p>
        </div>
      </div>

      {/* RIGHT NAV LINKS */}
      <div style={styles.linksContainer}>
        {links.map(({ text, path, icon }) => (
          <NavLink
            key={text}
            to={path}
            style={({ isActive }) => ({
              ...styles.link,
              color: isActive ? "#2874f0" : "#222",
              background: isActive ? "#eef5ff" : "transparent",
            })}
          >
            <span style={styles.linkIcon}>{icon}</span>
            {text}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;

const styles = {
  navbar: {
    width: "100%",
    height: "78px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 35px",
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 1000,
    boxSizing: "border-box",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    borderBottom: "1px solid #f1f1f1",
  },

  // LOGO
  logoSection: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  logoIcon: {
    width: "52px",
    height: "52px",
    borderRadius: "16px",
    background: "linear-gradient(135deg,#2874f0,#00c6ff)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "22px",
    boxShadow: "0 4px 14px rgba(40,116,240,0.3)",
  },

  logoText: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "800",
    color: "#2874f0",
    fontFamily: "Poppins, sans-serif",
    lineHeight: "24px",
  },

  logoSub: {
    margin: 0,
    fontSize: "12px",
    color: "#777",
    fontWeight: "500",
    fontFamily: "Poppins, sans-serif",
  },

  // NAV LINKS
  linksContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  link: {
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 16px",
    borderRadius: "12px",
    fontSize: "15px",
    fontWeight: "600",
    transition: "0.3s",
    fontFamily: "Poppins, sans-serif",
  },

  linkIcon: {
    fontSize: "16px",
  },
};