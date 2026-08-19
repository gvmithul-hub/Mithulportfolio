import { ArrowDownRight, ArrowUpRight, BrainCircuit, Bot, CheckCircle2, ChevronDown, Database, Github, GraduationCap, Linkedin, Mail, MessageSquareText, Sparkles } from "lucide-react";
import ContactForm from "./components/ContactForm";

const projects = [
  {number:"01",title:"AI Healthcare Prediction",description:"A multi-disease prediction platform combining medical report extraction, feature engineering, ML model comparison, SHAP explainability, health trends and RAG assistance.",stack:["Python","XGBoost","SHAP","RAG"]},
  {number:"02",title:"Customer Churn Intelligence",description:"An end-to-end data pipeline using Apache NiFi, Python, PostgreSQL and machine learning, with Power BI dashboards for business insights.",stack:["Apache NiFi","Python","PostgreSQL","Power BI"]},
  {number:"03",title:"AI Resume Analyzer",description:"An intelligent resume and job-description analysis system using NLP, sentence embeddings and similarity scoring to surface relevant skills and gaps.",stack:["Flask","NLP","SBERT","spaCy"]},
  {number:"04",title:"Flood Forecasting with XAI",description:"Multi-horizon flood forecasting research using temporal deep learning and explainability to understand important environmental signals.",stack:["LSTM","CNN","SHAP","Time Series"]}
];
const skills=["Python","SQL","Pandas","NumPy","Machine Learning","Deep Learning","LLMs","RAG","AI Agents","Power BI","PostgreSQL","Apache NiFi","Git","Next.js"];

export default function Home(){return <main>
<header className="topbar">
<a href="#home" className="logo"><span>GVM</span><small>G. VIGNESH MITHUL</small></a>
<nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
<a className="topButton" href="#contact">Let&apos;s talk <ArrowUpRight size={16}/></a>
</header>

<section id="home" className="hero">
<div className="heroText">
<div className="status"><span/> AVAILABLE FOR OPPORTUNITIES</div>
<p className="kicker">DATA SCIENTIST · AI ENGINEER</p>
<h1>I build<br/><span>intelligent</span><br/>products.</h1>
<p className="intro">I&apos;m <strong>G. Vignesh Mithul</strong> — a Data Science student and AI builder focused on turning data, machine learning and generative AI into useful real-world solutions.</p>
<div className="heroActions"><a className="mainButton" href="#projects">Explore my work <ArrowDownRight size={18}/></a><a className="ghostButton" href="mailto:gvmithul@gmail.com"><Mail size={17}/> gvmithul@gmail.com</a></div>
<div className="miniProof"><span><CheckCircle2 size={15}/> Data Science</span><span><CheckCircle2 size={15}/> Machine Learning</span><span><CheckCircle2 size={15}/> Generative AI</span></div>
</div>

<div className="aiScene">
<div className="glow g1"/><div className="glow g2"/><div className="ring ringA"/><div className="ring ringB"/><div className="ring ringC"/>
<div className="core"><Sparkles size={25}/><strong>AI</strong><small>BUILD · LEARN · CREATE</small></div>
<div className="techCard tc1"><BrainCircuit/><div><b>LLM</b><small>Language Intelligence</small></div></div>
<div className="techCard tc2"><MessageSquareText/><div><b>RAG</b><small>Grounded Knowledge</small></div></div>
<div className="techCard tc3"><Bot/><div><b>AI AGENTS</b><small>Autonomous Workflows</small></div></div>
<div className="orbitDot dot1"/><div className="orbitDot dot2"/><div className="orbitDot dot3"/>
</div>
</section>

<section className="marquee"><span>PYTHON</span><i>✦</i><span>MACHINE LEARNING</span><i>✦</i><span>LLMs</span><i>✦</i><span>RAG</span><i>✦</i><span>AI AGENTS</span><i>✦</i><span>DATA ENGINEERING</span></section>

<section id="about" className="section about"><div className="sectionLabel">01 / ABOUT</div><div><h2>Curious about data.<br/>Serious about <em>building.</em></h2><p>I&apos;m pursuing an Integrated M.Tech in Computer Science with a focus on Data Science at VIT Vellore. I enjoy working across the full journey — from cleaning and understanding data to building machine learning models and creating AI-powered applications.</p><p>My current interests include LLM applications, Retrieval Augmented Generation, AI agents, machine learning and data engineering. I learn best by turning ideas into working systems.</p></div></section>

<section id="skills" className="section"><div className="sectionLabel">02 / EXPERTISE</div><div className="skillsContent"><h2>Tools I use to<br/><em>build things.</em></h2><div className="skillCloud">{skills.map(s=><span key={s}>{s}</span>)}</div></div></section>

<section id="projects" className="section projectsSection"><div className="sectionLabel">03 / SELECTED WORK</div><div className="projectsHeader"><h2>Projects that<br/><em>solve problems.</em></h2><p>A selection of academic and personal work where data, engineering and AI come together.</p></div><div className="projectGrid">{projects.map(p=><article className="projectCard" key={p.number}><div className="projectTop"><span>{p.number}</span><ArrowUpRight size={19}/></div><h3>{p.title}</h3><p>{p.description}</p><div className="stack">{p.stack.map(x=><span key={x}>{x}</span>)}</div></article>)}</div></section>

<section className="education"><div className="eduIcon"><GraduationCap/></div><div><span>EDUCATION</span><h3>Integrated M.Tech — Computer Science (Data Science)</h3><p>VIT Vellore</p></div><ArrowUpRight className="eduArrow"/></section>

<section id="contact" className="contactSection"><div className="contactIntro"><div className="sectionLabel">04 / CONTACT</div><h2>Let&apos;s build<br/><em>something.</em></h2><p>Have an opportunity, project idea, or just want to talk about AI? Send me a message.</p><a href="mailto:gvmithul@gmail.com" className="contactMail"><Mail size={18}/> gvmithul@gmail.com</a><div className="socials"><a href="https://github.com/gvmithul-hub" target="_blank" rel="noreferrer"><Github/></a><a href="https://www.linkedin.com/in/g-vignesh-mithul-bb8a46375/" target="_blank" rel="noreferrer"><Linkedin/></a></div></div><ContactForm/></section>

<footer><span>© 2026 G. Vignesh Mithul</span><span>Designed & built with curiosity.</span><a href="#home"><ChevronDown size={17} className="upIcon"/></a></footer>
</main>}