import { useState, useEffect } from "react";
import profileImage from "../assets/selamsew.jpg";
import { personalInfo } from "../data/portfolioData";
import {
  ArrowRight,
  Download,
  GitBranch,
  Globe2,
  Send,
  Clock,
} from "lucide-react";
import { useTranslation } from "react-i18next";

function Hero() {
  const { t } = useTranslation();
  const [roleIdx, setRoleIdx] = useState(0);
  const [clock, setClock] = useState("");

  // Cycle through roles every 3s
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Live Addis Ababa clock
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Africa/Addis_Ababa",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());
    setClock(fmt());
    const timer = setInterval(() => setClock(fmt()), 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 62;
      const pos =
        element.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
  };

  const handleDownloadCV = () => {
    const cvText = `================================================================================
                    SELAMSEW ALEMU - CURRICULUM VITAE
================================================================================
Title: Electrical and Computer Engineer (Computer Stream)
Roles: System Administrator & User Support Officer | Full-Stack Developer | Database Associate
Email: ${personalInfo.email}
Phone: ${personalInfo.phone}
Location: ${personalInfo.location}
Status: ${personalInfo.relocation}
LinkedIn: ${personalInfo.Globe}
GitHub: ${personalInfo.GitBranch}

--------------------------------------------------------------------------------
1. PROFESSIONAL PROFILE & SUMMARY
--------------------------------------------------------------------------------
B.Sc. graduate in Electrical and Computer Engineering, specializing in Computer Engineering,
from Debre Markos University (July 2024). Currently serving as a System Administrator and
User Support Officer at Tibeb Design and Build PLC, a position held since March 2025.

Completed intensive Full-Stack Software Development training at Addis Ababa University (AAU).

--------------------------------------------------------------------------------
2. PROFESSIONAL EXPERIENCE
--------------------------------------------------------------------------------
[1] System Administrator & User Support Officer
    Tibeb Design and Build PLC | Ethiopia
    Period: September 2025 - Present (Active)
    * Maintained 100% ERP system uptime - zero unplanned downtime.
    * Resolved Tier-1/2 technical incidents for 50+ users.
    * Hardened local network: VLANs, access policies, vulnerability patches.

[2] Database Associate / Administrator
    Tibeb Design and Build PLC | Ethiopia
    Period: March 2025 - September 2025
    * Administered MySQL and MongoDB for enterprise ERP modules.
    * Automated daily backup pipelines; zero data-loss record.
    * Eliminated 100% of duplicate ERP records via table mapping.

[3] Full-Stack Software Development Graduate - Ekub Circle Project Lead
    Addis Ababa University (AAU)
    Period: Completed 2026
    * Architected "Ekub Circle" rotating savings fintech platform.
    * Stack: JavaScript (ES6+), Node.js, Express, PostgreSQL, Tailwind, Socket.io.

[4] Full-Stack Web Developer (Freelance / Contract)
    Period: 2024 - 2025
    * Delivered five production web apps on schedule.
    * TMS Core: ASP.NET Core 10, Angular 22, SignalR, EF Core.
    * TalentHub: React, TypeScript, Node.js, Express, MongoDB.
    * Online Exam Portal: React, Node.js, MongoDB - 1000+ concurrent submissions.
    * Budget Management System: React, Node.js, MongoDB, Chart.js.

--------------------------------------------------------------------------------
3. EDUCATION
--------------------------------------------------------------------------------
* Debre Markos University - B.Sc. Electrical and Computer Engineering (July 2024)
* Addis Ababa University (AAU) - Full-Stack Software Development (Completed 2026)

--------------------------------------------------------------------------------
4. TECHNICAL SKILLS
--------------------------------------------------------------------------------
* Languages: C#, .NET 10 / ASP.NET Core, JavaScript (ES6+), TypeScript, Python, C++,
             Java, SQL (PostgreSQL / MySQL), PHP, Bash, HTML5 & CSS3
* Frameworks: ASP.NET Core 10, Angular 22, React 19, Node.js, Express.js, SignalR,
              EF Core, Tailwind CSS v4, Mongoose, Redux Toolkit, Socket.io
* Systems: Linux Server, Windows Server, ERP Platforms, TCP/IP, CCNA,
           Docker, Git & GitHub, Postman
================================================================================`;

    const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Selamsew_Alemu_CV.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-background-glow" aria-hidden="true"></div>
      <div className="hero-grid-pattern" aria-hidden="true"></div>

      <div className="hero-container">
        {/* LEFT COLUMN: TEXT CONTENT */}
        <div className="hero-content">
          {/* TOP BADGES: clock + availability */}
          <div className="hero-top-badges">
            {clock && (
              <div className="live-clock-pill">
                <Clock size={13} />
                <span>{t("hero.localTime")}</span>
                <strong>{clock}</strong>
              </div>
            )}
            <div className="availability-pill">
              <span className="pulse-dot"></span>
              <span>{t("hero.badge")}</span>
            </div>
          </div>

          <h3 className="greeting-text">{t("hero.greeting")}</h3>
          <h1 className="hero-name">{t("hero.title")}</h1>

          {/* ANIMATED ROLE TEXT */}
          <div className="hero-role-animated" key={roleIdx}>
            {personalInfo.roles[roleIdx]}
          </div>

          <p className="hero-description">{t("hero.description")}</p>

          {/* CTA BUTTONS */}
          <div className="hero-actions">
            <button
              onClick={() => scrollToSection("projects")}
              className="btn btn-primary"
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={handleDownloadCV}
              className="btn btn-outline"
              title="Download Full Curriculum Vitae"
            >
              <Download size={18} />
              <span>{t("hero.downloadCV")}</span>
            </button>
          </div>

          {/* SOCIAL ICONS ROW */}
          <div className="hero-social-row">
            <a
              href={personalInfo.GitBranch}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <GitBranch size={18} />
            </a>
            <a
              href={personalInfo.Globe}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Globe2 size={18} />
            </a>
            <a
              href={personalInfo.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="Telegram"
              title="Telegram"
            >
              <Send size={18} />
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: CIRCULAR PHOTO */}
        <div className="hero-photo-col">
          <div className="hero-photo-ring-wrap">
            <div className="hero-photo-ring">
              <img
                src={profileImage}
                alt="Selamsew Alemu - Computer Engineer"
                className="hero-photo-img"
              />
            </div>
            {/* Floating tech pills around the photo — desktop only */}
            <span className="hero-floating-pill hero-pill-top">
              ⚛️ React 19
            </span>
            <span className="hero-floating-pill hero-pill-right" style={{ animationDelay: "0.75s" }}>
              🐘 PostgreSQL
            </span>
            <span className="hero-floating-pill hero-pill-bottom" style={{ animationDelay: "1.5s" }}>
              🔵 .NET Core
            </span>
            <span className="hero-floating-pill hero-pill-left" style={{ animationDelay: "0.4s" }}>
              🟩 Node.js
            </span>
          </div>

          {/* Mobile fallback pill row */}
          <div className="hero-tech-pills-mobile">
            <span className="tech-pill">React 19</span>
            <span className="tech-pill">Node.js</span>
            <span className="tech-pill">PostgreSQL</span>
            <span className="tech-pill">C# / .NET</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
