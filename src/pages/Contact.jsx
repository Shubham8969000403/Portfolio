import { useState } from "react";
import { AnimSection, SectionHeader } from "../components/UI.jsx";
import Icons from "../components/Icons.jsx";
import portfolioData from "../data/portfolioData.js";

/*
  EmailJS setup (one-time, free):
  1. Go to https://www.emailjs.com/ → Sign up free
  2. Add Email Service → connect your Gmail (sh.ubham8969000403@gmail.com)
  3. Create Email Template — use these variables: {{from_name}}, {{from_email}}, {{message}}
  4. Copy your Service ID, Template ID, Public Key
  5. Replace the three constants below:
*/
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";  // e.g. "template_xyz456"
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";   // e.g. "abcDEFghiJKL"

export default function Contact() {
  const [form, setForm]         = useState({ name: "", email: "", message: "" });
  const [errors, setErrors]     = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [sendError, setSendError] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.email.trim())   e.email   = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email format";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 10) e.message = "Message too short";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    setErrors(e);
    setSendError("");
    if (Object.keys(e).length > 0) return;

    setLoading(true);
    try {
      // Dynamically load EmailJS SDK
      if (!window.emailjs) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
        window.emailjs.init(EMAILJS_PUBLIC_KEY);
      }

      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  form.name,
        from_email: form.email,
        message:    form.message,
        to_email:   "sh.ubham8969000403@gmail.com",
        reply_to:   form.email,
      });

      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError("Failed to send message. Please email me directly at sh.ubham8969000403@gmail.com");
    } finally {
      setLoading(false);
    }
  };

  const inp = {
    width: "100%", padding: "14px 16px", borderRadius: 12, fontSize: 15,
    fontFamily: "inherit", outline: "none", boxSizing: "border-box",
    transition: "all 0.2s", background: "rgba(255,255,255,0.05)",
    color: "#f1f5f9",
  };
  const { personal } = portfolioData;

  return (
    <section id="contact" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader title="Contact Me" subtitle="let's connect" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="contact-grid">

          {/* Left */}
          <AnimSection delay={0}>
            <div>
              <h3 style={{ fontSize: 24, fontFamily: "'Playfair Display',serif", fontWeight: 700, margin: "0 0 16px", color: "#f1f5f9" }}>
                Let's Build Something Together
              </h3>
              <p style={{ fontSize: 16, color: "#94a3b8", lineHeight: 1.8, marginBottom: 40 }}>
                I'm actively looking for internship and entry-level opportunities. Whether you have a project idea, collaboration, or just want to connect — my inbox is always open!
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 40 }}>
                {[
                  { icon: <Icons.Mail />,   label: "Email",    value: personal.email,    href: `mailto:${personal.email}` },
                  { icon: <Icons.Phone />,  label: "Phone",    value: personal.phone,    href: `tel:${personal.phone}` },
                  { icon: <Icons.MapPin />, label: "Location", value: personal.location, href: "#" },
                ].map((item, i) => (
                  <a key={i} href={item.href} style={{ display: "flex", alignItems: "center", gap: 16, textDecoration: "none" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,51,51,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#ff3333", flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <p style={{ margin: 0, fontSize: 12, color: "#475569", textTransform: "uppercase", letterSpacing: 1 }}>{item.label}</p>
                      <p style={{ margin: 0, fontSize: 15, fontWeight: 500, color: "#e2e8f0" }}>{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social — GitHub + LinkedIn only */}
              <p style={{ fontSize: 13, color: "#475569", marginBottom: 16, fontFamily: "'Fira Code',monospace" }}>// social</p>
              <div style={{ display: "flex", gap: 12 }}>
                {[["github", personal.social.github], ["linkedin", personal.social.linkedin]].map(([type, url]) => (
                  <a key={type} href={url} target="_blank" rel="noreferrer" style={{
                    width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center",
                    justifyContent: "center", border: "1px solid rgba(255,255,255,0.1)",
                    color: "#94a3b8", textDecoration: "none", transition: "all 0.2s",
                  }}
                    onMouseOver={e => { e.currentTarget.style.borderColor = "#ff3333"; e.currentTarget.style.color = "#ff3333"; e.currentTarget.style.background = "rgba(255,51,51,0.1)"; }}
                    onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.background = "transparent"; }}
                  >
                    {type === "github" ? <Icons.GitHub /> : <Icons.LinkedIn />}
                  </a>
                ))}
              </div>
            </div>
          </AnimSection>

          {/* Right — Form */}
          <AnimSection delay={0.15}>
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 36 }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 12px", color: "#f1f5f9" }}>Message Sent!</h3>
                  <p style={{ color: "#94a3b8", margin: "0 0 24px" }}>
                    Thanks for reaching out! I'll reply to <strong style={{ color: "#ff3333" }}>{form.email || "your email"}</strong> within 24 hours.
                  </p>
                  <button onClick={() => setSubmitted(false)} style={{ padding: "10px 24px", borderRadius: 10, background: "#ff3333", color: "#fff", border: "none", cursor: "none", fontWeight: 600 }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {[
                    { key: "name",  label: "Full Name",     type: "text",  placeholder: "John Doe" },
                    { key: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
                  ].map(field => (
                    <div key={field.key}>
                      <label style={{ display: "block", fontSize: 14, fontWeight: 500, marginBottom: 8, color: "#94a3b8" }}>{field.label}</label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key]}
                        onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                        style={{ ...inp, border: `1px solid ${errors[field.key] ? "#ef4444" : "rgba(255,255,255,0.1)"}` }}
                        onFocus={e => e.target.style.borderColor = "#ff3333"}
                        onBlur={e => e.target.style.borderColor = errors[field.key] ? "#ef4444" : "rgba(255,255,255,0.1)"}
                      />
                      {errors[field.key] && <p style={{ margin: "6px 0 0", fontSize: 12, color: "#ef4444" }}>{errors[field.key]}</p>}
                    </div>
                  ))}

                  <div>
                    <label style={{ display: "block", fontSize: 14, fontWeight: 500, marginBottom: 8, color: "#94a3b8" }}>Message</label>
                    <textarea
                      placeholder="Tell me about your project or opportunity..."
                      value={form.message}
                      rows={5}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      style={{ ...inp, border: `1px solid ${errors.message ? "#ef4444" : "rgba(255,255,255,0.1)"}`, resize: "vertical" }}
                      onFocus={e => e.target.style.borderColor = "#ff3333"}
                      onBlur={e => e.target.style.borderColor = errors.message ? "#ef4444" : "rgba(255,255,255,0.1)"}
                    />
                    {errors.message && <p style={{ margin: "6px 0 0", fontSize: 12, color: "#ef4444" }}>{errors.message}</p>}
                  </div>

                  {sendError && (
                    <div style={{ padding: "12px 16px", borderRadius: 10, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", fontSize: 13, lineHeight: 1.5 }}>
                      {sendError}
                    </div>
                  )}

                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                      padding: "14px", borderRadius: 12,
                      background: loading ? "rgba(255,51,51,0.5)" : "linear-gradient(135deg,#ff3333,#cc2222)",
                      color: "#fff", border: "none", cursor: loading ? "not-allowed" : "none",
                      fontSize: 16, fontWeight: 600, transition: "all 0.3s",
                      boxShadow: "0 4px 20px rgba(255,51,51,0.3)",
                    }}
                  >
                    {loading
                      ? <><span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⏳</span> Sending...</>
                      : <><Icons.Send /> Send Message</>
                    }
                  </button>

                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", textAlign: "center", fontFamily: "'Fira Code',monospace", margin: 0 }}>
                    // powered by EmailJS — message goes directly to my Gmail
                  </p>
                </div>
              )}
            </div>
          </AnimSection>
        </div>
      </div>
      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important}}@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </section>
  );
}
