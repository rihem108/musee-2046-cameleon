import { LotPicker, Resistance, BikeLab } from './Niveau1.jsx'
import { SizeGuide, Accessories, Terrain, SecondLife } from './Niveau2.jsx'
import { Advisor } from './Niveau4.jsx'

const euros = (n) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })

function Colors({ data, model, onModel }) {
  return (
    <>
      <h3>Couleur : {model.colors[0].colorLabel}</h3>
      <div className="row">
        {data.models.map((m) => (
          <button key={m.modelId} className="swatch" aria-label={m.colors[0].colorLabel} aria-pressed={m === model} onClick={() => onModel(m)}>
            <img src={m.medias.images.product[0].url} alt="" />
          </button>
        ))}
      </div>
    </>
  )
}

function Sizes({ model, sku, setSize }) {
  return (
    <>
      <h3>Taille</h3>
      <div className="row">
        {model.skus.map((s) => (
          <button key={s.skuId} className="size" aria-pressed={s === sku} disabled={!s.availableOnline} onClick={() => setSize(s)}>{s.size}</button>
        ))}
      </div>
    </>
  )
}

function Story({ room, onListen }) {
  return (
    <header className="story">
      <h2>{room.title}</h2>
      <p>{room.story}</p>
      <button className="ghost" onClick={onListen}>🔊 Écouter</button>
      <button className="ghost" onClick={() => window.speechSynthesis.cancel()}>⏹ Arrêter</button>
    </header>
  )
}

// Chaussettes : achat rapide, tout sur un écran
export function SockPage({ room, model, sku, setSize, onModel, lots, setLots, onListen, level }) {
  const { data } = room
  const color = model.colors[0].colorLabel
  const expert = level === 'Expert'
  const sections = {
    resistance: <Resistance data={data} model={model} expert={expert} />,
    story: <Story room={room} onListen={onListen} />,
    size: <SizeGuide bike={false} skus={model.skus} onPick={setSize} />,
    advisor: <Advisor data={data} model={model} bike={false} level={level} />,
    accessories: <Accessories bike={false} />,
    life: <SecondLife data={data} bike={false} />,
  }
  return (
    <main id="contenu" className="room sock-page" tabIndex={-1}>
      <section className="quick">
        <img className="quick-photo" src={model.medias.images.product[0].url} alt={`${data.webLabel}, ${color}`} />
        <div>
          <h1>{data.webLabel}</h1>
          <p>★ {data.reviews.notation} sur 5, {data.reviews.count} avis</p>
          <p className="price">{euros(sku.price)}</p>
          <p>{expert ? model.composition : room.pitch}</p>
          <Colors data={data} model={model} onModel={onModel} />
          <Sizes model={model} sku={sku} setSize={setSize} />
          <LotPicker sku={sku} lots={lots} setLots={setLots} />
          <button className="cta" disabled={!sku.availableOnline}>{sku.availableOnline ? room.cta : 'Indisponible'}</button>
        </div>
      </section>

      {(expert
        ? ['resistance', 'advisor', 'life', 'size', 'accessories', 'story']
        : ['size', 'resistance', 'advisor', 'accessories', 'story', 'life']
      ).map((id) => <div key={id}>{sections[id]}</div>)}
    </main>
  )
}

// Vélo : page longue et immersive, la technique d'abord
export function BikePage({ room, model, sku, setSize, onModel, onListen, level }) {
  const { data } = room
  const images = model.medias.images.product
  const expert = level === 'Expert'
  const links = { geometrie: expert ? 'Fiche technique' : 'Tailles et entretien', terrain: 'Sur le terrain', configurer: 'Choisir ma taille', pourtoi: expert ? 'Détails et avis' : 'En clair et avis' }
  const order = expert
    ? ['geometrie', 'pourtoi', 'terrain', 'configurer', 'life', 'accessories', 'story', 'photos']
    : ['pourtoi', 'configurer', 'story', 'photos', 'accessories', 'terrain', 'geometrie', 'life']
  const sections = {
    geometrie: <BikeLab data={data} size={sku.size} expert={expert} />,
    story: <Story room={room} onListen={onListen} />,
    photos: (
      <div className="strip" style={{ display: 'flex', alignItems: 'flex-start', gap: 12, overflowX: 'auto' }} tabIndex={0} role="group" aria-label="Photos du vélo">
        {images.slice(1).map((img, i) => <img key={img.url} src={img.url} alt={`Détail ${i + 1} du vélo`} width="260" height="260" style={{ flex: '0 0 260px', width: 260, height: 260, objectFit: 'contain' }} />)}
      </div>
    ),
    terrain: <Terrain />,
    pourtoi: <Advisor data={data} model={model} bike level={level} />,
    configurer: (
      <>
        <SizeGuide bike skus={model.skus} onPick={setSize} />
        <section className="panel">
          <h2>Mon vélo</h2>
          <Colors data={data} model={model} onModel={onModel} />
          <Sizes model={model} sku={sku} setSize={setSize} />
          <p className="price">{euros(sku.price)} {sku.previousPrice > sku.price && <s>{euros(sku.previousPrice)}</s>}</p>
          <button className="cta" disabled={!sku.availableOnline}>{sku.availableOnline ? room.cta : 'Indisponible'}</button>
        </section>
      </>
    ),
    accessories: <Accessories bike />,
    life: <SecondLife data={data} bike />,
  }
  return (
    <main id="contenu" className="room bike-page" tabIndex={-1}>
      <section className="hero">
        <p>{data.brandLabel}</p>
        <h1>{data.webLabel}</h1>
        <p className="lead">{expert ? 'Transmission SRAM Apex 1x12, freins à disque hydrauliques, pneus de 45 mm.' : 'Un vélo pour rouler sur la route comme sur les chemins.'}</p>
        <img src={images[0].url} alt={`${data.webLabel}, vue principale`} />
        {expert && <dl className="key-figures">
          <div><dt>Vitesses</dt><dd>12</dd></div>
          <div><dt>Pneus</dt><dd>45 mm</dd></div>
          <div><dt>Poids en M</dt><dd>10,88 kg</dd></div>
          <div><dt>Charge maximale</dt><dd>110 kg</dd></div>
        </dl>}
      </section>

      <nav className="anchors" aria-label="Sections du vélo">
        {order.filter((id) => links[id]).map((id) => <a key={id} href={`#${id}`}>{links[id]}</a>)}
        <strong>{euros(sku.price)}</strong>
      </nav>

      {order.map((id) => <div key={id} id={id}>{sections[id]}</div>)}
    </main>
  )
}