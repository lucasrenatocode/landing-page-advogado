import { useEffect, useState } from 'react'
import { nav, site } from '../data/site'
import monogram from '../assets/logo-monograma.webp'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="header__bar">
        <a className="header__brand" href="#topo" aria-label={`${site.name} — início`} onClick={() => setOpen(false)}>
          <img src={monogram} width="424" height="501" alt="" />
          <span className="header__brand-text">
            <span>Camila Soares</span>
            <small>Advocacia e Consultoria Jurídica</small>
          </span>
        </a>

        <nav className="header__nav" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="link-draw">
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header__cta" href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">
          <span>Falar no WhatsApp</span>
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
          <span className="header__toggle-lines" aria-hidden="true" />
        </button>
      </div>

      <div id="menu-mobile" className="menu" hidden={!open}>
        <nav aria-label="Menu móvel">
          {nav.map((item, i) => (
            <a key={item.href} href={item.href} style={{ ['--i' as string]: i }} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--gold menu__cta" href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">
          Falar no WhatsApp
        </a>
      </div>
    </header>
  )
}
