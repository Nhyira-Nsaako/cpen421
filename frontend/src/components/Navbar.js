import { Link } from "react-router-dom";
import "../App.css";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#4a90e2",
      padding: "10px 30px",
      color: "white",
      borderBottomLeftRadius: "12px",
      borderBottomRightRadius: "12px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ margin: 0 }}>IMS</h2>
      <div>
        <Link to="/" style={navLinkStyle}>Login</Link>
        <Link to="/inventory" style={navLinkStyle}>Inventory</Link>
        <Link to="/add" style={navLinkStyle}>Add Item</Link>
      </div>
    </nav>
  );
}

const navLinkStyle = {
  color: "white",
  textDecoration: "none",
  marginLeft: "20px",
  fontWeight: "bold",
};

export default Navbar;
