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
  TrendingUp,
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
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>Selamsew Alemu — CV</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:'Inter',system-ui,sans-serif;background:#f8fafc;color:#1e293b;font-size:13.5px;line-height:1.6;}
  .page{max-width:860px;margin:0 auto;background:#fff;box-shadow:0 0 40px rgba(0,0,0,0.12);min-height:100vh;}

  /* HEADER */
  .cv-header{background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 60%,#312e81 100%);color:#fff;padding:40px 44px 32px;}
  .cv-header-top{display:flex;align-items:flex-start;justify-content:space-between;gap:24px;}
  .cv-name{font-size:32px;font-weight:800;letter-spacing:-0.5px;line-height:1.1;}
  .cv-name span{background:linear-gradient(90deg,#a5b4fc,#67e8f9);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .cv-title{font-size:14px;font-weight:500;color:#a5b4fc;margin-top:6px;letter-spacing:0.3px;}
  .cv-contact-block{text-align:right;display:flex;flex-direction:column;gap:4px;font-size:12px;color:#cbd5e1;}
  .cv-contact-block a{color:#93c5fd;text-decoration:none;}
  .cv-contact-block a:hover{text-decoration:underline;}
  .cv-badges{display:flex;gap:8px;margin-top:18px;flex-wrap:wrap;}
  .cv-badge{background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);border-radius:20px;padding:4px 12px;font-size:11.5px;font-weight:600;color:#e2e8f0;}
  .cv-badge.green{background:rgba(16,185,129,0.15);border-color:rgba(16,185,129,0.4);color:#6ee7b7;}

  /* BODY */
  .cv-body{display:grid;grid-template-columns:1fr 260px;gap:0;}
  .cv-main{padding:32px 36px;border-right:1px solid #e2e8f0;}
  .cv-sidebar{padding:28px 24px;background:#f8fafc;}

  /* SECTIONS */
  .cv-section{margin-bottom:28px;}
  .cv-section-title{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:#6366f1;margin-bottom:14px;display:flex;align-items:center;gap:8px;}
  .cv-section-title::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,#c7d2fe,transparent);}

  /* EXPERIENCE */
  .cv-exp-item{margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid #f1f5f9;}
  .cv-exp-item:last-child{border-bottom:none;margin-bottom:0;padding-bottom:0;}
  .cv-exp-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;}
  .cv-exp-role{font-size:14px;font-weight:700;color:#1e293b;}
  .cv-exp-company{font-size:12.5px;font-weight:600;color:#6366f1;margin-top:2px;}
  .cv-exp-period{font-size:11.5px;color:#64748b;white-space:nowrap;font-family:monospace;font-weight:600;background:#f1f5f9;padding:2px 8px;border-radius:6px;}
  .cv-exp-badge{display:inline-block;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:12px;background:rgba(99,102,241,0.1);color:#6366f1;border:1px solid rgba(99,102,241,0.25);margin:4px 0 6px;}
  .cv-exp-bullets{list-style:none;margin-top:7px;display:flex;flex-direction:column;gap:4px;}
  .cv-exp-bullets li{font-size:12.5px;color:#374151;padding-left:14px;position:relative;line-height:1.55;}
  .cv-exp-bullets li::before{content:'▸';position:absolute;left:0;color:#6366f1;font-size:10px;top:2px;}
  .cv-exp-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px;}
  .cv-tag{font-size:10.5px;padding:2px 7px;border-radius:10px;background:#eff6ff;color:#3b82f6;border:1px solid #bfdbfe;font-weight:600;}

  /* SIDEBAR — SKILLS */
  .cv-skill-group{margin-bottom:20px;}
  .cv-skill-group-title{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#475569;margin-bottom:10px;}
  .cv-skill-chips{display:flex;flex-wrap:wrap;gap:5px;}
  .cv-skill-chip{font-size:11px;padding:3px 9px;border-radius:12px;background:#fff;border:1px solid #e2e8f0;color:#374151;font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,0.05);}
  .cv-skill-chip.expert{border-color:#6ee7b7;color:#059669;background:#f0fdf4;}
  .cv-skill-chip.advanced{border-color:#a5b4fc;color:#4f46e5;background:#eef2ff;}

  /* SIDEBAR — EDUCATION */
  .cv-edu-item{margin-bottom:14px;padding:12px;background:#fff;border-radius:10px;border:1px solid #e2e8f0;box-shadow:0 1px 4px rgba(0,0,0,0.04);}
  .cv-edu-degree{font-size:12.5px;font-weight:700;color:#1e293b;line-height:1.4;}
  .cv-edu-school{font-size:12px;color:#6366f1;font-weight:600;margin-top:2px;}
  .cv-edu-year{font-size:11px;color:#94a3b8;margin-top:3px;font-family:monospace;}

  /* SIDEBAR — CONTACT */
  .cv-info-row{display:flex;align-items:flex-start;gap:8px;margin-bottom:9px;font-size:12px;color:#374151;}
  .cv-info-label{font-weight:700;color:#64748b;min-width:56px;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;}
  .cv-info-val a{color:#6366f1;text-decoration:none;}

  /* PRINT */
  @media print{
    body{background:#fff;}
    .page{box-shadow:none;max-width:100%;}
    .cv-header{-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  }
  @media(max-width:640px){
    .cv-body{grid-template-columns:1fr;}
    .cv-main{border-right:none;border-bottom:1px solid #e2e8f0;padding:24px 20px;}
    .cv-sidebar{padding:20px;}
    .cv-header{padding:28px 20px 22px;}
    .cv-header-top{flex-direction:column;}
    .cv-contact-block{text-align:left;}
  }
</style>
</head>
<body>
<div class="page">

  <!-- HEADER -->
  <div class="cv-header">
    <div class="cv-header-top">
      <div>
        <div class="cv-name">SELAMSEW <span>ALEMU</span></div>
        <div class="cv-title">Computer Engineer &nbsp;•&nbsp; System Administrator &nbsp;•&nbsp; Full-Stack Developer</div>
      </div>
      <div class="cv-contact-block">
        <span>📧 <a href="mailto:${personalInfo.email}">${personalInfo.email}</a></span>
        <span>📱 ${personalInfo.phone}</span>
        <span>📍 ${personalInfo.location}</span>
        <span>🔗 <a href="${personalInfo.github}" target="_blank">github.com/selamsewalemu</a></span>
        <span>💼 <a href="${personalInfo.linkedin}" target="_blank">linkedin.com/in/selamsew-alemu</a></span>
      </div>
    </div>
    <div class="cv-badges">
      <span class="cv-badge green">● Available for Hire</span>
      <span class="cv-badge">B.Sc. Computer Engineering — DMU '24</span>
      <span class="cv-badge">AAU Full-Stack Certified '26</span>
      <span class="cv-badge">Open to Remote &amp; Relocation</span>
    </div>
  </div>

  <!-- BODY -->
  <div class="cv-body">

    <!-- MAIN COLUMN -->
    <div class="cv-main">

      <!-- SUMMARY -->
      <div class="cv-section">
        <div class="cv-section-title">Professional Summary</div>
        <p style="font-size:13px;color:#374151;line-height:1.7;">${personalInfo.tagline} Passionate about building secure, high-availability systems and modern full-stack web applications that solve real problems at scale.</p>
      </div>

      <!-- EXPERIENCE -->
      <div class="cv-section">
        <div class="cv-section-title">Work Experience</div>

        <div class="cv-exp-item">
          <div class="cv-exp-top">
            <div>
              <div class="cv-exp-role">System Administrator &amp; User Support Officer</div>
              <div class="cv-exp-company">Tibeb Design and Build PLC — Ethiopia</div>
            </div>
            <span class="cv-exp-period">Sep 2025 – Present</span>
          </div>
          <span class="cv-exp-badge">Current Role</span>
          <ul class="cv-exp-bullets">
            <li>Engineered zero-downtime ERP operations — 100% uptime sustained across all production servers.</li>
            <li>Resolved 50+ Tier-1/2 incidents, cutting mean time-to-resolution by 50% through structured triage.</li>
            <li>Hardened network perimeter: deployed VLAN segmentation, enforced access policies, and patched CVEs.</li>
            <li>Automated staff onboarding SOPs that reduced recurring support tickets by 30% within 90 days.</li>
          </ul>
          <div class="cv-exp-tags">
            <span class="cv-tag">ERP Admin</span><span class="cv-tag">Linux Server</span><span class="cv-tag">Networking</span><span class="cv-tag">Windows Server</span>
          </div>
        </div>

        <div class="cv-exp-item">
          <div class="cv-exp-top">
            <div>
              <div class="cv-exp-role">Database Administrator &amp; Associate</div>
              <div class="cv-exp-company">Tibeb Design and Build PLC — Ethiopia</div>
            </div>
            <span class="cv-exp-period">Mar – Sep 2025</span>
          </div>
          <span class="cv-exp-badge">6-Month Specialization</span>
          <ul class="cv-exp-bullets">
            <li>Administered MySQL and MongoDB ERP instances — enforced schema constraints and guaranteed ACID compliance.</li>
            <li>Automated Bash/cron backup pipelines, delivering a zero data-loss record across all production environments.</li>
            <li>Eliminated 100% of cross-department duplicate ERP records through systematic table mapping.</li>
            <li>Reduced critical query latency by 40% via index design and execution-plan analysis.</li>
          </ul>
          <div class="cv-exp-tags">
            <span class="cv-tag">MySQL</span><span class="cv-tag">MongoDB</span><span class="cv-tag">Query Tuning</span><span class="cv-tag">Bash Automation</span>
          </div>
        </div>

        <div class="cv-exp-item">
          <div class="cv-exp-top">
            <div>
              <div class="cv-exp-role">Full-Stack Software Graduate &amp; Project Lead</div>
              <div class="cv-exp-company">Addis Ababa University (AAU) — Training Initiative</div>
            </div>
            <span class="cv-exp-period">Completed 2026</span>
          </div>
          <span class="cv-exp-badge">AAU Graduate</span>
          <ul class="cv-exp-bullets">
            <li>Architected Ekub Circle — a fintech platform with live Socket.io lottery draws and automated ledgers.</li>
            <li>Engineered real-time WebSocket broadcasts syncing draw results to all clients in under 100ms.</li>
            <li>Delivered modular REST APIs, JWT auth flows, and Tailwind UI from zero to production deployment.</li>
          </ul>
          <div class="cv-exp-tags">
            <span class="cv-tag">Node.js</span><span class="cv-tag">PostgreSQL</span><span class="cv-tag">Socket.io</span><span class="cv-tag">React 19</span>
          </div>
        </div>

        <div class="cv-exp-item">
          <div class="cv-exp-top">
            <div>
              <div class="cv-exp-role">Full-Stack Web Developer</div>
              <div class="cv-exp-company">Client &amp; Institutional Contracts — Remote/Hybrid</div>
            </div>
            <span class="cv-exp-period">2024 – 2025</span>
          </div>
          <ul class="cv-exp-bullets">
            <li>Delivered five production apps (TMS Core, TalentHub, Exam Portal, Budget System, Portfolio) on time.</li>
            <li>Architected secure REST APIs with JWT auth, bcrypt hashing, and SMTP notification pipelines.</li>
            <li>Achieved 90+ Lighthouse scores and sub-second FCP on all deployed applications.</li>
          </ul>
          <div class="cv-exp-tags">
            <span class="cv-tag">React 19</span><span class="cv-tag">ASP.NET Core 10</span><span class="cv-tag">Angular 22</span><span class="cv-tag">TypeScript</span>
          </div>
        </div>

      </div>
    </div>

    <!-- SIDEBAR -->
    <div class="cv-sidebar">

      <!-- CONTACT -->
      <div class="cv-section">
        <div class="cv-section-title">Contact</div>
        <div class="cv-info-row"><span class="cv-info-label">Email</span><span class="cv-info-val"><a href="mailto:${personalInfo.email}">${personalInfo.email}</a></span></div>
        <div class="cv-info-row"><span class="cv-info-label">Phone</span><span class="cv-info-val">${personalInfo.phone}</span></div>
        <div class="cv-info-row"><span class="cv-info-label">City</span><span class="cv-info-val">${personalInfo.location}</span></div>
        <div class="cv-info-row"><span class="cv-info-label">GitHub</span><span class="cv-info-val"><a href="${personalInfo.github}">selamsewalemu</a></span></div>
        <div class="cv-info-row"><span class="cv-info-label">LinkedIn</span><span class="cv-info-val"><a href="${personalInfo.linkedin}">selamsew-alemu</a></span></div>
      </div>

      <!-- EDUCATION -->
      <div class="cv-section">
        <div class="cv-section-title">Education</div>
        <div class="cv-edu-item">
          <div class="cv-edu-degree">B.Sc. Electrical &amp; Computer Engineering</div>
          <div class="cv-edu-school">Debre Markos University</div>
          <div class="cv-edu-year">📅 Graduated July 2024</div>
        </div>
        <div class="cv-edu-item">
          <div class="cv-edu-degree">Full-Stack Software Development</div>
          <div class="cv-edu-school">Addis Ababa University (AAU)</div>
          <div class="cv-edu-year">📅 Completed 2026</div>
        </div>
      </div>

      <!-- TECHNICAL SKILLS -->
      <div class="cv-section">
        <div class="cv-section-title">Frontend</div>
        <div class="cv-skill-chips">
          <span class="cv-skill-chip expert">React 19</span>
          <span class="cv-skill-chip expert">Tailwind CSS v4</span>
          <span class="cv-skill-chip advanced">TypeScript</span>
          <span class="cv-skill-chip advanced">Next.js</span>
          <span class="cv-skill-chip expert">JavaScript</span>
          <span class="cv-skill-chip expert">HTML5 / CSS3</span>
        </div>
      </div>

      <div class="cv-section">
        <div class="cv-section-title">Backend</div>
        <div class="cv-skill-chips">
          <span class="cv-skill-chip advanced">Node.js</span>
          <span class="cv-skill-chip advanced">Express.js</span>
          <span class="cv-skill-chip advanced">ASP.NET Core 10</span>
          <span class="cv-skill-chip advanced">C#</span>
          <span class="cv-skill-chip expert">REST APIs</span>
          <span class="cv-skill-chip expert">JWT Auth</span>
          <span class="cv-skill-chip advanced">Python</span>
        </div>
      </div>

      <div class="cv-section">
        <div class="cv-section-title">Database &amp; DevOps</div>
        <div class="cv-skill-chips">
          <span class="cv-skill-chip expert">PostgreSQL</span>
          <span class="cv-skill-chip advanced">MySQL</span>
          <span class="cv-skill-chip advanced">MongoDB</span>
          <span class="cv-skill-chip expert">Git / GitHub</span>
          <span class="cv-skill-chip advanced">Docker</span>
          <span class="cv-skill-chip expert">Linux Server</span>
          <span class="cv-skill-chip advanced">Nginx</span>
        </div>
      </div>

      <div class="cv-section">
        <div class="cv-section-title">Languages</div>
        <div class="cv-skill-chips">
          <span class="cv-skill-chip expert">JavaScript</span>
          <span class="cv-skill-chip advanced">C#</span>
          <span class="cv-skill-chip advanced">TypeScript</span>
          <span class="cv-skill-chip advanced">Python</span>
          <span class="cv-skill-chip advanced">C++</span>
          <span class="cv-skill-chip advanced">Java</span>
          <span class="cv-skill-chip advanced">SQL</span>
          <span class="cv-skill-chip advanced">Bash</span>
        </div>
      </div>

    </div>
  </div>

</div>
<script>window.onload=function(){window.print();}</script>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Selamsew_Alemu_CV.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <GitBranch size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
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

          {/* STAT CARDS ROW */}
          {personalInfo.stats && (
            <div className="hero-stats-row">
              {personalInfo.stats.map((stat, i) => (
                <div key={i} className="hero-stat-card">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                  <span className="hero-stat-subtitle">{stat.subtitle}</span>
                </div>
              ))}
            </div>
          )}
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
