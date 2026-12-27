import {
  certifications,
  degrees,
  positions,
  type Position,
  type YearMonth,
} from "@/data/career";

const monthFormat = new Intl.DateTimeFormat("en-CA", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function Month({ value }: { value: YearMonth }) {
  return (
    <time dateTime={value}>{monthFormat.format(new Date(`${value}-01`))}</time>
  );
}

function TimelineEntry({ position }: { position: Position }) {
  const { start, end, location, title, company, responsibilities, tags } = position;

  return (
    <li className="timeline-entry">
      <div className="role-meta">
        <p className="font-mono">
          <Month value={start} /> – {end ? <Month value={end} /> : "Present"}
        </p>
        <p>{location}</p>
      </div>
      <div className="role-details">
        <h3>{title}</h3>
        <p className="organization">{company}</p>
        <ul className="responsibilities">
          {responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ul aria-label="Tools and skills" className="tags flex flex-wrap gap-2 font-mono">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" className="frame" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="section-title">
        Experience
      </h2>
      <ol className="timeline">
        {positions.map((position) => (
          <TimelineEntry key={`${position.company}-${position.start}`} position={position} />
        ))}
      </ol>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading">
      <h2 id="education-heading" className="section-title">
        Education
      </h2>
      <ul>
        {degrees.map(({ title, institution, awarded, gpa }) => (
          <li className="credential" key={title}>
            <h3>{title}</h3>
            <p className="organization">{institution}</p>
            <p className="credential-dates font-mono">
              <Month value={awarded} />
              {gpa && <span>GPA {gpa}</span>}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading">
      <h2 id="certifications-heading" className="section-title">
        Certifications
      </h2>
      <ul>
        {certifications.map(({ title, issuer, issued, validThrough }) => (
          <li className="credential" key={title}>
            <h3>{title}</h3>
            <p className="organization">{issuer}</p>
            <p className="credential-dates font-mono">
              <span>Issued <Month value={issued} /></span>
              <span>Valid through <Month value={validThrough} /></span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
