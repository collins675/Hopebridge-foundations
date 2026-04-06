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
    {
        name: "Facebook",
        url: "https://www.facebook.com/",
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.99h-2.54v-2.888h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.772-1.63 1.562v1.875h2.773l-.443 2.888h-2.33v6.99C18.343 21.128 22 16.991 22 12z" />
            </svg>
        ),
    },
    {
        name: "Instagram",
        url: "https://www.instagram.com/",
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M7.75 2h8.5C19.55 2 22 4.45 22 7.75v8.5C22 19.55 19.55 22 16.25 22h-8.5C4.45 22 2 19.55 2 16.25v-8.5C2 4.45 4.45 2 7.75 2zm0 1.5C5.4 3.5 3.5 5.4 3.5 7.75v8.5c0 2.35 1.9 4.25 4.25 4.25h8.5c2.35 0 4.25-1.9 4.25-4.25v-8.5c0-2.35-1.9-4.25-4.25-4.25h-8.5z" />
                <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 1.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm5.75-.88a1.13 1.13 0 100 2.25 1.13 1.13 0 000-2.25z" />
            </svg>
        ),
    },
    {
        name: "YouTube",
        url: "https://www.youtube.com/",
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M21.8 7.04a2.51 2.51 0 00-1.76-1.76C18.59 5 12 5 12 5s-6.59 0-8.04.28A2.51 2.51 0 001.95 7.04 26.05 26.05 0 001 12a26.05 26.05 0 00.95 4.96 2.51 2.51 0 001.76 1.76C5.41 19 12 19 12 19s6.59 0 8.04-.28a2.51 2.51 0 001.76-1.76A26.05 26.05 0 0023 12a26.05 26.05 0 00-.95-4.96zM9.75 15.02V8.98l5.5 3.02-5.5 3.02z" />
            </svg>
        ),
    },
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
                        placeholder=""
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
                        placeholder=""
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
                    <p style={styles.socialText}>Follow us on these platforms for updates and videos.</p>
                    <ul style={styles.socialList}>
                        {SOCIAL_LINKS.map((item) => (
                            <li key={item.name} style={styles.socialItem}>
                                <a href={item.url} target="_blank" rel="noopener noreferrer" style={styles.socialLink}>
                                    <span style={styles.socialIcon}>{item.icon}</span>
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
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 16px",
        borderRadius: 10,
        background: "#eef2ff",
        color: "#1e3a8a",
        textDecoration: "none",
        fontWeight: 600,
        boxShadow: "0 2px 7px rgba(15, 23, 42, 0.1)",
    },
    socialIcon: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 22,
        height: 22,
        color: "#1e3a8a",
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
