/**
 * ============================================================================
 * PORTFOLIO OFFICIEL DE L'ARTISTE — CONFIGURATION CENTRALISÉE
 * ============================================================================
 * Modifiez ce fichier unique pour mettre à jour l'identité, les photos,
 * les vidéos, les sorties musicales, les événements et les coordonnées
 * de réservation sans modifier le HTML ni le CSS.
 * ============================================================================
 */

window.ARTIST_CONFIG = {
  meta: {
    siteUrl: "https://your-artist-domain.example",
    titleTemplate: "{artistName} | Chanteur de Raï Traditionnel — Site Officiel",
    description:
      "Découvrez le site officiel de {artistName}, chanteur algérien de Raï traditionnel originaire de Maghnia (Tlemcen). Musique, vidéos officielles, performances live, galerie photo et booking.",
    locale: "fr_DZ",
  },

  artist: {
    stageName: "BASRAOUI AZZEDINE",
    category: "Chanteur de Raï Traditionnel · Maghnia, Tlemcen",
    tagline: "L'ÂME DU RAÏ TRADITIONNEL",
    subtitle: "Une voix, un héritage, une passion : le Raï.",
    heroLabel: "SITE OFFICIEL DE L'ARTISTE",
    footerSlogan: "Une voix, un héritage, une passion : le Raï.",
    copyrightYear: 2026,
  },

  hero: {
    // Remplacer par le portrait ou la photo de scène officielle (ex. "./assets/images/hero.jpg")
    image: "./assets/placeholders/hero-backdrop.svg",
    imageAlt:
      "Arrière-plan de scène sombre et doré en attente de la photographie officielle de BASRAOUI AZZEDINE",
    isPlaceholder: true,
    placeholderBadge: "Photo à venir",
    primaryCta: {
      label: "DÉCOUVRIR SA MUSIQUE",
      href: "#music",
    },
    secondaryCta: {
      label: "RÉSERVER L'ARTISTE",
      href: "#contact",
    },
  },

  about: {
    label: "BIOGRAPHIE",
    title: "À PROPOS DE L'ARTISTE",
    // Remplacer par le portrait vertical officiel (ex. "./assets/images/portrait.jpg")
    portrait: "./assets/placeholders/artist-portrait.svg",
    portraitAlt:
      "Emplacement temporaire en attente du portrait officiel de BASRAOUI AZZEDINE",
    isPlaceholderPortrait: true,
    portraitBadge: "Portrait à venir",
    lead: "L'âme du Raï traditionnel",
    lang: "fr",
    paragraphs: [
      "Originaire de Maghnia, dans la wilaya de Tlemcen, BASRAOUI AZZEDINE est un artiste chanteur passionné par le Raï traditionnel, un genre musical profondément ancré dans le patrimoine culturel algérien.",
      "Attaché à l'authenticité et à la richesse de cette musique, il inscrit son identité artistique dans la continuité d'un héritage musical qui traverse les générations.",
      "À travers sa voix et son interprétation, il célèbre les mélodies, les rythmes et les émotions qui font la particularité du Raï. Son univers musical met à l'honneur les traditions, les sentiments et l'expression artistique qui caractérisent cette musique emblématique de l'Ouest algérien.",
      "Fier de ses origines et de son identité musicale, BASRAOUI AZZEDINE souhaite faire vivre et partager la beauté du Raï traditionnel auprès d'un public toujours plus large.",
    ],
    signature: "BASRAOUI AZZEDINE — Une voix, un héritage, une passion : le Raï.",
    milestones: [
      {
        label: "Genre Musical",
        value: "Raï traditionnel · Patrimoine algérien",
        isPlaceholder: false,
      },
      {
        label: "Origines",
        value: "Maghnia, Wilaya de Tlemcen (Ouest algérien)",
        isPlaceholder: false,
      },
      {
        label: "Identité Artistique",
        value: "Authenticité, émotion & héritage musical",
        isPlaceholder: false,
      },
      {
        label: "Parcours & Scènes",
        value: "[Jalons de carrière à compléter]",
        isPlaceholder: true,
      },
    ],
  },

  music: {
    label: "DISCOGRAPHIE",
    title: "MUSIQUE & SORTIES",
    intro:
      "Espace dédié aux singles, EPs et albums officiels. Les titres, dates de sortie, pochettes et liens d'écoute sont entièrement personnalisables depuis artist.config.js.",
    items: [
      {
        id: "release-01",
        type: "Single",
        title: "[TITRE DU SINGLE À VENIR]",
        releaseDate: "Date de sortie à confirmer",
        cover: "./assets/placeholders/release-single.svg",
        coverAlt: "Emplacement temporaire de pochette pour le prochain single",
        isPlaceholder: true,
        links: {
          youtube: null,
          spotify: null,
          soundcloud: null,
        },
      },
      {
        id: "release-02",
        type: "EP",
        title: "[TITRE DE L'EP À VENIR]",
        releaseDate: "Date de sortie à confirmer",
        cover: "./assets/placeholders/release-ep.svg",
        coverAlt: "Emplacement temporaire de pochette pour le prochain EP",
        isPlaceholder: true,
        links: {
          youtube: null,
          spotify: null,
          soundcloud: null,
        },
      },
      {
        id: "release-03",
        type: "Album",
        title: "[TITRE DE L'ALBUM À VENIR]",
        releaseDate: "Date de sortie à confirmer",
        cover: "./assets/placeholders/release-album.svg",
        coverAlt: "Emplacement temporaire de pochette pour le prochain album",
        isPlaceholder: true,
        links: {
          youtube: null,
          spotify: null,
          soundcloud: null,
        },
      },
    ],
  },

  videos: {
    label: "VIDÉOS OFFICIELLES",
    title: "VOIR & ÉCOUTER",
    intro:
      "Passages télévisés et vidéos YouTube officielles. Les miniatures sont générées directement à partir des identifiants YouTube avec lecture intégrée et lien direct.",
    items: [
      {
        id: "video-01",
        tag: "PASSAGE YOUTUBE 01",
        url: "https://youtu.be/BR_jsmWQwc8?si=fkhr7oWImkQSpYwQ",
        // Titre officiel vérifié via YouTube oEmbed (Chaîne : A Z Z O)
        title:
          "لقائي مع الاعلاميين عادل وزهيدة والفنانة نرجس عبد الدايم  عبر قناة Samira TV",
        dir: "rtl",
        lang: "ar",
        channelNote: "YouTube · Titre officiel vérifié (Chaîne A Z Z O)",
        thumbnailOverride: "https://i.ytimg.com/vi/BR_jsmWQwc8/sddefault.jpg",
      },
      {
        id: "video-02",
        tag: "PASSAGE YOUTUBE 02",
        url: "https://youtu.be/C4VJxpJvY48?si=7fwsZvMv7yz_gEnl",
        // Titre officiel vérifié via YouTube oEmbed (Chaîne : A Z Z O)
        title:
          "رسالتي للمواهب الشابة في أول ضهور تلفزيوني عبر قناة canar TV live",
        dir: "rtl",
        lang: "ar",
        channelNote: "YouTube · Titre officiel vérifié (Chaîne A Z Z O)",
        thumbnailOverride: "https://i.ytimg.com/vi/C4VJxpJvY48/hqdefault.jpg",
      },
    ],
  },

  livePerformances: {
    label: "SUR SCÈNE & SESSIONS",
    title: "MOMENTS LIVE & INTERPRÉTATIONS",
    intro:
      "Interprétations vocales filmées de BASRAOUI AZZEDINE et extraits de performances live partagés sur Facebook.",
    localSessionsTitle: "Interprétations Vocales",
    localVideos: [
      {
        id: "session-01",
        tag: "INTERPRÉTATION 01",
        title: "Session Acoustique — Chant & Piano",
        description:
          "Interprétation vocale filmée en noir et blanc avec accompagnement au piano.",
        src: "./assets/videos/performance-01.mp4",
        poster: "./assets/videos/performance-01-poster.jpg",
        orientation: "portrait",
      },
      {
        id: "session-02",
        tag: "INTERPRÉTATION 02",
        title: "Psychotherapy Session — Chant Live",
        description:
          "Interprétation vocale acoustique monochrome issue des archives vidéo de l'artiste.",
        src: "./assets/videos/performance-02.mp4",
        poster: "./assets/videos/performance-02-poster.jpg",
        orientation: "portrait",
      },
    ],
    facebookArchiveTitle: "Archives Facebook Live",
    items: [
      {
        id: "live-01",
        tag: "PERFORMANCE FACEBOOK 01",
        title: "Extrait Live — Vidéo Facebook",
        description:
          "Publication vidéo Facebook fournie par l'artiste. Le lien s'ouvre directement sur la publication originale.",
        facebookUrl:
          "https://www.facebook.com/share/v/1E9YDoReLR/?mibextid=wwXIfr",
        embedUrl: null,
        thumbnail: "./assets/placeholders/live-stage-1.svg",
        thumbnailAlt:
          "Emplacement visuel de scène pour l'extrait live Facebook 01",
        isPlaceholder: true,
      },
      {
        id: "live-02",
        tag: "PERFORMANCE FACEBOOK 02",
        title: "Extrait Live — Vidéo Facebook",
        description:
          "Publication vidéo Facebook fournie par l'artiste. Le lien s'ouvre directement sur la publication originale.",
        facebookUrl:
          "https://www.facebook.com/share/v/1A5cy65T91/?mibextid=wwXIfr",
        embedUrl: null,
        thumbnail: "./assets/placeholders/live-stage-2.svg",
        thumbnailAlt:
          "Emplacement visuel de scène pour l'extrait live Facebook 02",
        isPlaceholder: true,
      },
    ],
  },

  gallery: {
    label: "PHOTOGRAPHIE",
    title: "DANS LES COULISSES",
    intro:
      "Galerie photographique éditoriale prête à accueillir les clichés officiels de l'artiste. Cliquez sur un cadre pour l'ouvrir dans la visionneuse.",
    instagramReference: {
      label: "PUBLICATION INSTAGRAM FOURNIE",
      title: "Publication officielle sur Instagram",
      description:
        "Consultez la publication Instagram référencée directement sur la plateforme. Les cadres ci-dessous accueilleront vos photographies haute résolution.",
      url: "https://www.instagram.com/p/DciuAYsDPd5/?fqnt=cHZ1Y2M2MGlidXBt",
    },
    items: [
      {
        id: "gal-01",
        category: "Photographie de Concert",
        title: "Scène & Ambiance Live",
        caption:
          "Cadre réservé aux photographies de concert. Remplacez le chemin d'image dans artist.config.js.",
        src: "./assets/placeholders/gallery-concert.svg",
        alt: "Emplacement galerie pour photographie de concert",
        isPlaceholder: true,
      },
      {
        id: "gal-02",
        category: "Photographie de Studio",
        title: "Session d'Enregistrement",
        caption:
          "Cadre réservé aux photographies en studio d'enregistrement. Remplacez le chemin d'image dans artist.config.js.",
        src: "./assets/placeholders/gallery-studio.svg",
        alt: "Emplacement galerie pour photographie de studio",
        isPlaceholder: true,
      },
      {
        id: "gal-03",
        category: "Portraits Officiels",
        title: "Portrait Éditorial",
        caption:
          "Cadre réservé aux portraits officiels de presse. Remplacez le chemin d'image dans artist.config.js.",
        src: "./assets/placeholders/gallery-portrait.svg",
        alt: "Emplacement galerie pour portrait officiel de l'artiste",
        isPlaceholder: true,
      },
      {
        id: "gal-04",
        category: "Coulisses & Répétitions",
        title: "En Coulisses",
        caption:
          "Cadre réservé aux moments en coulisses et répétitions. Remplacez le chemin d'image dans artist.config.js.",
        src: "./assets/placeholders/gallery-bts.svg",
        alt: "Emplacement galerie pour photographies des coulisses",
        isPlaceholder: true,
      },
    ],
  },

  announcements: {
    label: "ACTUALITÉS",
    title: "DERNIÈRE ANNONCE",
    featured: {
      badge: "PUBLICATION FACEBOOK OFFICIELLE",
      title: "Annonce officielle de l'artiste",
      date: null,
      summary:
        "Actualité publiée sur la page Facebook officielle. Ouvrez directement la publication d'origine ci-dessous pour consulter son contenu complet.",
      facebookUrl:
        "https://www.facebook.com/share/p/1M76DxRqdY/?mibextid=wwXIfr",
      image: null,
      imageAlt: "Visuel promotionnel de l'annonce",
    },
  },

  events: {
    label: "AGENDA DES CONCERTS",
    title: "PROCHAINS ÉVÉNEMENTS",
    emptyMessage:
      "De nouvelles représentations seront bientôt annoncées. Restez connectés.",
    // Ajoutez vos dates confirmées ici :
    // { name: "...", date: "...", location: "...", poster: "...", ticketUrl: "..." }
    items: [],
  },

  contact: {
    label: "BOOKING & MANAGEMENT",
    title: "RÉSERVER L'ARTISTE",
    intro:
      "Pour vos concerts, festivals, soirées privées, galas, passages télévisés et collaborations artistiques, préparez votre demande ou contactez le management.",
    // Chiffres internationaux sans '+' ni espaces (ex. "213550000000"). Laisser vide tant que non confirmé.
    whatsappNumber: "",
    whatsappDisplayPlaceholder: "[NUMÉRO WHATSAPP À RENSEIGNER]",
    whatsappDefaultMessage:
      "Bonjour, je souhaite obtenir des informations concernant la réservation de BASRAOUI AZZEDINE pour un événement.",
    // E-mail officiel du management (ex. "booking@domaine.com"). Laisser vide tant que non confirmé.
    email: "",
    emailDisplayPlaceholder: "[E-MAIL PROFESSIONNEL À RENSEIGNER]",
    socials: [
      {
        id: "instagram",
        name: "Instagram",
        handleLabel: "Publication fournie",
        url: "https://www.instagram.com/p/DciuAYsDPd5/?fqnt=cHZ1Y2M2MGlidXBt",
        available: true,
      },
      {
        id: "facebook",
        name: "Facebook",
        handleLabel: "Publication fournie",
        url: "https://www.facebook.com/share/p/1M76DxRqdY/?mibextid=wwXIfr",
        available: true,
      },
      {
        id: "youtube",
        name: "YouTube",
        handleLabel: "Chaîne officielle (A Z Z O)",
        url: "https://www.youtube.com/@izzedin_basraoui",
        available: true,
      },
      {
        id: "tiktok",
        name: "TikTok",
        handleLabel: "Non fourni",
        url: null,
        available: false,
      },
    ],
  },
};
