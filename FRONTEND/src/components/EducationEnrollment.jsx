import { useState, useEffect } from "react";
import API from "../api/axios";
import logo from "../assets/logo.jpeg";

function EducationEnrollment() {
  const [form, setForm] = useState({
    childId: "",
    schoolName: "",
    enrollmentDate: "",
    grade: "",
    status: "Active",
    notes: ""
  });

  const [enrollments, setEnrollments] = useState([]);
  const [children, setChildren] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchEnrollments = async () => {
    try {
      const response = await API.get("/education");
      setEnrollments(response.data);
    } catch (error) {
      console.error("Error fetching enrollments:", error);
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
      await fetchEnrollments();
      await fetchChildren();
    };
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/education", form);
      alert("Education enrollment saved successfully!");
      fetchEnrollments();
      setForm({
        childId: "",
        schoolName: "",
        enrollmentDate: "",
        grade: "",
        status: "Active",
        notes: ""
      });
    } catch (error) {
      console.error("Error saving enrollment:", error);
      alert("Error saving enrollment");
    }
  };

  const getChildName = (childId) => {
    const child = children.find(c => c.id === childId);
    return child ? `${child.FirstName} ${child.LastName}` : "Unknown";
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>Education Enrollment</h1>
      <p style={styles.subtitle}>Manage school enrollment for rescued children.</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Child</label>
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
          <label style={styles.label}>School Name</label>
          <input
            name="schoolName"
            placeholder="Enter school name"
            value={form.schoolName}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Enrollment Date</label>
          <input
            type="date"
            name="enrollmentDate"
            value={form.enrollmentDate}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Grade</label>
          <input
            name="grade"
            placeholder="Enter grade"
            value={form.grade}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            required
            style={styles.select}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Notes</label>
          <textarea
            name="notes"
            placeholder="Enter any additional notes"
            value={form.notes}
            onChange={handleChange}
            style={styles.textarea}
          />
        </div>

        <button type="submit" style={styles.submitButton}>Save Enrollment</button>
      </form>

      <div style={styles.tableSection}>
        <h2 style={styles.sectionTitle}>Existing Enrollments</h2>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Child Name</th>
                <th style={styles.th}>School Name</th>
                <th style={styles.th}>Enrollment Date</th>
                <th style={styles.th}>Grade</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td style={styles.td}>{getChildName(enrollment.childId)}</td>
                  <td style={styles.td}>{enrollment.schoolName}</td>
                  <td style={styles.td}>{enrollment.enrollmentDate ? new Date(enrollment.enrollmentDate).toLocaleDateString() : ''}</td>
                  <td style={styles.td}>{enrollment.grade}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: enrollment.status === 'Active' ? '#dcfce7' : enrollment.status === 'Completed' ? '#dbeafe' : '#f3f4f6',
                      color: enrollment.status === 'Active' ? '#166534' : enrollment.status === 'Completed' ? '#1e40af' : '#374151'
                    }}>
                      {enrollment.status}
                    </span>
                  </td>
                  <td style={styles.td}>{enrollment.notes}</td>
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

  textarea: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    fontSize: "16px",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
    minHeight: "80px",
    resize: "vertical"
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

export default EducationEnrollment;