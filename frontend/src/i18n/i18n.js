import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About",
        techStack: "Tech Stack",
        languages: "Languages",
        frameworks: "Frameworks",
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        education: "Education",
        contact: "Contact",
        services: "Services",
        dashboard: "Dashboard",
        hireMe: "Hire Me",
      },
      hero: {
        badge: "SysAdmin @ Tibeb • AAU Full-Stack Grad",
        greeting: "Hi, I'm",
        title: "SELAMSEW ALEMU",
        role: "Computer Engineer",
        subRole: "SysAdmin & IT Support | Full-Stack Developer",
        description:
          "Computer Engineer maintaining 100% ERP uptime at Tibeb while shipping full-stack production apps — PostgreSQL to React, C# to Node.js.",
        exploreProjects: "Projects",
        getInTouch: "Contact Me",
        downloadCV: "Download CV",
        copyEmail: "Copy Email",
        emailCopied: "Copied!",
        localTime: "Addis Ababa",
        availableForWork: "Available for Hire & Remote Contracts",
        stats: {
          experience: "Current Role",
          expSub: "SysAdmin @ Tibeb",
          training: "AAU Certified",
          trainSub: "Full-Stack Dev",
          projects: "Production Apps",
          projSub: "Web & Enterprise",
          uptime: "ERP Uptime",
          uptimeSub: "Zero Downtime",
        },
      },
      about: {
        badge: "Overview",
        title: "About Me",
        subtitle: "ERP Infrastructure • Database Engineering • Full-Stack Development",
        summaryTitle: "Executive Summary",
        summaryText1:
          "B.Sc. Computer Engineer (DMU '24) serving as System Administrator at Tibeb Design & Build — accountable for 100% ERP uptime, network security hardening, and enterprise database operations.",
        summaryText2:
          "AAU-certified Full-Stack Developer ('26) with five shipped production apps spanning React 19, Node.js, PostgreSQL, ASP.NET Core 10, and real-time Socket.io architectures.",
        objectiveTitle: "Focus",
        objectiveText:
          "Securing enterprise infrastructure while building the full-stack systems that run on top of it.",
        quickFacts: "Key Credentials",
        degree: "B.Sc. Computer Engineering (DMU '24)",
        specialization: "Computer Engineering Stream",
        university: "Debre Markos University (2024)",
        training: "Full-Stack Certified (AAU '26)",
        currentRole: "SysAdmin @ Tibeb Design & Build (2025–Present)",
        location: "Addis Ababa, Ethiopia",
        languagesSpoken: "English & Amharic",
        statusAvailable: "Open to Full-Time, Remote & Consulting Roles",
      },
      languages: {
        badge: "Languages",
        title: "Core Languages",
        subtitle: "Key languages used for web, APIs, and database engineering.",
        searchPlaceholder: "Search languages...",
        proficiency: "Proficiency",
      },
      frameworks: {
        badge: "Stacks",
        title: "Frameworks & Tools",
        subtitle: "Production web frameworks, ORMs, and real-time database engines.",
        searchPlaceholder: "Search frameworks...",
        all: "All",
      },
      skills: {
        badge: "Expertise",
        title: "Technical Skills",
        subtitle: "Enterprise ERP, database administration, and full-stack development.",
        searchPlaceholder: "Search skills...",
        allDisciplines: "All",
      },
      experience: {
        badge: "Career",
        title: "Experience",
        subtitle: "From hardware labs to enterprise ERP to production web apps",
      },
      projects: {
        badge: "Portfolio",
        title: "Featured Projects",
        subtitle: "Real systems. Real problems. Real solutions.",
        searchPlaceholder: "Search projects...",
        all: "All",
        viewLive: "Live Demo",
        viewCode: "Source Code",
        caseStudy: "Case Study",
      },
      education: {
        badge: "Accreditations",
        title: "Education",
        subtitle: "Engineering degree, AAU certification, and hands-on enterprise credentials",
      },
      contact: {
        badge: "Contact",
        title: "Let's Connect",
        subtitle: "Open to full-time roles, remote contracts, and consulting engagements",
        sendMessage: "Send Message",
        sending: "Sending...",
        fullName: "Your Name",
        emailAddress: "Email Address",
        subject: "Subject",
        messagePlaceholder: "Write your message here...",
        successMsg: "Message sent successfully! I will reply shortly.",
        errorMsg: "Failed to send message. Please email or call directly.",
        directChannels: "Direct Channels",
        copied: "Copied!",
      },
    },
  }
};

const savedLng = "en";

i18n.use(initReactI18next).init({
  resources: { en: resources.en },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
