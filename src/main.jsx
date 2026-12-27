import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Home, UserRound, GraduationCap, Code2, BriefcaseBusiness,
  Award, Mail, Github, Linkedin, Moon, Sun, Download,
  ArrowUpRight, ExternalLink, MapPin, Phone, ChevronRight
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    title: "Fake news detection system",
    description: "Built an NLP classifier using TF-IDF vectorization and Logistic Regression to distinguish fake vs. real news articles.",
    tags: ["Python", "NLP", "Scikit-learn", "FLASK"]
  },
  {
    title: "Smart Attendance system",
    description: "Developed an automated attendance system using face detection, facial recognition, and image processing pipelines",
    tags: ["Python", "Opencv", "Numpy", "Flask" ]
  },

  {
    title: "Multilingual College Chatbot",
    description: "AI chatbot for college-related queries using Rasa, LLMs, RAG and OCR.",
    tags: ["Python", "Rasa", "LLMs", "RAG"]
  },
  {
    title:"Smart Market Charge Collection System",
    description:"Built a full-stack system for vendor registration, charge collection, pending payments tracking, and transaction history", 
    tags:["Python","React","PostgreSQL" ,"Dockercc"]
  }
];

const skills = {
  "Languages": ["Python", "C++", "SQL", "JavaScript"],
  "ML / Data": ["NumPy", "Pandas", "Scikit-learn", "TensorFlow", "PyTorch"],
  "Tools": ["Git", "Docker", "VS Code", "Jupyter", "Google Colab"],
  "Backend / Cloud": ["FastAPI", "Flask", "AWS", "MongoDB" ]
};

const certifications = [
  ["Cloud practitioner foundation", "AWS"],
  ["Introduction to generative AI ", "IBM"],
  ["Google cloud badges ", "Google"],
  ["Python essiential 1 & 2", "Cisco Networking Academy"],
  ["Cyber security essential", "Cisco Networking Academy"],
  ["genAI powered data analytics job simulation", "TATA"]
];

