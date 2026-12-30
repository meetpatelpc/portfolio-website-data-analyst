import React from "react";
import { PROFILE } from "@/data/portfolio";

export function PrintResume() {
  return (
    <article className="print-resume" aria-hidden="true">
      <header className="pr-header">
        <h1>{PROFILE.name.toUpperCase()}</h1>
        <p className="pr-role">{PROFILE.role.toUpperCase()}</p>
        <p className="pr-contact">
          {PROFILE.shortLocation} &nbsp;|&nbsp; {PROFILE.phone} &nbsp;|&nbsp; {PROFILE.email}
        </p>
        <p className="pr-contact">
          GitHub: {PROFILE.githubHandle} &nbsp;|&nbsp; LinkedIn: {PROFILE.linkedinHandle}
        </p>
      </header>

      <section className="pr-section">
        <h2>SUMMARY</h2>
        <p>{PROFILE.summary}</p>
      </section>

      <section className="pr-section">
        <h2>TECHNICAL SKILLS</h2>
        <table className="pr-skills-table">
          <tbody>
            <tr>
              <th>Querying &amp; Analysis:</th>
              <td>SQL (MySQL), Dynamic Querying, Aggregation, Data Extraction &amp; Cleaning</td>
            </tr>
            <tr>
              <th>Database Management:</th>
              <td>MySQL (Relational Database Design, Normalization, Schema Optimization), MongoDB</td>
            </tr>
            <tr>
              <th>Programming &amp; Scripting:</th>
              <td>Python, HTML, CSS</td>
            </tr>
            <tr>
              <th>Data Visualization &amp; Analytics:</th>
              <td>Power BI, Matplotlib, Seaborn, Data Modeling, Relational Architecture, OOP</td>
            </tr>
            <tr>
              <th>Tools &amp; Utilities:</th>
              <td>Power BI, Git, GitHub, MS Excel (Spreadsheet Analysis), Jupyter Notebook</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="pr-section">
        <h2>EDUCATION</h2>
        <div className="pr-edu">
          <div className="pr-edu-row">
            <strong>Master of Science in Information Technology (M.Sc. IT)</strong>
            <span>Pursuing</span>
          </div>
          <div>
            Smt. Chandaben Mohanbhai Patel Institute of Computer Applications (CMPICA), CHARUSAT
          </div>
          <ul>
            <li>
              Focusing on advanced database management systems, data processing, algorithm optimization, and enterprise solutions.
            </li>
          </ul>
        </div>
        <div className="pr-edu">
          <div className="pr-edu-row">
            <strong>Bachelor of Computer Applications (BCA)</strong>
            <span>2022 – 2025</span>
          </div>
          <div>
            N.V. Patel College of Pure and Applied Science, CVM University — CGPA: 8.43/10
          </div>
          <ul>
            <li>
              Coursework covered Relational Database Management Systems (RDBMS), complex SQL queries, object-oriented programming, and web fundamentals.
            </li>
          </ul>
        </div>
        <div className="pr-edu">
          <div className="pr-edu-row">
            <strong>Higher Secondary Certificate (12th Grade)</strong>
            <span>2022</span>
          </div>
          <div>Shree Swaminarayan Gurukul, Surat (GSEB) — Percentage: 64.27%</div>
        </div>
        <div className="pr-edu">
          <div className="pr-edu-row">
            <strong>Secondary School Certificate (10th Grade)</strong>
            <span>2020</span>
          </div>
          <div>Shree Swaminarayan Gurukul, Surat (GSEB) — Percentage: 56.33%</div>
        </div>
      </section>

      <section className="pr-section">
        <h2>CERTIFICATIONS</h2>
        <ul>
          <li>
            <strong>Google:</strong> Google Data Analytics Professional Certificate
          </li>
          <li>
            <strong>Deloitte:</strong> Data Analytics Virtual Experience Program (Forage)
          </li>
        </ul>
      </section>

      <section className="pr-section">
        <h2>LANGUAGES</h2>
        <p>English, Hindi, Gujarati</p>
      </section>
    </article>
  );
}
