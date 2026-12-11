import React from "react";

const projects = [
  { name: "Indian-Language ASR Benchmark", category: "Speech AI · Research", description: "A reproducible evaluation pipeline for Hindi, Telugu, and Telugu–Hindi code-switched speech recognition. Includes Faster-Whisper and IndicConformer comparisons, WER/CER evaluation, error analysis, noise robustness, and resampling experiments.", repo: "indian-asr-benchmark", tech: ["Python", "Faster-Whisper", "IndicConformer", "JiWER", "Pandas"], featured: true },
  { name: "Simple RAG PDF Chatbot", category: "Generative AI · RAG", description: "Ask questions about uploaded PDFs using semantic retrieval, FAISS vector search, sentence embeddings, and context-grounded Llama 3.2 responses.", repo: "Simple-RAG-PDF-Chatbot", demo: "https://simple-rag-pdf-chatbot.streamlit.app/", tech: ["Python", "Streamlit", "FAISS", "Llama 3.2"], featured: true, private: true },
  { name: "Explainable AI Loan Default Prediction", category: "Machine Learning · Explainable AI", description: "An XGBoost-based credit-default prediction app that estimates risk and explains the factors behind predictions with SHAP.", repo: "XAI_Loan_Default", demo: "https://xai-loan-default.onrender.com", tech: ["Python", "XGBoost", "SHAP", "Flask"], featured: true },
  { name: "DeepActionNet", category: "Deep Learning · Computer Vision", description: "Video classification and human action recognition using ConvLSTM and LRCN architectures to model spatial and temporal patterns. The repository reports preliminary 85–90% results on UCF50.", repo: "DeepActionNet", tech: ["Python", "Deep Learning", "ConvLSTM", "LRCN"], featured: true },
  { name: "SmartYTNotes", category: "NLP · Generative AI", description: "A Streamlit tool for YouTube transcript extraction, summarization, translation, and structured note generation.", repo: "SmartYTNotes", tech: ["Python", "Streamlit", "NLP", "OpenAI models"], featured: true },
  { name: "Tisiy — Text to Speech", category: "Web Application · Speech", description: "A text-to-speech web application with a static frontend and a separate FastAPI backend using gTTS.", repo: "tisiy-text-to-speech", tech: ["HTML", "CSS", "JavaScript", "FastAPI", "gTTS"], featured: true },
  { name: "VamanBoard Embedded Control", category: "Embedded Systems · 5G/6G", description: "An experimental UGV project exploring low-latency wireless inter-chip communication using a Vaman board, Bluetooth connectivity, and an Android-controlled interface.", repo: "VamanBoard-EmbeddedControl", tech: ["Embedded Systems", "Bluetooth", "Android", "UGV"], featured: true },
  { name: "Alpinism", category: "Web Product", description: "A web-based project linked from the developer profile. See the live product and repository for current feature details.", repo: "Alpinism-websim", demo: "https://alpinism.onrender.com/", tech: ["Web Development"], private: true },
  { name: "ChaQ", category: "Web Product", description: "A product linked from the developer profile.", repo: null, demo: "https://chaqapp.ai.studio/", tech: ["Web Product"] },
  { name: "Forum App", category: "Web Product", description: "A forum-style application linked from the developer profile.", repo: null, demo: "https://forum-app.ai.studio/", tech: ["Web Application"] },
  { name: "AI Resume Analyzer", category: "AI Application", description: "A repository dedicated to an AI resume-analyzer project. The repository is private, so its implementation details are not exposed on this public portfolio.", repo: "AI-resume-analyzer", tech: ["AI", "Python"], private: true },
  { name: "Garuda Dynamics", category: "Engineering Project", description: "Engineering project repository. Refer to the source repository for implementation details.", repo: "Garuda-Dynamics", tech: ["Engineering"] },
  { name: "Enterprise Cognitive Intelligence", category: "AI · Research", description: "An AI-focused repository currently without a public README. Project details will be added as documentation becomes available.", repo: "enterprise-cognitive-intelligence", tech: ["AI"] },
  { name: "upGrad GenAI & Data Science", category: "Learning · GenAI · Data Science", description: "A broad learning and implementation workspace covering Generative AI, data science, and machine learning coursework and experiments.", repo: "upGrad_GenAI_DS_ML", tech: ["Python", "GenAI", "Data Science", "Machine Learning"] },
  { name: "Internship WorkVault", category: "Internship · Engineering", description: "A collection of internship work spanning AI, ML, FPGA, 5G/6G, embedded systems, NLP, predictive modelling, and Verilog FSM designs.", repo: "Internship-WorkVault", tech: ["AI/ML", "FPGA", "5G/6G", "Embedded", "Verilog"] },
  { name: "Bharat Intern Projects", category: "Internship · Machine Learning", description: "A set of internship exercises including auto-correct, translation, iris classification, wine-quality prediction, and house-price prediction.", repo: "Internship-WorkVault-2", tech: ["NLP", "Machine Learning", "Regression"] },
  { name: "ATM Finite State Machine", category: "Digital Design · Verilog", description: "A Verilog-based ATM finite-state-machine design covering card, PIN, transaction, completion, and ejection states.", repo: "Internship-WorkVault-3", tech: ["Verilog", "FSM", "Digital Design"] },
  { name: "Temperature CLI App", category: "Hackathon · Python", description: "A command-line weather utility built for the Microsoft Fastest Coder First event, with multi-location weather lookup, temperature units, and error handling.", repo: "HackWithMicrosoft-24", tech: ["Python", "Weather API", "CLI"] },
  { name: "DevChronicles", category: "Programming · Practice", description: "A coding practice archive across multiple languages, algorithms, experiments, and learning exercises.", repo: "DevChronicles", tech: ["Programming", "Algorithms"] },
  { name: "Python DSA", category: "Programming · Fundamentals", description: "A repository for Python programming and data-structures-and-algorithms practice.", repo: "PythonDSA", tech: ["Python", "Data Structures", "Algorithms"] },
  { name: "Digital Design 2023", category: "Digital Design", description: "A digital-design coursework and practice repository.", repo: "digital-design-2023", tech: ["Digital Design", "HDL"] },
  { name: "Mini Project Vault", category: "Project Collection", description: "A repository containing a collection of mini-project work. Explore the repository for individual project details.", repo: "MiniProjectVault", tech: ["Multiple Projects"] },
  { name: "AMS", category: "Software Project", description: "An additional repository in the project portfolio. See the source repository for details.", repo: "AMS", tech: ["Software Development"] },
  { name: "Dark Computational Logics", category: "Research · Computing", description: "An initialized repository for computational-logic work; documentation and project details are not yet available.", repo: "DarkComputationalLogics", tech: ["Computational Logic"] },
  { name: "GitHub Setup Repository", category: "Developer Resources", description: "A repository containing GitHub setup and command-line quick-start notes.", repo: "Github", tech: ["Git", "GitHub"] },
];

