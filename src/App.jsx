import { useEffect, useState } from 'react'
import { empresa, experiencias, galeria } from './data/empresa.js'
import WhatsIcon from './components/WhatsIcon.jsx'

const waTexto = (texto) =>
  `https://wa.me/${empresa.whatsappNumero}?text=${encodeURIComponent(texto)}`


export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [form, setForm] = useState({ nome: '', experiencia: 'Lagoas dos Lençóis', data: '', pessoas: '2', mensagem: '' })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (lightbox !== null && e.key === 'ArrowRight') setLightbox((lightbox + 1) % galeria.length)
      if (lightbox !== null && e.key === 'ArrowLeft') setLightbox((lightbox - 1 + galeria.length) % galeria.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const enviar = (e) => {
    e.preventDefault()
    const linhas = [
      `Olá, Sumaúma EcoTour! Sou ${form.nome || '...'}.`,
      `Quero saber mais sobre: ${form.experiencia}.`,
      form.data ? `Data pretendida: ${form.data.split('-').reverse().join('/')}.` : '',
      `Pessoas: ${form.pessoas}.`,
      form.mensagem,
    ].filter(Boolean)
    window.open(waTexto(linhas.join('\n')), '_blank', 'noopener')
  }

  return (
    <>
      <header className={`topo ${scrolled ? 'topo--solido' : ''}`}>
        <a className="marca" href="#inicio" aria-label="Sumaúma EcoTour — início">
          <img src="/images/logo-sumauma.webp" alt="" />
          <span><strong>SUMAÚMA</strong><small>ECOTOUR · BARREIRINHAS</small></span>
        </a>
        <button className="menu-botao" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Abrir menu">☰</button>
        <nav className={menu ? 'aberto' : ''} onClick={() => setMenu(false)}>
          <a href="#experiencias">Experiências</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#galeria">Galeria</a>
          <a href="#contato">Contato</a>
          <a className="botao botao--pequeno" href={empresa.whatsappBio} target="_blank" rel="noreferrer">Reservar pelo WhatsApp</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="hero">
          <img className="hero-foto" src="/images/hero-lagoa-por-do-sol.webp" alt="Lagoa entre dunas dos Lençóis Maranhenses ao pôr do sol" fetchPriority="high" />
          <div className="hero-veu" />
          <div className="hero-trilho" aria-hidden="true"><span>LENÇÓIS MARANHENSES — MARANHÃO — BRASIL</span></div>
          <div className="hero-conteudo">
            <p className="kicker">Turismo de experiência e contemplação</p>
            <h1>Aventure-se<br /><em>devagar.</em></h1>
            <p className="hero-texto">
              Lagoas, rio e dunas a partir de Barreirinhas, com quem conhece os encantos
              maranhenses de perto. Você conta o que quer viver; a Sumaúma desenha o caminho.
            </p>
            <div className="hero-acoes">
              <a className="botao botao--sol" href={empresa.whatsappBio} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
              <a className="botao botao--fantasma" href="#experiencias">Ver experiências ↓</a>
            </div>
          </div>
          <div className="hero-rodape">
            <span>Av. Amapá — Barreirinhas/MA</span>
            <span>{empresa.instagram}</span>
            <span>{empresa.telefonePerfil}</span>
          </div>
        </section>

        <section className="manifesto">
          <p className="kicker kicker--escuro">Por que Sumaúma</p>
          <h2>Como a árvore que dá nome à casa: <em>raiz no território, copa aberta pro horizonte.</em></h2>
          <div className="manifesto-grade">
            <p>Especialista em turismo de experiência e contemplação, a Sumaúma EcoTour recebe você em Barreirinhas, a porta dos Lençóis Maranhenses, e monta viagens e expedições sob medida pelo Maranhão.</p>
            <p>Sem roteiro engessado e sem pressa: cada saída é combinada com você — época das lagoas, ritmo do grupo, o que você quer fotografar, onde quer parar pra simplesmente olhar.</p>
          </div>
        </section>

        <section id="experiencias" className="experiencias">
          <div className="secao-cabeca">
            <p className="kicker kicker--escuro">Experiências</p>
            <h2>Três jeitos de entrar<br />nessa paisagem</h2>
            <p className="secao-nota">Valores, horários e saídas sob consulta — chama no WhatsApp que a gente combina o seu dia.</p>
          </div>
          {experiencias.map((exp, i) => (
            <article key={exp.numero} className={`exp ${i % 2 ? 'exp--invertida' : ''}`}>
              <div className="exp-foto"><img src={exp.imagem} alt={exp.alt} loading="lazy" /><span className="exp-numero">{exp.numero}</span></div>
              <div className="exp-corpo">
                <h3>{exp.titulo}</h3>
                <p>{exp.texto}</p>
                <ul className="tags">{exp.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <a className="botao" href={waTexto(`Olá, Sumaúma EcoTour! Quero saber mais sobre: ${exp.titulo}.`)} target="_blank" rel="noreferrer">Quero essa experiência</a>
              </div>
            </article>
          ))}
        </section>

        <section id="como-funciona" className="como">
          <p className="kicker">Como funciona</p>
          <h2>Do primeiro “olá”<br />ao pé na areia</h2>
          <ol className="passos">
            <li><span>1</span><h3>Você chama</h3><p>WhatsApp ou Instagram: conta as datas, quantas pessoas e o que você sonha em ver.</p></li>
            <li><span>2</span><h3>A gente desenha</h3><p>Roteiro sob medida, com as lagoas e paradas do momento, e tudo combinado antes da saída.</p></li>
            <li><span>3</span><h3>Você contempla</h3><p>Saída de Barreirinhas com acompanhamento de quem vive esse território. Só levar protetor e câmera.</p></li>
          </ol>
        </section>

        <section id="galeria" className="galeria">
          <div className="secao-cabeca">
            <p className="kicker kicker--escuro">Galeria</p>
            <h2>O Maranhão que<br />espera por você</h2>
          </div>
          <div className="mosaico">
            {galeria.map((foto, i) => (
              <button key={foto.src + i} className={`mosaico-item mosaico-item--${i}`} onClick={() => setLightbox(i)} aria-label={`Ampliar foto: ${foto.alt}`}>
                <img src={foto.src} alt={foto.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </section>

        <section id="contato" className="contato">
          <div className="contato-info">
            <p className="kicker">Contato</p>
            <h2>Bora montar<br />sua expedição?</h2>
            <ul>
              <li><strong>Onde</strong>{empresa.endereco}</li>
              <li><strong>WhatsApp</strong><a href={empresa.whatsappBio} target="_blank" rel="noreferrer">{empresa.telefonePerfil}</a></li>
              <li><strong>Instagram</strong><a href={empresa.instagramUrl} target="_blank" rel="noreferrer">{empresa.instagram}</a></li>
              <li><strong>E-mail</strong><a href={`mailto:${empresa.email}`}>{empresa.email}</a></li>
            </ul>
          </div>
          <form className="consulta" onSubmit={enviar}>
            <h3>Consulta rápida</h3>
            <label>Seu nome<input required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Como podemos te chamar?" /></label>
            <label>Experiência
              <select value={form.experiencia} onChange={(e) => setForm({ ...form, experiencia: e.target.value })}>
                {experiencias.map((exp) => <option key={exp.numero}>{exp.titulo}</option>)}
                <option>Outra ideia / expedição personalizada</option>
              </select>
            </label>
            <div className="consulta-dupla">
              <label>Data pretendida<input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} /></label>
              <label>Pessoas<input type="number" min="1" max="50" value={form.pessoas} onChange={(e) => setForm({ ...form, pessoas: e.target.value })} /></label>
            </div>
            <label>Mensagem<textarea rows="3" value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} placeholder="Conta um pouco do que você quer viver…" /></label>
            <button className="botao botao--sol" type="submit">Enviar pelo WhatsApp</button>
            <small>Abre o WhatsApp da Sumaúma com a mensagem pronta. Sem compromisso.</small>
          </form>
        </section>
      </main>

      <footer className="rodape">
        <img src="/images/logo-sumauma.webp" alt="" />
        <p><strong>SUMAÚMA ECOTOUR</strong> — turismo de experiência e contemplação</p>
        <p>{empresa.endereco} · {empresa.instagram}</p>
      </footer>

      <a className="whats-flutuante" href={empresa.whatsappBio} target="_blank" rel="noreferrer" aria-label="Falar com a Sumaúma EcoTour no WhatsApp"><WhatsIcon /></a>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-label="Foto ampliada" onClick={() => setLightbox(null)}>
          <button className="lightbox-fechar" aria-label="Fechar">✕</button>
          <button className="lightbox-seta lightbox-seta--esq" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + galeria.length) % galeria.length) }}>‹</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={galeria[lightbox].src} alt={galeria[lightbox].alt} />
            <figcaption>{galeria[lightbox].alt} · {lightbox + 1}/{galeria.length}</figcaption>
          </figure>
          <button className="lightbox-seta lightbox-seta--dir" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % galeria.length) }}>›</button>
        </div>
      )}
    </>
  )
}
