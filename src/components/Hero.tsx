import { useEffect, useRef } from 'react'
import { site } from '../data/site'
import Button from './Button'
import ScaleStage from './ScaleStage'
import './Hero.css'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  // Entrada única ao carregar; disparada após a primeira pintura para a transição rodar.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => ref.current?.classList.add('is-ready')))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section id="topo" className="hero" ref={ref} aria-labelledby="hero-title">
      <span className="hero__edge hero__edge--l" aria-hidden="true" />
      <span className="hero__edge hero__edge--r" aria-hidden="true" />

      <div className="hero__stage">
        <ScaleStage />
      </div>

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

        <span className="hero__line" aria-hidden="true" />

        <div className="hero__foot">
          <p className="hero__lead">
            Camila Soares é advogada. O primeiro contato é direto, com escuta e orientação jurídica clara.
          </p>
          <div className="hero__actions">
            <Button href={site.whatsapp.href} external>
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
