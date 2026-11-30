import { useState } from "react";
import { ChevronDown, Code2, Monitor, Server, Database } from "lucide-react";
import { programmingLanguages } from "../data/portfolioData";

// ── Tab-filtered languages ──────────────────────────────────────────────────
const LANG_TABS = ["All", ".NET", "Web", "Systems", "Database"];

function getLangTab(cat) {
  if (cat.includes(".NET") || cat.includes("Backend")) return [".NET", "Web"];
  if (cat === "Full Stack") return ["Web", ".NET"];
  if (cat.includes("Systems") || cat === "Infrastructure") return ["Systems"];
  if (cat === "Database") return ["Database"];
  if (cat === "Frontend") return ["Web"];
  return ["Web"];
}

// ── Frontend & Backend chips (inline, not from portfolioData) ───────────────
const FRONTEND_SKILLS = [
  { name: "React 19 & Hooks",        level: "Expert",    tag: "Primary",      icon: "⚛️" },
  { name: "Tailwind CSS v4",          level: "Expert",    tag: "Styling",      icon: "🎨" },
  { name: "Vite Bundling",            level: "Expert",    tag: "Tooling",      icon: "⚡" },
  { name: "TypeScript",               level: "Advanced",  tag: "Type-Safe",    icon: "🔷" },
  { name: "Redux Toolkit / Context",  level: "Advanced",  tag: "State",        icon: "🗂️" },
  { name: "Responsive UI / Mobile",   level: "Expert",    tag: "UX",           icon: "📱" },
  { name: "Axios & REST Client",      level: "Expert",    tag: "Network",      icon: "🔗" },
  { name: "i18n Multi-Language",      level: "Advanced",  tag: "L10n",         icon: "🌐" },
];

const BACKEND_SKILLS = [
  { name: "ASP.NET Core 10 & C#",    level: "Advanced",  tag: "Enterprise",   icon: "🔵" },
  { name: "Node.js & Express.js",    level: "Advanced",  tag: "APIs",         icon: "🟩" },
  { name: "RESTful Web APIs",        level: "Expert",    tag: "OpenAPI",      icon: "🔗" },
  { name: "Socket.io & SignalR",     level: "Advanced",  tag: "Real-Time",    icon: "⚡" },
  { name: "JWT & RBAC Security",     level: "Expert",    tag: "Auth",         icon: "🔐" },
  { name: "ERP Administration",      level: "Advanced",  tag: "Enterprise",   icon: "🏢" },
  { name: "Linux & Ubuntu Server",   level: "Expert",    tag: "OS / CLI",     icon: "🐧" },
  { name: "TCP/IP & Cisco CCNA",     level: "Advanced",  tag: "Networks",     icon: "🌐" },
];

const DB_SKILLS = [
  { name: "PostgreSQL",              level: "Expert",    tag: "Relational",   icon: "🐘" },
  { name: "MySQL",                   level: "Advanced",  tag: "Relational",   icon: "🐬" },
  { name: "MongoDB & Atlas",         level: "Advanced",  tag: "NoSQL",        icon: "🍃" },
  { name: "Entity Framework Core",   level: "Advanced",  tag: ".NET ORM",     icon: "🗃️" },
  { name: "Docker Containers",       level: "Proficient",tag: "DevOps",       icon: "🐳" },
  { name: "Git & GitHub",            level: "Expert",    tag: "CI/CD",        icon: "🔀" },
  { name: "Nginx Reverse Proxy",     level: "Advanced",  tag: "Infra",        icon: "⚙️" },
  { name: "Bash / Shell Scripting",  level: "Advanced",  tag: "Automation",   icon: "📜" },
];

const LEVEL_COLOR = {
  Expert:     { bg: "rgba(16,185,129,0.12)",  border: "rgba(16,185,129,0.35)",  text: "#10b981" },
  Advanced:   { bg: "rgba(99,102,241,0.12)",  border: "rgba(99,102,241,0.35)",  text: "#6366f1" },
  Proficient: { bg: "rgba(245,158,11,0.12)",  border: "rgba(245,158,11,0.35)",  text: "#f59e0b" },
};

function SkillChip({ skill }) {
  const c = LEVEL_COLOR[skill.level] || LEVEL_COLOR.Proficient;
  return (
    <div className="skill-chip">
      <span className="skill-chip-icon">{skill.icon}</span>
      <span className="skill-chip-name">{skill.name}</span>
      <span
        className="skill-chip-level"
        style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
      >
        {skill.level}
      </span>
    </div>
  );
}

