import { jobs } from "@/lib/jobs";
import { notFound } from "next/navigation";
import Link from "next/link";
import ApplyForm from "./ApplyForm";

export function generateStaticParams() {
  return jobs.map((job) => ({
    slug: job.slug,
  }));
}

export default function JobPage({
  params,
}: {
  params: { slug: string };
}) {
  const job = jobs.find((item) => item.slug === params.slug);

  if (!job) {
    notFound();
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">C</span>
            CareerConnect
          </Link>

          <nav className="nav">
            <Link href="/#openings">Open Positions</Link>
            <Link href="/#benefits">Why Work With Us</Link>
            <Link href="/#about">About</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="job-hero">
          <div className="container job-hero-content">
            <Link href="/#openings" className="back-link">
              ← Back to all openings
            </Link>

            <h1>{job.title}</h1>

            <p className="job-hero-description">
              {job.description}
            </p>

            <div className="job-details">
              <span className="detail">📍 {job.location}</span>
              <span className="detail">💼 {job.type}</span>
              <span className="detail">🕐 {job.schedule}</span>
              <span className="detail">💰 {job.salary}</span>
              <span className="detail">🏢 {job.department}</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container job-layout">
            <div>
              <div className="content-card">
                <h2>About the role</h2>
                <p>{job.description}</p>
              </div>

              <div className="content-card">
                <h2>What you'll do</h2>

                <ul>
                  {job.responsibilities.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="content-card">
                <h2>What we're looking for</h2>

                <ul>
                  {job.requirements.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="content-card">
                <h2>What we offer</h2>

                <ul>
                  {job.benefits.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="sidebar">
              <div className="apply-card">
                <h2>Apply for this role</h2>

                <p>
                  Interested in joining the team? Complete the application
                  below and our hiring team will review your information.
                </p>

                <ApplyForm
                  jobSlug={job.slug}
                  jobTitle={job.title}
                />
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">CareerConnect</div>
            <p>Remote career opportunities across the United States.</p>
          </div>

          <div className="footer-links">
            <Link href="/#openings">Open Positions</Link>
            <Link href="/#about">About</Link>
            <Link href="/#benefits">Benefits</Link>
          </div>
        </div>
      </footer>
    </>
  );
}