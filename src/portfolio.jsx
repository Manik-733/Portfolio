import "./index.css";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import {
  TerminalIcon,
  ShieldIcon,
  CodeIcon,
  BookIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  SunIcon,
  MoonIcon,
  LockIcon,
  NetworkIcon,
  ExternalLinkIcon,
  ArrowRightIcon,
  GitMergeIcon,
  HeartHandshakeIcon,
  MenuIcon,
  XIcon,
} from "lucide-react";

const Portfolio = ({ isDark, setIsDark }) => {
  const [text, setText] = useState("");
  const fullText = "Security & Cloud Engineer_";
  const [isTyping, setIsTyping] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [expOpen, setExpOpen] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const theme = {
    dark: {
      bg: "bg-slate-900",
      text: "text-cyan-400",
      secondaryText: "text-slate-300",
      border: "border-cyan-500/20",
      cardBg: "bg-slate-800/50",
      hover: "hover:text-cyan-300",
      tagBg: "bg-cyan-500/10",
      tagText: "text-cyan-300",
      dot: "bg-cyan-500/20",
    },
    light: {
      bg: "bg-slate-50",
      text: "text-blue-600",
      secondaryText: "text-slate-700",
      border: "border-blue-200",
      cardBg: "bg-white",
      hover: "hover:text-blue-500",
      tagBg: "bg-blue-100",
      tagText: "text-blue-700",
      dot: "bg-blue-200",
    },
  };

  const currentTheme = isDark ? theme.dark : theme.light;

  useEffect(() => {
    if (text.length < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.slice(0, text.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      setIsTyping(false);
    }
  }, [text]);

  const projects = [
    {
      title: "Threatle",
      featured: true,
      description:
        "A live cybersecurity training platform with daily puzzles, quizzes, an 8-module Learning Path, and a public leaderboard. I designed it security-first: all grading runs server-side behind signed session tokens, the database enforces row-level security so players can never read answers or submit their own scores, and the custom domain sends authenticated email (SPF, DKIM, DMARC).",
      highlights: [
        "Server-side grading with tamper-proof session tickets",
        "Postgres row-level security and least-privilege access",
        "Daily Grid shared puzzle, streaks, and leaderboard",
        "AI-assisted question pipeline with independent answer checks",
      ],
      tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
      links: [{ label: "Live site", href: "https://www.threatle.com" }],
      category: "security",
    },
    {
      title: "Greenlight",
      description:
        "A full-stack film and TV collaboration platform where student and independent creators publish projects, manage verified cast and crew credits, and build a public filmography, with ratings, discovery feeds, and moderation tools.",
      tags: ["React", "TypeScript", "Next.js", "Supabase", "Tailwind"],
      links: [
        { label: "GitHub", href: "https://github.com/Manik-733/Greenlight" },
        { label: "Live demo", href: "https://greenlight-4jt7.vercel.app/" },
      ],
      category: "fullstack",
    },
    {
      title: "Cryptographic Web Application",
      description:
        "Developed and deployed a security-focused web application implementing authentication, authorization, RBAC, secure session management, encryption, and protected data workflows.",
      tags: ["Python", "Flask", "AWS", "SQL"],
      links: [
        { label: "GitHub", href: "https://github.com/Manik-733/Manik-s-Encryptor" },
      ],
      category: "security",
    },
    {
      title: "Network Anomaly Detection Tool",
      description:
        "Developed a Python-based security analysis tool that processes network traffic, identifies anomalous patterns, and generates security metrics and visualizations for investigation.",
      tags: ["Python", "Pandas", "NumPy", "Matplotlib"],
      links: [
        { label: "GitHub", href: "https://github.com/Manik-733/Network-Analysis-Tool" },
      ],
      category: "networking",
    },
    {
      title: "Yap (YapMap)",
      description:
        "A mobile app for iOS and Android that helps people in the same place, like a café or a campus lounge, start a spontaneous in-person conversation: go live, see who nearby is up for a chat, and say hi. Built as a two-person team project for COMP 2160 Mobile App Development, on a Supabase backend with row-level security and real-time requests and chat.",
      tags: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL"],
      links: [
        { label: "GitHub", href: "https://github.com/SUMMERxKx/YapMap" },
      ],
      category: "fullstack",
    },
    {
      title: "MotionLens",
      description:
        "A real-time movement analysis tool that runs entirely in the browser. It watches someone exercise through a webcam or video file, measures joint angles, counts reps and compares left and right sides, and the video never leaves the user's computer. Built as a team course project for COMP 3710 Applied Artificial Intelligence, using Google's pretrained MediaPipe Pose Landmarker.",
      tags: ["TypeScript", "React", "MediaPipe", "Vite", "Tailwind"],
      links: [],
      category: "fullstack",
    },
  ];

  const companyLogos = {
    SAP: "/sap.jpg",
    "AbCellera Biologics Inc.": "/abcellera.jpg",
  };

  const experience = [
    {
      company: "SAP",
      role: "Support Engineer Intern (iXp, Data & Platform)",
      period: "Sep 2025 - May 2026",
      location: "Vancouver, BC · Hybrid",
      summary:
        "Investigated authentication, authorization, and secure-access issues across enterprise cloud services. Analyzed SSO and SAML authentication issues, worked with RBAC and identity federation, and performed log analysis for authentication failures.",
      details: [
        "Supported SAP Business Technology Platform (BTP) investigating authentication, authorization, and permissions issues.",
        "Analyzed SSO and SAML authentication issues across enterprise cloud services.",
        "Worked with RBAC and identity federation for secure access control.",
        "Performed log analysis and root-cause investigation for authentication failures and permission misconfigurations.",
        "Troubleshot secure integrations involving HTTPS and APIs across distributed cloud systems.",
      ],
    },
    {
      company: "AbCellera Biologics Inc.",
      role: "Information Technology Intern",
      period: "Jan 2025 - Aug 2025",
      location: "Vancouver, BC · On-site",
      summary:
        "Monitored and investigated security alerts with SentinelOne, secured identity and access across Okta and Google Admin Console, and audited and strengthened email authentication controls.",
      details: [
        "Monitored and investigated security alerts using SentinelOne.",
        "Managed identity lifecycle operations using Okta and Google Admin Console (provisioning, de-provisioning, MFA, SSO).",
        "Configured and maintained access controls, RBAC, and identity federation.",
        "Audited SPF, DKIM, and DMARC email authentication controls and documented security procedures.",
        "Worked with Intune, Jamf, and Automox for endpoint management and compliance.",
      ],
    },
  ];

  const openSource = {
    name: "Fleet",
    repo: "fleetdm/fleet",
    role: "Open-Source Contributor",
    period: "Contributing since Oct 2026",
    summary:
      "Merged PRs in Fleet's open-source security repo, including a fix for their macOS admin report that was flagging every user as an admin.",
    highlights: [
      'Fixed the "Get local administrator accounts on macOS" report, which was flagging every user as an admin',
      "Added macOS reports for unsigned processes and launch agents in user-writable folders",
      "Fixed report platforms that didn't match their osquery tables, and garbled Windows paths in four MITRE report descriptions",
      "Corrected CPE matching for Homebrew OpenVPN and the Live Server VS Code extension",
      "Fixed GitOps documentation examples and documented the custom software icon size limit",
    ],
    tags: ["osquery", "macOS", "Windows", "MITRE ATT&CK", "CPE"],
    links: [
      {
        label: "View merged PRs",
        href: "https://github.com/fleetdm/fleet/pulls?q=is%3Apr+author%3AManik-733+is%3Amerged",
      },
      {
        label: "macOS admin fix",
        href: "https://github.com/fleetdm/fleet/pull/58222",
      },
    ],
  };

  const givingBack = [
    {
      org: "youCode @ UBC",
      role: "Sponsor Mentor, Representing SAP",
      period: "Apr 2026",
      location: "Vancouver, BC",
      description:
        "Represented SAP as a sponsor mentor at a university hackathon, guiding student teams through technical problem-solving, project development, and implementation.",
      link: "https://ubcyoucode.com/",
    },
    {
      org: "Special Olympics Canada",
      role: "Event Team Lead",
      period: "Feb 2023",
      location: "Kamloops, BC",
      description:
        "Led an event support team responsible for VIP guest assistance, venue coordination, and hospitality during the BC Special Olympics in Kamloops.",
    },
    {
      org: "Thompson Rivers University",
      role: "Student Mentor, Winter Orientation",
      period: "Dec 2022",
      location: "Kamloops, BC",
      description:
        "Mentored incoming students during university orientation, assisting with campus navigation, answering questions, and supporting workshops.",
    },
  ];

  const filters = [
    { name: "all", label: "All Projects" },
    { name: "security", label: "Security" },
    { name: "networking", label: "Networking" },
    { name: "fullstack", label: "Full-Stack" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div
      className={`min-h-screen ${currentTheme.bg} ${currentTheme.text} transition-colors duration-300`}
    >
      {/* Theme Toggle */}
      <button
        onClick={() => setIsDark(!isDark)}
        className={`fixed bottom-6 right-6 z-50 p-3 rounded-full ${currentTheme.cardBg} ${currentTheme.border} border shadow-lg`}
      >
        {isDark ? <SunIcon size={24} /> : <MoonIcon size={24} />}
      </button>

      {/* Header with Responsive Navigation */}
      <header
        className={`sticky top-0 z-40 ${currentTheme.bg} border-b ${currentTheme.border} backdrop-blur-sm bg-opacity-95`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-6 py-4">
            {/* Logo */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <TerminalIcon size={28} className="sm:w-8 sm:h-8" />
              <span className="text-xl sm:text-2xl 2xl:text-3xl font-mono whitespace-nowrap">
                Manik&apos;s Fortress
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6 2xl:space-x-8">
              <Link
                to="/blog"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                Blog
              </Link>
              <a
                href="#about"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                About
              </a>
              <a
                href="#experience"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                Experience
              </a>
              <a
                href="#open-source"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                Open Source
              </a>
              <a
                href="#projects"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                Projects
              </a>
              <a
                href="#education"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                Education
              </a>
              <a
                href="#certifications"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                Certifications
              </a>
              <a
                href="#skills"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                Skills
              </a>
              <a
                href="#contact"
                className={`text-base 2xl:text-lg whitespace-nowrap ${currentTheme.hover} transition-colors`}
              >
                Contact
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-md ${currentTheme.hover}`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <XIcon size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <nav className={`lg:hidden pb-4 ${currentTheme.bg}`}>
              <div className="flex flex-col space-y-3">
                <Link
                  to="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  Blog
                </Link>
                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  About
                </a>
                <a
                  href="#experience"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  Experience
                </a>
                <a
                  href="#open-source"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  Open Source
                </a>
                <a
                  href="#projects"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  Projects
                </a>
                <a
                  href="#education"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  Education
                </a>
                <a
                  href="#certifications"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  Certifications
                </a>
                <a
                  href="#skills"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  Skills
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${currentTheme.hover} transition-colors py-2 px-4 rounded-md ${currentTheme.cardBg}`}
                >
                  Contact
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1
              className={`font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 ${currentTheme.text}`}
            >
              Hey, I&apos;m Manik.
            </h1>
            <div className="font-mono text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 sm:mb-8 flex items-center justify-center lg:justify-start gap-2">
              {text}
              {isTyping && <span className="animate-pulse">|</span>}
            </div>
            <p
              className={`text-base sm:text-lg ${currentTheme.secondaryText} max-w-3xl mb-2 sm:mb-2 mx-auto lg:mx-0 font-semibold`}
            >
              IAM • Platform Security • Python
            </p>
            <p
              className={`text-sm sm:text-base lg:text-lg ${currentTheme.secondaryText} max-w-2xl leading-relaxed mx-auto lg:mx-0 mb-6 sm:mb-8`}
            >
              I&apos;m a Computing Science student with experience at SAP and
              AbCellera and merged PRs in Fleet&apos;s open-source security
              repo, working across identity, authentication, cloud
              security, and security operations. I like understanding how
              systems fail, automating the repetitive parts, and building
              security into systems from the start.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-8">
              <a
                href="#projects"
                className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-mono text-sm sm:text-base ${currentTheme.tagBg} ${currentTheme.tagText} ${currentTheme.hover} transition-colors text-center`}
              >
                View Projects
              </a>
              <a
                href="https://github.com/Manik-733"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-mono text-sm sm:text-base border ${currentTheme.border} ${currentTheme.hover} transition-colors text-center flex items-center justify-center gap-2`}
              >
                <GithubIcon size={18} />
                GitHub
              </a>
              <a
                href="https://ca.linkedin.com/in/manik-singh-62b236298/"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-mono text-sm sm:text-base border ${currentTheme.border} ${currentTheme.hover} transition-colors text-center flex items-center justify-center gap-2`}
              >
                <LinkedinIcon size={18} />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center mt-8 lg:mt-0">
            <div
              className={`p-2 rounded-full ${
                isDark ? "bg-cyan-400/10" : "bg-blue-400/10"
              }`}
            >
              <div
                className={`w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 ${
                  currentTheme.text
                } shadow-xl 
                ${isDark ? "shadow-cyan-500/20" : "shadow-blue-500/20"}`}
              >
                <img
                  src="/pic1.jpg"
                  alt="Manik Singh"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className={`py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 ${currentTheme.cardBg}`}
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-6 sm:mb-8 flex items-center">
            <ShieldIcon size={28} className="mr-3 sm:mr-4 sm:w-8 sm:h-8" />
            ./About
          </h2>
          <div
            className={`${
              isDark ? "bg-slate-900" : "bg-white"
            } p-8 rounded-lg border ${currentTheme.border}`}
          >
            <p
              className={`${currentTheme.secondaryText} text-base sm:text-lg leading-relaxed mb-4`}
            >
              I&apos;m a final-year Computing Science student at Thompson Rivers
              University, graduating in April 2027, and I&apos;m focused on
              security. I contribute to Fleet&apos;s open-source security repo,
              where one of my merged PRs fixed their macOS admin report that was
              flagging every user as an admin. I also built Threatle, a free
              cybersecurity learning platform with scored daily rounds, topic
              practice and an explanation on every answer.
            </p>
            <p
              className={`${currentTheme.secondaryText} text-base sm:text-lg leading-relaxed`}
            >
              As a Support Engineer Intern at SAP, I worked on SAML, HTTPS and
              XML integrations and log analysis. Before that, as an Information
              Technology Intern at AbCellera, I managed Okta and Google Admin for
              500+ users and worked with Intune, Jamf, Automox, SentinelOne and
              HoxHunt. I hold CompTIA Security+ and AWS
              Solutions Architect Associate.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-6 sm:mb-8 flex items-center">
            <LockIcon size={28} className="mr-3 sm:mr-4 sm:w-8 sm:h-8" />
            ./Experience
          </h2>

          {/* items-start keeps each card at its own height, so opening one
              doesn't stretch the other. */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {experience.map((exp, idx) => {
              const open = expOpen === idx;
              return (
                <div
                  key={idx}
                  className={`${currentTheme.cardBg} p-8 rounded-lg border ${currentTheme.border} transition-all`}
                >
                  <h3 className="text-2xl font-mono mb-2 flex items-center gap-3">
                    {companyLogos[exp.company] && (
                      <img
                        src={companyLogos[exp.company]}
                        alt={`${exp.company} logo`}
                        className={`h-9 w-9 object-contain opacity-90 rounded ${
                          exp.company === "SAP" && isDark ? "bg-white p-1" : ""
                        }`}
                        title={exp.company}
                      />
                    )}
                    {exp.company}
                  </h3>

                  <p
                    className={`${currentTheme.secondaryText} text-base sm:text-lg mb-1`}
                  >
                    {exp.role}
                  </p>
                  <p
                    className={`${currentTheme.secondaryText} text-sm sm:text-base mb-4`}
                  >
                    {exp.period} • {exp.location}
                  </p>

                  <p
                    className={`${currentTheme.secondaryText} text-sm sm:text-base mb-4`}
                  >
                    {exp.summary}
                  </p>

                  {open && (
                    <ul
                      className={`space-y-2 ${currentTheme.secondaryText} text-sm sm:text-base mb-4`}
                    >
                      {exp.details.map((d, i) => (
                        <li key={i} className="flex">
                          <span
                            className={`mt-2 mr-3 w-2 h-2 rounded-full ${currentTheme.dot}`}
                          ></span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <button
                    onClick={() => setExpOpen(open ? null : idx)}
                    className={`inline-flex items-center text-sm sm:text-base ${currentTheme.hover}`}
                  >
                    {open ? "Show less" : "Know more"}
                    <ArrowRightIcon
                      size={18}
                      className={`ml-2 transform transition-transform ${
                        open ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Source Section */}
      <section
        id="open-source"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-6 sm:mb-8 flex items-center">
            <GitMergeIcon size={28} className="mr-3 sm:mr-4 sm:w-8 sm:h-8" />
            ./Open Source
          </h2>

          <div
            className={`${currentTheme.cardBg} p-8 rounded-lg border ${
              isDark ? "border-cyan-400/60" : "border-blue-400"
            }`}
          >
            <h3 className="text-2xl font-mono mb-2 flex flex-wrap items-baseline gap-x-3">
              {openSource.name}
              <span
                className={`text-base sm:text-lg font-mono ${currentTheme.secondaryText}`}
              >
                {openSource.repo}
              </span>
            </h3>
            <p
              className={`${currentTheme.secondaryText} text-base sm:text-lg mb-1`}
            >
              {openSource.role}
            </p>
            <p
              className={`${currentTheme.secondaryText} text-sm sm:text-base mb-4`}
            >
              {openSource.period}
            </p>
            <p
              className={`${currentTheme.secondaryText} text-sm sm:text-base mb-4`}
            >
              {openSource.summary}
            </p>
            <ul
              className={`space-y-2 ${currentTheme.secondaryText} text-sm sm:text-base mb-4`}
            >
              {openSource.highlights.map((h) => (
                <li key={h} className="flex items-start">
                  <ArrowRightIcon
                    size={16}
                    className={`${currentTheme.text} mr-2 mt-1 shrink-0`}
                  />
                  {h}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mb-4">
              {openSource.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-xs sm:text-sm ${currentTheme.tagBg} ${currentTheme.tagText} px-3 py-1 rounded`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {openSource.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center text-sm sm:text-base ${currentTheme.hover} transition-colors`}
                >
                  <GithubIcon size={18} className="mr-2" />
                  {link.label}
                  <ExternalLinkIcon size={18} className="ml-2" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-6 sm:mb-8 flex items-center">
            <CodeIcon size={28} className="mr-3 sm:mr-4 sm:w-8 sm:h-8" />
            ./Projects
          </h2>

          <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
            {filters.map((filter) => (
              <button
                key={filter.name}
                onClick={() => setActiveFilter(filter.name)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-lg transition-colors duration-300 ${
                  activeFilter === filter.name
                    ? `${currentTheme.tagBg} ${currentTheme.tagText}`
                    : `${currentTheme.cardBg} ${currentTheme.border} border`
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => {
              const ProjectIcon =
                project.category === "security"
                  ? LockIcon
                  : project.category === "networking"
                    ? NetworkIcon
                    : CodeIcon;

              return (
                <div
                  key={project.title}
                  className={`${currentTheme.cardBg} p-8 rounded-lg border ${
                    project.featured
                      ? `${isDark ? "border-cyan-400/60" : "border-blue-400"} lg:col-span-2`
                      : currentTheme.border
                  } hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
                >
                  {project.featured && (
                    <span
                      className={`inline-block mb-3 text-xs font-mono uppercase tracking-wider ${currentTheme.tagBg} ${currentTheme.tagText} px-2.5 py-1 rounded`}
                    >
                      Featured · Live
                    </span>
                  )}
                  <h3 className="text-xl sm:text-2xl font-mono mb-3 flex items-center">
                    <ProjectIcon size={20} className="mr-2" />
                    {project.title}
                  </h3>
                  <p
                    className={`${currentTheme.secondaryText} text-sm sm:text-base mb-4`}
                  >
                    {project.description}
                  </p>
                  {project.highlights && (
                    <ul
                      className={`${currentTheme.secondaryText} grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm sm:text-base mb-4`}
                    >
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start">
                          <ArrowRightIcon
                            size={16}
                            className={`${currentTheme.text} mr-2 mt-1 shrink-0`}
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`text-xs sm:text-sm ${currentTheme.tagBg} ${currentTheme.tagText} px-3 py-1 rounded`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center text-sm sm:text-base ${currentTheme.hover} transition-colors`}
                      >
                        {link.label === "GitHub" ? (
                          <GithubIcon size={18} className="mr-2" />
                        ) : null}
                        {link.label}
                        <ExternalLinkIcon size={18} className="ml-2" />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className={`py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 ${currentTheme.cardBg}`}
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-6 sm:mb-8 flex items-center">
            <BookIcon size={28} className="mr-3 sm:mr-4 sm:w-8 sm:h-8" />
            ./Education
          </h2>
          <div
            className={`${
              isDark ? "bg-slate-900" : "bg-white"
            } p-8 rounded-lg border ${currentTheme.border}`}
          >
            <h3 className="text-2xl font-mono mb-2">
              Thompson Rivers University
            </h3>
            <p
              className={`${currentTheme.secondaryText} text-lg mb-1 font-semibold`}
            >
              Bachelor of Computing Science (Co-op)
            </p>
            <p className={`${currentTheme.secondaryText} text-sm mb-4`}>
              September 2022 - April 2027 · Kamloops, BC
            </p>
            <p
              className={`${currentTheme.secondaryText} text-sm sm:text-base mb-2`}
            >
              Dean&apos;s List · GPA: 4.02/4.33
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        id="certifications"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-6 sm:mb-8 flex items-center">
            <ShieldIcon size={28} className="mr-3 sm:mr-4 sm:w-8 sm:h-8" />
            ./Certifications
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* AWS Solutions Architect - Associate */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-2">
                AWS Certified Solutions Architect - Associate
              </h3>
              <p className={`${currentTheme.secondaryText} text-sm mb-2`}>
                Issued July 2026
              </p>
              <p
                className={`${currentTheme.secondaryText} text-sm sm:text-base mb-3`}
              >
                AWS solutions design and cloud architecture expertise for
                building secure, scalable systems on AWS.
              </p>
              <a
                href="https://www.credly.com/badges/87ec9c15-52a0-4805-8601-9779d7decdd5/public_url"
                target="_blank"
                rel="noopener noreferrer"
                className={`${currentTheme.hover} text-sm sm:text-base flex items-center gap-2`}
              >
                Verify Credential <ExternalLinkIcon size={18} />
              </a>
            </div>

            {/* CompTIA Security+ */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-2">
                CompTIA Security+
              </h3>
              <p className={`${currentTheme.secondaryText} text-sm mb-2`}>
                Issued Aug 2025 · Expires Aug 2028
              </p>
              <p
                className={`${currentTheme.secondaryText} text-sm sm:text-base mb-3`}
              >
                Industry-recognized cybersecurity credential demonstrating
                skills in threat detection, risk mitigation, and network
                defense.
              </p>
              <a
                href="https://www.credly.com/badges/fda9c7b1-d278-4b41-be10-427c4b1a26c7/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${currentTheme.hover} text-sm sm:text-base flex items-center gap-2`}
              >
                Verify Credential <ExternalLinkIcon size={18} />
              </a>
            </div>

            {/* Atlassian ITSM */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-2">
                Atlassian: Jira Service Management for ITSM
              </h3>
              <p className={`${currentTheme.secondaryText} text-sm mb-2`}>
                Issued Dec 2024
              </p>
              <p
                className={`${currentTheme.secondaryText} text-sm sm:text-base mb-3`}
              >
                Practical certification on IT Service Management workflows,
                ticketing automation, and SLA configuration in Jira Service
                Management.
              </p>
            </div>

            {/* Programming in Python */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-2">
                Meta Programming in Python
              </h3>
              <p className={`${currentTheme.secondaryText} text-sm mb-2`}>
                Issued Oct 2023
              </p>
              <p
                className={`${currentTheme.secondaryText} text-sm sm:text-base mb-3`}
              >
                Python fundamentals, data structures, and logic foundations for
                secure back-end development.
              </p>
              <a
                href="https://coursera.org/verify/DXLC86THG4XR"
                target="_blank"
                rel="noopener noreferrer"
                className={`${currentTheme.hover} text-sm sm:text-base flex items-center gap-2`}
              >
                Verify Credential <ExternalLinkIcon size={18} />
              </a>
            </div>

            {/* Meta Back-End */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-2">
                Meta Back-End Development
              </h3>
              <p className={`${currentTheme.secondaryText} text-sm mb-2`}>
                Issued Sep 2023
              </p>
              <p
                className={`${currentTheme.secondaryText} text-sm sm:text-base mb-3`}
              >
                Focuses on APIs, databases, and server-side architecture using
                Node.js and Express.
              </p>
              <a
                href="https://coursera.org/verify/MCTUMT4AXNBD"
                target="_blank"
                rel="noopener noreferrer"
                className={`${currentTheme.hover} text-sm sm:text-base flex items-center gap-2`}
              >
                Verify Credential <ExternalLinkIcon size={18} />
              </a>
            </div>

            {/* Meta Front-End */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-2">
                Meta Front-End Development
              </h3>
              <p className={`${currentTheme.secondaryText} text-sm mb-2`}>
                Issued Sep 2023
              </p>
              <p
                className={`${currentTheme.secondaryText} text-sm sm:text-base mb-3`}
              >
                Covers HTML, CSS, JavaScript, and React principles for building
                responsive user interfaces.
              </p>
              <a
                href="https://coursera.org/verify/RTRBU48NRFUV"
                target="_blank"
                rel="noopener noreferrer"
                className={`${currentTheme.hover} text-sm sm:text-base flex items-center gap-2`}
              >
                Verify Credential <ExternalLinkIcon size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Giving Back Section */}
      <section
        id="giving-back"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-4 sm:mb-6 flex items-center">
            <HeartHandshakeIcon
              size={28}
              className="mr-3 sm:mr-4 sm:w-8 sm:h-8"
            />
            ./Giving Back
          </h2>
          <p
            className={`${currentTheme.secondaryText} text-base sm:text-lg max-w-3xl mb-6 sm:mb-8`}
          >
            Outside of tech, I try to show up for the communities around me,
            whether that&apos;s helping students find their footing or helping
            an event run smoothly.
          </p>

          <div
            className={`${
              isDark ? "bg-slate-900" : "bg-white"
            } rounded-lg border ${currentTheme.border} divide-y ${
              isDark ? "divide-cyan-500/20" : "divide-blue-200"
            }`}
          >
            {givingBack.map((item) => (
              <div key={item.org + item.role} className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                  <h3 className="text-lg sm:text-xl font-mono">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 ${currentTheme.hover} transition-colors`}
                      >
                        {item.org}
                        <ExternalLinkIcon size={16} />
                      </a>
                    ) : (
                      item.org
                    )}
                  </h3>
                  <p
                    className={`${currentTheme.secondaryText} text-sm sm:text-base shrink-0`}
                  >
                    {item.period} · {item.location}
                  </p>
                </div>
                <p
                  className={`${currentTheme.secondaryText} text-base font-semibold mb-2`}
                >
                  {item.role}
                </p>
                <p
                  className={`${currentTheme.secondaryText} text-sm sm:text-base`}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className={`py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 ${currentTheme.cardBg}`}
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-6 sm:mb-8 flex items-center">
            <BookIcon size={28} className="mr-3 sm:mr-4 sm:w-8 sm:h-8" />
            ./Skills
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Security & IAM */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-4">
                Security & IAM
              </h3>
              <ul
                className={`space-y-3 ${currentTheme.secondaryText} text-sm sm:text-base`}
              >
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Identity & Access Management
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  SSO / SAML
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  MFA & Authentication
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  RBAC & Authorization
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Access Governance
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Identity Lifecycle
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Log Analysis
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Security Monitoring
                </li>
              </ul>
            </div>

            {/* Identity & Security Technologies */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-4">
                Identity & Security Tools
              </h3>
              <ul
                className={`space-y-3 ${currentTheme.secondaryText} text-sm sm:text-base`}
              >
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Okta
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Microsoft Entra ID / Azure AD
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  AWS IAM
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Google Admin Console
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  SentinelOne
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  BeyondTrust
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  OAuth 2.0 / OIDC
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  SPF / DKIM / DMARC
                </li>
              </ul>
            </div>

            {/* Cloud */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-4">
                Cloud & Infrastructure
              </h3>
              <ul
                className={`space-y-3 ${currentTheme.secondaryText} text-sm sm:text-base`}
              >
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  AWS
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Azure
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  SAP BTP
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Google Workspace
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  REST APIs
                </li>
              </ul>
            </div>

            {/* Programming & Automation */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-4">
                Programming & Automation
              </h3>
              <ul
                className={`space-y-3 ${currentTheme.secondaryText} text-sm sm:text-base`}
              >
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Python
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  PowerShell
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Bash
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  SQL
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Java
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  JavaScript / TypeScript
                </li>
              </ul>
            </div>

            {/* Development */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-4">
                Development
              </h3>
              <ul
                className={`space-y-3 ${currentTheme.secondaryText} text-sm sm:text-base`}
              >
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Flask
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Node.js / Express
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  React
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Git / GitHub
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  REST APIs
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Linux / Unix
                </li>
              </ul>
            </div>

            {/* Endpoint & Enterprise Tools */}
            <div
              className={`${
                isDark ? "bg-slate-900" : "bg-white"
              } p-8 rounded-lg border ${currentTheme.border}`}
            >
              <h3 className="text-xl sm:text-2xl font-mono mb-4">
                Endpoint & Enterprise Tools
              </h3>
              <ul
                className={`space-y-3 ${currentTheme.secondaryText} text-sm sm:text-base`}
              >
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Intune
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Jamf
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Automox
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Jira Service Management
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Windows Server
                </li>
                <li className="flex items-center">
                  <span
                    className={`w-4 h-4 ${currentTheme.dot} rounded-full mr-3`}
                  ></span>
                  Wireshark
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl font-mono mb-6 sm:mb-8 flex items-center justify-center lg:justify-start">
            <MailIcon size={28} className="mr-3 sm:mr-4 sm:w-8 sm:h-8" />
            ./Contact
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-12 justify-center items-center">
            <a
              href="https://github.com/Manik-733"
              className={`flex items-center space-x-2 text-base sm:text-lg ${currentTheme.hover} transition-colors`}
            >
              <GithubIcon size={24} />
              <span>GitHub</span>
            </a>
            <a
              href="https://ca.linkedin.com/in/manik-singh-62b236298/"
              className={`flex items-center space-x-2 text-base sm:text-lg ${currentTheme.hover} transition-colors`}
            >
              <LinkedinIcon size={24} />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:maniksingh733@gmail.com"
              className={`flex items-center space-x-2 text-base sm:text-lg ${currentTheme.hover} transition-colors`}
            >
              <MailIcon size={24} />
              <span>Email</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`py-6 sm:py-8 px-4 sm:px-6 lg:px-8 border-t ${currentTheme.border}`}
      >
        <div className="container mx-auto text-center text-base sm:text-lg text-gray-400">
          <p>© 2026 Manik Singh. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

// At the bottom of Portfolio.jsx
export default Portfolio;
