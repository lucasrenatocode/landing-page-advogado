import '@fontsource/gloock/400.css'
import './Approach.css'

const principles = [
  {
    word: 'Atento',
    text: 'Uma situação jurídica raramente cabe em um formulário. Ouvir com atenção é o ponto de partida para compreendê-la com fidelidade.',
  },
  {
    word: 'Responsável',
    text: 'Orientar é responder pelo que se diz. Clareza sobre possibilidades e limites faz parte do dever profissional, sem promessas de resultado.',
  },
  {
    word: 'Individualizado',
    text: 'Cada pessoa e cada demanda têm contexto próprio. Respostas padronizadas raramente servem a quem busca orientação.',
  },
]

export default function Approach() {
  return (
    <section id="abordagem" className="approach" aria-labelledby="abordagem-title">
      <div className="wrap">
        <h2 id="abordagem-title" className="h2" data-reveal>
          O que um bom atendimento
          <br />
          jurídico <em>pede.</em>
        </h2>

        <ol className="principles">
          {principles.map((p, i) => (
            <li key={p.word} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              <span className="principles__word">{p.word}</span>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
