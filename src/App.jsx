import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, MapPin, Menu, X } from 'lucide-react';
import { content } from './content.js';
import { Photo, ProjectDialog, SectionHead, SkillGrid, SocialLinks, Timeline, Work } from './components/Portfolio.jsx';
import { chronological, contactLinks, sectionEnabled, visibleProjects } from './utils/content.js';
import { useActiveSection, useHeaderState, useReveal } from './utils/motion.js';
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
// The ongoing role (no end date), shown in the hero's information strip.
const currentRole = experience.find(item => !item.end);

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
  const [switching,setSwitching] = useState(false);
  const [compact,setCompact] = useState(() => matchMedia("(max-width: 629px)").matches);
  const menuButton = useRef(null);
  const header = useHeaderState();
  const t = lang === 'ar' ? ar : en;
  const work = sectionEnabled(settings,'work',projects);
  const about = sectionEnabled(settings,'about',profile.bio);
  const hasExperience = sectionEnabled(settings,'experience',experience);
  const hasEducation = sectionEnabled(settings,'education',education);
  const hasSkills = sectionEnabled(settings,'skills',skills);
  const links = contactLinks(profile.contact,t,lang);
  const contact = settings.sections.contact !== false && (links.length > 0 || settings.demo);
  const nav = [work && 'work',about && 'about',hasExperience && 'experience',!hasExperience && hasEducation && 'education',contact && 'contact'].filter(Boolean);
  const active = useActiveSection(nav);
  const secondary = settings.secondaryAction;
  const showSecondaryCv = secondary === 'cv' && profile.cv;
  const footer = settings.copyright || nav.length > 0;
  // Section numbers follow the sections that are actually shown.
  const order = [work && 'work', about && 'about', (hasExperience || hasEducation) && 'background', hasSkills && 'skills'].filter(Boolean);
  const indexOf = key => order.indexOf(key);

  useReveal([lang, compact]);

  useEffect(() => {
    const media = matchMedia("(max-width: 629px)");
    const update = event => setCompact(event.matches);
    media.addEventListener("change",update);
    return () => media.removeEventListener("change",update);
  },[]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menu);
    return () => document.documentElement.classList.remove('menu-open');
  },[menu]);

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

  // A cobalt panel sweeps across the screen and the language changes while it covers the page.
  // Without motion the language changes immediately.
  function switchLanguage() {
    const next = lang === 'en' ? 'ar' : 'en';
    if (!document.documentElement.classList.contains('motion')) { setLang(next); return; }
    if (switching) return;
    setSwitching(true);
    setTimeout(() => setLang(next), 380);
    setTimeout(() => setSwitching(false), 820);
  }

  return <div className="site" style={themeStyle}>
    <a className="skip" href="#main">{t.skip}</a>
    <div className="grid-lines" aria-hidden="true"><div className="shell" /></div>
    {switching && <div className="curtain" aria-hidden="true" />}
    <header className={'topbar' + (header.scrolled ? ' is-scrolled' : '') + (header.hidden && !menu ? ' is-hidden' : '') + (menu ? ' is-menu' : '')} onKeyDown={event => {
      if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus(); }
    }}>
      <div className="shell topbar-inner">
        <a className="monogram" href="#home" aria-label={profile.name[lang]} onClick={() => setMenu(false)}>{profile.name[lang]}</a>
        <nav id="navigation" className={menu ? 'navigation is-open' : 'navigation'} aria-label={t.open}>
          {nav.map((id, index) => <a href={'#'+id} key={id} className={active === id ? 'is-active' : undefined}
            aria-current={active === id ? 'true' : undefined} style={{ '--i': index }} onClick={() => setMenu(false)}>{t[id]}</a>)}
          {profile.cv && <div className="mobile-cv" style={{ '--i': nav.length }}><CvLink label={t.download} /></div>}
        </nav>
        <div className="header-actions">
          <button className="language" type="button" aria-label={t.switch} onClick={switchLanguage} dir="ltr">
            <span className={lang==='en'?'active':''}>EN</span><span className={lang==='ar'?'active':''}>AR</span>
          </button>
          {profile.cv && <div className="desktop-cv"><CvLink label={t.download} /></div>}
          <button ref={menuButton} type="button" className="icon-button menu-button" aria-label={menu?t.close:t.open}
            aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu?<X />:<Menu />}</button>
        </div>
      </div>
    </header>
    <main id="main" tabIndex={-1} key={lang}>
      <section className="hero" id="home" aria-label={profile.name[lang]}>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1>
              <span className="line"><span className="wipe">{profile.headline[lang]}</span></span>
              <span className="line"><strong className="wipe">{profile.headlineStrong[lang]}</strong></span>
              <span className="line"><em className="wipe">{profile.headlineAccent[lang]}</em></span>
            </h1>
            <p className="hero-intro">{profile.intro[lang]}</p>
            <div className="actions hero-actions">
              {work && <a className="button primary" href="#work">{t.explore}<ArrowRight className="direction" size={20} aria-hidden="true" /></a>}
              {showSecondaryCv && <span className="hero-secondary"><CvLink label={t.download} /></span>}
              {secondary === 'contact' && contact && <a className="button outline" href="#contact">{t.contact}</a>}
            </div>
          </div>
          {profile.portrait && <div className="portrait">
            <div className="portrait-frame"><Photo image={profile.portrait} lang={lang} priority /></div>
            <span className="portrait-bar" aria-hidden="true" />
          </div>}
        </div>
        {(profile.location || currentRole || work) && <dl className="shell hero-strip">
          {profile.location && <div><dt><MapPin size={14} aria-hidden="true" /></dt><dd>{profile.location[lang]}</dd></div>}
          {hasExperience && currentRole && <div><dt><bdi>{currentRole.start} — {t.current}</bdi></dt><dd>{currentRole.position[lang]} · {currentRole.organization[lang]}</dd></div>}
          {work && <div><dt>{t.selected}</dt><dd>{String(projects.length).padStart(2, '0')}</dd></div>}
        </dl>}
      </section>
      {work && <Work {...{projects,lang,t}} select={(item, index) => setProject({ item, index })} />}
      {about && <section id="about" className="about" aria-labelledby="about-title">
        <div className="shell">
          <SectionHead index={indexOf('about')} title={t.aboutTitle} id="about-title" />
          <div className="about-body">
            {profile.aboutPhoto && <div className="about-photo" data-reveal><Photo image={profile.aboutPhoto} lang={lang} /></div>}
            {profile.bio.map((value, index) => <p key={value.en} className={index === 0 ? 'statement' : 'about-more'} data-reveal>{value[lang]}</p>)}
            {!!profile.interests?.length && <p className="interests" data-reveal>{profile.interests.map(value => value[lang]).join(' · ')}</p>}
          </div>
        </div>
      </section>}
      {(hasExperience || hasEducation) && <section id={hasExperience?'experience':'education'} className="experience">
        <div className="shell">
          <details className="responsive-details" key={compact} open={!compact}>
            <summary><span className="section-no" aria-hidden="true">{String(indexOf('background') + 1).padStart(2, '0')}</span><h2>{hasExperience && hasEducation ? t.background : hasExperience ? t.experience : t.education}</h2></summary>
            <div className="timelines">
              {hasExperience && <Timeline items={experience} lang={lang} current={t.current} />}
              {hasEducation && <Timeline items={education} lang={lang} current={t.current} />}
            </div>
          </details>
        </div>
      </section>}
      {hasSkills && <section id="skills" className="skills-section">
        <div className="shell">
          <details className="responsive-details" key={compact} open={!compact}>
            <summary><span className="section-no" aria-hidden="true">{String(indexOf('skills') + 1).padStart(2, '0')}</span><h2>{t.skills}</h2></summary>
            <SkillGrid skills={skills} lang={lang} />
          </details>
        </div>
      </section>}
      {optional.map(key => sectionEnabled(settings,key,content[key]) && <section className="optional" id={key} key={key}>
        <div className="shell">
          <h2 data-reveal>{t[key]}</h2>
          <ul>{content[key].map(item => <li key={item.id} data-reveal><h3>{item.title[lang]}</h3>{item.description && <p>{item.description[lang]}</p>}</li>)}</ul>
        </div>
      </section>)}
      {contact && <div className="contact-band"><section className="shell contact" id="contact">
        <h2 data-reveal><span>{profile.contactHeading[lang]}</span> <em>{profile.contactAccent[lang]}</em></h2>
        <div className="contact-row" data-reveal>
          <div className="contact-copy">
            {!!links.length && <><p>{profile.contactIntro[lang]}</p><a className="button primary" href={links[0].url}>{links[0].label}<ArrowRight className="direction" size={18} /></a></>}
            {!links.length && settings.demo && <p>{t.demoContact}</p>}
          </div>
          {!!links.length && <SocialLinks links={links} />}
        </div>
      </section></div>}
    </main>
    {footer && <footer className="footer">
      <div className="shell footer-inner">
        <a className="monogram" href="#home" aria-label={profile.name[lang]}>{profile.name[lang]}</a>
        {settings.copyright && <p>© {new Date().getFullYear()} {profile.name[lang]}</p>}
        <nav aria-label={profile.name[lang]}>{nav.map(id => <a key={id} href={'#'+id}>{t[id]}</a>)}</nav>
      </div>
    </footer>}
    {project && <ProjectDialog project={project.item} index={project.index} lang={lang} t={t} close={() => setProject(null)} />}
  </div>;
}
