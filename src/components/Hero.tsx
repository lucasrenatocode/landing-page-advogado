import { useEffect, useRef } from 'react'
import { site } from '../data/site'
import Button from './Button'
import { WhatsAppIcon } from './Icons'
import photo520 from '../assets/camila-520.webp'
import photo800 from '../assets/camila-800.webp'
import photo1170 from '../assets/camila-1170.webp'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  // Entrada única, ao carregar. Disparada após a primeira pintura para a transição rodar.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => ref.current?.classList.add('is-ready')))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section id="topo" className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero__photo">
        <img
          src={photo800}
          srcSet={`${photo520} 520w, ${photo800} 800w, ${photo1170} 1170w`}
          sizes="(max-width: 760px) 100vw, 60vh"
          width="1170"
          height="1554"
          alt="Camila Soares, advogada, sentada à mesa de seu escritório, sorrindo."
          fetchPriority="high"
        />
      </div>

      <span className="hero__rule" aria-hidden="true" />
      <p className="hero__side" aria-hidden="true">
        Advocacia e Consultoria Jurídica
      </p>

      <div className="hero__content">
        <h1 id="hero-title" className="hero__title">
          <span className="line">
            <span className="line__in">Precisão é uma forma</span>
          </span>
          <span className="line">
            <span className="line__in">
              de <em>cuidado.</em>
            </span>
          </span>
        </h1>

        <div className="hero__foot">
          <p className="hero__lead">
            Camila Soares é advogada. O primeiro contato é direto, pelo WhatsApp.
          </p>
          <div className="hero__actions">
            <Button href={site.whatsapp.href} external icon={<WhatsAppIcon />}>
              Iniciar conversa
            </Button>
            <a className="link-draw hero__more" href="#sobre">
              Conhecer a atuação
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
