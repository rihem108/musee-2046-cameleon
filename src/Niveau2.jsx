import { useState } from 'react'

// Tailles de vélo tirées de velo.json : entre deux tailles, on prend la plus petite
function bikeSize(cm) {
  if (cm < 154 || cm > 200) return null
  if (cm <= 165) return 'XS'
  if (cm <= 173) return 'S'
  if (cm <= 180) return 'M'
  if (cm <= 188) return 'L'
  return 'XL'
}

function sockSize(point) {
  if (point < 35 || point > 46) return null
  if (point < 39) return '35/38'
  if (point < 43) return '39/42'
  return '43/46'
}

export function SizeGuide({ bike, skus, onPick }) {
  const [value, setValue] = useState('')
  const size = value ? (bike ? bikeSize(Number(value)) : sockSize(Number(value))) : null
  const sku = skus.find((s) => s.size === size)

  return (
    <section className="panel">
      <h2>Trouve ta taille</h2>
      <label>
        {bike ? 'Ta hauteur en cm ' : 'Ta pointure '}
        <input
          type="text"
          inputMode="numeric"
          maxLength={3}
          autoComplete="off"
          placeholder={bike ? 'ex. 175' : 'ex. 40'}
          value={value}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, '')
            setValue(v)
            const wanted = bike ? bikeSize(Number(v)) : sockSize(Number(v))
            const match = skus.find((s) => s.size === wanted && s.availableOnline)
            if (match) onPick(match)
          }}
        />
      </label>
      <div aria-live="polite">
        {size && <p>Taille conseillée : <strong>{size}</strong>{!sku?.availableOnline && ' (indisponible dans cette couleur)'}</p>}
        {sku?.availableOnline && <button className="size" onClick={() => onPick(sku)}>Choisir la taille {size}</button>}
        {value.length >= (bike ? 3 : 2) && !size && <p>Hors du guide. Demande conseil en magasin.</p>}
      </div>
    </section>
  )
}

const ACCESSORIES = {
  bike: [
    ['Pédales automatiques', 'Conseillées par la fiche pour exploiter le vélo.'],
    ['Sacoches de bikepacking', 'La fourche a des inserts pour les fixer.'],
    ['Protections de cadre', 'Référence 8486947, pour rouler avec des sacoches.'],
    ['Valves tubeless', 'Référence 8551979, pour passer en tubeless.'],
  ],
  socks: [
    ['Chaussures de tennis', 'Pour compléter ta tenue sur le court.'],
    ['Balles de tennis', 'Pour tes premiers échanges.'],
    ['Gourde', "Pour boire entre deux jeux."],
  ],
}

export function Accessories({ bike }) {
  return (
    <section className="panel">
      <h2>{bike ? 'Pour partir à l’aventure' : 'Pour aller avec'}</h2>
      <div className="cards">
        {ACCESSORIES[bike ? 'bike' : 'socks'].map(([name, why]) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>{why}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

// Pressions indicatives, dans la plage 2,5 à 3,5 bar donnée par la fiche
const TERRAINS = {
  Route: ['3,5 bar', 'Pression haute pour rouler vite sur le bitume.'],
  Chemin: ['3 bar', 'Un bon équilibre entre confort et vitesse.'],
  Boue: ['2,5 bar', 'Pression basse pour garder de l’adhérence.'],
}

export function Terrain() {
  const [terrain, setTerrain] = useState('Chemin')
  const [pressure, advice] = TERRAINS[terrain]
  return (
    <section className="panel">
      <h2>Sur ton terrain</h2>
      <div className="row">
        {Object.keys(TERRAINS).map((t) => (
          <button key={t} className="size" aria-pressed={t === terrain} onClick={() => setTerrain(t)}>{t}</button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="big-number">{pressure}</p>
        <p>{advice} Conseil indicatif pour les pneus de 45 mm.</p>
      </div>
    </section>
  )
}

export function SecondLife({ data, bike }) {
  return (
    <section className="panel">
      <h2>Seconde vie</h2>
      <div className="cards">
        <article>
          <h3>{bike ? 'Réparer' : 'Faire durer'}</h3>
          <p>{bike ? 'Cadre garanti à vie, fourche carbone 5 ans. Les pièces d’usure se remplacent à l’atelier.' : data.maintenanceAdv}</p>
        </article>
        <article>
          <h3>{bike ? 'Revendre' : 'Réutiliser'}</h3>
          <p>{bike ? 'Idée : une reprise en magasin pour offrir une deuxième vie au vélo.' : 'Idée : une chaussette trouée devient un chiffon pour nettoyer le vélo.'}</p>
        </article>
        {data.climateImpactKgCO2e && (
          <article>
            <h3>Impact carbone</h3>
            <p>{Number(data.climateImpactKgCO2e.total).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} kg CO2e sur tout son cycle de vie.</p>
          </article>
        )}
      </div>
    </section>
  )
}