import { WHATSAPP_MESSAGE, site } from '../data/site'
import Button from './Button'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import justice from '../assets/justica.webp'

// Estilos da seção (autocontidos neste componente).
// mix-blend-mode: lighten faz o preto puro da foto sumir contra o preto da marca (#100D0B).
const css = `
.contact { position: relative; isolation: isolate; overflow: hidden; background: var(--ink); padding: clamp(5rem, 11vw, 9rem) 0; }
.contact__statue {
  position: absolute; z-index: -1; left: 30vw; bottom: 0;
  width: min(40vw, 36rem); height: auto; aspect-ratio: 1;
  mix-blend-mode: lighten; opacity: .5; filter: contrast(1.05);
  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 30%, #000 85%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 22%, #000 78%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(to right, transparent 0, #000 30%, #000 85%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 22%, #000 78%, transparent 100%);
  mask-composite: intersect;
}
.contact__grid { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: clamp(2.5rem, 6vw, 6rem); align-items: end; }
.contact__grid .lead { margin-top: 1.6rem; max-width: 34rem; }
.contact__panel { display: grid; gap: 1.4rem; justify-items: start; padding: clamp(1.5rem, 3vw, 2.25rem); background: rgba(16, 13, 11, .8); border: 1px solid rgba(201, 165, 104, .45); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.contact__label { font-size: .7rem; letter-spacing: .24em; text-transform: uppercase; color: var(--gold); }
.contact__msg { font-family: var(--serif); font-size: clamp(1.15rem, 1.7vw, 1.4rem); line-height: 1.45; color: var(--paper); }
.contact__ig { color: var(--gold-soft); }
@media (max-width: 980px) {
  .contact__grid { grid-template-columns: 1fr; align-items: start; }
  .contact__statue { width: min(78vw, 26rem); right: -4vw; top: 1rem; bottom: auto; opacity: .38; }
}
@media (max-width: 760px) { .contact__panel .btn { width: 100%; } }
`

export default function Contact() {
  return (
    <section id="contato" className="contact" aria-labelledby="contato-title">
      <style>{css}</style>
      <img className="contact__statue" src={justice} width="360" height="360" loading="lazy" alt="" />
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
