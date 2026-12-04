import { useState } from 'react'

const SHARED = {
  2007: ['Fait réel', 'Le smartphone tactile arrive dans les poches avec le premier iPhone.'],
  2024: ['Fait réel', 'Paris accueille les Jeux olympiques et paralympiques.'],
  2026: ['Tu es ici', '20e Nuit de l’Info. Le musée commence à s’écrire.'],
}

const ROOMS = {
  fun: {
    ...SHARED,
    2035: ['Imaginé', 'Les chaussettes usées reviennent en magasin pour redevenir du fil.'],
    2046: ['Imaginé', 'Le sport se pratique à tout âge, en bas de chaque immeuble.'],
  },
  expert: {
    ...SHARED,
    2007: ['Fait réel', 'Paris lance Vélib’, ses vélos en libre-service.'],
    2035: ['Imaginé', 'Chaque quartier a son atelier de réparation ouvert à tous.'],
    2046: ['Imaginé', 'Les anciennes autoroutes sont devenues des voies cyclables.'],
  },
}

export function TimeMachine({ theme }) {
  const events = ROOMS[theme]
  const years = Object.keys(events)
  const [step, setStep] = useState(2)
  const [kind, text] = events[years[step]]

  return (
    <section className="panel time">
      <h2>Machine à voyager dans le temps</h2>
      <label>
        Fais glisser pour changer d’année
        <input type="range" min="0" max={years.length - 1} value={step} aria-valuetext={years[step]} onChange={(e) => setStep(Number(e.target.value))} />
      </label>
      <div aria-live="polite">
        <p key={years[step]} className="year">{years[step]}</p>
        <p><strong>{kind}.</strong> {text}</p>
      </div>
    </section>
  )
}

export function Passport({ stamps }) {
  const count = stamps.filter(([, done]) => done).length
  return (
    <section className="panel">
      <h2>Ton passeport du musée</h2>
      <p aria-live="polite">
        {count === stamps.length ? 'Bravo, tu as tout exploré. Bon retour en 2026 !' : `Tampons : ${count} sur ${stamps.length}`}
      </p>
      <ul className="stamps">
        {stamps.map(([name, done]) => (
          <li key={name} className={done ? 'done' : ''}>
            {done ? '✓ ' : ''}{name}
            <span className="sr">{done ? ' : obtenu' : ' : à obtenir'}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}