
import { useState } from "react";

import {
  Menu, X, Mail, ArrowUpRight,
  Code2, BrainCircuit, Database, Download,
  Globe, Sparkles, GraduationCap,
  Briefcase, Award, FolderCode,
  UserRound, MapPin
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./App.css";




const projects = [
  {
    number: "01",
    title: "AI Quiz Master",
    category: "AI / Android Application",
    image: "/projects/ai-quiz-master.png",
    description:
      "An AI-powered Android quiz application featuring interactive quizzes, multiple difficulty levels, performance analytics, score tracking, leaderboards and multiplayer quiz rooms.",
    tags: ["Artificial Intelligence", "Android", "Firebase"],
    github: "https://github.com/pugazhventhan/ai-quiz-master-android",
    status: "In Development"
  },
  {
    number: "02",
    title: "Hotel Room Booking System",
    category: "Web Development and DBMS",
    image: "/projects/hotel-booking.png",
    description:
      "A hotel room booking website developed to simplify the room reservation process, allowing users to explore hotel information and experience a convenient booking workflow.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/pugazhventhan/hotel-room-booking-system",
    status: "Completed"
  },
  {
    number: "03",
    title: "Loom Fault Classifier from Vibration Data",
    category: "Machine Learning / Torodo Internship",
    image: "/projects/loom-fault.png",
    description:
      "Classified loom faults (normal, bearing wear, belt slip, misalignment) from vibration recordings using RMS, peak and peak/RMS features with a Random Forest model, reaching 75.6% test accuracy. Approved with Grade A.",
    tags: ["Python", "Machine Learning", "Random Forest"],
    github: "https://colab.research.google.com/drive/1cjnPcNZLTi2FvzNxiwzkYk7DsSkpjrBC",
    linkLabel: "View Notebook",
    status: "Completed · Grade A"
  },
  {
    number: "04",
    title: "Label Quality Audit and Clean-Up",
    category: "Data Quality / Torodo Internship",
    image: "/projects/label-audit.png",
    description:
      "Audited 1,050 inspector labels across 450 fabric patch pictures, measured 68.6% agreement, and traced a collapse in two batches to labels typed from paper slipping by one row.",
    tags: ["Python", "Pandas", "Data Analysis"],
    github: "https://colab.research.google.com/drive/1Exy3A4WucYYuWNHg2CgGSW6ER-LILMjg",
    linkLabel: "View Notebook",
    status: "Completed"
  }
];



const skills = [
  { name: "Python", level: "Intermediate", icon: Code2 },
  { name: "SQL", level: "Intermediate", icon: Database },
  { name: "Artificial Intelligence", level: "Learning", icon: BrainCircuit },
  { name: "Data Science", level: "Learning", icon: Sparkles },
  { name: "Web Development", level: "Developing", icon: Globe },
  { name: "Machine Learning", level: "Learning", icon: BrainCircuit },
  { name: "Data Analysis", level: "Developing", icon: Database },
  { name: "Problem Solving", level: "Developing", icon: FolderCode }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  subject: "",
  message: ""
});

const [formStatus, setFormStatus] = useState("idle");

const handleInputChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();

  setFormStatus("sending");

  const data = {
    access_key: "46d8fb08-3796-4dc9-ab39-4fa09463f298",
    ...formData,
    from_name: "Pugazhl Venthan Portfolio"
  };

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.success) {
      setFormStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } else {
      setFormStatus("error");
    }
  } catch {
    setFormStatus("error");
  }
};
  const navItems = [
    "Home", "About", "Skills", "Projects",
    "Achievements", "Education", "Experience", "Contact"
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="logo" href="#home" onClick={closeMenu}>
          PV<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
        </nav>

        <a className="nav-contact" href="#contact">
          Let's Connect <ArrowUpRight size={16} />
        </a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              B.Tech AI & Data Science Student
            </div>

            <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Pugazhl</span>
              <br />
              Venthan<span className="period">.</span>
            </h1>

            <h2>Aspiring AI & Data Science Professional</h2>

            <p className="hero-description">
              Passionate about technology, programming and building
              meaningful digital solutions. Exploring the world of
              Artificial Intelligence, Data Science and Software Development.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="secondary-button">
                Contact Me <Mail size={17} />
              </a>

            
              
              <a href="/Pugazhl-Venthan-Resume.pdf"
              download="Pugazhl-Venthan-Resume.pdf"
              className="btn btn-download">
                Download Resume <Download size={18} />
              </a>

            </div>

            <div className="social-links">
              <a
                href="https://github.com/pugazhventhan"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/pugazhl-venthan-8950b2337"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <span className="social-location">
                <MapPin size={15} /> Tamil Nadu, India
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="profile-frame">
              
            <div className="profile-image">
              <img
                src="/profile.jpg"
                alt="Pugazhl Venthan"
              />
              </div>
              <div className="profile-caption">
                <span className="caption-dot"></span>
                Open to learning & opportunities
              </div>
            </div>

            <div className="floating-card floating-top">
              <Code2 size={20} />
              <div>
                <strong>Python</strong>
                <small>Programming</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <BrainCircuit size={22} />
              <div>
                <strong>AI & DS</strong>
                <small>My field of interest</small>
              </div>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-content">
            <div className="about-card">
              <UserRound size={30} />
              <h3>Who Am I?</h3>
              <p>
                I am Pugazhl Venthan, currently pursuing B.Tech in
                Artificial Intelligence and Data Science. I enjoy
                learning new technologies, developing applications
                and turning ideas into practical projects.
              </p>
            </div>

            <div className="about-card">
              <Sparkles size={30} />
              <h3>My Career Goal</h3>
              <p>
                My goal is to strengthen my technical knowledge,
                gain real-world experience and build a successful
                career in the technology industry.
              </p>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I KNOW</p>
            <h2>My <span>Skills</span></h2>
            <p>Technologies and skills I am learning and developing.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-icon"><Icon size={25} /></div>
                  <h3>{skill.name}</h3>
                  <span>{skill.level}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">WHAT I HAVE BEEN BUILDING</p>
            <h2>My <span>Projects</span></h2>
            <p>Academic projects and ideas I am working towards.</p>
          </div>

          
<div className="projects-grid">
  {projects.map((project) => (
    <article className="project-card" key={project.number}>
      <div className="project-image">
        <img
          src={project.image}
          alt={project.title}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <span>{project.number}</span>
      </div>

      <div className="project-body">
        <p className="project-category">{project.category}</p>

        <h3>{project.title}</h3>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-status">
          <span></span>
          {project.status}
        </div>

        <a
          className="project-link"
          href={project.github}
          target="_blank"
          rel="noreferrer"
        >
          {project.linkLabel || "View GitHub"} <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  ))}
</div>

        </section>

        <section className="achievements section" id="achievements">
          <div className="section-heading">
            <p className="eyebrow">MY MILESTONES</p>
            <h2>Achievements & <span>Certifications</span></h2>
          </div>

          <div className="achievement-content">
            <div className="achievement-card">
              <Award size={32} />
              <GraduationCap size={32} />
              <h3>Internships & Achievements</h3>
              <p>
                Successfully completed a one-month Data Analytics Internship at Top Tech Developers, Chennai, from 03 December 2025 to 03 January 2026. Gained exposure to Data Analytics concepts and technologies, strengthened my understanding of the field, and developed a willingness to learn and adapt to new technologies.
              </p>
              <span>Torodo Task 2 approved with Grade A · Open to internships & hackathons</span>
            </div>
          </div>
        </section>

        <section className="education section" id="education">
          <div className="section-heading">
            <p className="eyebrow">MY ACADEMIC BACKGROUND</p>
            <h2>My <span>Education</span></h2>
          </div>

          <div className="timeline-card">
            <div className="timeline-icon"><GraduationCap size={27} /></div>
            <div>
              <span className="timeline-label">UNDERGRADUATE</span>
              <h3>B.Tech – Artificial Intelligence & Data Science</h3>
              <p>Anna University Regional Campus, Tirunelveli</p>
              <span className="timeline-date">2024 – 2028 · Currently Pursuing</span>
            </div>
          </div>
          <div className="timeline-card">
            <div className="timeline-icon"><GraduationCap size={27} /></div>
            <div>
              <span className="timeline-label">HIGHER SECONDARY</span>
              <h3>STANDARD XII</h3>
              <p>St Xavier's Higher Secondary School</p>
              <span className="timeline-date">2020 – 2024 · Completed with 87.5%</span>
            </div>
          </div>
        </section>

        
<section className="experience section" id="experience">
  <div className="section-heading">
    <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
    <h2>Work <span>Experience</span></h2>
    <p>Practical experience beyond academics.</p>
  </div>

  <div className="experience-card">
    <Briefcase size={30} />
    <span className="timeline-label">INTERNSHIP · REMOTE</span>
    <h3>AI & Machine Learning Intern — Torodo</h3>
    <p>Building hands-on AI/ML projects, including a loom fault classifier from vibration data (approved with Grade A) and a label quality audit that traced systematic labelling errors to a data-entry row slip.</p>
    <div className="project-tags"><span>Python</span><span>Machine Learning</span><span>Data Analysis</span></div>
    <span>Dec 2026 – Feb 2027</span>
  </div>

  <div className="experience-card">
    <Briefcase size={30} />
    <span className="timeline-label">INTERNSHIP</span>
    <h3>Data Science & Analytics Intern — Future Interns</h3>
    <p>Working on data science and analytics tasks, applying Python and SQL to real datasets.</p>
    <div className="project-tags"><span>Python</span><span>SQL</span><span>Data Science</span></div>
    <span>Dec 2026 – Jan 2027</span>
  </div>

  <div className="experience-card">
    <Briefcase size={30} />
    <span className="timeline-label">INTERNSHIP</span>
    <h3>Data Analytics Intern — Top Tech Developers, Chennai</h3>
    <p>Completed a one-month Data Analytics internship, gaining exposure to data analytics concepts, data handling and reporting.</p>
    <div className="project-tags"><span>Data Analytics</span><span>Reporting</span></div>
    <span>Dec 2025 – Jan 2026</span>
  </div>

  <div className="experience-card">
    <Briefcase size={30} />

    <span className="timeline-label">
      PART-TIME EXPERIENCE
    </span>

    <h3>Sales, Billing & Accounts Assistant</h3>

    <p>
      Gained practical work experience in a bakery environment,
      handling daily billing operations, sales activities and
      basic accounts-related responsibilities alongside my
      undergraduate studies.
    </p>

    <div className="project-tags">
      <span>Billing Operations</span>
      <span>Sales</span>
      <span>Accounts</span>
      <span>Time Management</span>
    </div>

    <span>Approximately 2 Years · Ongoing</span>
  </div>
</section>


        
<section className="contact section" id="contact">
  <div className="section-heading">
    <p className="eyebrow">GET IN TOUCH</p>
    <h2>Contact <span>Me</span></h2>
    <p>Have an opportunity or project in mind? Feel free to contact me.</p>
  </div>

  <div className="contact-container">
    <div className="contact-info">
      <h3>Let's connect!</h3>
      <p>
        I'm interested in internship opportunities, collaborations
        and learning experiences.
      </p>

      <div className="contact-detail">
        <Mail size={20} />
        <a href="mailto:pugazhventhan23@gmail.com">
          pugazhventhan23@gmail.com
        </a>
      </div>

      <div className="contact-detail">
        <MapPin size={20} />
        <span>Tamil Nadu, India</span>
      </div>

      <div className="contact-detail">
        <FaLinkedin size={20} />
        <a href="https://www.linkedin.com/in/pugazhl-venthan-8950b2337" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>

      <div className="contact-detail">
        <FaGithub size={20} />
        <a href="https://github.com/pugazhventhan" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>

    <form className="contact-form" onSubmit={handleSubmit}>

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    value={formData.name}
    onChange={handleInputChange}
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Your Email"
    value={formData.email}
    onChange={handleInputChange}
    required
  />

  <input
    type="text"
    name="subject"
    placeholder="Subject"
    value={formData.subject}
    onChange={handleInputChange}
    required
  />

  <textarea
    name="message"
    placeholder="Your Message"
    rows="6"
    value={formData.message}
    onChange={handleInputChange}
    required
  />

  <button type="submit" disabled={formStatus === "sending"}>
    {formStatus === "sending"
      ? "Sending..."
      : formStatus === "success"
      ? "Message Sent!"
      : "Send Message"}

    {formStatus !== "sending" && <ArrowUpRight size={18} />}
  </button>

  {formStatus === "success" && (
    <p className="form-success">
      Thank you! Your message has been sent successfully.
    </p>
  )}

  {formStatus === "error" && (
    <p className="form-error">
      Sorry! Message could not be sent. Please try again.
    </p>
  )}

</form>
  </div>
</section>

      </main>

      <footer className="footer">
        <a href="#home" className="logo">PV<span>.</span></a>
        <p>Designed & developed by Pugazhl Venthan</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>

      <a href="#home" className="back-to-top" aria-label="Back to top">
        ↑
      </a>
    </div>
  );
}

export default App;
