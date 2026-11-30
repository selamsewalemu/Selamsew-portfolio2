import { useTranslation } from "react-i18next";
import { experience } from "../data/portfolioData";
import { Briefcase, MapPin, CheckCircle2 } from "lucide-react";

function Experience() {
  const { t } = useTranslation();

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

        {/* ALTERNATING TIMELINE */}
        <div className="experience-timeline-alt">
          <div className="timeline-alt-line" aria-hidden="true" />
          {experience.map((item, idx) => (
            <div
              key={idx}
              className={`timeline-alt-item ${idx % 2 === 0 ? "timeline-alt-left" : "timeline-alt-right"}`}
            >
              <div className="timeline-alt-node">
                <div className="timeline-alt-pin">
                  <Briefcase size={14} />
                </div>
              </div>
              <div className="timeline-alt-card">
                <ExperienceCard item={item} />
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
      {/* Period + badge on top */}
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