function App() {
  const [dark, setDark] = useState(true);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <aside className="sidebar">
        <div className="brand"><span>DK</span></div>

        <nav>
          {[
            ["home", "Home", Home],
            ["about", "About", UserRound],
            ["education", "Education", GraduationCap],
            ["skills", "Skills", Code2],
            ["projects", "Projects", BriefcaseBusiness],
            ["certifications", "Certifications", Award],
            ["contact", "Contact", Mail]
          ].map(([id, label, Icon]) => (
            <button key={id} onClick={() => scrollTo(id)} className={id === "home" ? "active" : ""}>
              <Icon size={18} /> <span>{label}</span>
            </button>
          ))}
        </nav>

        <a
          href="/resume.pdf"
          download="Dayansh_Kuroliya_Resume.pdf"
          className="resume-btn"
        >
          <Download size={17} />
          Download Resume
        </a>

        <div className="side-social">
          <small>Connect with me</small>
          <div>
            <a href="https://www.linkedin.com/in/dayansh-kuroliya-38105435a/" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href="https://github.com/dayanshkuroliya" aria-label="GitHub"><Github size={18}/></a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=kuroliyadayansh@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <footer>© 2026 Dayansh Kuroliya<br/>All rights reserved.</footer>
      </aside>

      <main>
        <header className="topbar">
          <div className="availability"><i/> Available for opportunities</div>
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
        </header>

        <section id="home" className="hero section">
          <div className="hero-copy">
            <p className="eyebrow">Hello, I'm</p>
            <h1>Dayansh <span>Kuroliya</span></h1>
            <h2>AI/ML Engineer <b>|</b> Problem Solver <b>|</b> Lifelong Learner</h2>
            <p className="hero-text">
              B.Tech CSE student focused on Artificial Intelligence, Machine Learning,
              Data Science and building practical software solutions.
            </p>
            <div className="hero-actions">
              <button className="primary" onClick={() => scrollTo("projects")}>View My Work <ArrowUpRight size={17}/></button>
              <button className="secondary" onClick={() => scrollTo("contact")}>Contact Me <Mail size={17}/></button>
            </div>
          </div>

          <div className="profile-wrap">
            <div className="profile-ring">
              <img
                src="/imgi.jpeg"
                alt="Dayansh Kuroliya"
                className="profile-image"
              />
            </div>
            <div className="floating-chip chip-one">Python</div>
            <div className="floating-chip chip-two">&lt;/&gt;</div>
            <div className="floating-chip chip-three">AI</div>
          </div>

          <div className="about-card">
            <h3><UserRound size={18}/> About Me</h3>
            <Info label="Name" value="Dayansh Kuroliya"/>
            <Info label="Education" value="B.Tech CSE"/>
            <Info label="Specialization" value="AI / ML"/>
            <Info label="Location" value="India"/>
            <Info label="Email" value="kuroliyadayansh@gmail.com"/>
            <Info label="Languages" value="English, Hindi"/>
          </div>
        </section>

        <section className="stats">
          <Stat icon={<GraduationCap/>} label="Education" value="B.Tech CSE" sub="RGPV"/>
          <Stat icon={<Code2/>} label="CGPA" value="7.51" sub="Till 6th Sem"/>
          <Stat icon={<Code2/>} label="Skills" value="10+" sub="Technologies"/>
          <Stat icon={<BriefcaseBusiness/>} label="Projects" value="5+" sub="Completed"/>
          <Stat icon={<Award/>} label="Certifications" value="15+" sub="Completed"/>
        </section>

        <section id="about" className="section content-section">
          <SectionTitle title="About Me"/>
          <div className="two-col">
            <div>
              <p>
                I am a B.Tech CSE student with a strong interest in Artificial Intelligence,
                Machine Learning and Data Science. I enjoy solving problems, building projects
                and learning technologies that can be applied to real-world challenges.
              </p>
              <p>
                My current focus is strengthening DSA, Python, ML/DL, Generative AI and
                deployment skills while building a strong foundation for a professional
                software/AI career.
              </p>
            </div>
            <div className="info-grid">
              <Info label="Degree" value="B.Tech — CSE"/>
              <Info label="University" value="RGPV, Bhopal"/>
              <Info label="Focus" value="AI / ML / Data"/>
              <Info label="Status" value="Student / Fresher"/>
            </div>
          </div>
        </section>

        <section id="education" className="section content-section">
          <SectionTitle title="Education"/>
          <div className="timeline-card">
            <div className="timeline-dot"><GraduationCap size={19}/></div>
            <div>
              <h3>Bachelor of Technology — Computer Science & Engineering</h3>
              <p>Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal</p>
              <span>Current • CGPA 7.51</span>
            </div>
          </div>
          <div className="timeline-card">
            <div className="timeline-dot"><GraduationCap size={19}/></div>
               <div>
              <h3>Schooling 10th & 12th - CBSE Board</h3>
              <p>Kendriya vidhalaya vechile factory , Jabalpur </p>
            </div>
          </div>
        </section>

        <section id="skills" className="section content-section">
          <SectionTitle title="Technical Skills"/>
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <div className="skill-group" key={group}>
                <h3>{group}</h3>
                <div className="tags">{items.map(x => <span key={x}>{x}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section content-section">
          <SectionTitle title="Featured Projects" action="View All Projects"/>
          <div className="project-grid">
            {projects.map((p, i) => (
              <article className="project-card" key={p.title}>
                <div className={"project-icon icon-" + (i + 1)}><Code2 size={20}/></div>
                <div className="project-body">
                  <div className="project-title">
                    <h3>{p.title}</h3><ExternalLink size={16}/>
                  </div>
                  <p>{p.description}</p>
                  <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section content-section">
          <SectionTitle title="Certifications" action="View All Certifications"/>
          <div className="cert-grid">
            {certifications.map(([name, provider]) => (
              <div className="cert-card" key={name}>
                <div className="cert-logo"><Award size={20}/></div>
                <div><h3>{name}</h3><p>{provider}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div>
            <p className="eyebrow">Let's connect</p>
            <h2>Have an opportunity or project?</h2>
            <p>I'm open to internships, entry-level roles, collaborations and interesting technical projects.</p>
          </div>
          <div className="contact-details">
            <a href="mailto:kuroliyadayansh@gmail.com"><Mail/> kuroliyadayansh@gmail.com</a>
            <span><MapPin/> India</span>
            <button
              className="primary"
              onClick={() =>
                window.open(
                  "https://mail.google.com/mail/?view=cm&fs=1&to=kuroliyadayansh@gmail.com",
                  "_blank"
                )
              }
            >
              Let's Connect
              <ChevronRight />
            </button>
          </div>
        </section>

        
<div className="mobile-footer">

  <a
    href="/pdf22.pdf"
    download="Dayansh_Kuroliya_Resume.pdf"
    className="resume-btn mobile-resume-btn"
  >
    <Download size={17} />
    Download Resume
  </a>

  <div className="mobile-social">
    <small>Connect with me</small>

    <div className="mobile-social-links">
      <a
        href="https://www.linkedin.com/in/dayansh-kuroliya-38105435a/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <Linkedin size={20} />
      </a>

      <a
        href="https://github.com/dayanshkuroliya"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <Github size={20} />
      </a>

      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=kuroliyadayansh@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email"
      >
        <Mail size={20} />
      </a>
    </div>
  </div>

  <p>
    © 2026 Dayansh Kuroliya<br />
    All rights reserved.
  </p>

</div>

      </main>
    </div>
  );
}

function Info({label, value}) {
  return <div className="info-row"><span>{label}</span><strong>{value}</strong></div>;
}

function Stat({icon, label, value, sub}) {
  return <div className="stat"><div className="stat-icon">{icon}</div><div><small>{label}</small><strong>{value}</strong><span>{sub}</span></div></div>;
}

function SectionTitle({title, action}) {
  return <div className="section-title"><div><h2>{title}</h2><i/></div>{action && <button>{action} <ChevronRight size={15}/></button>}</div>;
}

createRoot(document.getElementById("root")).render(<App />);
