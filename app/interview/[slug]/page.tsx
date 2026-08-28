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
      <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <p className="text-slate-500">We couldn't find that position.</p>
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
      <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <div className="max-w-md w-full text-center">
          <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center">
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">You're all set, {name.split(" ")[0]}.</h1>
          <p className="text-slate-500">
            We've received your application and interview responses for {job.title}. We'll be in touch by email.
          </p>
          <p className="text-slate-400 text-sm mt-4">
            If an offer is extended, background verification will be completed by a licensed
            third-party provider as required by law.
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-8 text-blue-600 font-semibold hover:text-blue-700"
          >
            ← Back to all openings
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="max-w-xl mx-auto">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-blue-600">
              Question {step + 1} of {questions.length}
            </span>
            <span className="text-sm text-slate-400">{job.title}</span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div
          key={step}
          className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm animate-[fadeIn_0.4s_ease-out]"
        >
          <h1 className="text-2xl font-bold text-slate-900 leading-snug mb-6">
            {current.prompt}
          </h1>

          {current.type === "text" ? (
            <textarea
              autoFocus
              value={currentAnswer}
              onChange={(e) => updateAnswer(e.target.value)}
              rows={5}
              placeholder="Type your answer here..."
              className="w-full rounded-xl border border-slate-300 p-4 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          ) : (
            <div className="flex flex-col gap-3">
              {current.options.map((option) => {
                const selected = currentAnswer === option;
                return (
                  <button
                    key={option}
                    onClick={() => updateAnswer(option)}
                    className={`text-left px-5 py-4 rounded-xl border font-medium transition-colors ${
                      selected
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-300 text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="text-slate-400 font-medium disabled:opacity-0 hover:text-slate-600"
            >
              ← Back
            </button>

            <button
              onClick={handleNext}
              disabled={!currentAnswer.trim() || submitting}
              className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? "Submitting..." : isLastStep ? "Submit responses →" : "Next →"}
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
