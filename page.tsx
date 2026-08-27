import { jobs } from "@/lib/jobs";
import { notFound } from "next/navigation";
import ApplyForm from "./ApplyForm";

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export default function JobPage({ params }: { params: { slug: string } }) {
  const job = jobs.find((j) => j.slug === params.slug);
  if (!job) return notFound();

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 16px" }}>
      <a href="/" style={{ color: "#4f7cff", fontSize: 14, textDecoration: "none" }}>
        ← Back to all openings
      </a>

      <h1 style={{ fontSize: 26, marginTop: 16, marginBottom: 4 }}>{job.title}</h1>
      <div style={{ color: "#999", fontSize: 14, marginBottom: 24 }}>
        {job.department} · {job.type} · Remote (U.S.)
      </div>

      <p style={{ lineHeight: 1.6, marginBottom: 20 }}>{job.description}</p>

      <h3 style={{ fontSize: 16, marginBottom: 8 }}>Requirements</h3>
      <ul style={{ lineHeight: 1.8, marginBottom: 32, paddingLeft: 20 }}>
        {job.requirements.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>

      <ApplyForm jobSlug={job.slug} jobTitle={job.title} />
    </main>
  );
}
