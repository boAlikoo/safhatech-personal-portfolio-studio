import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Instagram, Linkedin, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { safeUrl } from '../utils/content.js';

// Two-digit position label ("01", "02"…) used for projects, sections and skills.
const number = (index) => String(index + 1).padStart(2, '0');

export function Photo({ image, lang, priority = false }) {
  return <img src={image.src} alt={image.alt[lang]} width={image.width} height={image.height}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
}

// Section heading in the Swiss grid: a small index in the label column, then the title.
export function SectionHead({ index, title, count, id }) {
  return <header className="section-head" data-reveal>
    <span className="section-no" aria-hidden="true">{number(index)}</span>
    <h2 id={id}><span className="wipe">{title}</span></h2>
    {count != null && <span className="section-count" aria-hidden="true">{String(count).padStart(2, '0')}</span>}
  </header>;
}

// Project index. On wide screens a large preview beside the list follows the row that is hovered
// or focused; on phones every row shows its own photo.
export function Work({ projects, lang, t, select }) {
  const [current, setCurrent] = useState(0);
  return <section id="work" className="work" aria-labelledby="work-title">
    <div className="shell">
      <SectionHead index={0} title={t.selected} count={projects.length} id="work-title" />
      <div className="work-layout">
        <div className="work-preview" aria-hidden="true">
          {projects.map((project, index) => <div key={project.id} className={'preview-frame' + (index === current ? ' is-current' : '')}>
            <Photo image={project.cover} lang={lang} />
          </div>)}
          <span className="preview-caption">{number(current)} — {projects[current].category[lang]}</span>
        </div>
        <ol className="work-index">
          {projects.map((project, index) => <li key={project.id} data-reveal style={{ '--i': index }}
            className={'work-row' + (index === current ? ' is-current' : '')}
            onMouseEnter={() => setCurrent(index)} onFocus={() => setCurrent(index)}>
            <div className="row-photo"><Photo image={project.cover} lang={lang} /></div>
            <span className="row-no" aria-hidden="true">{number(index)}</span>
            <div className="row-main">
              <h3><button type="button" className="project-button" onClick={() => select(project, index)}>{project.title[lang]}</button></h3>
              <p className="row-summary">{project.summary[lang]}</p>
            </div>
            <div className="row-meta">
              <p className="row-category">{project.category[lang]}</p>
              {!!project.skills?.length && <p className="row-skills">{project.skills.map(skill => skill[lang]).join(' · ')}</p>}
            </div>
            <span className="row-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
          </li>)}
        </ol>
      </div>
    </div>
  </section>;
}

export function ProjectDialog({ project, index, lang, t, close }) {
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
      <header>
        <span className="dialog-no" aria-hidden="true">{number(index)}</span>
        <div>
          <p className="dialog-category">{project.category[lang]}</p>
          <h2 id="project-title">{project.title[lang]}</h2>
        </div>
        <button type="button" className="icon-button dialog-close" onClick={close} aria-label={t.close}><X aria-hidden="true" /></button>
      </header>
      <Photo image={project.cover} lang={lang} />
      <div className="dialog-body">
        {project.demo && <p className="demo-label">{t.concept}</p>}
        <p className="dialog-description">{project.description[lang]}</p>
        {!!project.skills?.length && <ul className="dialog-skills">{project.skills.map(skill => <li key={skill.en}><bdi>{skill[lang]}</bdi></li>)}</ul>}
      </div>
      {project.images?.map(image => <Photo key={image.src} image={image} lang={lang} />)}
      <div className="actions">{[[project.liveUrl,t.live],[project.githubUrl,t.source]].map(([url,label]) =>
        safeUrl(url) && <a key={label} className="button outline" href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={17} /></a>)}</div>
    </div>
  </dialog>;
}

export function Timeline({ items, lang, current }) {
  return <ol className="timeline">
    {items.map(item => <li key={item.id} data-reveal>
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

export function SkillGrid({ skills, lang }) {
  return <ul className="skill-grid">{skills.map((skill, index) => <li key={skill.id} data-reveal style={{ '--i': index }}>
    <span aria-hidden="true">{number(index)}</span>
    <bdi>{skill.label[lang]}{skill.category && ' · ' + skill.category[lang]}</bdi>
  </li>)}</ul>;
}

const contactIcons = { email:Mail, phone:Phone, whatsapp:MessageCircle, linkedin:Linkedin, github:Github, instagram:Instagram, external:ExternalLink };
export function SocialLinks({ links }) {
  return <ul className="contact-links">{links.map(({ label,url,icon }) => {
    const Icon = contactIcons[icon];
    const external = url.startsWith('https:');
    return <li key={url}><a href={url} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      <Icon size={20} aria-hidden="true" /><bdi>{label}</bdi><ArrowUpRight className="link-arrow" size={20} aria-hidden="true" /></a></li>;
  })}</ul>;
}
