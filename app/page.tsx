import Link from "next/link";
import { jobs } from "@/lib/jobs";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">C</span>
            CareerConnect
          </Link>

          <nav className="nav">
            <a href="#openings">Open Positions</a>
            <a href="#benefits">Why Work With Us</a>
            <a href="#about">About</a>
            <a href="#openings" className="nav-button">
              View Jobs
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-content">
            <div className="eyebrow">
              ● Now hiring across the United States
            </div>

            <h1>Build your career from wherever you work best.</h1>

            <p>
              Explore flexible remote opportunities with a growing team that
              values reliability, communication, and people who take pride in
              doing great work.
            </p>

            <div className="hero-actions">
              <a href="#openings" className="primary-button">
                Explore open positions →
              </a>

              <a href="#benefits" className="secondary-button">
                Why join us
              </a>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container stats-grid">
            <div className="stat">
              <strong>100% Remote</strong>
              <span>Work from anywhere in the U.S.</span>
            </div>

            <div className="stat">
              <strong>5 Open Roles</strong>
              <span>Opportunities across multiple teams</span>
            </div>

            <div className="stat">
              <strong>Flexible</strong>
              <span>Schedules designed for remote teams</span>
            </div>
          </div>
        </section>

        <section className="section" id="openings">
          <div className="container">
            <div className="section-heading">
              <div>
                <h2>Current openings</h2>
                <p>
                  Find a role that matches your skills and take the next step
                  in your career.
                </p>
              </div>
            </div>

            <div className="jobs-grid">
              {jobs.map((job) => (
                <Link
                  key={job.slug}
                  href={`/jobs/${job.slug}`}
                  className="job-card"
                >
                  <div className="job-card-top">
                    <div>
                      <h3>{job.title}</h3>
                    </div>

                    <span className="job-arrow">→</span>
                  </div>

                  <div className="job-meta">
                    <span className="badge">{job.department}</span>
                    <span className="badge">{job.type}</span>
                    <span className="badge">{job.location}</span>
                  </div>

                  <p className="job-description">{job.description}</p>

                  <div className="job-footer">
                    <span>{job.salary}</span>
                    <span>View position →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="benefits" id="benefits">
          <div className="container section">
            <div className="section-heading">
              <div>
                <h2>Why work with us?</h2>
                <p>
                  We believe great work happens when people have the tools,
                  flexibility, and support they need.
                </p>
              </div>
            </div>

            <div className="benefits-grid">
              <div className="benefit">
                <div className="benefit-icon">⌂</div>
                <h3>Work remotely</h3>
                <p>
                  Enjoy the flexibility of working remotely without giving up
                  collaboration or team support.
                </p>
              </div>

              <div className="benefit">
                <div className="benefit-icon">↗</div>
                <h3>Grow your career</h3>
                <p>
                  Develop new skills and build meaningful experience while
                  working alongside a supportive team.
                </p>
              </div>

              <div className="benefit">
                <div className="benefit-icon">✓</div>
                <h3>Meaningful work</h3>
                <p>
                  Take ownership of your responsibilities and make a direct
                  contribution to the team's success.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="content-card">
              <h2>About our team</h2>
              <p>
                We are building a distributed team of dependable professionals
                across customer service, operations, administration, and
                support. Our remote-first approach gives talented people the
                opportunity to contribute from wherever they are based in the
                United States.
              </p>

              <p>
                We value clear communication, accountability, attention to
                detail, and a willingness to learn. If you're looking for a
                remote opportunity where your work matters, we'd love to hear
                from you.
              </p>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container">
            <div className="cta-box">
              <h2>Ready to take the next step?</h2>
              <p>
                Browse our current openings and find the position that fits
                your experience and career goals.
              </p>

              <a href="#openings" className="secondary-button">
                Browse open positions
              </a>
            </div>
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
            <a href="#openings">Open Positions</a>
            <a href="#about">About</a>
            <a href="#benefits">Benefits</a>
          </div>
        </div>
      </footer>
    </>
  );
}