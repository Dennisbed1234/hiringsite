import Link from "next/link";
import { jobs } from "@/lib/jobs";

export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 16px" }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>We're Hiring — Remote (U.S.)</h1>
      <p style={{ color: "#999", marginBottom: 32 }}>
        Fully remote positions. Open to U.S.-based applicants only.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {jobs.map((job) => (
          <Link
            key={job.slug}
            href={`/jobs/${job.slug}`}
            style={{
              display: "block",
              background: "#1a1d24",
              border: "1px solid #333",
              borderRadius: 10,
              padding: 20,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ fontWeight: 600, fontSize: 18 }}>{job.title}</div>
            <div style={{ color: "#999", fontSize: 14, marginTop: 4 }}>
              {job.department} · {job.type}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
