import { useState } from 'react'
import { PLAIN } from './Niveau4.jsx'

// Valeurs recopiées des textes de velo.json
const GEOMETRY = [
  ['XS', '154 - 165 cm', '400 mm', '60 mm', '165 mm', '10,50 kg'],
  ['S', '165 - 173 cm', '420 mm', '70 mm', '165 mm', '10,70 kg'],
  ['M', '173 - 180 cm', '440 mm', '80 mm', '172,5 mm', '10,88 kg'],
  ['L', '180 - 188 cm', '440 mm', '90 mm', '172,5 mm', '10,95 kg'],
  ['XL', '188 - 200 cm', '460 mm', '100 mm', '175 mm', '10,98 kg'],
]

export function LotPicker({ sku, lots, setLots }) {
  return (
    <>
      <h3>Choisis ton lot</h3>
      <div className="row">
        {[1, 2, 3].map((n) => (
          <button key={n} className="size" aria-pressed={n === lots} onClick={() => setLots(n)}>
            {n * sku.itemQuantity} paires
          </button>
        ))}
      </div>
      <p>
        Total : <strong>{(sku.price * lots).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</strong>
      </p>
    </>
  )
}

export function Resistance({ data, model, expert }) {
  return (
    <section className="panel">
      <h2>{expert ? 'Construction et résistance' : 'Faites pour durer'}</h2>
      <div className="cards">
        {data.productBenefits.map((b) => (
          <article key={b.productBenefitId}>
            <h3>{b.productBenefitLabel}</h3>
            <p>{expert ? b.productBenefitValue : PLAIN[b.productBenefitLabel] ?? b.productBenefitValue}</p>
          </article>
        ))}
      </div>
      <details key={String(expert)} open={expert}>
        <summary>Matière et tests en laboratoire</summary>
        <p>{model.composition}</p>
        <p>{data.labTests}</p>
      </details>
    </section>
  )
}

export function BikeLab({ data, size, expert }) {
  const [tab, setTab] = useState('Géométrie')
  const columns = expert ? 6 : 2

  return (
    <section className="panel">
      <h2>{expert ? 'Fiche technique' : 'Bien choisir, bien entretenir'}</h2>
      <div className="row">
        {['Géométrie', 'Composants', 'Atelier'].map((t) => (
          <button key={t} className="size" aria-pressed={t === tab} onClick={() => setTab(t)}>{!expert && t === 'Géométrie' ? 'Les tailles' : !expert && t === 'Composants' ? 'Ce que ça change' : t}</button>
        ))}
      </div>

      {tab === 'Géométrie' && (
        <div className="scroll">
          <table>
            <caption>Dimensions par taille. Taille choisie : {size}</caption>
            <thead>
              <tr>
                {['Taille', 'Votre hauteur', 'Cintre', 'Potence', 'Manivelle', 'Poids'].slice(0, columns).map((h) => <th key={h} scope="col">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {GEOMETRY.map((row) => (
                <tr key={row[0]} className={row[0] === size ? 'selected' : ''}>
                  <th scope="row">{row[0]}</th>
                  {row.slice(1, columns).map((v, i) => <td key={i}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          {size === 'XXL' && <p>La fiche produit ne donne pas les dimensions de la taille XXL.</p>}
        </div>
      )}

      {tab === 'Composants' && !expert && (
        <ul>
          {data.productBenefits.map((b) => <li key={b.productBenefitId}>{PLAIN[b.productBenefitLabel] ?? b.productBenefitValue}</li>)}
        </ul>
      )}

      {tab === 'Composants' && expert && data.functionalities.map((f) => (
        <details key={f.functionalityTitle}>
          <summary>{f.functionalityTitle}</summary>
          <p>{f.functionalityValue}</p>
        </details>
      ))}

      {tab === 'Atelier' && (
        <div>
          <h3>Disponibilité atelier (simulation pour la démo)</h3>
          <ul>
            <li>Montage et réglage : créneau sous 48 h</li>
            <li>Révision : créneau la semaine prochaine</li>
          </ul>
          <h3>Garantie</h3>
          <p>Cadre : à vie. Fourche carbone : 5 ans. Peinture et composants : 2 ans.</p>
          <h3>Entretien</h3>
          <p>{data.maintenanceAdv}</p>
        </div>
      )}
    </section>
  )
}