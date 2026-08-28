"use client";

import { useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { jobs } from "@/lib/jobs";

type Question =
  | { type: "text"; prompt: string }
  | { type: "choice"; prompt: string; options: string[] };

export default function InterviewPage() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const name = searchParams.get("name") ?? "";
  const email = searchParams.get("email") ?? "";
  const job = jobs.find((j) => j.slug === params.slug);

  const questions: Question[] = job
    ? [
        { type: "text", prompt: `What interests you about the ${job.title} role?` },
        { type: "text", prompt: "Tell us about relevant experience you'd bring to this role." },
        {
          type: "text",
          prompt: "Describe a time you had to handle a difficult customer or situation. What did you do?",
        },
        {
          type: "text",
          prompt:
            "How do you stay organized and communicate progress when working remotely, without in-person supervision?",
        },
        { type: "text", prompt: "When could you start, and what's your weekly availability?" },
        {
          type: "text",
          prompt: "Do you have reliable internet and a quiet place to work remotely?",
        },
        {
          type: "choice",
          prompt: "How would you like to be paid?",
          options: ["Weekly", "Bi-weekly"],
        },
        {
          type: "choice",
          prompt: "How would you like to receive your wages?",
          options: ["Check deposit", "Direct deposit (ACH)"],
        },
        { type: "text", prompt: "Anything else you'd like us to know?" },
      ]
    : [];

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(""));
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  if (!job) {
    return (
      <main className="interview-shell">
        <p style={{ textAlign: "center", color: "#69758a" }}>We couldn't find that position.</p>
      </main>
    );
  }

  const isLastStep = step === questions.length - 1;
  const current = questions[step];
  const currentAnswer = answers[step];

  function updateAnswer(value: string) {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = value;
      return next;
    });
  }

  async function handleNext() {
    if (!isLastStep) {
      setStep((s) => s + 1);
      return;
    }

    if (!job) return;

    setSubmitting(true);
    setError("");

    const answerMap = Object.fromEntries(
      questions.map((q, i) => [q.prompt, answers[i]])
    );

    try {
      const res = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobSlug: job.slug, name, email, answers: answerMap }),
      });

      if (!res.ok) throw new Error("failed");
      setDone(true);
    } catch {
      setError("We couldn't submit your responses right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <main className="interview-done">
        <div className="interview-done-inner">
          <div className="interview-done-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1>You're all set, {name.split(" ")[0]}.</h1>
          <p>
            We've received your application and interview responses for {job.title}. We'll be in touch by email.
          </p>
          <p className="interview-done-disclosure">
            If an offer is extended, background verification will be completed by a licensed
            third-party provider as required by law.
          </p>
          <button onClick={() => router.push("/")} className="interview-done-back">
            ← Back to all openings
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="interview-shell">
      <div className="interview-container">
        <div className="interview-progress-row">
          <span className="interview-progress-label">
            Question {step + 1} of {questions.length}
          </span>
          <span className="interview-progress-job">{job.title}</span>
        </div>
        <div className="interview-progress-track">
          <div
            className="interview-progress-fill"
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div key={step} className="interview-card">
          <h1 className="interview-question">{current.prompt}</h1>

          {current.type === "text" ? (
            <textarea
              autoFocus
              value={currentAnswer}
              onChange={(e) => updateAnswer(e.target.value)}
              rows={5}
              placeholder="Type your answer here..."
              className="interview-textarea"
            />
          ) : (
            <div className="interview-choices">
              {current.options.map((option) => (
                <button
                  key={option}
                  onClick={() => updateAnswer(option)}
                  className={`choice-option${currentAnswer === option ? " selected" : ""}`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {error && <div className="error-message">{error}</div>}

          <div className="interview-actions">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="interview-back"
            >
              ← Back
            </button>

            <button
              onClick={handleNext}
              disabled={!currentAnswer.trim() || submitting}
              className="interview-next"
            >
              {submitting ? "Submitting..." : isLastStep ? "Submit responses →" : "Next →"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
