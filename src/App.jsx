import { useEffect, useState } from 'react'
import socks from './data/chaussettes.json'
import bike from './data/velo.json'
import { LotPicker, Resistance, BikeLab } from './Niveau1.jsx'
import { SizeGuide, Accessories, Terrain, SecondLife } from './Niveau2.jsx'
import { SimpleView } from './Niveau3.jsx'
import { Advisor } from './Niveau4.jsx'

const rooms = [
  {
    data: socks,
    nav: '🧦 Chaussettes',
    theme: 'fun',
    title: 'Les petites héroïnes du quotidien',
    story: 'Récit imaginé de 2046 : on perd toujours une chaussette sur deux. Mais celles-ci ont accompagné des millions de premiers pas dans le sport.',
    pitch: 'Tes pieds vont dire merci. 3 paires, zéro prise de tête !',
    cta: 'Hop, dans le panier !',
  },
  {
    data: bike,
    nav: '🚴 Vélo gravel',
    theme: 'expert',
    visit: 'Visite guidée',
    title: 'La mobilité qui nous a libérés',
    story: "Récit imaginé de 2046 : c'est l'époque où le vélo a repris la ville, puis les chemins.",
    pitch: bike.catchline,
    cta: 'Ajouter au panier',
  },
]

const inStock = (model) => model.skus.some((s) => s.availableOnline)

function speak(text) {
  window.speechSynthesis.cancel()
  const voice = new SpeechSynthesisUtterance(text)
  voice.lang = 'fr-FR'
  voice.rate = document.documentElement.classList.contains('slow') ? 0.7 : 1
  window.speechSynthesis.speak(voice)
}

function Tour({ title, steps }) {
  const [step, setStep] = useState(0)
  const current = steps[step]
  return (
    <section className="tour">
      <h2>{title}</h2>
      <div className="stops">
        {steps.map((s, i) => (
          <button key={s.productBenefitId} aria-pressed={i === step} onClick={() => setStep(i)}>
            {s.productBenefitLabel}
          </button>
        ))}
      </div>
      <p className="stop-text" aria-live="polite">{current.productBenefitValue}</p>
    </section>
  )
}

function Exhibit({ room, simple }) {
  const { data } = room
  const [model, setModel] = useState(data.models.find(inStock) ?? data.models[0])
  const [size, setSize] = useState(null)
  const [photo, setPhoto] = useState(0)
  const [lots, setLots] = useState(1)
  const sku = size ?? model.skus.find((s) => s.availableOnline) ?? model.skus[0]
  const color = model.colors[0].colorLabel
  const images = model.medias.images.product

  useEffect(() => () => window.speechSynthesis.cancel(), [])

  const text = `${room.title}. ${room.story} ${data.webLabel}, couleur ${color}, taille ${sku.size}, ${sku.price} euros. ${sku.availableOnline ? 'Disponible.' : 'Indisponible.'}`
  const euros = (n) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })

  if (simple) {
    return <SimpleView data={data} model={model} sku={sku} setSize={setSize} onListen={() => speak(text)} />
  }

  return (
    <main id="contenu" className="room" tabIndex={-1}>
      <header className="intro">
        <h1>{room.title}</h1>
        <div>
          <p>{room.story}</p>
          <button className="ghost" onClick={() => speak(text)}>🔊 Écouter</button>
          <button className="ghost" onClick={() => window.speechSynthesis.cancel()}>⏹ Arrêter</button>
        </div>
      </header>

      <div className="exhibit">
        <figure className="stage">
          <div className="vitrine">
            <img src={images[photo].url} alt={`${data.webLabel}, ${color}, photo ${photo + 1}`} />
          </div>
          <div className="thumbs">
            {images.map((img, i) => (
              <button key={img.url} aria-label={`Voir la photo ${i + 1}`} aria-pressed={i === photo} onClick={() => setPhoto(i)}>
                <img src={img.url} alt="" />
              </button>
            ))}
          </div>
        </figure>

        <section className="cartel">
          <p className="brand">{data.brandLabel}</p>
          <h2>{data.webLabel}</h2>
          <p>★ {data.reviews.notation} sur 5, {data.reviews.count} avis</p>
          <p className="price">
            {euros(sku.price)} {sku.previousPrice > sku.price && <s>{euros(sku.previousPrice)}</s>}
          </p>
          <p>{room.pitch}</p>

          <h3>Couleur : {color}</h3>
          <div className="row">
            {data.models.map((m) => (
              <button
                key={m.modelId}
                aria-label={m.colors[0].colorLabel}
                aria-pressed={m === model}
                className="dot"
                style={{ background: m.colors[0].colorHexa }}
                onClick={() => { setModel(m); setSize(null); setPhoto(0) }}
              />
            ))}
          </div>

          <h3>Taille</h3>
          <div className="row">
            {model.skus.map((s) => (
              <button key={s.skuId} className="size" aria-pressed={s === sku} disabled={!s.availableOnline} onClick={() => setSize(s)}>
                {s.size}
              </button>
            ))}
          </div>

          {room.theme === 'fun' && <LotPicker sku={sku} lots={lots} setLots={setLots} />}

          <button className="cta" disabled={!sku.availableOnline}>
            {sku.availableOnline ? room.cta : 'Indisponible'}
          </button>
        </section>
      </div>

      <Advisor data={data} model={model} bike={room.theme === 'expert'} />

      {room.theme === 'fun' ? (
        <Resistance data={data} model={model} />
      ) : (
        <>
          <Tour title={room.visit} steps={data.productBenefits} />
          <BikeLab data={data} size={sku.size} />
        </>
      )}

      <SizeGuide bike={room.theme === 'expert'} skus={model.skus} onPick={setSize} />
      {room.theme === 'expert' && <Terrain />}
      <Accessories bike={room.theme === 'expert'} />
      <SecondLife data={data} bike={room.theme === 'expert'} />
    </main>
  )
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [big, setBig] = useState(false)
  const [contrast, setContrast] = useState(false)
  const [simple, setSimple] = useState(false)
  const [spaced, setSpaced] = useState(false)
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('spaced', spaced)
    document.documentElement.classList.toggle('slow', slow)
  }, [spaced, slow])

  useEffect(() => {
    document.documentElement.classList.toggle('big', big)
  }, [big])

  return (
    <div className={`museum ${rooms[index].theme} ${contrast ? 'contrast' : ''}`}>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <nav aria-label="Salles et accessibilité">
        <strong>Musée 2046, salle du Sport</strong>
        <div className="tabs">
          {rooms.map((r, i) => (
            <button key={r.nav} aria-pressed={i === index} onClick={() => setIndex(i)}>{r.nav}</button>
          ))}
        </div>
        <div>
          <button className="ghost" aria-pressed={big} onClick={() => setBig(!big)}>A+ Grand texte</button>
          <button className="ghost" aria-pressed={contrast} onClick={() => setContrast(!contrast)}>◐ Contraste</button>
          <button className="ghost" aria-pressed={simple} onClick={() => setSimple(!simple)}>Lecture épurée</button>
          <button className="ghost" aria-pressed={spaced} onClick={() => setSpaced(!spaced)}>Texte aéré</button>
          <button className="ghost" aria-pressed={slow} onClick={() => setSlow(!slow)}>Voix lente</button>
        </div>
      </nav>
      <Exhibit key={index} room={rooms[index]} simple={simple} />
    </div>
  )
}