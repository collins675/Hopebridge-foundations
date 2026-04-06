import { useState } from "react";
import API from "../api/axios";
import logo from "../assets/logo.jpeg";

const INITIAL_FORM = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

const SOCIAL_LINKS = [
    { name: "Facebook", url: "https://www.facebook.com/" },
    { name: "Instagram", url: "https://www.instagram.com/" },
    { name: "YouTube", url: "https://www.youtube.com/" },
];

const validate = (values) => {
    const errors = {};
    if (!values.name.trim()) errors.name = "Please enter your name.";
    if (!values.email.trim()) {
        errors.email = "Please enter your email address.";
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(values.email)) errors.email = "Please enter a valid email address.";
    }
    if (!values.subject.trim()) errors.subject = "Please enter a subject.";
    if (!values.message.trim()) {
        errors.message = "Please enter your message.";
    } else if (values.message.trim().length < 15) {
        errors.message = "Message must be at least 15 characters.";
    }
    return errors;
};

function Contact() {
    const [form, setForm] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("");

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
        setStatus("");
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate(form);
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setStatus("Please fix validation issues before submitting.");
            return;
        }

        try {
            await API.post("/contact", form);
            setStatus("Thank you! Your message has been sent successfully.");
            setForm(INITIAL_FORM);
            setErrors({});
        } catch (error) {
            console.error("Error sending message:", error);
            setStatus("Sorry, there was an error sending your message. Please try again.");
        }
    };

    return (
        <main style={styles.page}>
            <section style={styles.contactCard}>
                <h2 style={styles.title}>Contact HopeBridge</h2>
                <p style={styles.subtitle}>
                    For project support, collaboration, or questions, send us a message.
                </p>

                {status && <div style={status.includes("Thank") ? styles.success : styles.error}>{status}</div>}

                <form onSubmit={onSubmit} style={styles.form} noValidate>
                    <label style={styles.label} htmlFor="name">Your Name *</label>
                    <input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        style={styles.input}
                        placeholder="Jane Doe"
                        aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span style={styles.errorText}>{errors.name}</span>}

                    <label style={styles.label} htmlFor="email">Email Address *</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={onChange}
                        style={styles.input}
                        placeholder="jane@example.com"
                        aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span style={styles.errorText}>{errors.email}</span>}

                    <label style={styles.label} htmlFor="subject">Subject *</label>
                    <input
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={onChange}
                        style={styles.input}
                        placeholder="How can we help you?"
                        aria-invalid={Boolean(errors.subject)}
                    />
                    {errors.subject && <span style={styles.errorText}>{errors.subject}</span>}

                    <label style={styles.label} htmlFor="message">Message *</label>
                    <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={onChange}
                        style={{ ...styles.input, ...styles.textarea }}
                        placeholder="Share details about your inquiry..."
                        rows={6}
                        aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span style={styles.errorText}>{errors.message}</span>}

                    <button type="submit" style={styles.button}>Send Message</button>
                </form>

                <div style={styles.socialSection}>
                    <h3 style={styles.socialTitle}>Social Media</h3>
                    <p style={styles.socialText}>Connect with us on these platforms for updates and videos.</p>
                    <ul style={styles.socialList}>
                        {SOCIAL_LINKS.map((item) => (
                            <li key={item.name} style={styles.socialItem}>
                                <a href={item.url} target="_blank" rel="noopener noreferrer" style={styles.socialLink}>
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div style={styles.videoEmbedWrapper}>
                        <iframe
                            title="HopeBridge introduction"
                            width="100%"
                            height="220"
                            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            style={styles.videoEmbed}
                        />
                    </div>
                </div>
            </section>
        </main>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        padding: "30px 20px 50px",
        background: `linear-gradient(rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.3)), url(${logo})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        filter: 'brightness(1.0)',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    contactCard: {
        maxWidth: 960,
        margin: "0 auto",
        background: "white",
        borderRadius: 18,
        boxShadow: "0 16px 30px rgba(15, 23, 42, 0.12)",
        padding: 24,
        display: "grid",
        gap: 24,
    },
    title: {
        fontSize: "2rem",
        color: "#1e3a8a",
        margin: 0,
        textAlign: "center",
    },
    subtitle: {
        color: "#334155",
        textAlign: "center",
        maxWidth: 680,
        margin: "0 auto",
    },
    form: {
        display: "grid",
        gap: 14,
    },
    label: {
        color: "#1f2937",
        fontWeight: 600,
        marginBottom: 6,
        fontSize: "0.95rem",
    },
    input: {
        width: "100%",
        padding: "12px 14px",
        borderRadius: 10,
        border: "1px solid #cbd5e1",
        outline: "none",
        fontSize: "0.95rem",
        color: "#0f172a",
        boxShadow: "inset 0 1px 2px rgba(15, 23, 42, 0.1)",
    },
    textarea: {
        minHeight: 130,
        resize: "vertical",
    },
    button: {
        marginTop: 8,
        padding: "12px 22px",
        backgroundColor: "#0d6efd",
        color: "#fff",
        border: "none",
        borderRadius: 10,
        fontWeight: 700,
        letterSpacing: "0.02em",
        cursor: "pointer",
    },
    socialSection: {
        borderTop: "1px solid #e2e8f0",
        paddingTop: 16,
    },
    socialTitle: {
        margin: 0,
        fontSize: "1.3rem",
        color: "#1d4ed8",
    },
    socialText: {
        color: "#4b5563",
        margin: "8px 0 14px",
    },
    socialList: {
        listStyle: "none",
        padding: 0,
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        margin: 0,
    },
    socialItem: {},
    socialLink: {
        display: "inline-block",
        padding: "7px 14px",
        borderRadius: 8,
        background: "#eef2ff",
        color: "#1e3a8a",
        textDecoration: "none",
        fontWeight: 600,
        boxShadow: "0 2px 7px rgba(15, 23, 42, 0.1)",
    },
    videoEmbedWrapper: {
        marginTop: 16,
        borderRadius: 14,
        overflow: "hidden",
        maxWidth: "100%",
    },
    videoEmbed: {
        border: 0,
        minHeight: 220,
    },
    errorText: {
        color: "#b91c1c",
        fontSize: "0.85rem",
        marginTop: 4,
    },
    error: {
        color: "#b91c1c",
        backgroundColor: "#fef2f2",
        border: "1px solid #fecaca",
        borderRadius: 8,
        padding: "10px 12px",
        textAlign: "center",
    },
    success: {
        color: "#065f46",
        backgroundColor: "#dcfce7",
        border: "1px solid #86efac",
        borderRadius: 8,
        padding: "10px 12px",
        textAlign: "center",
    },
};

export default Contact;
