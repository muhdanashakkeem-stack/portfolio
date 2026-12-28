import { Award, CheckCircle2 } from "lucide-react";

const EDUCATION_ROWS = [
  {
    qualification: "Diploma (EEE)",
    institution: "St. Mary's Polytechnic College, Palakkad, Valliyode",
    board: "Kerala State Technical Board",
    year: "2026",
    score: "—",
  },
  {
    qualification: "Class 12",
    institution: "Gopal Memorial Vocational Higher Secondary School",
    board: "Kerala State HSE",
    year: "2024",
    score: "60%",
  },
  {
    qualification: "Class 10",
    institution: "B.E.M",
    board: "Kerala State Board",
    year: "2022",
    score: "70%",
  },
];

const ADDITIONAL_QUALIFICATIONS = [
  "Full Stack Python Developer",
  "NSQF Level 4 – Field Technician, Air Conditioner",
];

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">02 // Education &amp; Credentials</span>
          <h2 className="section-title">Education &amp; Additional Qualifications</h2>
          <p className="section-subtitle">
            Academic background and certified technical qualifications from my resume.
          </p>
        </div>

        <div className="edu-layout">
          <div className="glass-card edu-table-wrap">
            <table className="edu-table">
              <thead>
                <tr>
                  <th>Qualification</th>
                  <th>Institution</th>
                  <th>Board / University</th>
                  <th>Year</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                {EDUCATION_ROWS.map((row) => (
                  <tr key={row.qualification}>
                    <td>{row.qualification}</td>
                    <td>{row.institution}</td>
                    <td>{row.board}</td>
                    <td>{row.year}</td>
                    <td>{row.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="glass-card qual-card" id="qualifications">
            <h3>
              <Award size={20} color="#ff7000" />
              Additional Qualifications
            </h3>
            <ul className="qual-list">
              {ADDITIONAL_QUALIFICATIONS.map((item) => (
                <li key={item} className="qual-item">
                  <CheckCircle2 size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
