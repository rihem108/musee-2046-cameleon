import { useEffect, useState } from 'react'
import socks from './data/chaussettes.json'
import bike from './data/velo.json'
import { SimpleView } from './Niveau3.jsx'
import { SockPage, BikePage } from './Fiches.jsx'
import { TimeMachine, Passport } from './Musee.jsx'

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

function Exhibit({ room, simple, level }) {
  const { data } = room
  const [model, setModel] = useState(data.models.find(inStock) ?? data.models[0])
  const [size, setSize] = useState(null)
  const [lots, setLots] = useState(1)
  const sku = size ?? model.skus.find((s) => s.availableOnline) ?? model.skus[0]
  const color = model.colors[0].colorLabel

  useEffect(() => () => window.speechSynthesis.cancel(), [])

  const text = `${room.title}. ${room.story} ${data.webLabel}, couleur ${color}, taille ${sku.size}, ${sku.price} euros. ${sku.availableOnline ? 'Disponible.' : 'Indisponible.'}`

  if (simple) {
    return <SimpleView data={data} model={model} sku={sku} setSize={setSize} onListen={() => speak(text)} />
  }

  const props = {
    room, model, sku, setSize, lots, setLots, level,
    onModel: (m) => { setModel(m); setSize(null) },
    onListen: () => speak(text),
  }
  return room.theme === 'fun' ? <SockPage {...props} /> : <BikePage {...props} />
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [big, setBig] = useState(false)
  const [contrast, setContrast] = useState(false)
  const [simple, setSimple] = useState(false)
  const [spaced, setSpaced] = useState(false)
  const [slow, setSlow] = useState(false)
  const [level, setLevel] = useState('Débutant')
  const [visited, setVisited] = useState([0])
  const [triedExpert, setTriedExpert] = useState(false)
  const [added, setAdded] = useState(false)
  const [toast, setToast] = useState(false)

  const openRoom = (i) => { setIndex(i); setToast(false); if (!visited.includes(i)) setVisited([...visited, i]) }
  const onCart = (e) => {
    if (e.target.closest('.cta')) { setAdded(true); setToast(true) }
  }

  useEffect(() => {
    document.documentElement.classList.toggle('spaced', spaced)
    document.documentElement.classList.toggle('slow', slow)
  }, [spaced, slow])

  useEffect(() => {
    document.documentElement.classList.toggle('big', big)
  }, [big])

  return (
    <div onClick={onCart} className={`museum ${rooms[index].theme} ${contrast ? 'contrast' : ''}`}>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <nav className="topbar" aria-label="Salles et accessibilité">
        <strong>Musée 2046, salle du Sport</strong>
        <div className="tabs">
          {rooms.map((r, i) => (
            <button key={r.nav} aria-pressed={i === index} onClick={() => openRoom(i)}>{r.nav}</button>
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
      {!simple && (
        <div className="profile" role="group" aria-label="Ton niveau">
          <span>Adapter la page à mon niveau :</span>
          {['Débutant', 'Expert'].map((l) => (
            <button key={l} className="ghost" aria-pressed={l === level} onClick={() => { setLevel(l); if (l === 'Expert') setTriedExpert(true) }}>{l}</button>
          ))}
        </div>
      )}
      <Exhibit key={index} room={rooms[index]} simple={simple} level={level} />

      {!simple && (
        <div className="room">
          <TimeMachine key={index} theme={rooms[index].theme} />
          <Passport stamps={[
            ['Salle chaussettes', visited.includes(0)],
            ['Salle vélo', visited.includes(1)],
            ['Regard d’expert', triedExpert],
            ['Premier panier', added],
          ]} />
        </div>
      )}

      <footer>Prototype étudiant, Nuit de l’Info 2026. Site non officiel de Decathlon.</footer>

      <div role="status">
        {toast && (
          <div className="toast">
            <span className="confetti" aria-hidden="true">🎉</span>
            Ajouté au panier (démo)
            <button className="size" onClick={() => setToast(false)}>Fermer</button>
          </div>
        )}
      </div>
    </div>
  )
}