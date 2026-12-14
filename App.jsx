import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, Clapperboard, Menu, MousePointer2, Palette, Sparkles, X } from './icons'

const projects = [
  { id: '01', title: 'NOVA / Brand experience', category: 'Branding · Direção de arte', year: '2025', type: 'branding', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=85', description: 'Uma identidade visual vibrante e flexível, pensada para uma marca que quer ocupar espaço e ser lembrada.' },
  { id: '02', title: 'FORMA / Digital product', category: 'UI/UX · Web design', year: '2025', type: 'uiux', image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=1400&q=85', description: 'Experiência digital com foco em clareza, hierarquia visual e uma jornada simples do primeiro clique à conversão.' },
  { id: '03', title: 'AFTER HOURS / Motion', category: 'Edição · Motion design', year: '2024', type: 'video', image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1400&q=85', description: 'Peça audiovisual com ritmo, cortes e atmosfera para transformar uma ideia em conteúdo que prende a atenção.' },
  { id: '04', title: 'MONO / Campaign', category: 'Marketing · Social media', year: '2024', type: 'marketing', image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1400&q=85', description: 'Conceito de campanha e sistema de conteúdo para criar consistência entre canais e pontos de contato.' },
]

const services = [
  { icon: Palette, number: '01', title: 'Design & Branding', text: 'Identidades visuais, direção de arte e peças gráficas com personalidade e intenção.' },
  { icon: MousePointer2, number: '02', title: 'UI/UX & Web design', text: 'Interfaces bonitas e funcionais, desenhadas para facilitar a vida de quem usa.' },
  { icon: Clapperboard, number: '03', title: 'Edição de vídeo', text: 'Montagem, ritmo, motion e conteúdo audiovisual que conta histórias.' },
  { icon: Sparkles, number: '04', title: 'Marketing digital', text: 'Criativos, estratégia de conteúdo e comunicação para fortalecer marcas.' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  return <header className="header"><Link to="/" className="logo" aria-label="FHVisuals início">FH<span>V</span><small>CREATIVE STUDIO</small></Link>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menu">{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav nav-open' : 'nav'}><a href="/#work">Projetos</a><a href="/#services">Serviços</a><a href="/#about">Sobre</a><a className="nav-contact" href="/#contact">Vamos conversar <ArrowUpRight size={15}/></a></nav>
  </header>
}

function Footer() {
  return <footer className="footer"><Link to="/" className="logo">FH<span>V</span><small>CREATIVE STUDIO</small></Link><p>Ideias com intenção. Design com personalidade.</p><span>© {new Date().getFullYear()} FHVisuals · Flaesio</span></footer>
}

function Home() {
  const [filter, setFilter] = useState('todos')
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const visible = projects.filter(p => filter === 'todos' || p.type === filter)

  useEffect(() => {
    let active = true
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then(res => { if (!res.ok) throw new Error('Não foi possível carregar'); return res.json() })
      .then(data => { if (active) setNotes(data) })
      .catch(() => { if (active) setNotes([]) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return <>
    <section className="hero">
      <div className="hero-top"><span><i className="status-dot"/> DISPONÍVEL PARA NOVOS PROJETOS</span><span>DESIGN · DIGITAL · MOTION</span></div>
      <div className="hero-content"><p className="eyebrow"><Asterisk size={15}/> CRIATIVIDADE QUE CONECTA</p><h1>Design que<br/><em>move</em> ideias<span className="lime">.</span></h1><div className="hero-bottom"><p>Sou Flaesio, criativo por trás da <b>FHVisuals</b>. Transformo ideias em experiências visuais que aproximam marcas e pessoas.</p><a className="round-link" href="#work" aria-label="Ver projetos"><ArrowDown/></a></div></div>
      <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><span>FH</span><small>VISUALS®</small></div><span className="art-label label-one">IDEIA ↗</span><span className="art-label label-two">FORMA + FUNÇÃO</span><span className="art-cross">✳</span></div>
      <div className="hero-index"><span>01 / 04</span><span>SCROLL PARA EXPLORAR ↓</span></div>
    </section>

    <section className="work section" id="work"><div className="section-head"><div><p className="eyebrow">01 — PORTFÓLIO</p><h2>Trabalho em<br/><em>destaque.</em></h2></div><p className="section-intro">Uma seleção de conceitos e projetos que exploram o encontro entre estratégia, estética e experiência.</p></div>
      <div className="filters" aria-label="Filtrar projetos">{[['todos','Todos'],['branding','Branding'],['uiux','UI/UX'],['video','Vídeo'],['marketing','Marketing']].map(([id,label])=><button key={id} onClick={()=>setFilter(id)} className={filter===id?'filter active':'filter'}>{label}</button>)}</div>
      <div className="project-grid">{visible.map((p,i)=><article className={`project-card ${i%2===1?'project-offset':''}`} key={p.id}><Link to={`/projeto/${p.id}`} className="project-image"><img src={p.image} alt={`Imagem conceitual do projeto ${p.title}`} loading="lazy"/><span className="image-arrow"><ArrowUpRight/></span><span className="project-number">{p.id}</span></Link><div className="project-meta"><div><h3>{p.title}</h3><p>{p.category}</p></div><span>{p.year}</span></div></article>)}</div>
    </section>

    <section className="services section" id="services"><div className="section-head"><div><p className="eyebrow">02 — O QUE EU FAÇO</p><h2>Ideias em<br/><em>movimento.</em></h2></div><p className="section-intro">Do primeiro rabisco à entrega final, cada detalhe tem um propósito: criar algo que funcione e seja impossível de ignorar.</p></div><div className="service-list">{services.map(s=><div className="service-row" key={s.number}><span className="service-num">{s.number}</span><s.icon className="service-icon"/><div><h3>{s.title}</h3><p>{s.text}</p></div><ArrowUpRight className="service-arrow"/></div>)}</div></section>

    <section className="about section" id="about"><div className="about-stamp"><span>THINK</span><Asterisk/><span>CREATE</span><Asterisk/><span>REPEAT</span></div><div className="about-copy"><p className="eyebrow">03 — QUEM ESTÁ POR TRÁS</p><h2>Prazer,<br/>sou <em>Flaesio.</em></h2><p className="about-text">Acredito que um bom visual vai além de ser bonito: ele comunica, cria conexão e gera valor. Na FHVisuals, uno design, tecnologia e narrativa para dar vida a ideias e construir experiências digitais com identidade.</p><a className="text-link" href="#contact">CONHEÇA MEU PROCESSO <ArrowUpRight size={17}/></a></div></section>

    <section className="notes section"><div className="notes-head"><div><p className="eyebrow">04 — INSPIRAÇÃO EM TEMPO REAL</p><h2>Feed de<br/><em>ideias.</em></h2></div><p className="section-intro">Conteúdos carregados de uma API pública como demonstração de integração com dados externos.</p></div><div className="notes-grid">{loading?<p className="api-state">Carregando conteúdo...</p>:notes.length?notes.map((n,i)=><article className="note" key={n.id}><span>INSIGHT / 0{i+1}</span><h3>{n.title}</h3><p>{n.body}</p><small>CONTEÚDO VIA JSONPLACEHOLDER API</small></article>):<p className="api-state">Não foi possível carregar os conteúdos agora. Tente novamente mais tarde.</p>}</div></section>

    <section className="contact section" id="contact"><p className="eyebrow">05 — VAMOS CRIAR ALGO?</p><h2>Sua próxima<br/><em>ideia começa</em><br/>aqui<span className="lime">.</span></h2><p className="contact-sub">Tem um projeto em mente? Vamos transformar sua ideia em algo visualmente extraordinário.</p><a className="contact-button" href="mailto:SEU_EMAIL_AQUI?subject=Projeto%20FHVisuals">INICIAR UMA CONVERSA <ArrowUpRight/></a><span className="contact-note">SUBSTITUA O E-MAIL NO CÓDIGO ANTES DE PUBLICAR</span></section>
  </>
}

function ProjectDetail() {
  const location = useLocation()
  const id = location.pathname.split('/').pop()
  const project = projects.find(p=>p.id===id)
  if (!project) return <main className="not-found"><h1>Projeto não encontrado.</h1><Link to="/">Voltar ao início <ArrowRight/></Link></main>
  return <main className="detail section"><Link to="/#work" className="back-link"><ArrowLeft size={16}/> VOLTAR AO PORTFÓLIO</Link><p className="eyebrow">PROJETO / {project.id}</p><h1>{project.title}</h1><p className="detail-desc">{project.description}</p><img className="detail-image" src={project.image} alt={`Imagem do projeto ${project.title}`}/><div className="detail-bottom"><span>{project.category}</span><span>{project.year}</span></div></main>
}

export default function App() {
  return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/projeto/:id" element={<ProjectDetail/>}/><Route path="*" element={<main className="not-found"><h1>Essa página saiu do grid.</h1><Link to="/">Voltar ao início <ArrowRight/></Link></main>}/></Routes><Footer/></>
}