import { useState } from 'react'

// Moteur à règles (pas de LLM) : le profil choisit le texte et l'ordre des contenus
const PLAIN = {
  'nombre de vitesses': 'Beaucoup de vitesses : tu montes les côtes plus facilement.',
  'puissance de freinage': 'Tu peux t’arrêter de façon sûre, même quand le chemin descend.',
  rendement: 'Ton effort sert à avancer.',
  'légèreté': 'Plus facile à relancer et à porter.',
  'capacité de chargement': 'Tu peux emporter tes affaires pour partir plus loin.',
  'résistance au frottement': 'Elles se trouent moins vite au talon et aux orteils.',
  'limitation des irritations': 'Moins de risques d’avoir les pieds irrités.',
  'maintien du produit': 'Elles restent bien en place sur ton pied.',
}

// Avis fictifs pour la démonstration : la fiche ne contient aucun texte d'avis
const REVIEWS = {
  bike: [
    { text: 'Facile à prendre en main pour mes premières sorties.', level: 'Débutant', topic: 'Confort' },
    { text: 'Position agréable, même après plusieurs heures.', level: 'Expert', topic: 'Confort' },
    { text: 'Le passage en tubeless améliore le comportement sur chemin.', level: 'Expert', topic: 'Performance' },
    { text: 'Il roule bien sans que je force trop.', level: 'Débutant', topic: 'Performance' },
    { text: 'Après un hiver boueux, un bon nettoyage suffit.', level: 'Débutant', topic: 'Durabilité' },
    { text: 'Transmission à surveiller et lubrifier régulièrement.', level: 'Expert', topic: 'Durabilité' },
  ],
  socks: [
    { text: 'Douces, parfaites pour mes premiers cours.', level: 'Débutant', topic: 'Confort' },
    { text: 'Bon amorti, mais chaudes sur les longs matchs.', level: 'Expert', topic: 'Confort' },
    { text: 'Elles ne glissent pas pendant que je joue.', level: 'Débutant', topic: 'Performance' },
    { text: 'Maintien correct sur les appuis latéraux.', level: 'Expert', topic: 'Performance' },
    { text: 'Toujours en forme après plusieurs lavages.', level: 'Débutant', topic: 'Durabilité' },
    { text: 'Le talon s’use après un usage intensif.', level: 'Expert', topic: 'Durabilité' },
  ],
}

function Choice({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label}>
      <h3>{label}</h3>
      <div className="row">
        {options.map((o) => (
          <button key={o} className="size" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
        ))}
      </div>
    </div>
  )
}

export function Advisor({ data, model, bike }) {
  const [level, setLevel] = useState('Débutant')
  const [topic, setTopic] = useState('Confort')

  const score = (r) => (r.topic === topic ? 2 : 0) + (r.level === level ? 1 : 0)
  const sorted = [...REVIEWS[bike ? 'bike' : 'socks']].sort((a, b) => score(b) - score(a))

  return (
    <section className="panel">
      <h2>Une fiche à ton niveau</h2>
      <div className="cards">
        <Choice label="Ton niveau" options={['Débutant', 'Expert']} value={level} onChange={setLevel} />
        <Choice label="Ta priorité" options={['Confort', 'Performance', 'Durabilité']} value={topic} onChange={setTopic} />
      </div>

      <div aria-live="polite">
        <h3>{level === 'Débutant' ? 'En clair' : 'Détails techniques'}</h3>
        <ul>
          {data.productBenefits.map((b) => (
            <li key={b.productBenefitId}>
              {level === 'Débutant' ? PLAIN[b.productBenefitLabel] ?? b.productBenefitValue : `${b.productBenefitLabel} : ${b.productBenefitValue}`}
            </li>
          ))}
          {level === 'Expert' && !bike && <li>{model.composition}</li>}
        </ul>

        <h3>Avis les plus utiles pour toi</h3>
        <p>Exemples fictifs pour la démonstration, pas des avis clients.</p>
        <ul>
          {sorted.slice(0, 3).map((r) => (
            <li key={r.text}>{r.text} <small>(exemple {r.level.toLowerCase()}, {r.topic.toLowerCase()})</small></li>
          ))}
        </ul>
      </div>
    </section>
  )
}