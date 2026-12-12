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
    category: "North African music, Tarab, operatic music · Maghnia, Tlemcen",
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
      label: "DÉCOUVRIR SES VIDÉOS",
      href: "#videos",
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
    portrait: "./assets/image/img%20profile.jpg",
    portraitAlt: "Portrait officiel de BASRAOUI AZZEDINE",
    isPlaceholderPortrait: false,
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
        label: "Style Musical",
        value: "North African music, Tarab, operatic music",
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
    ],
    cv: {
      viewLabel: "Consulter le CV (PDF)",
      downloadLabel: "Télécharger le CV",
      url: "./assets/image/azzo.pdf",
      fileName: "CV-BASRAOUI-AZZEDINE.pdf",
    },
  },

  videos: {
    label: "VIDÉOS OFFICIELLES",
    title: "VOIR & ÉCOUTER",
    intro:
      "Passages télévisés sur YouTube et vidéo live partagée sur Facebook.",
    channelUrl: "https://youtube.com/@izzedin_basraoui?si=bAeMDudlnuMAKOnJ",
    channelCtaLabel: "Chaîne YouTube Officielle",
    items: [
      {
        id: "video-01",
        platform: "youtube",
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
        platform: "youtube",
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
      {
        id: "video-03",
        platform: "facebook",
        tag: "VIDÉO FACEBOOK",
        url: "https://www.facebook.com/share/v/1E9YDoReLR/?mibextid=wwXIfr",
        embedUrl:
          "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FTv6.chababia%2Fvideos%2F662470930182598%2F&show_text=false",
        title: "الشبابية Morning — القناة الشبابية",
        dir: "rtl",
        lang: "ar",
        channelNote: "Facebook · TV6 Chababia (القناة الشبابية)",
        thumbnailOverride: "./assets/placeholders/live-stage-1.svg",
      },
    ],
  },

  audio: {
    label: "ÉCOUTE AUDIO",
    title: "AUDIO",
    intro:
      "Extraits audio et interprétations vocales de BASRAOUI AZZEDINE. Lancez l'écoute directement ci-dessous.",
    items: [
      {
        id: "audio-01",
        tag: "AUDIO 01 · MP3",
        title: "Interprétation Raï — Audio Studio",
        subtitle: "Format MP3 · Écoute directe",
        src: "./assets/image/AUDIO1.mp3",
        mime: "audio/mpeg",
      },
      {
        id: "audio-02",
        tag: "AUDIO 02 · WAV",
        title: "Fadl Cover — Interprétation Vocale",
        subtitle: "Format WAV haute fidélité · 5 min 07 s",
        src: "./assets/image/azzedddin%20Fadl%20cover_3.wav",
        mime: "audio/wav",
      },
    ],
  },

  livePerformances: {
    label: "SUR SCÈNE & SESSIONS",
    title: "MOMENTS LIVE & INTERPRÉTATIONS",
    intro:
      "Interprétations vocales filmées de BASRAOUI AZZEDINE et extrait live partagé sur Facebook.",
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
      {
        id: "session-03",
        tag: "INTERPRÉTATION 03",
        title: "Dernière Danse — Interprétation Vocale",
        description:
          "Interprétation vocale filmée en format vertical.",
        src: "./assets/image/video2.mp4",
        poster: "./assets/videos/video2-poster.jpg",
        orientation: "portrait",
      },
    ],
    facebookArchiveTitle: "Archive Facebook Live",
    items: [
      {
        id: "live-02",
        tag: "PERFORMANCE FACEBOOK",
        title: "Passage TV — القناة الشبابية (TV6 Chababia)",
        description:
          "Vidéo diffusée sur la chaîne TV6 Chababia (القناة الشبابية). Lancez directement la lecture ci-dessus ou ouvrez la publication sur Facebook.",
        facebookUrl:
          "https://www.facebook.com/share/v/1A5cy65T91/?mibextid=wwXIfr",
        embedUrl:
          "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FTv6.chababia%2Fvideos%2F968809768114219%2F&show_text=false",
        thumbnail: "./assets/placeholders/live-stage-2.svg",
        thumbnailAlt:
          "Vidéo officielle sur القناة الشبابية (TV6 Chababia)",
        isPlaceholder: false,
      },
    ],
  },

  gallery: {
    label: "PHOTOGRAPHIE",
    title: "DANS LES COULISSES",
    intro:
      "Moments sur scène, distinctions et passages télévisés de BASRAOUI AZZEDINE. Cliquez sur une photographie pour l'ouvrir en plein écran.",
    instagramReference: {
      label: "PUBLICATION INSTAGRAM FOURNIE",
      title: "Publication officielle sur Instagram",
      description:
        "Consultez également la publication Instagram officielle de l'artiste directement sur la plateforme.",
      url: "https://www.instagram.com/p/DciuAYsDPd5/?fqnt=cHZ1Y2M2MGlidXBt",
    },
    items: [
      {
        id: "gal-01",
        category: "Live sur Scène · Alger",
        title: "Festival National des Jeunes Talents",
        caption:
          "BASRAOUI AZZEDINE en prestation live avec orchestre lors du Festival National des Jeunes Talents dans les Arts du Chant (Alger).",
        src: "./assets/image/img22.jpg",
        alt: "BASRAOUI AZZEDINE chantant sur scène avec orchestre au Festival National des Jeunes Talents à Alger",
        isPlaceholder: false,
      },
      {
        id: "gal-02",
        category: "Wilaya d'Alger · 25 Juin 2025",
        title: "Publication Officielle — Wilaya d'Alger",
        caption:
          "Mise en avant de la prestation live de BASRAOUI AZZEDINE par la page officielle de la Wilaya d'Alger (25 juin 2025).",
        src: "./assets/image/img21.jpg",
        alt: "Publication de la Wilaya d'Alger du 25 juin 2025 montrant BASRAOUI AZZEDINE sur scène",
        isPlaceholder: false,
      },
      {
        id: "gal-03",
        category: "Sur Scène",
        title: "Remise de Distinction",
        caption:
          "BASRAOUI AZZEDINE recevant sa distinction sur scène lors de la cérémonie.",
        src: "./assets/image/img1.jpg",
        alt: "BASRAOUI AZZEDINE recevant un trophée sur scène",
        isPlaceholder: false,
      },
      {
        id: "gal-04",
        category: "Couverture TV · El Anis TV",
        title: "Cérémonie & Distinction — Université de Tlemcen",
        caption:
          "Passage télévisé sur la chaîne El Anis TV — 2e place remportée pour l'Université de Tlemcen.",
        src: "./assets/image/img2.jpg",
        alt: "Couverture El Anis TV montrant BASRAOUI AZZEDINE avec son trophée",
        isPlaceholder: false,
      },
      {
        id: "gal-05",
        category: "Interview TV · El Anis TV",
        title: "Entretien Télévisé",
        caption:
          "Interview de BASRAOUI AZZEDINE au micro de la chaîne El Anis TV.",
        src: "./assets/image/img3.jpg",
        alt: "Interview télévisée de BASRAOUI AZZEDINE sur El Anis TV",
        isPlaceholder: false,
      },
      {
        id: "gal-06",
        category: "Événement Culturel",
        title: "Photo Officielle sur Scène",
        caption:
          "BASRAOUI AZZEDINE entouré des participants et lauréats sur scène avec diplôme et trophée.",
        src: "./assets/image/img4.jpg",
        alt: "Photo de groupe officielle sur scène avec BASRAOUI AZZEDINE",
        isPlaceholder: false,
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
        "Actualité publiée sur la page Facebook officielle. Cliquez sur cette carte pour consulter directement la publication d'origine.",
      facebookUrl:
        "https://www.facebook.com/share/p/1M76DxRqdY/?mibextid=wwXIfr",
      backgroundImage: "./assets/image/img1.jpg",
      image: null,
      imageAlt: "Photographie de scène de BASRAOUI AZZEDINE en arrière-plan de l'annonce",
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
    // Chiffres internationaux sans '+' ni espaces (ex. "213554177358").
    whatsappNumber: "213554177358",
    whatsappDisplay: "+213 554 177 358",
    whatsappDisplayPlaceholder: "[NUMÉRO WHATSAPP À RENSEIGNER]",
    whatsappDefaultMessage:
      "Bonjour, je souhaite obtenir des informations concernant la réservation de BASRAOUI AZZEDINE pour un événement.",
    // E-mail officiel du management.
    email: "izzeddinbasraoui@gmail.com",
    emailDisplayPlaceholder: "[E-MAIL PROFESSIONNEL À RENSEIGNER]",
    socials: [
      {
        id: "youtube",
        name: "YouTube",
        handleLabel: "@izzedin_basraoui",
        url: "https://youtube.com/@izzedin_basraoui?si=bAeMDudlnuMAKOnJ",
        available: true,
      },
      {
        id: "tiktok",
        name: "TikTok",
        handleLabel: "@yuzeee25",
        url: "https://tiktok.com/@yuzeee25?_r=1&_t=ZS-9C2IkrJ7GGy",
        available: true,
      },
    ],
  },
};
