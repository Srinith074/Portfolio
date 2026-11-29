'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState,useRef} from 'react';
import data from '../data.json';
export function Header(){const [progress,setProgress]=useState(0);useEffect(()=>{const update=()=>setProgress(window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)*100);window.addEventListener("scroll",update,{passive:true});update();return()=>window.removeEventListener("scroll",update)},[]);const path=usePathname();const [open,setOpen]=useState(false);const [dark,setDark]=useState(false);useEffect(()=>{const d=localStorage.getItem('theme')==='dark';setDark(d);document.documentElement.dataset.theme=d?'dark':'light'},[]);return <header className="header"><div className="shell nav"><Link className="logo" href="/">SS<span>.</span></Link><button className="mobile" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button><nav className={open?'open':''}>{[['/','Home'],['/about','About'],['/projects','Projects'],['/contact','Contact']].map(([href,label])=><Link key={href} href={href} aria-current={path===href?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</nav><button className="theme" aria-label="Toggle color theme" onClick={()=>{const d=!dark;setDark(d);localStorage.setItem('theme',d?'dark':'light');document.documentElement.dataset.theme=d?'dark':'light'}}>{dark?'☀':'◐'}</button></div><div className="scroll-meter" aria-hidden="true" style={{width:`${progress}%`}}/></header>}
export function Resume(){const ref=useRef<HTMLDialogElement>(null);return <><button className="button primary" onClick={()=>ref.current?.showModal()}>View resume ↗</button><dialog ref={ref} className="resume"><div className="flex justify-between items-center gap-4"><h2>Resume</h2><button className="button" onClick={()=>ref.current?.close()}>Close</button></div><iframe title="Resume PDF" src="/resume.pdf?v=2"/><div className="flex flex-wrap gap-3"><a className="button primary" href="/resume.pdf?v=2" download="Sana_Srinith_Resume.pdf">Download PDF</a><a className="button" href="/resume.pdf?v=2" target="_blank" rel="noreferrer">Open PDF</a></div></dialog></>}
export function Projects({featured=false}:{featured?:boolean}){const [filter,setFilter]=useState('all');const projects=data.projects.filter(p=>filter==='all'||p.category===filter).slice(0,featured?3:undefined);return <><div className="filters" aria-label="Project filters">{[['all','All'],['ai','AI / ML'],['web','Web / Full-stack']].map(([v,l])=><button key={v} aria-pressed={filter===v} onClick={()=>setFilter(v)}>{l}</button>)}</div><div className={featured?"project-grid featured-grid":"project-grid"}>{projects.map((p,i)=><article className="project" key={p.title}><div className={'art art-'+p.art}><ProjectArt kind={p.art}/><span>CONCEPT GRAPHIC / {String(i+1).padStart(2,'0')}</span></div><div className="project-body"><p className="kicker">{p.label}</p><h3><Link href={"/projects/"+slug(p.title)}>{p.title}</Link></h3><p className="status">{p.status}</p><p>{p.description}</p><div className="tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div><details><summary>Project details</summary><p>{p.details}</p></details><div className="flex flex-wrap gap-4"><Link href={"/projects/"+slug(p.title)}>Case study ↗</Link><a href={p.source} target="_blank" rel="noreferrer">Source code ↗</a>{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}</div></div></article>)}</div></>}

export function GitHub() {
  const [stats, setStats] = useState<{
    repositories: number;
    languages: string[];
    profileUrl: string;
  } | null>(null);

  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/github')
      .then(r => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then(setStats)
      .catch(() => setError(true));
  }, []);

  return (
    <section className="github-dashboard">
      <p className="kicker">OPEN SOURCE / DEVELOPMENT</p>
      <h2>GitHub activity</h2>
      <p>
        Exploring technologies and building projects
        through hands-on development.
      </p>

      <div className="github-profile">
        <span>@Srinith074</span>
        {stats && <span className="github-live">● Live API</span>}
      </div>

      {stats ? (
        <>
          <div className="github-stats">
            <div className="panel github-stat">
              <strong>{stats.repositories}</strong>
              <p>Public repositories</p>
            </div>

            <div className="panel github-stat">
              <strong>{stats.languages.length}</strong>
              <p>Languages</p>
            </div>
          </div>

          <h3>Languages used in repositories</h3>

          <div className="tags">
            {stats.languages.map(language => (
              <span key={language}>{language}</span>
            ))}
          </div>
        </>
      ) : (
        <p role="status">
          {error
            ? 'Live statistics temporarily unavailable.'
            : 'Loading GitHub activity…'}
        </p>
      )}

      <a
        className="button"
        href="https://github.com/Srinith074"
        target="_blank"
        rel="noreferrer"
      >
        Explore repositories ↗
      </a>
    </section>
  );
}
export function ContactForm(){const [state,setState]=useState('');const [busy,setBusy]=useState(false);return <form className="contact-form" onSubmit={async e=>{e.preventDefault();const form=e.currentTarget;setBusy(true);setState('');try{const r=await fetch(data.contactEndpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!r.ok)throw Error();form.reset();setState('Message accepted by the contact service. Thank you!')}catch{setState('Could not send your message. Please retry or use email.')}finally{setBusy(false)}}}><label>Your name<input name="name" required autoComplete="name"/></label><label>Email<input name="email" type="email" required autoComplete="email"/></label><label>Subject<input name="subject" required/></label><label>Message<textarea name="message" rows={6} required/></label><button className="button primary" disabled={busy}>{busy?'Sending…':'Send message ↗'}</button><p role="status">{state}</p></form>}

export function slug(title:string){return title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}
const AUDIO_PATHS = ["M70.00 128.00v24.00", "M77.60 117.09v45.81", "M85.20 122.46v35.08", "M92.80 98.62v82.76", "M100.40 107.80v64.39", "M108.00 89.01v101.99", "M115.60 89.24v101.53", "M123.20 90.70v98.60", "M130.80 73.39v133.22", "M138.40 102.23v75.53", "M146.00 66.03v147.94", "M153.60 118.75v42.51", "M161.20 70.04v139.93", "M168.80 122.33v35.33", "M176.40 84.41v111.18", "M184.00 114.98v50.03", "M191.60 104.61v70.78", "M199.20 118.52v42.95", "M206.80 124.14v31.72", "M214.40 123.56v32.88", "M222.00 119.21v41.58", "M229.60 103.44v73.13", "M237.20 117.21v45.58", "M244.80 83.48v113.05", "M252.40 125.87v28.27", "M260.00 70.05v139.89", "M267.60 114.56v50.89", "M275.20 67.33v145.34", "M282.80 98.24v83.51", "M290.40 75.81v128.38", "M298.00 87.67v104.67", "M305.60 92.17v95.66", "M313.20 87.34v105.32", "M320.80 110.42v59.16", "M328.40 98.24v83.52", "M336.00 123.98v32.04", "M343.60 117.46v45.08", "M351.20 127.97v24.06", "M358.80 116.79v46.42", "M366.40 120.91v38.17", "M374.00 99.16v81.68", "M381.60 105.24v69.52", "M389.20 90.88v98.24", "M396.80 86.46v107.08", "M404.40 93.92v92.15"];
export function ProjectArt({kind}:{kind:string}){return <svg className="project-illustration" viewBox="0 0 480 260" fill="none" aria-hidden="true"><rect x="38" y="28" width="404" height="204" rx="12" stroke="currentColor" opacity=".45"/><path d="M38 57H442" stroke="currentColor" opacity=".4"/>{[52,64,76].map(x=><circle key={x} cx={x} cy="43" r="3" fill="currentColor"/>)}{kind==='vision'?<><path d="M100 210L200 70M380 210L280 70M240 75V210" stroke="currentColor" strokeDasharray="7 8" opacity=".5"/>{[[155,115,80,42],[260,160,95,42],[265,82,45,26]].map(([x,y,w,h])=><g key={x+y}><rect x={x} y={y} width={w} height={h} rx="4" stroke="currentColor" strokeWidth="2"/><rect x={x} y={y-9} width="30" height="9" fill="currentColor"/></g>)}</>:kind==='audio'?<>{AUDIO_PATHS.map((d,i)=><path key={i} d={d} stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>)}</>:<>{[0,1,2,3].map(i=><g key={i}><rect x={65+i*90} y="76" width="76" height="34" rx="5" stroke="currentColor"/><path d={`M${75+i*90} 93h35`} stroke="currentColor" strokeWidth="3"/></g>)}<path d="M70 205V130M70 205H410M82 188L140 163L190 180L245 135L305 153L390 119" stroke="currentColor" strokeWidth="2"/>{[0,1,2,3,4].map(i=><rect key={i} x={90+i*62} y={195-i*9} width="24" height={10+i*9} fill="currentColor" opacity=".2"/>)}</>}</svg>}
