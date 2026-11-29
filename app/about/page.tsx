
import data from '../../data.json';
import { Resume, GitHub } from '../../components/ui';

export const metadata = {
  title: 'About',
};

const skills = [
  ['Languages', 'Python, C++, Java, JavaScript, TypeScript, SQL'],
  ['Web', 'HTML, CSS, React.js, Node.js'],
  ['Databases', 'MongoDB, Supabase, Firebase'],
  ['AI & data', 'ML fundamentals, Pandas, NumPy, Gemini API'],
  ['Developer tools', 'Git, GitHub'],
];

export default function Page() {
  return (
    <section className="section">
      <p className="kicker">ABOUT / 01</p>

      <h1 className="page-title">
        Always learning<span>.</span>
      </h1>

      <p className="intro">
        I'm a B.Tech Computer Science and Engineering student
        specializing in AI & ML at Sreenidhi University. My
        academic and personal projects explore computer vision,
        speech classification and full-stack analytics. I'm
        developing my programming and machine learning
        foundations and seeking AI/ML or software development
        internships where I can contribute, receive feedback
        and grow as an engineer.
      </p>

      <Resume />

      {/* Education */}
      <div className="section">
        <h2>Education</h2>

        <div className="panel education-timeline">
          <h3>Sreenidhi University, Hyderabad</h3>
          <p>
            B.Tech Computer Science and Engineering (AI & ML)
          </p>
          <p>2024–2028 · CGPA 7.4/10</p>
        </div>
      </div>

      {/* Technical Skills */}
      <div className="section">
        <h2>Toolkit</h2>

        <div className="project-grid skill-bento">
          {skills.map(([a, b], index) => (
            <div className="panel" key={a}>
              <span className="skill-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3>{a}</h3>

              <div className="tags">
                {b.split(', ').map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p>
          Foundational skills and technologies explored through
          coursework and projects; proficiency varies by tool.
        </p>
      </div>

      {/* Achievements */}
      <div className="section">
        <h2>Achievements & activities</h2>

        <div className="panel">
          <p>
            Code Sprint (Hack With India) — top 1,000 of
            3,000 teams.
          </p>

          <p>
            HackWithHyderabad 3.0 — participant, October 2026.
          </p>

          <p>
            Adobe University Hackathon and Forge Inspira
            Codeathon — participant.
          </p>
        </div>
      </div>

      {/* Certifications */}
      <div className="section">
        <p className="kicker">CREDENTIALS</p>

        <h2>Certifications</h2>

        <p className="intro">
          Coursework and online learning supporting my
          foundations in programming, computer science
          and artificial intelligence.
        </p>

        <div className="project-grid certification-grid">
          {data.certifications.map(c => (
            <div
              className="panel certificate-card"
              key={c.title}
            >
              <span
                className="certificate-icon"
                aria-hidden="true"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="6" />
                  <path d="M8 13l-2 9 6-3 6 3-2-9" />
                </svg>
              </span>

              <p className="kicker">{c.category}</p>

              <h3>{c.title}</h3>

              <p>{c.issuer}</p>

              <div className="certificate-actions">
                <a
                  className="button"
                  href={c.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View certificate ↗
                </a>

                <a
                  className="certificate-download"
                  href={c.file}
                  download
                >
                  Download ↓
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GitHub */}
      <GitHub />
    </section>
  );
}
