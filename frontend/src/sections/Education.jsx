import { useTranslation } from "react-i18next";
import { educationData } from "../data/portfolioData";
import aauLogo from "../assets/aau-logo.png";
import {
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Code2,
} from "lucide-react";

function Education() {
  const { t } = useTranslation();

  const aauCoursework = [
    "Full-Stack Web Engineering",
    "Node.js & Express.js APIs",
    "PostgreSQL & Relational Schemas",
    "Tailwind CSS & Modern UI",
    "Socket.io Real-Time Systems",
    "JWT Authentication & Security",
    "Ekub Circle Platform Capstone",
    "Git & Agile Team Workflows",
  ];

  return (
    <section id="education" className="section-padding education-section">
      <div className="section-container">
        {/* SECTION HEADER */}
        <div className="section-header text-center">
          <span className="section-badge">{t("education.badge")}</span>
          <h2 className="section-title gradient-text">{t("education.title")}</h2>
          <span className="section-title-underline" aria-hidden="true" />
          <p className="section-subtitle">{t("education.subtitle")}</p>
        </div>

        {/* 1. DEBRE MARKOS UNIVERSITY CARD — glass + left accent border */}
        <div className="education-main-card edu-glass-card">
          <div className="edu-card-header">
            <div className="edu-icon-box">
              <GraduationCap size={32} className="text-primary" />
            </div>
            <div className="edu-header-meta">
              <span className="edu-badge">{educationData.degree}</span>
              <h3 className="edu-school-name">{educationData.university}</h3>
              <p className="edu-college-name">{educationData.college}</p>
              <div className="edu-dates-row">
                <span className="edu-spec">{educationData.specialization}</span>
                <span className="edu-grad-date">
                  <Calendar size={15} />
                  Graduation: {educationData.graduationDate}
                </span>
              </div>
            </div>
          </div>

          <p className="edu-description">{educationData.description}</p>

          {/* COURSEWORK TAGS */}
          <div className="coursework-container">
            <h4 className="coursework-heading">
              <BookOpen size={18} />
              <span>Core Coursework:</span>
            </h4>
            <div className="coursework-tags-grid">
              {educationData.coursework.map((course, idx) => (
                <span key={idx} className="coursework-tag">
                  <CheckCircle2
                    size={13}
                    className="flex-shrink-0"
                    style={{ color: "var(--emerald)" }}
                  />
                  <span>{course}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* TIMELINE CONNECTOR */}
        <div className="edu-timeline-connector" aria-hidden="true">
          <div className="edu-connector-line" />
          <div className="edu-connector-dot" />
          <div className="edu-connector-line" />
        </div>

        {/* 2. ADDIS ABABA UNIVERSITY (AAU) CARD — red brand accent preserved */}
        <div className="education-main-card edu-glass-card edu-aau-card">
          <div className="edu-card-header">
            <div className="edu-aau-logo-box">
              <img
                src={aauLogo}
                alt="Addis Ababa University Official Logo"
                className="edu-aau-logo"
              />
            </div>
            <div className="edu-header-meta">
              <span className="edu-badge-aau">Professional Training</span>
              <h3 className="edu-school-name">Addis Ababa University (AAU)</h3>
              <p className="edu-college-name">
                Full-Stack Software Development Training
              </p>
              <div className="edu-dates-row">
                <span className="edu-spec" style={{ color: "#374877" }}>
                  Focus: Full-Stack Web &amp; Mobile App
                </span>
                <span className="edu-grad-date">
                  <Calendar size={15} />
                  Graduate (2026)
                </span>
              </div>
            </div>
          </div>

          <p className="edu-description">
            Intensive training in modern web architecture, Mobile app, Node.js/Express REST APIs,
            PostgreSQL schemas, and real-time Socket.io. Built signature capstone:{" "}
            <strong>Hackathon project : Ekub Circle</strong>.
          </p>

          {/* AAU COURSEWORK TAGS */}
          <div className="coursework-container">
            <h4 className="coursework-heading">
              <Code2 size={18} />
              <span>Core Modules &amp; Capstone:</span>
            </h4>
            <div className="coursework-tags-grid">
              {aauCoursework.map((item, idx) => (
                <span key={idx} className="coursework-tag">
                  <CheckCircle2
                    size={13}
                    className="flex-shrink-0"
                    style={{ color: "var(--emerald)" }}
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CERTIFICATIONS & ACCREDITATIONS GRID — 3-col glass cards */}
        <div className="certifications-block">
          <h3 className="certifications-heading">
            <Award size={22} className="text-primary" />
            <span>Certifications &amp; Accreditations</span>
          </h3>

          <div className="certifications-grid">
            {educationData.certifications.map((cert, idx) => {
              const isAAU = cert.issuer.includes("Addis Ababa University");
              return (
                <div key={idx} className="cert-card cert-glass-card">
                  <div className="cert-card-top">
                    {isAAU ? (
                      <div className="cert-aau-logo-wrap">
                        <img
                          src={aauLogo}
                          alt="Addis Ababa University Logo"
                          className="cert-aau-logo"
                        />
                      </div>
                    ) : (
                      <div className="cert-icon-wrap-gradient">
                        <Award size={20} className="text-primary" />
                      </div>
                    )}
                    <span className="cert-year-badge">{cert.date}</span>
                  </div>
                  <h4 className="cert-title">{cert.title}</h4>
                  <p
                    className="cert-issuer"
                    style={isAAU ? { color: "#4494ef" } : {}}
                  >
                    {cert.issuer}
                  </p>
                  <div className="cert-skills-wrap">
                    <small className="cert-skills-label">Focus:</small>
                    <p className="cert-skills-text">{cert.skills}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
