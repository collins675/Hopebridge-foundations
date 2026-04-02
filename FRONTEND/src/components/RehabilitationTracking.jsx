import { useState, useEffect } from "react";
import API from "../api/axios";
import logo from "../assets/logo.jpeg";

function RehabilitationTracking() {
  const [form, setForm] = useState({
    childId: "",
    status: "",
    startDate: "",
    notes: ""
  });

  const [rehabilitations, setRehabilitations] = useState([]);
  const [children, setChildren] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchRehabilitations = async () => {
    try {
      const response = await API.get("/rehabilitation");
      setRehabilitations(response.data);
    } catch (error) {
      console.error("Error fetching rehabilitations:", error);
    }
  };

  const fetchChildren = async () => {
    try {
      const response = await API.get("/children");
      setChildren(response.data);
    } catch (error) {
      console.error("Error fetching children:", error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await fetchRehabilitations();
      await fetchChildren();
    };
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/rehabilitation", form);
      alert("Rehabilitation saved successfully!");
      fetchRehabilitations();
      setForm({
        childId: "",
        status: "",
        startDate: "",
        notes: ""
      });
    } catch (error) {
      console.error("Error saving rehabilitation:", error);
      alert("Error saving rehabilitation");
    }
  };

  return (
    <div style={{
      padding: "30px",
      minHeight: "100vh",
      background: `linear-gradient(rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.3)), url(${logo})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      filter: 'brightness(1.0)',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
        marginBottom: "20px"
      }}>
        <h2 style={{
          color: "#333",
          marginBottom: "10px",
          textAlign: "center",
          fontSize: "2.5em",
          fontWeight: "bold",
          background: "linear-gradient(45deg, #2563eb, #ea580c)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          Rehabilitation Tracking
        </h2>
        <p style={{
          textAlign: "center",
          color: "#666",
          fontSize: "1.1em",
          marginBottom: "30px"
        }}>
          Monitor and track rehabilitation progress for HopeBridge children.
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <h3 style={{
            color: "#333",
            marginBottom: "20px",
            fontSize: "1.4em",
            borderBottom: "2px solid #2563eb",
            paddingBottom: "10px"
          }}>
            Add Rehabilitation Record
          </h3>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              Select Child *
            </label>
            <select
              name="childId"
              value={form.childId}
              onChange={handleChange}
              required
              style={styles.select}
            >
              <option value="">Select Child</option>
              {children.map((child) => (
                <option key={child.id} value={child.id}>
                  {child.FirstName} {child.LastName}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              Rehabilitation Status *
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              required
              style={styles.select}
            >
              <option value="">Select Status</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
              <option value="Discontinued">Discontinued</option>
            </select>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              Start Date
            </label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              Notes
            </label>
            <textarea
              name="notes"
              placeholder="Additional notes about the rehabilitation..."
              value={form.notes}
              onChange={handleChange}
              style={styles.textarea}
            />
          </div>

          <button type="submit" style={styles.submitButton}>
            Save Rehabilitation Record
          </button>
        </form>

        <h3 style={{
          color: "#333",
          marginBottom: "20px",
          fontSize: "1.8em",
          fontWeight: "bold",
          borderBottom: "2px solid #2563eb",
          paddingBottom: "10px"
        }}>
          Rehabilitation Records
        </h3>

        {rehabilitations.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "40px",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            borderRadius: "10px",
            color: "#666",
            fontSize: "1.1em"
          }}>
            No rehabilitation records found.
          </div>
        ) : (
          <div style={{ display: "grid", gap: "20px" }}>
            {rehabilitations.map((rehab) => {
              const child = children.find(c => c.id === rehab.childId);
              const getStatusColor = (status) => {
                switch (status) {
                  case "Ongoing": return "#28a745";
                  case "Completed": return "#007bff";
                  case "On Hold": return "#ffc107";
                  case "Discontinued": return "#dc3545";
                  default: return "#6c757d";
                }
              };

              return (
                <div key={rehab.id} style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  padding: "20px",
                  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #e9ecef",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease"
                }}
                  onMouseOver={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.15)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)";
                  }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                    <h4 style={{ margin: "0", color: "#333", fontSize: "1.2em" }}>
                      Record #{rehab.id}
                    </h4>
                    <span style={{
                      backgroundColor: getStatusColor(rehab.status),
                      color: "white",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "0.9em",
                      fontWeight: "bold"
                    }}>
                      {rehab.status}
                    </span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                    <div>
                      <strong style={{ color: "#2563eb" }}>Child:</strong>
                      <p style={{ margin: "5px 0", color: "#333" }}>
                        {child ? `${child.FirstName} ${child.LastName}` : 'Unknown'}
                      </p>
                    </div>
                    <div>
                      <strong style={{ color: "#2563eb" }}>Start Date:</strong>
                      <p style={{ margin: "5px 0", color: "#333" }}>
                        {rehab.startDate ? new Date(rehab.startDate).toLocaleDateString() : 'Not specified'}
                      </p>
                    </div>
                  </div>

                  {rehab.notes && (
                    <div>
                      <strong style={{ color: "#FF6B35" }}>Notes:</strong>
                      <p style={{ margin: "5px 0", color: "#666", fontStyle: "italic" }}>
                        {rehab.notes}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  form: {
    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 20px 40px rgba(37, 99, 235, 0.1)",
    marginBottom: "50px",
    maxWidth: "500px",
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
  select: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "16px",
    transition: "border-color 0.3s ease",
    boxSizing: "border-box",
    backgroundColor: "white"
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "16px",
    transition: "border-color 0.3s ease",
    boxSizing: "border-box"
  },
  textarea: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "16px",
    transition: "border-color 0.3s ease",
    boxSizing: "border-box",
    minHeight: "80px",
    resize: "vertical"
  },
  submitButton: {
    background: "linear-gradient(45deg, #2563eb, #ea580c)",
    color: "white",
    border: "none",
    padding: "14px 24px",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    width: "100%"
  }
};

export default RehabilitationTracking;