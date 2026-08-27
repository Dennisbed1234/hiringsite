import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { jobs } from "@/lib/jobs";

const resend = new Resend(process.env.RESEND_API_KEY);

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
    await resend.emails.send({
      from: "Hiring Site <onboarding@resend.dev>", // swap for your verified domain once set up
      to: process.env.HIRING_EMAIL!,
      reply_to: email,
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
    console.error(err);
    return NextResponse.json({ error: "failed to send application" }, { status: 500 });
  }
}
