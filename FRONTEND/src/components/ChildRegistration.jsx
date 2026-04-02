import { useState, useEffect } from "react";
import API from "../api/axios";
import logo from "../assets/logo.jpeg";

function ChildRegistration() {
  const [child, setChild] = useState({
    FirstName: "",
    LastName: "",
    DateOfBirth: "",
    Gender: "",
    DateRescued: "",
    Status: ""
  });

  const [children, setChildren] = useState([]);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setChild({ ...child, [e.target.name]: e.target.value });
  };

  // 🔹 Fetch children from backend
  const fetchChildren = async () => {
    try {
      const response = await API.get("/children");
      setChildren(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // 🔹 Run once when page loads
  useEffect(() => {
    const loadData = async () => {
      await fetchChildren();
    };
    loadData();
  }, []);

  // 🔹 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Sending data:", child); // 👈 debug

      const response = await API.post("/children", child);

      console.log("Response:", response.data);

      alert("Child registered successfully!");

      fetchChildren();

      setChild({
        FirstName: "",
        LastName: "",
        DateOfBirth: "",
        Gender: "",
        DateRescued: "",
        Status: ""
      });

    } catch (error) {
      console.error("FULL ERROR:", error);
      alert("Error registering child");
    }
  };
  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>Child Registration</h1>
      <p style={styles.subtitle}>Register rescued children into the HopeBridge system</p>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>First Name</label>
          <input
            name="FirstName"
            placeholder="Enter first name"
            value={child.FirstName}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Last Name</label>
          <input
            name="LastName"
            placeholder="Enter last name"
            value={child.LastName}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Date of Birth</label>
          <input
            type="date"
            name="DateOfBirth"
            value={child.DateOfBirth}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Gender</label>
          <select
            name="Gender"
            value={child.Gender}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Date Rescued</label>
          <input
            type="date"
            name="DateRescued"
            value={child.DateRescued}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Status</label>
          <select
            name="Status"
            value={child.Status}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Rehabilitated">Rehabilitated</option>
          </select>
        </div>

        <button type="submit" style={styles.submitButton}>Register Child</button>
      </form>

      {/* TABLE */}
      <div style={styles.tableSection}>
        <h2 style={styles.sectionTitle}>Registered Children</h2>

        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>First Name</th>
                <th style={styles.th}>Last Name</th>
                <th style={styles.th}>Date of Birth</th>
                <th style={styles.th}>Gender</th>
                <th style={styles.th}>Date Rescued</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>

            <tbody>
              {children.map((c, index) => (
                <tr key={index}>
                  <td style={styles.td}>{c.FirstName}</td>
                  <td style={styles.td}>{c.LastName}</td>
                  <td style={styles.td}>{c.DateOfBirth ? new Date(c.DateOfBirth).toLocaleDateString() : ''}</td>
                  <td style={styles.td}>{c.Gender}</td>
                  <td style={styles.td}>{c.DateRescued ? new Date(c.DateRescued).toLocaleDateString() : ''}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: c.Status === 'Active' ? '#dcfce7' : c.Status === 'Rehabilitated' ? '#dbeafe' : '#f3f4f6',
                      color: c.Status === 'Active' ? '#166534' : c.Status === 'Rehabilitated' ? '#1e40af' : '#374151'
                    }}>
                      {c.Status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: `linear-gradient(rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.3)), url(${logo})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight: "100vh",
    filter: 'brightness(1.0)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },

  mainTitle: {
    fontSize: "36px",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: "10px",
    background: "linear-gradient(45deg, #2563eb, #ea580c)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },

  subtitle: {
    textAlign: "center",
    color: "#64748b",
    fontSize: "16px",
    marginBottom: "40px",
    fontWeight: "500"
  },

  form: {
    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 20px 40px rgba(37, 99, 235, 0.1)",
    marginBottom: "50px",
    maxWidth: "600px",
    margin: "0 auto 50px auto"
  },

  inputGroup: {
    marginBottom: "25px"
  },

  label: {
    display: "block",
    marginBottom: "8px",
    color: "#374151",
    fontWeight: "600",
    fontSize: "14px"
  },

  input: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    fontSize: "16px",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    boxSizing: "border-box",
    backgroundColor: "#ffffff"
  },

  select: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    fontSize: "16px",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
    cursor: "pointer"
  },

  submitButton: {
    background: "linear-gradient(45deg, #2563eb, #ea580c)",
    color: "white",
    border: "none",
    padding: "16px 32px",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    width: "100%",
    marginTop: "10px"
  },

  tableSection: {
    marginTop: "50px"
  },

  sectionTitle: {
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "25px",
    background: "linear-gradient(45deg, #2563eb, #ea580c)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textAlign: "center"
  },

  tableContainer: {
    overflowX: "auto",
    background: "white",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(37, 99, 235, 0.1)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    borderRadius: "12px",
    overflow: "hidden"
  },

  th: {
    background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
    color: "white",
    padding: "18px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "14px",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },

  td: {
    padding: "18px",
    borderBottom: "1px solid #e2e8f0",
    color: "#374151"
  },

  statusBadge: {
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  }
};

export default ChildRegistration;