import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { jobs } from "@/lib/jobs";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { jobSlug, name, email, answers } = body;

  if (!name || !email || !jobSlug || !answers) {
    return NextResponse.json({ error: "missing required fields" }, { status: 400 });
  }

  const job = jobs.find((j) => j.slug === jobSlug);
  if (!job) {
    return NextResponse.json({ error: "invalid job" }, { status: 400 });
  }

  const answersText = Object.entries(answers)
    .map(([question, answer]) => `${question}\n${answer}\n`)
    .join("\n");

  try {
    await transporter.sendMail({
      from: `"CareerConnect" <${process.env.GMAIL_USER}>`,
      to: process.env.HIRING_EMAIL!,
      replyTo: email,
      subject: `CareerConnect — Interview responses: ${job.title} — ${name}`,
      text: `
Interview responses received.

Position: ${job.title}
Name: ${name}
Email: ${email}

${answersText}
      `.trim(),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Nodemailer Error:", err);
    return NextResponse.json({ error: "failed to send interview responses" }, { status: 500 });
  }
}
