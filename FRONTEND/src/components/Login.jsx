
import React, { useState } from "react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

function Login() {
    const [credentials, setCredentials] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        if (credentials.username === "kiprutocollins@gmail.com" && credentials.password === "collins123") {
            localStorage.setItem("isAuthenticated", "true");
            localStorage.setItem("user", credentials.username);
            navigate("/");
        } else {
            setError("Invalid username or password");
        }
        setLoading(false);
    };

    const styles = {
        container: {
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "radial-gradient(circle at center, #2563eb 0%, #f59e0b 50%, #ea580c 100%)",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        },
        loginCard: {
            background: "white",
            borderRadius: "20px",
            padding: "40px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
            width: "100%",
            maxWidth: "400px",
            textAlign: "center"
        },
        logo: {
            marginBottom: "10px"
        },
        logoImage: {
            width: "200px",
            height: "200px",
            marginBottom: "20px",
            display: "block",
            marginLeft: "auto",
            marginRight: "auto"
        },
        tagline: {
            color: "#1e40af",
            fontSize: "18px",
            fontWeight: "600",
            marginBottom: "20px",
            lineHeight: "1.4",
            textAlign: "center"
        },
        form: {
            display: "flex",
            flexDirection: "column",
            gap: "20px"
        },
        inputGroup: {
            textAlign: "left"
        },
        label: {
            display: "block",
            marginBottom: "5px",
            color: "#374151",
            fontWeight: "500"
        },
        input: {
            width: "100%",
            padding: "12px 16px",
            border: "2px solid #e5e7eb",
            borderRadius: "10px",
            fontSize: "16px",
            transition: "border-color 0.3s ease",
            boxSizing: "border-box"
        },
        button: {
            background: "linear-gradient(45deg, #1e40af, #ea580c)",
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
        error: {
            backgroundColor: "#fef2f2",
            color: "#dc2626",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #fecaca",
            marginBottom: "20px",
            fontSize: "14px"
        },
        demoCredentials: {
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#f3f4f6",
            borderRadius: "8px",
            fontSize: "14px",
            color: "#6b7280"
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.loginCard}>
                <div style={styles.logo}>
                    <img src={logo} alt="HopeBridge Logo" style={styles.logoImage} />
                    <div style={styles.tagline}>Bridging street children from vulnerability to hope</div>
                </div>
                <form onSubmit={handleSubmit} style={styles.form}>
                    {error && <div style={styles.error}>{error}</div>}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Username</label>
                        <input
                            type="text"
                            name="username"
                            value={credentials.username}
                            onChange={handleChange}
                            required
                            style={styles.input}
                            placeholder="Enter your username"
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={credentials.password}
                            onChange={handleChange}
                            required
                            style={styles.input}
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        style={styles.button}
                        disabled={loading}
                    >
                        {loading ? "Signing In..." : "Sign In"}
                    </button>
                </form>
                <div style={styles.demoCredentials}>


                </div>
            </div>
        </div>
    );
}

export default Login;