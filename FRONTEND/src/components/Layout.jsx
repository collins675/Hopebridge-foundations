import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Layout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* Sidebar */}
      <div style={{
        width: "250px",
        backgroundColor: "#1f2937",
        color: "white",
        padding: "20px"
      }}>
        <Link to="/" style={{ textDecoration: "none", color: "white" }}>
          <img src={logo} alt="HopeBridge Logo" style={styles.logoImage} />
        </Link>
        <hr />

        <div style={{ marginTop: "20px" }}>
          <Link to="/" style={linkStyle}>Dashboard</Link>
          <Link to="/children" style={linkStyle}>Child Registration</Link>
          <Link to="/rehab" style={linkStyle}>Rehabilitation</Link>
          <Link to="/schools" style={linkStyle}>School Assignment</Link>
          <Link to="/reports" style={linkStyle}>Reports</Link>
          <Link to="/users" style={linkStyle}>Users</Link>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px", backgroundColor: "#f3f4f6" }}>
        {children}
      </div>

    </div>
  );
}

const linkStyle = {
  display: "block",
  color: "white",
  textDecoration: "none",
  marginBottom: "15px"
};

const styles = {
  logoImage: {
    width: "100%",
    maxWidth: "200px",
    height: "auto",
    marginBottom: "10px",
  },
};

export default Layout;