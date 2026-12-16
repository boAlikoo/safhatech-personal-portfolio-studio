import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, MapPin, Menu, X } from 'lucide-react';
import { content } from './content.js';
import { Photo, ProjectDialog, SocialLinks, Timeline, Work } from './components/Portfolio.jsx';
import { chronological, contactLinks, sectionEnabled, visibleProjects } from './utils/content.js';
import en from './locales/en.json';
import ar from './locales/ar.json';

const { profile, settings, theme } = content;
const preferenceKey = 'safhatech:portfolio:' + profile.id + ':language';
const projects = visibleProjects(content.projects);
const experience = chronological(content.experience);
const education = chronological(content.education);
const skills = [...content.skills].sort((a,b) => a.order - b.order);
const optional = ['certifications','achievements','languages','services'];
const themeStyle = Object.fromEntries(Object.entries(theme).map(([key,value]) => ['--'+key,value]));

function startingLanguage() {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch { /* Language remains available in this tab. */ }
  return settings.defaultLanguage;
}

function CvLink({ label }) {
  return <a className="button outline" href={profile.cv.path} download={profile.cv.filename}>{label}<ArrowDown size={17} aria-hidden="true" /></a>;
}

export default function App() {
  const [lang,setLang] = useState(startingLanguage);
  const [menu,setMenu] = useState(false);
  const [project,setProject] = useState(null);
  const [compact,setCompact] = useState(() => matchMedia("(max-width: 629px)").matches);
  const menuButton = useRef(null);
  const t = lang === 'ar' ? ar : en;
  const work = sectionEnabled(settings,'work',projects);
  const about = sectionEnabled(settings,'about',profile.bio);
  const hasExperience = sectionEnabled(settings,'experience',experience);
  const hasEducation = sectionEnabled(settings,'education',education);
  const hasSkills = sectionEnabled(settings,'skills',skills);
  const links = contactLinks(profile.contact,t,lang);
  const contact = settings.sections.contact !== false && (links.length > 0 || settings.demo);
  const nav = [work && 'work',about && 'about',hasExperience && 'experience',!hasExperience && hasEducation && 'education',contact && 'contact'].filter(Boolean);
  const secondary = settings.secondaryAction;
  const showSecondaryCv = secondary === 'cv' && profile.cv;
  const footer = settings.copyright || nav.length > 0;

  useEffect(() => {
    const media = matchMedia("(max-width: 629px)");
    const update = event => setCompact(event.matches);
    media.addEventListener("change",update);
    return () => media.removeEventListener("change",update);
  },[]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = profile.metadata.title[lang];
    const setMeta = (selector,value) => { document.querySelector(selector).content = value; };
    setMeta('meta[name="description"]',profile.metadata.description[lang]);
    setMeta('meta[property="og:title"]',profile.metadata.title[lang]);
    setMeta('meta[property="og:description"]',profile.metadata.description[lang]);
    setMeta('meta[property="og:image"]',new URL(profile.metadata.image,location.origin).href);
    document.querySelector('link[rel="icon"]').href = profile.metadata.favicon;
    try { localStorage.setItem(preferenceKey,lang); } catch { /* Keep the selection in React state. */ }
  },[lang]);

  return <div className="site" style={themeStyle}>
    <a className="skip" href="#main">{t.skip}</a>
    <header className="topbar" onKeyDown={event => {
      if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus(); }
    }}>
      <div className="shell topbar-inner">
        <a className="monogram" href="#home" aria-label={profile.name[lang]} onClick={() => setMenu(false)}>{profile.name[lang]}</a>
        <nav id="navigation" className={menu ? 'navigation is-open' : 'navigation'} aria-label={t.open}>
          {nav.map(id => <a href={'#'+id} key={id} onClick={() => setMenu(false)}>{t[id]}</a>)}
          {profile.cv && <div className="mobile-cv"><CvLink label={t.download} /></div>}
        </nav>
        <div className="header-actions">
          <button className="language" type="button" aria-label={t.switch} onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} dir="ltr">
            <span className={lang==='en'?'active':''}>EN</span> / <span className={lang==='ar'?'active':''}>AR</span>
          </button>
          {profile.cv && <div className="desktop-cv"><CvLink label={t.download} /></div>}
          <button ref={menuButton} type="button" className="icon-button menu-button" aria-label={menu?t.close:t.open}
            aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu?<X />:<Menu />}</button>
        </div>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="hero" id="home" aria-label={profile.name[lang]}>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1><span>{profile.headline[lang]}</span><strong>{profile.headlineStrong[lang]} <em>{profile.headlineAccent[lang]}</em></strong></h1>
            <p>{profile.intro[lang]}</p>
            <div className="actions hero-actions">
              {work && <a className="button primary" href="#work">{t.explore}<ArrowRight className="direction" size={20} aria-hidden="true" /></a>}
              {showSecondaryCv && <span className="hero-secondary"><CvLink label={t.download} /></span>}
              {secondary === 'contact' && contact && <a className="button outline" href="#contact">{t.contact}</a>}
              {profile.location && <span className="location"><MapPin size={18} aria-hidden="true" />{profile.location[lang]}</span>}
            </div>
          </div>
          {profile.portrait && <div className="portrait"><Photo image={profile.portrait} lang={lang} priority /></div>}
        </div>
      </section>
      {work && <Work {...{projects,lang,t}} select={setProject} />}
      {(about || hasExperience || hasEducation || hasSkills) && <div className="shell section background">
        <div className={'background-grid' + (about && (hasExperience || hasEducation) ? ' split' : '')}>
          {about && <section id="about"><h2>{t.aboutTitle}</h2>
            {profile.aboutPhoto && <div className="about-photo"><Photo image={profile.aboutPhoto} lang={lang} /></div>}
            {profile.bio.map(value => <p key={value.en}>{value[lang]}</p>)}
            {!!profile.interests?.length && <p>{profile.interests.map(value => value[lang]).join(' · ')}</p>}
          </section>}
          {(hasExperience || hasEducation) && <section id={hasExperience?'experience':'education'}>
            <details className="responsive-details" key={compact} open={!compact}><summary><h2>{hasExperience && hasEducation ? t.background : hasExperience ? t.experience : t.education}</h2></summary>
            {hasExperience && <Timeline items={experience} lang={lang} current={t.current} />}
            {hasEducation && <Timeline items={education} lang={lang} current={t.current} />}
            </details>
          </section>}
        </div>
        {hasSkills && <section id="skills"><details className="skills responsive-details" key={compact} open={!compact}><summary><h2>{t.skills}</h2></summary>
          <ul>{skills.map(skill => <li key={skill.id}><bdi>{skill.label[lang]}{skill.category && " · " + skill.category[lang]}</bdi></li>)}</ul>
        </details></section>}
      </div>}
      {optional.map(key => sectionEnabled(settings,key,content[key]) && <section className="shell optional section" id={key} key={key}>
        <h2>{t[key]}</h2><ul>{content[key].map(item => <li key={item.id}><h3>{item.title[lang]}</h3>
          {item.description && <p>{item.description[lang]}</p>}</li>)}</ul>
      </section>)}
      {contact && <div className="contact-band"><section className="shell contact section" id="contact">
        <h2>{profile.contactHeading[lang]} <em>{profile.contactAccent[lang]}</em></h2>
        <div className="contact-copy">
          {!!links.length && <><p>{profile.contactIntro[lang]}</p><a className="button primary" href={links[0].url}>{links[0].label}<ArrowRight className="direction" size={18} /></a></>}
          {!links.length && settings.demo && <p>{t.demoContact}</p>}
        </div>
        {!!links.length && <SocialLinks links={links} />}
      </section></div>}
    </main>
    {footer && <footer className="shell footer">
      <a className="monogram" href="#home" aria-label={profile.name[lang]}>{profile.initials}<span>.</span></a>
      {settings.copyright && <p>© {new Date().getFullYear()} {profile.name[lang]}</p>}
      <nav aria-label={profile.name[lang]}>{nav.map(id => <a key={id} href={'#'+id}>{t[id]}</a>)}</nav>
    </footer>}
    {project && <ProjectDialog {...{project,lang,t}} close={() => setProject(null)} />}
  </div>;
}
