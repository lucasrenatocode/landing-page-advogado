import { nav, site } from '../data/site'
import logo from '../assets/logo-completa.webp'
import { InstagramIcon, WhatsAppIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <a className="footer__logo" href="#topo" aria-label={`${site.brand} — voltar ao topo`}>
          <img src={logo} width="1027" height="711" loading="lazy" alt={site.brand} />
        </a>

        <nav className="footer__col" aria-label="Rodapé">
          <h2>Navegação</h2>
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="link-draw">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__col">
          <h2>Contato</h2>
          <a className="link-draw" href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp · {site.whatsapp.display}
          </a>
          <a className="link-draw" href={site.instagram.href} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {site.instagram.handle}
          </a>
        </div>
      </div>

      <div className="wrap footer__legal">
        <p>
          Camila Soares — Advocacia e Consultoria Jurídica. Conteúdo de caráter exclusivamente informativo
          e institucional, em observância às normas de publicidade da advocacia (Provimento nº 205/2021 do
          Conselho Federal da OAB).
        </p>
        <p>© 2026 Camila Soares</p>
      </div>
    </footer>
  )
}
