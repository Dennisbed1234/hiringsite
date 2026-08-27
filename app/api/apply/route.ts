import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { jobs } from "@/lib/jobs";

// Set up the Gmail SMTP transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { jobSlug, name, email, phone, resumeLink, coverNote, honeypot } = body;

  // Simple bot trap — real users never fill this hidden field
  if (honeypot) {
    return NextResponse.json({ ok: true }); // silently accept, do nothing
  }

  if (!name || !email || !jobSlug) {
    return NextResponse.json({ error: "name, email, and job are required" }, { status: 400 });
  }

  const job = jobs.find((j) => j.slug === jobSlug);
  if (!job) {
    return NextResponse.json({ error: "invalid job" }, { status: 400 });
  }

  try {
    await transporter.sendMail({
      from: `"${name}" <${process.env.GMAIL_USER}>`, // Gmail requires your address here
      to: process.env.HIRING_EMAIL!,
      replyTo: email, // Replies will go to the applicant's email
      subject: `New application: ${job.title} — ${name}`,
      text: `
New job application received.

Position: ${job.title}
Name: ${name}
Email: ${email}
Phone: ${phone || "(not provided)"}
Resume/portfolio link: ${resumeLink || "(not provided)"}

Cover note:
${coverNote || "(none)"}
      `.trim(),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Nodemailer Error:", err);
    return NextResponse.json({ error: "failed to send application" }, { status: 500 });
  }
}
