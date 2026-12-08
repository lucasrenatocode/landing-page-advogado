import { site } from '../data/site'
import photo from '../assets/camila-1170.webp'

export default function About() {
  return (
    <section id="sobre" className="about" aria-labelledby="sobre-title">
      <div className="about__inner">
        <figure className="about__figure" data-reveal="image">
          <img
            src={photo}
            width="1170"
            height="1554"
            loading="lazy"
            alt="Retrato de Camila Soares, com a estante do escritório ao fundo."
          />
        </figure>

        <div className="about__text">
          <h2 id="sobre-title" className="h2" data-reveal>
            Camila Soares,
            <br />
            <em>advogada.</em>
          </h2>
          <p className="lead" data-reveal style={{ ['--d' as string]: '80ms' }}>
            Camila Soares atua sob a identidade <strong>Advocacia e Consultoria Jurídica</strong>. Este
            site reúne sua apresentação profissional e o caminho mais direto para o primeiro contato.
          </p>
          <p data-reveal style={{ ['--d' as string]: '140ms' }}>
            Cada pessoa chega com uma situação própria. O primeiro passo é conversar, expor o contexto e
            entender se a atuação da advogada é o caminho adequado.
          </p>

          <dl className="facts" data-reveal style={{ ['--d' as string]: '200ms' }}>
            <div>
              <dt>Profissão</dt>
              <dd>Advogada</dd>
            </div>
            <div>
              <dt>Identidade</dt>
              <dd>Advocacia e Consultoria Jurídica</dd>
            </div>
            <div>
              <dt>Primeiro contato</dt>
              <dd>
                <a className="link-draw" href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a className="link-draw" href={site.instagram.href} target="_blank" rel="noopener noreferrer">
                  {site.instagram.handle}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
