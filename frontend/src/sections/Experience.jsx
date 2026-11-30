import { useTranslation } from "react-i18next";
import { experience } from "../data/portfolioData";
import { Briefcase, MapPin, CheckCircle2 } from "lucide-react";

function Experience() {
  const { t } = useTranslation();

  // Pair experiences: [item0, item1], [item2, item3], [item4, null]
  const rows = [];
  for (let i = 0; i < experience.length; i += 2) {
    rows.push([experience[i], experience[i + 1] || null]);
  }

  return (
    <section id="experience" className="section-padding experience-section">
      <div className="section-container">
        {/* HEADER */}
        <div className="section-header text-center">
          <span className="section-badge">{t("experience.badge")}</span>
          <h2 className="section-title gradient-text">{t("experience.title")}</h2>
          <span className="section-title-underline" aria-hidden="true" />
          <p className="section-subtitle">{t("experience.subtitle")}</p>
        </div>

        {/* TWO-CARDS-PER-ROW TIMELINE */}
        <div className="exp-two-col-timeline">
          {/* Vertical center line */}
          <div className="exp-tcl-line" aria-hidden="true" />

          {rows.map(([left, right], rowIdx) => (
            <div key={rowIdx} className="exp-tcl-row">
              {/* LEFT CARD */}
              <div className="exp-tcl-side exp-tcl-side--left">
                <ExperienceCard item={left} />
              </div>

              {/* CENTER DOT */}
              <div className="exp-tcl-node">
                <div className="exp-tcl-dot">
                  <Briefcase size={13} />
                </div>
              </div>

              {/* RIGHT CARD */}
              <div className="exp-tcl-side exp-tcl-side--right">
                {right ? <ExperienceCard item={right} /> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ item }) {
  return (
    <div className="exp-card">
      {/* Period + badge */}
      <div className="exp-card-period">
        <span className="exp-date-text">{item.period}</span>
        {item.badge && <span className="exp-type-label">{item.badge}</span>}
      </div>

      {/* Role & company */}
      <h3 className="exp-role">{item.role}</h3>
      <div className="exp-meta">
        <span className="exp-company">{item.company}</span>
        <span className="exp-location">
          <MapPin size={12} />
          {item.location}
        </span>
        <span className="exp-type">{item.type}</span>
      </div>

      {/* Highlights */}
      <ul className="exp-highlights">
        {item.highlights.map((point, i) => (
          <li key={i} className="exp-highlight-item">
            <CheckCircle2 size={14} className="exp-check-icon" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* Tech tags */}
      <div className="exp-tags">
        {item.tech.map((tag, i) => (
          <span key={i} className="exp-tech-badge-glass">{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default Experience;
