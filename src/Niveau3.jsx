// Mode « lecture épurée » : une seule colonne, l'essentiel, sans distraction
export function SimpleView({ data, model, sku, setSize, onListen }) {
  return (
    <main id="contenu" className="simple" tabIndex={-1}>
      <h1>{data.webLabel}</h1>
      <img src={model.medias.images.product[0].url} alt={`${data.webLabel}, ${model.colors[0].colorLabel}`} />
      <p className="big-number">{sku.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</p>

      <h2>À retenir</h2>
      <ul>
        {data.productBenefits.slice(0, 3).map((b) => (
          <li key={b.productBenefitId}>{b.productBenefitValue}</li>
        ))}
      </ul>

      <h2>Ta taille</h2>
      <div className="row">
        {model.skus.map((s) => (
          <button key={s.skuId} className="size" aria-pressed={s === sku} disabled={!s.availableOnline} onClick={() => setSize(s)}>
            {s.size}
          </button>
        ))}
      </div>

      <button className="cta" disabled={!sku.availableOnline}>
        {sku.availableOnline ? 'Ajouter au panier' : 'Indisponible'}
      </button>
      <button className="size" onClick={onListen}>🔊 Écouter</button>
      <button className="size" onClick={() => window.speechSynthesis.cancel()}>⏹ Arrêter</button>
    </main>
  )
}