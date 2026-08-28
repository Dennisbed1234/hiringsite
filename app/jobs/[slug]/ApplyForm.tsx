"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ApplyForm({
  jobSlug,
  jobTitle,
}: {
  jobSlug: string;
  jobTitle: string;
}) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeLink, setResumeLink] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setStatus("submitting");

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobSlug,
          name,
          email,
          phone,
          resumeLink,
          coverNote,
          honeypot,
        }),
      });

      if (!response.ok) {
        throw new Error("Application failed");
      }

      setStatus("sent");
      router.push(
        `/interview/${jobSlug}?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`
      );
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="success-box">
        <strong>Application received!</strong>
        <br />
        <br />
        Taking you to a few quick interview questions for the{" "}
        <strong>{jobTitle}</strong> position...
      </div>
    );
  }

  return (
    <form
      className="application-form"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          opacity: 0,
        }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label>
        Full name *
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          required
        />
      </label>

      <label>
        Email address *
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </label>

      <label>
        Phone number
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="(555) 123-4567"
        />
      </label>

      <label>
        Resume / portfolio link
        <input
          type="url"
          value={resumeLink}
          onChange={(e) => setResumeLink(e.target.value)}
          placeholder="https://..."
        />
      </label>

      <label>
        Cover note
        <textarea
          value={coverNote}
          onChange={(e) => setCoverNote(e.target.value)}
          placeholder="Tell us briefly about yourself and why you're interested in this position."
        />
      </label>

      <button
        className="submit-button"
        type="submit"
        disabled={status === "submitting"}
      >
        {status === "submitting"
          ? "Submitting application..."
          : "Submit application →"}
      </button>

      {status === "error" && (
        <div className="error-message">
          We couldn't submit your application right now. Please try again.
        </div>
      )}
    </form>
  );
}
