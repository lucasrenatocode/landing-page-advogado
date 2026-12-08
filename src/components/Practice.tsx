import { practiceAreas, site } from '../data/site'
import Button from './Button'
import { WhatsAppIcon } from './Icons'

export default function Practice() {
  const hasAreas = practiceAreas.length > 0

  return (
    <section id="atuacao" className="practice" aria-labelledby="atuacao-title">
      <div className="wrap practice__grid">
        <h2 id="atuacao-title" className="h2 h2--light" data-reveal>
          Áreas de <em>atuação</em>
        </h2>

        {hasAreas ? (
          <ol className="areas">
            {practiceAreas.map((area, i) => (
              <li key={area.title} data-reveal style={{ ['--d' as string]: `${i * 60}ms` }}>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="practice__empty" data-reveal style={{ ['--d' as string]: '80ms' }}>
            <p className="lead lead--light">
              A apresentação detalhada das áreas de atuação será publicada em breve.
            </p>
            <p>
              Para saber se a sua demanda pode ser atendida, converse diretamente com Camila pelo WhatsApp.
            </p>
            <Button href={site.whatsapp.href} external icon={<WhatsAppIcon />}>
              Consultar pelo WhatsApp
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