// ── Languages panel (with sub-tab filter) ───────────────────────────────────
function LanguagesPanel() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All"
      ? programmingLanguages
      : programmingLanguages.filter((l) => getLangTab(l.category).includes(activeTab));

  const langSkills = filtered.map((l) => ({
    name: l.name,
    level: l.level.split(" /")[0],
    tag: l.category,
    icon: l.percentage >= 90 ? "⭐" : l.percentage >= 85 ? "🔥" : "💡",
  }));

  return (
    <>
      <div className="skills-tabs" style={{ justifyContent: "flex-start", margin: "0 0 14px" }}>
        {LANG_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`skills-tab-btn${activeTab === tab ? " active" : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="skills-grid">
        {langSkills.map((skill, i) => (
          <SkillChip key={i} skill={skill} />
        ))}
      </div>
    </>
  );
}

// ── Accordion panels config ─────────────────────────────────────────────────
const PANELS = [
  {
    id: "languages",
    label: "Programming Languages",
    subtitle: "11 Core Languages — OOP, Web & Systems",
    Icon: Code2,
    color: "rgba(139,92,246,0.15)",
    colorText: "#8b5cf6",
    previewSkills: ["C#", "JavaScript", "Python", "TypeScript"],
    renderBody: () => <LanguagesPanel />,
  },
  {
    id: "frontend",
    label: "Frontend Engineering",
    subtitle: "Modern Reactive SPAs & High-Performance UI/UX",
    Icon: Monitor,
    color: "rgba(6,182,212,0.15)",
    colorText: "#06b6d4",
    previewSkills: FRONTEND_SKILLS.slice(0, 4).map((s) => s.name),
    skills: FRONTEND_SKILLS,
    footer: "Instant HMR • Sub-second Renders • WCAG Accessible",
  },
  {
    id: "backend",
    label: "Backend & Systems",
    subtitle: "Enterprise APIs, Real-Time Hubs & SysAdmin",
    Icon: Server,
    color: "rgba(99,102,241,0.15)",
    colorText: "#6366f1",
    previewSkills: BACKEND_SKILLS.slice(0, 4).map((s) => s.name),
    skills: BACKEND_SKILLS,
    footer: "Continuous ERP Availability • High Availability • Zero Data-Loss",
  },
  {
    id: "database",
    label: "Databases & DevOps",
    subtitle: "Relational, Document Datastores & Cloud Tooling",
    Icon: Database,
    color: "rgba(16,185,129,0.15)",
    colorText: "#10b981",
    previewSkills: DB_SKILLS.slice(0, 4).map((s) => s.name),
    skills: DB_SKILLS,
    footer: "Automated Daily Backups • ACID Compliance • Docker Sandboxes",
  },
];

// ── Main component ──────────────────────────────────────────────────────────
function Skills() {
  const [openPanel, setOpenPanel] = useState(null);

  const toggle = (id) => setOpenPanel((prev) => (prev === id ? null : id));

  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        {/* Header */}
        <div className="section-header text-center">
          <span className="section-badge">Tech Stack</span>
          <h2 className="section-title gradient-text">Skills</h2>
          <span className="section-title-underline" aria-hidden="true" />
          <p className="section-subtitle">
            Core technologies I build, administer, and ship with every day.
          </p>
        </div>

        {/* Accordion */}
        <div className="accordion-list">
          {PANELS.map((panel) => {
            const isOpen = openPanel === panel.id;
            const { Icon } = panel;
            return (
              <div
                key={panel.id}
                className={`accordion-item${isOpen ? " open" : ""}`}
              >
                <button
                  className="accordion-header"
                  onClick={() => toggle(panel.id)}
                  aria-expanded={isOpen}
                >
                  <div className="accordion-left">
                    <div
                      className="accordion-icon-box"
                      style={{ background: panel.color, color: panel.colorText }}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="accordion-title-block">
                      <span className="accordion-label">{panel.label}</span>
                      <span className="accordion-sublabel">{panel.subtitle}</span>
                    </div>
                    <div className="accordion-preview-pills">
                      {panel.previewSkills.map((name) => (
                        <span key={name} className="acc-preview-pill">
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`accordion-chevron${isOpen ? " open" : ""}`}
                  />
                </button>

                {isOpen && (
                  <div className="accordion-body">
                    {panel.renderBody
                      ? panel.renderBody()
                      : (
                        <>
                          <div className="skills-grid">
                            {panel.skills.map((skill, i) => (
                              <SkillChip key={i} skill={skill} />
                            ))}
                          </div>
                          {panel.footer && (
                            <p className="accordion-footer-note">{panel.footer}</p>
                          )}
                        </>
                      )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
