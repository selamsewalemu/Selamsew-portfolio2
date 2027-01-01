import { personalInfo } from "../data/portfolioData";
import { ArrowUp, MessageSquare, Mail, GitBranch, Globe } from "lucide-react";

const NAV_LINKS = ["home", "about", "skills", "education", "projects", "experience", "contact"];

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id) => {
    if (id === "home") {
      scrollToTop();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 62;
      const pos = el.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
  };

  return (
    <footer className="simple-footer">
      <div className="simple-footer-inner">
        <span className="footer-copyright">
          &copy; {new Date().getFullYear()}{" "}
          <strong className="gradient-text">{personalInfo.name}</strong>. All
          rights reserved.
        </span>

        <div className="footer-nav-center">
          {NAV_LINKS.map((id) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="footer-nav-btn"
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
          <div className="footer-social-row" style={{ marginLeft: "8px" }}>
            <a
              href={personalInfo.GitBranch}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-circle"
              title="GitHub"
              aria-label="GitHub profile"
            >
              <GitBranch size={16} />
            </a>
            <a
              href={personalInfo.Globe}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-circle"
              title="LinkedIn"
              aria-label="LinkedIn profile"
            >
              <Globe size={16} />
            </a>
            <a
              href={personalInfo.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-circle"
              title="Telegram"
              aria-label="Telegram contact"
            >
              <MessageSquare size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer-social-circle"
              title="Email"
              aria-label="Send email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <button
          onClick={scrollToTop}
          className="back-to-top-pill"
          title="Back to Top"
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
          <span>Top</span>
        </button>
      </div>
      <p className="footer-built-with-line">Built with React 19 + Vite 8 + Tailwind CSS v4</p>
    </footer>
  );
}

export default Footer;
