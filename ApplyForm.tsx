"use client";

import { useState } from "react";

export default function ApplyForm({ jobSlug, jobTitle }: { jobSlug: string; jobTitle: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeLink, setResumeLink] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [honeypot, setHoneypot] = useState(""); // bots fill this, humans never see it
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobSlug, name, email, phone, resumeLink, coverNote, honeypot }),
      });

      if (!res.ok) throw new Error("failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div style={{ background: "#1a1d24", border: "1px solid #333", borderRadius: 10, padding: 20 }}>
        Thanks for applying to <strong>{jobTitle}</strong> — we've received your application and will
        be in touch if it's a fit.
      </div>
    );
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#1a1d24",
    color: "#e6e6e6",
    border: "1px solid #333",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    marginTop: 4,
    marginBottom: 14,
    boxSizing: "border-box",
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ fontSize: 16, marginBottom: 12 }}>Apply for this role</h3>

      {/* Honeypot field — hidden from real users via CSS, bots fill it in */}
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        style={{ position: "absolute", left: "-9999px" }}
        tabIndex={-1}
        autoComplete="off"
      />

      <label style={{ fontSize: 13 }}>
        Full name *
        <input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} required />
      </label>

      <label style={{ fontSize: 13 }}>
        Email *
        <input
          type="email"
          style={inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>

      <label style={{ fontSize: 13 }}>
        Phone
        <input style={inputStyle} value={phone} onChange={(e) => setPhone(e.target.value)} />
      </label>

      <label style={{ fontSize: 13 }}>
        Resume / portfolio link
        <input
          style={inputStyle}
          placeholder="https://..."
          value={resumeLink}
          onChange={(e) => setResumeLink(e.target.value)}
        />
      </label>

      <label style={{ fontSize: 13 }}>
        Cover note
        <textarea
          style={{ ...inputStyle, minHeight: 100 }}
          value={coverNote}
          onChange={(e) => setCoverNote(e.target.value)}
        />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        style={{
          background: status === "submitting" ? "#333" : "#4f7cff",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          padding: "10px 24px",
          fontSize: 14,
          cursor: status === "submitting" ? "not-allowed" : "pointer",
        }}
      >
        {status === "submitting" ? "Submitting..." : "Submit application"}
      </button>

      {status === "error" && (
        <p style={{ color: "#ff6b6b", marginTop: 12, fontSize: 13 }}>
          Something went wrong — please try again.
        </p>
      )}
    </form>
  );
}
