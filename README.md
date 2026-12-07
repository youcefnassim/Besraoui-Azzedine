# Portfolio Officiel — BASRAOUI AZZEDINE

Site portfolio officiel en français, conçu dans une esthétique **Dark Luxury** pour **BASRAOUI AZZEDINE**, chanteur de Raï traditionnel originaire de Maghnia (wilaya de Tlemcen).

## Structure du Projet

- `index.html` — Structure HTML5 sémantique en français (`lang="fr"`), métadonnées SEO/Open Graph, JSON-LD et modales
- `config/artist.config.js` — Configuration centralisée (identité, biographie, discographie, vidéos, galerie, événements et booking)
- `styles/tokens.css` — Palette noire et dorée (`#080808`, `#111111`, `#181818`, `#C5A15B`, `#E0C58A`, `#F5F0E7`, `#A5A5A5`, `#292929`) et variables typographiques
- `styles/base.css` — Réinitialisation CSS, accessibilité, animations subtiles (`prefers-reduced-motion`) et composants de base
- `styles/sections.css` — Styles de toutes les sections, lecteur vidéo portrait/paysage, visionneuse lightbox et responsive (320px–1440px+)
- `scripts/utils.js` — Extraction des IDs/miniatures YouTube, générateur de liens WhatsApp/e-mail, échappement HTML et icônes SVG
- `scripts/render.js` — Génération dynamique du contenu à partir de `ARTIST_CONFIG`
- `scripts/main.js` — Navigation sticky, menu mobile, lecteur vidéo unifié (YouTube + MP4 local), visionneuse galerie et formulaire de réservation
- `assets/videos/` — Vidéos vocales MP4 intégrées (`performance-01.mp4`, `performance-02.mp4`) et leurs vignettes JPEG
- `assets/placeholders/` — Visuels d'attente noirs et dorés tant que les photographies officielles ne sont pas fournies

## Mise à Jour du Contenu

Modifiez uniquement `config/artist.config.js` :

1. **Photographies officielles** : placez vos images dans `assets/images/`, mettez à jour `hero.image`, `about.portrait` et `gallery.items`, puis passez `isPlaceholder` / `isPlaceholderPortrait` à `false`.
2. **Discographie** : renseignez vos titres, dates de sortie, pochettes et liens YouTube / Spotify / SoundCloud dans `music.items`.
3. **Contact Booking** : renseignez `contact.whatsappNumber` (indicatif international sans `+`, ex. `213550000000`) et `contact.email`.
4. **Événements** : ajoutez les concerts confirmés dans `events.items`.
5. **Nom de domaine** : remplacez `https://your-artist-domain.example` dans `robots.txt`, `sitemap.xml` et `config/artist.config.js`.

## Aperçu Local & Déploiement Gratuit

- **Aperçu local** (avec support du streaming vidéo `Range 206`) : `npx serve .`
- **Netlify** : `netlify.toml` est déjà configuré (`publish = "."`).
- **Vercel** : `vercel.json` est déjà configuré avec en-têtes de sécurité et de cache.