const owner = "Rajinikanth-Kakarla";
const repoUrl = (name) => name ? `https://github.com/${owner}/${name}` : null;

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="card-topline"><span>{project.category}</span>{project.private && <span className="private-tag">PRIVATE REPO</span>}</div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="tags">{project.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="card-links">
        {project.repo && <a href={repoUrl(project.repo)} target="_blank" rel="noreferrer">Source ↗</a>}
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live project ↗</a>}
        {!project.repo && !project.demo && <span className="muted">Repository details</span>}
      </div>
    </article>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  return (
    <main>
      <nav className="nav wrap"><a className="brand" href="#">RK<span>.</span></a><div><a href="#about">About</a><a href="#work">Projects</a><a href="#contact">Contact</a></div><a className="nav-cta" href={`https://github.com/${owner}`} target="_blank" rel="noreferrer">GitHub ↗</a></nav>
      <section className="hero wrap">
        <div className="eyebrow"><span className="pulse" /> AVAILABLE FOR BUILDING WHAT'S NEXT</div>
        <h1>Building intelligent<br/><em>things that matter.</em></h1>
        <p className="hero-copy">I'm <strong>Rajinikanth Kakarla</strong> — a software builder exploring AI, machine learning, speech technology, and intelligent applications. I turn ideas into working systems, experiments, and products.</p>
        <div className="hero-actions"><a className="primary-btn" href="#work">Explore my work <span>↘</span></a><a className="text-btn" href="https://github.com/Rajinikanth-Kakarla" target="_blank" rel="noreferrer">GitHub profile ↗</a></div>
        <div className="hero-meta"><span>AI / ML ENGINEERING</span><span>GENERATIVE AI</span><span>SOFTWARE DEVELOPMENT</span><span>SPEECH & LANGUAGE TECH</span></div>
        <div className="hero-stamp">PORTFOLIO<br/><b>2026</b></div>
      </section>
      <section className="marquee"><div>BUILD · EXPERIMENT · LEARN · SHIP · BUILD · EXPERIMENT · LEARN · SHIP ·&nbsp;</div></section>
      <section id="about" className="about wrap section">
        <div className="section-kicker">01 / ABOUT</div><div className="about-main"><h2>Curiosity is the<br/><em>starting point.</em></h2><p>My work spans applied machine learning, Generative AI, natural language processing, speech systems, computer vision, embedded systems, and full-stack product development. I enjoy understanding a problem deeply, building a practical solution, and learning from the results.</p><div className="skill-cloud">{["Python","Machine Learning","Generative AI","RAG","NLP","Speech AI","Deep Learning","Computer Vision","FastAPI","Flask","Streamlit","Verilog","Embedded Systems","Next.js"].map(s=><span key={s}>{s}</span>)}</div></div>
      </section>
      <section id="work" className="work-section section"><div className="wrap"><div className="section-head"><div><div className="section-kicker">02 / SELECTED WORK</div><h2>Projects in<br/><em>the making.</em></h2></div><p>A catalogue of projects and repositories from my GitHub — from research experiments to applications and engineering work.</p></div><div className="project-grid">{featured.map(p=><ProjectCard key={p.name} project={p}/>)}</div></div></section>
      <section className="archive wrap section"><div className="section-head archive-head"><div><div className="section-kicker">03 / MORE FROM GITHUB</div><h2>Every other<br/><em>repository.</em></h2></div><p>Coursework, internship collections, experiments, and additional builds. Entries without documentation are labelled conservatively.</p></div><div className="project-grid archive-grid">{others.map(p=><ProjectCard key={p.name} project={p}/>)}</div></section>
      <section id="contact" className="contact-section"><div className="wrap contact"><div className="section-kicker">04 / GET IN TOUCH</div><h2>Have an idea?<br/><em>Let's build it.</em></h2><p>Interested in AI, software engineering, research, or creating something useful? Connect with me.</p><div className="contact-links"><a href="https://github.com/Rajinikanth-Kakarla" target="_blank" rel="noreferrer">GitHub ↗</a><a href="mailto:rajinikanthkakarla.03@gmail.com">Email ↗</a><a href="https://rajinikanth-kakarla.netlify.app/" target="_blank" rel="noreferrer">Existing portfolio ↗</a></div></div></section>
      <footer className="wrap footer"><span>© 2026 RAJINIKANTH KAKARLA</span><span>BUILT WITH CURIOSITY <b>✳</b></span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
