import React, { useState, useEffect } from "react";
import API from "../api/axios";
import logo from "../assets/logo.jpeg";

function Dashboard() {
  const [stats, setStats] = useState([
    { title: "Total Children Rescued", value: 0, loading: true },
    { title: "In Rehabilitation", value: 0, loading: true },
    { title: "Enrolled in School", value: 0, loading: true },
    { title: "Total Donations (KES)", value: 0, loading: true },
  ]);
  const [children, setChildren] = useState([]);
  const [rehabilitations, setRehabilitations] = useState([]);
  const [educations, setEducations] = useState([]);
  const [editingChild, setEditingChild] = useState(null);
  const [editingRehab, setEditingRehab] = useState(null);
  const [editingEducation, setEditingEducation] = useState(null);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      const response = await API.get("/stats");
      const data = response.data;

      setStats([
        { title: "Total Children Rescued", value: data.childrenRescued || 0, loading: false },
        { title: "In Rehabilitation", value: data.inRehabilitation || 0, loading: false },
        { title: "Enrolled in School", value: data.enrolledInSchool || 0, loading: false },
        { title: "Total Donations (KES)", value: data.totalDonations || 0, loading: false },
      ]);
    } catch (err) {
      console.error("Error fetching stats:", err);
      setError("Failed to load dashboard data");
      setStats(prevStats => prevStats.map(stat => ({ ...stat, loading: false })));
    }
  };

  const fetchChildren = async () => {
    try {
      const response = await API.get("/children");
      setChildren(response.data);
    } catch (err) {
      console.error("Error fetching children:", err);
      setError("Failed to load children data");
    }
  };

  const fetchRehabilitations = async () => {
    try {
      const response = await API.get("/rehabilitation");
      setRehabilitations(response.data);
    } catch (err) {
      console.error("Error fetching rehabilitations:", err);
      setError("Failed to load rehabilitation data");
    }
  };

  const fetchEducations = async () => {
    try {
      const response = await API.get("/education");
      setEducations(response.data);
    } catch (err) {
      console.error("Error fetching educations:", err);
      setError("Failed to load education data");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await fetchStats();
      await fetchChildren();
      await fetchRehabilitations();
      await fetchEducations();
    };
    loadData();
  }, []);

  const handleEdit = (child) => {
    setEditingChild({ ...child });
  };

  const handleSave = async () => {
    try {
      await API.put(`/children/${editingChild.id}`, editingChild);
      setEditingChild(null);
      fetchChildren();
      fetchStats();
      alert("Child updated successfully!");
    } catch (err) {
      console.error("Error updating child:", err);
      alert("Failed to update child");
    }
  };

  const handleCancel = () => {
    setEditingChild(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this child?")) {
      try {
        await API.delete(`/children/${id}`);
        fetchChildren();
        fetchStats();
        alert("Child deleted successfully!");
      } catch (err) {
        console.error("Error deleting child:", err);
        alert("Failed to delete child");
      }
    }
  };

  const handleEditRehab = (rehab) => {
    setEditingRehab({ ...rehab });
  };

  const handleSaveRehab = async () => {
    try {
      await API.put(`/rehabilitation/${editingRehab.id}`, editingRehab);
      setEditingRehab(null);
      fetchRehabilitations();
      fetchStats();
      alert("Rehabilitation updated successfully!");
    } catch (err) {
      console.error("Error updating rehabilitation:", err);
      alert("Failed to update rehabilitation");
    }
  };

  const handleCancelRehab = () => {
    setEditingRehab(null);
  };

  const handleDeleteRehab = async (id) => {
    if (window.confirm("Are you sure you want to delete this rehabilitation record?")) {
      try {
        await API.delete(`/rehabilitation/${id}`);
        fetchRehabilitations();
        fetchStats();
        alert("Rehabilitation deleted successfully!");
      } catch (err) {
        console.error("Error deleting rehabilitation:", err);
        alert("Failed to delete rehabilitation");
      }
    }
  };

  const handleEditEducation = (education) => {
    setEditingEducation({ ...education });
  };

  const handleSaveEducation = async () => {
    try {
      await API.put(`/education/${editingEducation.id}`, editingEducation);
      setEditingEducation(null);
      fetchEducations();
      fetchStats();
      alert("Education enrollment updated successfully!");
    } catch (err) {
      console.error("Error updating education:", err);
      alert("Failed to update education enrollment");
    }
  };

  const handleCancelEducation = () => {
    setEditingEducation(null);
  };

  const handleDeleteEducation = async (id) => {
    if (window.confirm("Are you sure you want to delete this education enrollment?")) {
      try {
        await API.delete(`/education/${id}`);
        fetchEducations();
        fetchStats();
        alert("Education enrollment deleted successfully!");
      } catch (err) {
        console.error("Error deleting education:", err);
        alert("Failed to delete education enrollment");
      }
    }
  };

  if (error) {
    return (
      <div style={styles.container}>
        <h1 style={styles.mainTitle}>HopeBridge Dashboard</h1>
        <div style={styles.error}>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} style={styles.retryButton}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>HopeBridge Dashboard</h1>

      <div style={styles.cardContainer}>
        {stats.map((stat, index) => (
          <div key={index} style={styles.card}>
            <h3>{stat.title}</h3>
            <p style={styles.value}>
              {stat.loading ? (
                <span style={styles.loading}>Loading...</span>
              ) : (
                stat.value
              )}
            </p>
          </div>
        ))}
      </div>

      <div style={styles.childrenSection}>
        <h2 style={styles.sectionTitle}>Children Overview</h2>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>First Name</th>
                <th style={styles.th}>Last Name</th>
                <th style={styles.th}>Date of Birth</th>
                <th style={styles.th}>Gender</th>
                <th style={styles.th}>Date Rescued</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {children.map((child) => (
                <tr key={child.id}>
                  <td>{child.id}</td>
                  <td>
                    {editingChild && editingChild.id === child.id ? (
                      <input
                        type="text"
                        value={editingChild.FirstName}
                        onChange={(e) => setEditingChild({ ...editingChild, FirstName: e.target.value })}
                        style={styles.input}
                      />
                    ) : (
                      child.FirstName
                    )}
                  </td>
                  <td>
                    {editingChild && editingChild.id === child.id ? (
                      <input
                        type="text"
                        value={editingChild.LastName}
                        onChange={(e) => setEditingChild({ ...editingChild, LastName: e.target.value })}
                        style={styles.input}
                      />
                    ) : (
                      child.LastName
                    )}
                  </td>
                  <td>
                    {editingChild && editingChild.id === child.id ? (
                      <input
                        type="date"
                        value={editingChild.DateOfBirth ? editingChild.DateOfBirth.split('T')[0] : ''}
                        onChange={(e) => setEditingChild({ ...editingChild, DateOfBirth: e.target.value })}
                        style={styles.input}
                      />
                    ) : (
                      child.DateOfBirth ? new Date(child.DateOfBirth).toLocaleDateString() : ''
                    )}
                  </td>
                  <td>
                    {editingChild && editingChild.id === child.id ? (
                      <select
                        value={editingChild.Gender}
                        onChange={(e) => setEditingChild({ ...editingChild, Gender: e.target.value })}
                        style={styles.input}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    ) : (
                      child.Gender
                    )}
                  </td>
                  <td>
                    {editingChild && editingChild.id === child.id ? (
                      <input
                        type="date"
                        value={editingChild.DateRescued ? editingChild.DateRescued.split('T')[0] : ''}
                        onChange={(e) => setEditingChild({ ...editingChild, DateRescued: e.target.value })}
                        style={styles.input}
                      />
                    ) : (
                      child.DateRescued ? new Date(child.DateRescued).toLocaleDateString() : ''
                    )}
                  </td>
                  <td>
                    {editingChild && editingChild.id === child.id ? (
                      <select
                        value={editingChild.Status}
                        onChange={(e) => setEditingChild({ ...editingChild, Status: e.target.value })}
                        style={styles.input}
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    ) : (
                      child.Status
                    )}
                  </td>
                  <td>
                    {editingChild && editingChild.id === child.id ? (
                      <div>
                        <button onClick={handleSave} style={styles.saveButton}>Save</button>
                        <button onClick={handleCancel} style={styles.cancelButton}>Cancel</button>
                      </div>
                    ) : (
                      <div>
                        <button onClick={() => handleEdit(child)} style={styles.editButton}>Edit</button>
                        <button onClick={() => handleDelete(child.id)} style={styles.deleteButton}>Delete</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={styles.rehabSection}>
        <h2 style={styles.sectionTitle}>Rehabilitation Overview</h2>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Child Name</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Start Date</th>
                <th style={styles.th}>Notes</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rehabilitations.map((rehab) => {
                const child = children.find(c => c.id === rehab.childId);
                return (
                  <tr key={rehab.id}>
                    <td>{rehab.id}</td>
                    <td>
                      {editingRehab && editingRehab.id === rehab.id ? (
                        <select
                          value={editingRehab.childId}
                          onChange={(e) => setEditingRehab({ ...editingRehab, childId: parseInt(e.target.value) })}
                          style={styles.input}
                        >
                          {children.map((child) => (
                            <option key={child.id} value={child.id}>
                              {child.FirstName} {child.LastName}
                            </option>
                          ))}
                        </select>
                      ) : (
                        child ? `${child.FirstName} ${child.LastName}` : 'Unknown'
                      )}
                    </td>
                    <td>
                      {editingRehab && editingRehab.id === rehab.id ? (
                        <select
                          value={editingRehab.status}
                          onChange={(e) => setEditingRehab({ ...editingRehab, status: e.target.value })}
                          style={styles.input}
                        >
                          <option value="Ongoing">Ongoing</option>
                          <option value="Completed">Completed</option>
                          <option value="Paused">Paused</option>
                        </select>
                      ) : (
                        rehab.status
                      )}
                    </td>
                    <td>
                      {editingRehab && editingRehab.id === rehab.id ? (
                        <input
                          type="date"
                          value={editingRehab.startDate ? editingRehab.startDate.split('T')[0] : ''}
                          onChange={(e) => setEditingRehab({ ...editingRehab, startDate: e.target.value })}
                          style={styles.input}
                        />
                      ) : (
                        rehab.startDate ? new Date(rehab.startDate).toLocaleDateString() : ''
                      )}
                    </td>
                    <td>
                      {editingRehab && editingRehab.id === rehab.id ? (
                        <textarea
                          value={editingRehab.notes}
                          onChange={(e) => setEditingRehab({ ...editingRehab, notes: e.target.value })}
                          style={styles.input}
                        />
                      ) : (
                        rehab.notes
                      )}
                    </td>
                    <td>
                      {editingRehab && editingRehab.id === rehab.id ? (
                        <div>
                          <button onClick={handleSaveRehab} style={styles.saveButton}>Save</button>
                          <button onClick={handleCancelRehab} style={styles.cancelButton}>Cancel</button>
                        </div>
                      ) : (
                        <div>
                          <button onClick={() => handleEditRehab(rehab)} style={styles.editButton}>Edit</button>
                          <button onClick={() => handleDeleteRehab(rehab.id)} style={styles.deleteButton}>Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div style={styles.educationSection}>
        <h2 style={styles.sectionTitle}>Education Overview</h2>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Child Name</th>
                <th style={styles.th}>School Name</th>
                <th style={styles.th}>Enrollment Date</th>
                <th style={styles.th}>Grade</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Notes</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {educations.map((education) => {
                const child = children.find(c => c.id === education.childId);
                return (
                  <tr key={education.id}>
                    <td>{education.id}</td>
                    <td>
                      {editingEducation && editingEducation.id === education.id ? (
                        <select
                          value={editingEducation.childId}
                          onChange={(e) => setEditingEducation({ ...editingEducation, childId: parseInt(e.target.value) })}
                          style={styles.input}
                        >
                          {children.map((child) => (
                            <option key={child.id} value={child.id}>
                              {child.FirstName} {child.LastName}
                            </option>
                          ))}
                        </select>
                      ) : (
                        child ? `${child.FirstName} ${child.LastName}` : 'Unknown'
                      )}
                    </td>
                    <td>
                      {editingEducation && editingEducation.id === education.id ? (
                        <input
                          type="text"
                          value={editingEducation.schoolName}
                          onChange={(e) => setEditingEducation({ ...editingEducation, schoolName: e.target.value })}
                          style={styles.input}
                        />
                      ) : (
                        education.schoolName
                      )}
                    </td>
                    <td>
                      {editingEducation && editingEducation.id === education.id ? (
                        <input
                          type="date"
                          value={editingEducation.enrollmentDate ? editingEducation.enrollmentDate.split('T')[0] : ''}
                          onChange={(e) => setEditingEducation({ ...editingEducation, enrollmentDate: e.target.value })}
                          style={styles.input}
                        />
                      ) : (
                        education.enrollmentDate ? new Date(education.enrollmentDate).toLocaleDateString() : ''
                      )}
                    </td>
                    <td>
                      {editingEducation && editingEducation.id === education.id ? (
                        <input
                          type="text"
                          value={editingEducation.grade}
                          onChange={(e) => setEditingEducation({ ...editingEducation, grade: e.target.value })}
                          style={styles.input}
                        />
                      ) : (
                        education.grade
                      )}
                    </td>
                    <td>
                      {editingEducation && editingEducation.id === education.id ? (
                        <select
                          value={editingEducation.status}
                          onChange={(e) => setEditingEducation({ ...editingEducation, status: e.target.value })}
                          style={styles.input}
                        >
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                          <option value="Completed">Completed</option>
                        </select>
                      ) : (
                        education.status
                      )}
                    </td>
                    <td>
                      {editingEducation && editingEducation.id === education.id ? (
                        <textarea
                          value={editingEducation.notes}
                          onChange={(e) => setEditingEducation({ ...editingEducation, notes: e.target.value })}
                          style={styles.input}
                        />
                      ) : (
                        education.notes
                      )}
                    </td>
                    <td>
                      {editingEducation && editingEducation.id === education.id ? (
                        <div>
                          <button onClick={handleSaveEducation} style={styles.saveButton}>Save</button>
                          <button onClick={handleCancelEducation} style={styles.cancelButton}>Cancel</button>
                        </div>
                      ) : (
                        <div>
                          <button onClick={() => handleEditEducation(education)} style={styles.editButton}>Edit</button>
                          <button onClick={() => handleDeleteEducation(education.id)} style={styles.deleteButton}>Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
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
    filter: 'brightness(0.6)',
  },

  mainTitle: {
    fontSize: "36px",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: "30px",
    background: "linear-gradient(45deg, #2563eb, #ea580c)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 8px 25px rgba(37, 99, 235, 0.1)",
    border: "1px solid #e2e8f0",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },

  value: {
    fontSize: "32px",
    fontWeight: "bold",
    background: "linear-gradient(45deg, #2563eb, #ea580c)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: "10px 0",
  },

  loading: {
    color: "#64748b",
    fontSize: "18px",
    fontStyle: "italic",
  },

  error: {
    background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
    color: "#dc2626",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #fecaca",
    textAlign: "center",
    marginTop: "20px",
    boxShadow: "0 4px 15px rgba(220, 38, 38, 0.1)",
  },

  retryButton: {
    background: "linear-gradient(45deg, #dc2626, #ea580c)",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "transform 0.2s ease",
  },

  childrenSection: {
    marginTop: "40px",
  },

  sectionTitle: {
    color: "#1e293b",
    fontSize: "24px",
    fontWeight: "700",
    marginBottom: "20px",
    background: "linear-gradient(45deg, #2563eb, #ea580c)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },

  rehabSection: {
    marginTop: "40px",
  },

  educationSection: {
    marginTop: "40px",
  },

  tableContainer: {
    overflowX: "auto",
    marginTop: "20px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    boxShadow: "0 8px 25px rgba(37, 99, 235, 0.1)",
    borderRadius: "12px",
    overflow: "hidden",
  },

  th: {
    background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
    color: "white",
    padding: "15px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "14px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },

  td: {
    padding: "15px",
    borderBottom: "1px solid #e2e8f0",
  },

  input: {
    width: "100%",
    padding: "8px 12px",
    border: "2px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "14px",
    transition: "border-color 0.3s ease",
  },

  editButton: {
    background: "linear-gradient(45deg, #f59e0b, #ea580c)",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "12px",
    marginRight: "5px",
    transition: "transform 0.2s ease",
  },

  deleteButton: {
    background: "linear-gradient(45deg, #dc2626, #b91c1c)",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "12px",
    transition: "transform 0.2s ease",
  },

  saveButton: {
    background: "linear-gradient(45deg, #059669, #047857)",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "12px",
    marginRight: "5px",
    transition: "transform 0.2s ease",
  },

  cancelButton: {
    background: "linear-gradient(45deg, #6b7280, #4b5563)",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "12px",
    transition: "transform 0.2s ease",
  },
};

export default Dashboard;