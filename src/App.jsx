
import { useState, useEffect, useRef } from "react";

import {
  Menu, X, Mail, ArrowUpRight,
  Code2, BrainCircuit, Database, Download,
  Globe, Sparkles, GraduationCap,
  Briefcase, Award, FolderCode,
  UserRound, MapPin, ChevronLeft, ChevronRight
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./App.css";




const torodoTasks = [
  {
    number: "02",
    taskLabel: "Task 2",
    title: "Loom Fault Classifier from Vibration Data",
    category: "Machine Learning / Torodo Internship",
    image: "/projects/loom-fault.png",
    slides: ["/projects/task2-slide1.png", "/projects/task2-slide2.png", "/projects/task2-slide3.png", "/projects/task2-slide4.png"],
    description:
      "Classified loom faults (normal, bearing wear, belt slip, misalignment) from vibration recordings using RMS, peak and peak/RMS features with a Random Forest model, reaching 75.6% test accuracy. Approved with Grade A.",
    tags: ["Python", "Machine Learning", "Random Forest"],
    github: "https://colab.research.google.com/drive/1cjnPcNZLTi2FvzNxiwzkYk7DsSkpjrBC",
    linkLabel: "View Notebook",
    status: "Completed · Grade A",
    details: {
      problem: "Textile looms develop faults like bearing wear, belt slip and misalignment. Finding them early from vibration data can prevent bigger breakdowns.",
      approach: "Cleaned inconsistent labels, dropped bad recordings, extracted RMS, peak and peak/RMS features from each WAV recording, and trained a Random Forest classifier with an 80/20 train-test split.",
      results: "201 usable recordings, 75.6% test accuracy. Bearing wear was hardest to detect because its vibration strength looks similar to normal running - frequency features are the next improvement.",
      learnings: "Data cleaning matters as much as the model, and accuracy alone can mislead when classes are imbalanced - the confusion matrix tells the real story."
    }
  },
  {
    number: "03",
    taskLabel: "Task 3",
    title: "Label Quality Audit and Clean-Up",
    category: "Data Quality / Torodo Internship",
    image: "/projects/label-audit.png",
    slides: ["/projects/task3-slide1.png", "/projects/task3-slide2.png", "/projects/task3-slide3.png", "/projects/task3-slide4.png"],
    description:
      "Audited 1,050 inspector labels across 450 fabric patch pictures, measured 68.6% agreement, and traced a collapse in two batches to labels typed from paper slipping by one row. Approved with Grade A.",
    tags: ["Python", "Pandas", "Data Analysis"],
    github: "https://colab.research.google.com/drive/1Exy3A4WucYYuWNHg2CgGSW6ER-LILMjg",
    linkLabel: "View Notebook",
    status: "Completed · Grade A",
    details: {
      problem: "A model is only as good as its labels. Three inspectors labelled fabric patch pictures, but their labels often disagreed - the training data could not be trusted yet.",
      approach: "Built a pivot table of 1,050 labels, measured agreement overall and batch by batch, and compared each inspector with the majority label.",
      results: "68.6% overall agreement, but batches 7 and 8 collapsed to 24% and 12%. Those labels were typed from a paper sheet and had slipped by one row; shifting them back restored about 90% agreement.",
      learnings: "When data looks wrong, look for the pattern - batch, method, timing. The problem was the data-entry process, not the inspectors."
    }
  },
  {
    number: "04",
    taskLabel: "Task 4",
    title: "Model Drift Diagnosis and Monitoring",
    category: "Model Monitoring / Torodo Internship",
    image: "/projects/model-drift.png",
    slides: ["/projects/task4-slide1.png", "/projects/task4-slide2.png", "/projects/task4-slide3.png", "/projects/task4-slide4.png"],
    description:
      "Diagnosed why a bearing-fault model's accuracy collapsed in one hall: a firmware update doubled the vibration readings while the gateway kept the old conversion. Built a drift alarm to catch it early. Approved with Grade A.",
    tags: ["Python", "Data Analysis", "Model Drift"],
    github: "https://colab.research.google.com/drive/1ipb0tVYP88tudEHfe5hXqPvpEv8Rsopa?usp=sharing",
    linkLabel: "View Notebook",
    status: "Completed · Grade A",
    details: {
      problem: "A bearing-fault model that worked well for weeks suddenly started missing faults - mostly in one hall. Was the model broken, or had the data changed?",
      approach: "Joined production logs with verified labels, tracked weekly accuracy per hall, and compared each sensor feature against the training reference period.",
      results: "Hall B accuracy fell from 98-100% to 53.8% in week 5 because RMS vibration exactly doubled: the firmware 2.3 update changed counts-per-g from 4096 to 8192 while the gateway still divided by 4096. A drift check (watch above 15% deviation, alarm above 40%) flagged it from week 5.",
      learnings: "Model drift often means the data changed, not the model. Monitoring feature distributions catches silent breakages before accuracy crashes."
    }
  },
  {
    number: "05",
    taskLabel: "Task 5",
    title: "Part Lifetime (Survival) Analysis",
    category: "Survival Analysis / Torodo Internship",
    image: "/projects/part-lifetime.png",
    slides: ["/projects/task5-slide1.png", "/projects/task5-slide2.png", "/projects/task5-slide3.png", "/projects/task5-slide4.png"],
    description:
      "Compared two loom-part suppliers with Kaplan-Meier survival analysis on 701 parts: the 18% cheaper supplier's parts lasted a median 118 days vs 181 days, so the costlier supplier is cheaper overall. Submitted, pending review.",
    tags: ["Python", "Survival Analysis", "Kaplan-Meier"],
    github: "https://colab.research.google.com/drive/1WEHY_2BT3h8fjK2fI6eZj3TcnhwwPf3Y?usp=sharing",
    linkLabel: "View Notebook",
    status: "Submitted · Pending Review",
    details: {
      problem: "A workshop buys Picker and Shuttle box parts from two suppliers - one 18% cheaper. Which supplier really costs less, and when should parts be replaced before they fail?",
      approach: "Cleaned 701 part records, kept the 128 still-running parts as censored data instead of dropping them, and fitted Kaplan-Meier survival curves per part and supplier. Then compared planned vs failure replacement costs per day.",
      results: "Median life: Suvarna 181 days vs Rudrani 118 days. Day-10 vibration was the strongest early warning. Best planned replacement: Suvarna Picker at 90 days, Shuttle box at 140 days - every planned rule beat run-till-failure.",
      learnings: "Ignoring parts that have not failed yet (censoring) makes lifetimes look shorter than they are. The cheapest part to buy is not always the cheapest to own."
    }
  }
];



const skills = [
  { name: "Python", level: "Intermediate", percent: 75, icon: Code2, desc: "Data analysis, ML models and automation scripts", color: "#38bdf8" },
  { name: "SQL", level: "Intermediate", percent: 70, icon: Database, desc: "Queries, joins and database design for real datasets", color: "#818cf8" },
  { name: "Machine Learning", level: "Learning", percent: 60, icon: BrainCircuit, desc: "Random Forest, classification and model evaluation", color: "#22d3ee" },
  { name: "Data Science", level: "Learning", percent: 60, icon: Sparkles, desc: "Cleaning, exploring and visualising data with Pandas", color: "#60a5fa" },
  { name: "Artificial Intelligence", level: "Learning", percent: 55, icon: BrainCircuit, desc: "AI concepts and building intelligent applications", color: "#a78bfa" },
  { name: "Data Analysis", level: "Developing", percent: 65, icon: Database, desc: "Finding patterns and insights hidden in data", color: "#38bdf8" },
  { name: "Web Development", level: "Developing", percent: 60, icon: Globe, desc: "React, HTML, CSS and JavaScript for the web", color: "#818cf8" },
  { name: "Problem Solving", level: "Developing", percent: 70, icon: FolderCode, desc: "Breaking big problems into small, clear steps", color: "#22d3ee" }
];

function SlideGallery({ slides, title }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const goTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(slides.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    setIndex(next);
  };
  const onScroll = () => {
    const el = trackRef.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };
  return (
    <div className="slide-gallery">
      <div className="slide-track" ref={trackRef} onScroll={onScroll}>
        {slides.map((src, i) => (
          <div className="slide-frame" key={src}>
            <img src={src} alt={`${title} - slide ${i + 1} of ${slides.length}`} loading={i === 0 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
      <button className="slide-nav slide-prev" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous slide"><ChevronLeft /></button>
      <button className="slide-nav slide-next" onClick={() => goTo(index + 1)} disabled={index === slides.length - 1} aria-label="Next slide"><ChevronRight /></button>
      <span className="slide-count">{index + 1} / {slides.length}</span>
      <div className="slide-dots">
        {slides.map((src, i) => (
          <button key={src} className={i === index ? "slide-dot active" : "slide-dot"} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showTasks, setShowTasks] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const roles = ["Python Developer", "Machine Learning Learner", "Data Science Student", "AI Enthusiast"];
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let role = 0, i = 0, deleting = false, timer;
    const tick = () => {
      const word = roles[role];
      i += deleting ? -1 : 1;
      setTyped(word.slice(0, i));
      let delay = deleting ? 45 : 95;
      if (!deleting && i === word.length) { delay = 1600; deleting = true; }
      else if (deleting && i === 0) { deleting = false; role = (role + 1) % roles.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    const els = document.querySelectorAll(".section, .skill-card, .project-card, .about-card, .experience-card, .achievement-card");
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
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

            <h2 className="typing-line">I am a <span className="typed">{typed}</span><span className="cursor">|</span></h2>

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

            <div className="hero-stats">
              <div><strong>3</strong><span>Internships</span></div>
              <div><strong>4</strong><span>ML Projects</span></div>
              <div><strong>1</strong><span>Certificate</span></div>
              <div><strong>A</strong><span>Torodo Grade</span></div>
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
                <div className="skill-card" key={skill.name} style={{ "--skill-color": skill.color }}>
                  <div className="skill-icon"><Icon size={30} /></div>
                  <h3>{skill.name}</h3>
                  <p className="skill-desc">{skill.desc}</p>
                  <div className="skill-bar">
                    <div className="skill-bar-fill" style={{ width: `${skill.percent}%` }}></div>
                  </div>
                  <div className="skill-meta">
                    <span>{skill.level}</span>
                    <span>{skill.percent}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">WHAT I HAVE BEEN BUILDING</p>
            <h2>My <span>Projects</span></h2>
            <p>Hands-on machine learning projects from my Torodo internship.</p>
          </div>

          <article className="project-card internship-card">
            <div className="project-image internship-image">
              <img src="/projects/part-lifetime.png" alt="Torodo AI & Machine Learning Internship" />
              <span>4 Tasks</span>
            </div>
            <div className="project-body">
              <p className="project-category">AI & Machine Learning Internship · Torodo</p>
              <h3>Torodo ML Internship Projects</h3>
              <p className="project-description">
                Four hands-on ML tasks on real factory problems - fault classification,
                label quality, model drift and part lifetime analysis. Tasks 2-4
                approved with Grade A, Task 5 submitted and pending review.
              </p>
              <div className="project-tags">
                <span>Python</span><span>Machine Learning</span><span>Data Analysis</span><span>Survival Analysis</span>
              </div>
              <div className="project-status">
                <span></span>
                4 Tasks · 3 Approved Grade A · 1 Pending Review
              </div>
              <div className="project-actions">
                <button className="project-open" onClick={() => setShowTasks(true)}>
                  Open Internship Tasks <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </article>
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
              <span>Torodo Tasks 2-4 approved with Grade A · Task 5 submitted · Open to internships & hackathons</span>
              <div className="certificate-actions">
                <button className="project-open" onClick={() => setShowCertificate(true)}>
                  View Certificate <ArrowUpRight size={16} />
                </button>
              </div>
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
    <p>Building hands-on AI/ML projects: loom fault classification, label quality audit, model drift diagnosis and part lifetime survival analysis. Tasks 2-4 approved with Grade A; Task 5 submitted.</p>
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

        {showTasks && !selectedProject && (
          <div className="project-modal-overlay" onClick={() => setShowTasks(false)}>
            <div className="project-modal task-list-modal" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowTasks(false)} aria-label="Close">
                <X />
              </button>
              <p className="project-category">AI & Machine Learning Internship · Torodo</p>
              <h3>Internship Tasks</h3>
              <p>Four tasks in order - open any task to see the problem, approach, results and notebook.</p>
              <div className="task-list">
                {torodoTasks.map((task) => (
                  <button className="task-row" key={task.number} onClick={() => setSelectedProject(task)}>
                    {task.image
                      ? <img src={task.image} alt={task.title} className="task-thumb" />
                      : <span className="task-thumb task-thumb-empty">{task.number}</span>}
                    <span className="task-row-text">
                      <span className="task-row-label">{task.taskLabel} · {task.status}</span>
                      <strong>{task.title}</strong>
                    </span>
                    <ArrowUpRight size={18} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {selectedProject && (
          <div className="project-modal-overlay" onClick={() => setSelectedProject(null)}>
            <div className="project-modal" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close">
                <X />
              </button>
              {selectedProject.slides ? (
                <>
                  <h4 className="slides-heading">Project Slides</h4>
                  <SlideGallery key={selectedProject.number} slides={selectedProject.slides} title={selectedProject.title} />
                </>
              ) : selectedProject.image && (
                <img src={selectedProject.image} alt={selectedProject.title} className="modal-image" />
              )}
              <p className="project-category">{selectedProject.taskLabel} · {selectedProject.category}</p>
              <h3>{selectedProject.title}</h3>
              <div className="project-tags">
                {selectedProject.tags.map((tag) => (<span key={tag}>{tag}</span>))}
              </div>
              <div className="project-status">
                <span></span>
                {selectedProject.status}
              </div>
              {selectedProject.details ? (
                <>
                  <h4>The Problem</h4>
                  <p>{selectedProject.details.problem}</p>
                  <h4>My Approach</h4>
                  <p>{selectedProject.details.approach}</p>
                  <h4>Results</h4>
                  <p>{selectedProject.details.results}</p>
                  <h4>What I Learned</h4>
                  <p>{selectedProject.details.learnings}</p>
                </>
              ) : (
                <p>{selectedProject.description}</p>
              )}
              <div className="project-actions modal-actions">
                <button className="project-open" onClick={() => setSelectedProject(null)}>
                  Back to Tasks
                </button>
                {selectedProject.github && (
                  <a className="primary-button modal-link" href={selectedProject.github} target="_blank" rel="noreferrer">
                    {selectedProject.linkLabel || "View Notebook"} <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
        {showCertificate && (
          <div className="project-modal-overlay" onClick={() => setShowCertificate(false)}>
            <div className="project-modal certificate-modal" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowCertificate(false)} aria-label="Close">
                <X />
              </button>
              <p className="project-category">TOP TECH DEVELOPERS · CHENNAI</p>
              <h3>Data Analytics Internship Certificate</h3>
              <img src="/toptech-certificate.png" alt="Top Tech Developers Internship Completion Certificate" className="certificate-image" />
              <a className="primary-button modal-link" href="/toptech-certificate.png" target="_blank" rel="noreferrer">
                Open Full Size <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        )}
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
