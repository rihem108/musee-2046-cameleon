# Musée 2046, salle du Sport

**Description Produit Caméléon** : défi Decathlon Digital, Nuit de l'Info 2026.

- **Équipe :** [nom de l'équipe]
- **Membres :** [prénoms]
- **Démo en ligne :** [lien]

> Prototype étudiant. Ce site n'est pas un site officiel de Decathlon.

## Le concept

Le sujet national propose de créer un « musée des réussites de l'Humanité », vu depuis 2046. Notre page est la salle du Sport de ce musée : chaque produit y est exposé, et la fiche change selon le produit et le visiteur.

## Les niveaux du défi

### Niveau 1 : interface à géométrie variable

| Chaussettes | Vélo gravel |
|---|---|
| Achat rapide, tout dans une carte | Page longue et immersive |
| Couleur, taille, lot de 3, 6 ou 9 paires | Tableau des tailles et dimensions |
| Résistance et matière | Composants, atelier, garantie, entretien |

### Niveau 2 : UX et écosystème sportif

- Guide des tailles (pointure ou hauteur)
- Accessoires suggérés selon le produit
- Seconde vie : entretien, réparation, impact carbone des chaussettes
- Conseil de pression des pneus selon le terrain
- Machine à voyager dans le temps (2007 à 2046)
- Passeport du musée avec quatre tampons

### Niveau 3 : accessibilité

- Lecture épurée, grand texte, texte aéré, mode contraste
- Lecture audio en français, avec une voix lente en option
- Lien « Aller au contenu », boutons natifs, textes alternatifs
- Animations des années et du panier désactivées si le système demande moins de mouvement

### Niveau 4 : personnalisation contextuelle

Un choix **Débutant / Expert** change le vocabulaire, le niveau de détail et l'ordre des sections. Une priorité (confort, performance, durabilité) trie les avis d'exemple.

C'est un **moteur à règles**, pas un modèle de langage. Les textes sont écrits à l'avance.

## Ce qui est simulé ou imaginé

- Les avis affichés sont des **exemples fictifs** : les données ne contiennent que la note et le nombre d'avis.
- Les créneaux d'atelier, la livraison, le retrait et le panier sont des démonstrations.
- Les accessoires des chaussettes, la pression choisie par terrain et l'idée de reprise sont nos propositions.
- Les récits de 2035 et 2046 sont imaginaires.

## Limites connues

- Le tableau ne donne pas de géométrie de cadre (stack, reach) ni les dimensions de la taille XXL.
- Certaines valeurs techniques du vélo sont recopiées à la main dans le code.
- Aucun audit d'accessibilité complet n'a été réalisé.

## Lancer le projet

Il faut [Node.js](https://nodejs.org) (version LTS).

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173/. Pour la version de production : `npm run build` (dossier `dist`).

## Technique

React et Vite, sans serveur ni clé d'API.

| Fichier | Rôle |
|---|---|
| `src/App.jsx` | salles, réglages, profil, panier |
| `src/Fiches.jsx` | les deux mises en page produit |
| `src/Niveau1.jsx` | lots, résistance, fiche technique du vélo |
| `src/Niveau2.jsx` | tailles, accessoires, terrain, seconde vie |
| `src/Niveau3.jsx` | lecture épurée |
| `src/Niveau4.jsx` | personnalisation |
| `src/Musee.jsx` | voyage dans le temps et passeport |
| `src/data/` | données produit |

Les données viennent du [dépôt de départ du défi](https://github.com/Weamix/nuit_info_2026_decathlon_smart_description).