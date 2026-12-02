import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, GraduationCap, Sparkles } from 'lucide-react';
import { profile, skills } from './data/profile';
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetch(`${API}/api/projects`)
      .then((res) => { if (!res.ok) throw new Error('Could not load projects'); return res.json(); })
      .then(setProjects)
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    setSending(true); setStatus('');
    try {
      const response = await fetch(`${API}/api/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not send message.');
      setStatus(result.message); setForm({ name: '', email: '', message: '' });
    } catch (error) { setStatus(error.message || 'Server unavailable. Please try again.'); }
    finally { setSending(false); }
  };

  const closeMenu = () => setMenuOpen(false);
  return <div>
    <header className="header">
      <a className="brand" href="#home"><span className="brand-mark">{profile.initials}</span>{profile.name}</a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {['About', 'Skills', 'Projects', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE TO LEARN & COLLABORATE</div>
          <h1>Hi, I'm <span>{profile.name}</span>.<br/>I build ideas into <em>reality.</em></h1>
          <p className="hero-role">{profile.role} · {profile.location}</p>
          <p className="lead">{profile.tagline}</p>
          <div className="actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href={profile.resume}>Download resume <ArrowUpRight size={17}/></a></div>
          <div className="socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={18}/> Email</a></div>
        </div>
        <div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="profile-card"><div className="avatar">{profile.initials}</div><Sparkles className="spark" size={22}/><p className="card-small">HELLO, WORLD!</p><h2>{profile.name}</h2><p>{profile.role}</p><div className="card-line"/><div className="card-tags"><span>Curious mind</span><span>Problem solver</span></div></div><div className="floating-code"><Code2 size={19}/><span>const passion = "building";</span></div></div>
      </section>

      <section className="section content-section" id="about">
        <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2>A little about <em>me.</em></h2></div>
        <div className="about-grid"><p className="about-text">{profile.about}</p><div className="info-card"><GraduationCap/><div><small>EDUCATION</small><strong>{profile.education}</strong><span>{profile.college}</span></div></div></div>
      </section>

      <section className="section content-section" id="skills">
        <div className="section-heading"><p className="eyebrow">02 / TOOLKIT</p><h2>Skills I'm <em>growing.</em></h2><p className="section-desc">Technologies I use and practise as I continue learning.</p></div>
        <div className="skills-grid">{skills.map(skill => <div className="skill" key={skill.name}><span className="skill-icon"><Code2 size={18}/></span><strong>{skill.name}</strong><small>{skill.level}</small></div>)}</div>
      </section>

      <section className="section content-section" id="projects">
        <div className="section-heading"><p className="eyebrow">03 / SELECTED WORK</p><h2>Things I've <em>worked on.</em></h2><p className="section-desc">A selection of projects, experiments and ideas.</p></div>
        {loading ? <p className="notice">Loading projects…</p> : projects.length ? <div className="projects-grid">{projects.map((project, index) => <article className="project-card" key={project._id}><div className="project-top"><span>PROJECT 0{index + 1}</span><Code2/></div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tech?.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}</div></article>)}</div> : <p className="notice">Projects could not be loaded. Check that the backend and database are running.</p>}
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-copy"><p className="eyebrow">04 / GET IN TOUCH</p><h2>Have an idea?<br/><em>Let's connect.</em></h2><p>Feel free to send a message about projects, opportunities or collaboration.</p><a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={17}/></a></div>
        <form className="contact-form" onSubmit={submit}><label>Your name<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required maxLength="80"/></label><label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required maxLength="120"/></label><label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Write your message..." rows="4" required maxLength="2000"/></label><button className="button primary submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <ArrowUpRight size={17}/></button>{status && <p className="form-status" role="status">{status}</p>}</form>
      </section>
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">{profile.initials}</span>{profile.name}</a><span>Designed & built with care · {new Date().getFullYear()}</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
export default App;
