import { WHATSAPP_MESSAGE, site } from '../data/site'
import Button from './Button'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import hands from '../assets/maos-1170.webp'
import handsSmall from '../assets/maos-720.webp'

export default function Contact() {
  return (
    <section id="contato" className="contact" aria-labelledby="contato-title">
      <img
        className="contact__bg"
        src={hands}
        srcSet={`${handsSmall} 720w, ${hands} 1170w`}
        sizes="100vw"
        width="1170"
        height="404"
        loading="lazy"
        alt=""
      />
      <div className="wrap contact__grid">
        <div>
          <h2 id="contato-title" className="h2 h2--light" data-reveal>
            Converse
            <br />
            diretamente <em>com Camila.</em>
          </h2>
          <p className="lead lead--light" data-reveal style={{ ['--d' as string]: '80ms' }}>
            O primeiro contato é feito pelo WhatsApp. Conte brevemente a sua situação; a mensagem inicial já
            vai preenchida.
          </p>
        </div>

        <div className="contact__panel" data-reveal style={{ ['--d' as string]: '140ms' }}>
          <p className="contact__label">Mensagem inicial</p>
          <blockquote className="contact__msg">{WHATSAPP_MESSAGE}</blockquote>
          <Button href={site.whatsapp.href} external icon={<WhatsAppIcon />}>
            Iniciar conversa no WhatsApp
          </Button>
          <a className="contact__ig link-draw" href={site.instagram.href} target="_blank" rel="noopener noreferrer">
            <InstagramIcon />
            {site.instagram.handle}
          </a>
        </div>
      </div>
    </section>
  )
}
