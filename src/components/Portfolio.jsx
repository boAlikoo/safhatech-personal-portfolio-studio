import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Instagram, Linkedin, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { safeUrl } from '../utils/content.js';

export function Photo({ image, lang, priority = false }) {
  return <img src={image.src} alt={image.alt[lang]} width={image.width} height={image.height}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
}

export function Work({ projects, lang, t, select }) {
  return <section id="work" className="work section">
    <div className="shell">
      <div className="work-title"><h2>{t.selected}</h2><span aria-hidden="true" /></div>
      <div className="work-grid" data-count={projects.length}>
        {projects.map((project,index) => <article className={index === 0 && project.featured ? "project lead-project" : "project"} key={project.id}>
          <div className="project-photo"><Photo image={project.cover} lang={lang} /></div>
          <div className="project-caption">
            <div><h3><button type="button" className="project-button" onClick={() => select(project)}>
              {project.title[lang]}</button></h3><p>{project.category[lang]} ? {project.summary[lang]}</p>{!!project.skills?.length && <p className="project-disciplines">{project.skills.map(skill => skill[lang]).join(" · ")}</p>}</div>
            <ArrowRight size={21} className="direction" aria-hidden="true" />
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function ProjectDialog({ project, lang, t, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      trigger?.focus({ preventScroll:true });
    };
  }, []);
  return <dialog ref={ref} className="project-dialog" aria-labelledby="project-title"
    onCancel={event => { event.preventDefault(); close(); }}
    onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="dialog-content">
      <header><div><h2 id="project-title">{project.title[lang]}</h2><p>{project.category[lang]}</p></div>
        <button type="button" className="icon-button" onClick={close} aria-label={t.close}><X aria-hidden="true" /></button></header>
      <Photo image={project.cover} lang={lang} />
      {project.demo && <p className="demo-label">{t.concept}</p>}
      <p>{project.description[lang]}</p>
      {!!project.skills?.length && <ul className="dialog-skills">{project.skills.map(skill => <li key={skill.en}><bdi>{skill[lang]}</bdi></li>)}</ul>}
      {project.images?.map(image => <Photo key={image.src} image={image} lang={lang} />)}
      <div className="actions">{[[project.liveUrl,t.live],[project.githubUrl,t.source]].map(([url,label]) =>
        safeUrl(url) && <a key={label} className="button outline" href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={17} /></a>)}</div>
    </div>
  </dialog>;
}

export function Timeline({ items, lang, current }) {
  return <ol className="timeline">
    {items.map(item => <li key={item.id}>
      <span className="timeline-date"><bdi>{item.start} — {item.end ?? current}</bdi></span>
      <div>
        <h3>{item.position ? item.position[lang] : item.degree[lang] + ' · ' + item.field[lang]}</h3>
        <p className="organization">{(item.organization ?? item.institution)[lang]}{item.location && ' · ' + item.location[lang]}</p>
        {item.description && <p>{item.description[lang]}</p>}
        {!!item.responsibilities?.length && <ul>{item.responsibilities.map(value => <li key={value.en}>{value[lang]}</li>)}</ul>}
      </div>
    </li>)}
  </ol>;
}

const contactIcons = { email:Mail, phone:Phone, whatsapp:MessageCircle, linkedin:Linkedin, github:Github, instagram:Instagram, external:ExternalLink };
export function SocialLinks({ links }) {
  return <ul className="contact-links">{links.map(({ label,url,icon }) => {
    const Icon = contactIcons[icon];
    const external = url.startsWith('https:');
    return <li key={url}><a href={url} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      <Icon size={19} aria-hidden="true" /><bdi>{label}</bdi></a></li>;
  })}</ul>;
}
