import { useState, useEffect } from "react";
import API from "../api/axios";
import logo from "../assets/logo.jpeg";

function Donations() {
  const [form, setForm] = useState({
    donorName: "",
    amount: "",
    donationDate: "",
    purpose: "",
    notes: ""
  });

  const [donations, setDonations] = useState([]);
  const [editingDonation, setEditingDonation] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchDonations = async () => {
    try {
      const response = await API.get("/donations");
      setDonations(response.data);
    } catch (error) {
      console.error("Error fetching donations:", error);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingDonation) {
        await API.put(`/donations/${editingDonation.id}`, form);
        alert("Donation updated successfully!");
        setEditingDonation(null);
      } else {
        await API.post("/donations", form);
        alert("Donation saved successfully!");
      }
      fetchDonations();
      setForm({
        donorName: "",
        amount: "",
        donationDate: "",
        purpose: "",
        notes: ""
      });
    } catch (error) {
      console.error("Error saving donation:", error);
      alert("Error saving donation");
    }
  };

  const handleEdit = (donation) => {
    setEditingDonation(donation);
    setForm({
      donorName: donation.donorName || "",
      amount: donation.amount || "",
      donationDate: donation.donationDate ? donation.donationDate.split('T')[0] : "",
      purpose: donation.purpose || "",
      notes: donation.notes || ""
    });
  };

  const handleCancel = () => {
    setEditingDonation(null);
    setForm({
      donorName: "",
      amount: "",
      donationDate: "",
      purpose: "",
      notes: ""
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this donation?")) {
      try {
        await API.delete(`/donations/${id}`);
        alert("Donation deleted successfully!");
        fetchDonations();
      } catch (error) {
        console.error("Error deleting donation:", error);
        alert("Error deleting donation");
      }
    }
  };

  const totalDonations = donations.reduce((sum, donation) => sum + parseFloat(donation.amount || 0), 0);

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
          Donations Management
        </h2>
        <p style={{
          textAlign: "center",
          color: "#666",
          fontSize: "1.1em",
          marginBottom: "30px"
        }}>
          Record and manage donations for HopeBridge.
        </p>

        <div style={{
          background: "linear-gradient(45deg, #2563eb, #ea580c)",
          color: "white",
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center",
          marginBottom: "30px",
          boxShadow: "0 5px 15px rgba(37, 99, 235, 0.3)"
        }}>
          <h3 style={{ margin: "0", fontSize: "1.5em", fontWeight: "bold" }}>
            Total Donations: KES {totalDonations.toFixed(2)}
          </h3>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <h3 style={{
            color: "#333",
            marginBottom: "20px",
            fontSize: "1.4em",
            borderBottom: "2px solid #2563eb",
            paddingBottom: "10px"
          }}>
            {editingDonation ? "Edit Donation" : "Add New Donation"}
          </h3>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              Donor Name *
            </label>
            <input
              name="donorName"
              placeholder="Enter donor's full name"
              value={form.donorName}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              Amount (KES) *
            </label>
            <input
              type="number"
              step="0.01"
              name="amount"
              placeholder="0.00"
              value={form.amount}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              Donation Date *
            </label>
            <input
              type="date"
              name="donationDate"
              value={form.donationDate}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              Purpose
            </label>
            <input
              name="purpose"
              placeholder="e.g., General, Education, Rehabilitation"
              value={form.purpose}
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
              placeholder="Additional notes about the donation..."
              value={form.notes}
              onChange={handleChange}
              style={styles.textarea}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="submit" style={styles.submitButton}>
              {editingDonation ? "Update Donation" : "Save Donation"}
            </button>
            {editingDonation && (
              <button type="button" onClick={handleCancel} style={styles.cancelButton}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <h3 style={{
          color: "#333",
          marginBottom: "20px",
          fontSize: "1.8em",
          fontWeight: "bold",
          borderBottom: "2px solid #2563eb",
          paddingBottom: "10px"
        }}>
          Donation History
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "white",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)"
          }}>
            <thead>
              <tr style={{ background: "linear-gradient(45deg, #2563eb, #ea580c)", color: "white" }}>
                <th style={{ padding: "15px", textAlign: "left", fontWeight: "bold", fontSize: "1em" }}>Donor Name</th>
                <th style={{ padding: "15px", textAlign: "left", fontWeight: "bold", fontSize: "1em" }}>Amount</th>
                <th style={{ padding: "15px", textAlign: "left", fontWeight: "bold", fontSize: "1em" }}>Date</th>
                <th style={{ padding: "15px", textAlign: "left", fontWeight: "bold", fontSize: "1em" }}>Purpose</th>
                <th style={{ padding: "15px", textAlign: "left", fontWeight: "bold", fontSize: "1em" }}>Notes</th>
                <th style={{ padding: "15px", textAlign: "center", fontWeight: "bold", fontSize: "1em" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((donation, index) => (
                <tr key={donation.id} style={{
                  backgroundColor: index % 2 === 0 ? "#f8f9fa" : "white",
                  transition: "background-color 0.2s ease"
                }}
                  onMouseOver={(e) => e.target.closest('tr').style.backgroundColor = "#e3f2fd"}
                  onMouseOut={(e) => e.target.closest('tr').style.backgroundColor = index % 2 === 0 ? "#f8f9fa" : "white"}>
                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{donation.donorName}</td>
                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd", fontWeight: "bold", color: "#2563eb" }}>
                    KES {parseFloat(donation.amount).toFixed(2)}
                  </td>
                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                    {donation.donationDate ? new Date(donation.donationDate).toLocaleDateString() : ''}
                  </td>
                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{donation.purpose}</td>
                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{donation.notes}</td>
                  <td style={{ padding: "12px", borderBottom: "1px solid #ddd", textAlign: "center" }}>
                    <button onClick={() => handleEdit(donation)} style={{
                      background: "linear-gradient(45deg, #28a745, #20c997)",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      fontSize: "0.9em",
                      fontWeight: "bold",
                      cursor: "pointer",
                      marginRight: "5px",
                      transition: "transform 0.2s ease"
                    }}
                      onMouseOver={(e) => e.target.style.transform = "translateY(-1px)"}
                      onMouseOut={(e) => e.target.style.transform = "translateY(0)"}>
                      Edit
                    </button>
                    <button onClick={() => handleDelete(donation.id)} style={{
                      background: "linear-gradient(45deg, #dc3545, #fd7e14)",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      fontSize: "0.9em",
                      fontWeight: "bold",
                      cursor: "pointer",
                      transition: "transform 0.2s ease"
                    }}
                      onMouseOver={(e) => e.target.style.transform = "translateY(-1px)"}
                      onMouseOut={(e) => e.target.style.transform = "translateY(0)"}>
                      Delete
                    </button>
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
    marginTop: "10px"
  },
  cancelButton: {
    background: "linear-gradient(45deg, #6c757d, #495057)",
    color: "white",
    border: "none",
    padding: "14px 24px",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    marginTop: "10px"
  }
};

export default Donations;