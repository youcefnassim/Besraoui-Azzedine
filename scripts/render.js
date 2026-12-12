/**
 * ============================================================================
 * MOTEUR DE RENDU DOM — CONSTRUCTION DE TOUTES LES SECTIONS DEPUIS ARTIST_CONFIG
 * ============================================================================
 */

window.AppRenderer = (function () {
  const U = window.AppUtils;

  function applyDocumentMetadata(config) {
    const artistName = config.artist.stageName || "BASRAOUI AZZEDINE";
    const pageTitle = config.meta.titleTemplate.replace("{artistName}", artistName);
    const pageDesc = config.meta.description.replace("{artistName}", artistName);

    document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", pageDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", pageTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", pageDesc);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", pageTitle);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", pageDesc);

    const jsonLdEl = document.getElementById("artist-jsonld");
    if (jsonLdEl) {
      const activeSocials = (config.contact.socials || [])
        .filter((s) => s.available && s.url)
        .map((s) => s.url);

      jsonLdEl.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MusicGroup",
        name: artistName,
        genre: config.artist.category,
        description: pageDesc,
        sameAs: activeSocials,
      });
    }
  }

  function applyTextBindings(config) {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const path = el.getAttribute("data-bind").split(".");
      let val = config;
      for (const key of path) {
        val = val && val[key] !== undefined ? val[key] : null;
      }
      if (typeof val === "string") {
        el.textContent = val;
      }
    });
  }

  function renderSocialIcons(socials) {
    return socials
      .filter((s) => s.available && s.url)
      .map(
        (s) => `
        <a
          class="social-icon-link"
          href="${U.escapeHtml(s.url)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${U.escapeHtml(s.name)} — ${U.escapeHtml(s.handleLabel)}"
          title="${U.escapeHtml(s.name)} (${U.escapeHtml(s.handleLabel)})"
        >
          ${U.getIcon(s.id)}
        </a>`
      )
      .join("");
  }

  function renderHero(config) {
    const heroImg = document.getElementById("hero-image");
    if (heroImg) {
      heroImg.src = config.hero.image;
      heroImg.alt = config.hero.imageAlt;
    }

    const primaryCta = document.getElementById("hero-primary-cta");
    if (primaryCta) {
      primaryCta.textContent = config.hero.primaryCta.label;
      primaryCta.href = config.hero.primaryCta.href;
    }

    const secondaryCta = document.getElementById("hero-secondary-cta");
    if (secondaryCta) {
      secondaryCta.textContent = config.hero.secondaryCta.label;
      secondaryCta.href = config.hero.secondaryCta.href;
    }

    const placeholderBadge = document.getElementById("hero-placeholder-badge");
    if (placeholderBadge) {
      placeholderBadge.hidden = !config.hero.isPlaceholder;
      if (config.hero.placeholderBadge) {
        placeholderBadge.textContent = config.hero.placeholderBadge;
      }
    }

    const socialMarkup = renderSocialIcons(config.contact.socials || []);
    const heroSocials = document.getElementById("hero-socials");
    const drawerSocials = document.getElementById("drawer-socials");
    if (heroSocials) heroSocials.innerHTML = `<div class="social-row">${socialMarkup}</div>`;
    if (drawerSocials) drawerSocials.innerHTML = socialMarkup;
  }

  function renderAbout(config) {
    const mount = document.getElementById("about-mount");
    if (!mount) return;
    const { about, artist } = config;

    const resolveBioText = (text) =>
      String(text || "").replace(/\{artistName\}/g, artist.stageName || "BASRAOUI AZZEDINE");

    const bioLangAttr = about.lang ? ` lang="${U.escapeHtml(about.lang)}"` : "";

    const paragraphsHtml = (about.paragraphs || [])
      .map((p) => `<p class="about-text"${bioLangAttr}>${U.escapeHtml(resolveBioText(p))}</p>`)
      .join("");

    const milestonesHtml = (about.milestones || [])
      .map(
        (m) => `
        <div class="milestone-card">
          <span class="milestone-card__label">${U.escapeHtml(m.label)}</span>
          <span class="milestone-card__value ${m.isPlaceholder ? "milestone-card__value--muted" : ""}">
            ${U.escapeHtml(m.value)}
          </span>
        </div>`
      )
      .join("");

    mount.innerHTML = `
      <div class="about-grid">
        <div class="about-portrait reveal">
          <div class="about-portrait__frame">
            <img
              src="${U.escapeHtml(about.portrait)}"
              alt="${U.escapeHtml(about.portraitAlt)}"
              loading="lazy"
            >
            ${
              about.isPlaceholderPortrait
                ? `<span class="placeholder-pill about-portrait__badge">${U.escapeHtml(about.portraitBadge || "Portrait à venir")}</span>`
                : ""
            }
          </div>
        </div>

        <div class="about-copy reveal">
          <div class="section-header" style="margin-bottom: 0.5rem;">
            <span class="section-eyebrow"${bioLangAttr}>${U.escapeHtml(about.label)}</span>
            <h2 class="section-title" id="about-heading">${U.escapeHtml(about.title)}</h2>
          </div>
          <div class="gold-divider" aria-hidden="true"></div>
          <h3 class="about-lead"${bioLangAttr}>${U.escapeHtml(resolveBioText(about.lead))}</h3>
          ${paragraphsHtml}
          ${
            about.signature
              ? `<p class="about-signature"${bioLangAttr}>${U.escapeHtml(resolveBioText(about.signature))}</p>`
              : ""
          }
          <div class="milestones-grid">
            ${milestonesHtml}
          </div>
          ${
            about.cv && about.cv.url
              ? `<div class="about-cv-actions">
                  <a
                    class="btn btn--gold"
                    href="${U.escapeHtml(about.cv.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ${U.getIcon("document")}
                    <span>${U.escapeHtml(about.cv.viewLabel || "Consulter le CV (PDF)")}</span>
                  </a>
                  <a
                    class="btn btn--outline"
                    href="${U.escapeHtml(about.cv.url)}"
                    download="${U.escapeHtml(about.cv.fileName || "CV.pdf")}"
                  >
                    ${U.getIcon("download")}
                    <span>${U.escapeHtml(about.cv.downloadLabel || "Télécharger le CV")}</span>
                  </a>
                </div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function renderVideos(config) {
    const mount = document.getElementById("videos-mount");
    if (!mount) return;
    const { videos } = config;

    const cardsHtml = (videos.items || [])
      .map((item) => {
        const isFacebook = item.platform === "facebook";
        const videoId = isFacebook ? null : U.extractYouTubeId(item.url);
        const thumbUrl = isFacebook
          ? item.thumbnailOverride || "./assets/placeholders/live-stage-1.svg"
          : U.getYouTubeThumbnail(videoId, item.thumbnailOverride);
        const embedUrl = isFacebook ? item.embedUrl || null : U.getYouTubeEmbedUrl(videoId);
        const titleText = item.title || "Vidéo officielle — Titre en attente de vérification";
        const dirAttr = item.dir ? `dir="${U.escapeHtml(item.dir)}"` : "";
        const langAttr = item.lang ? `lang="${U.escapeHtml(item.lang)}"` : "";

        const mediaBox =
          isFacebook && embedUrl
            ? `<div class="media-card__thumb media-card__thumb--embed">
                <iframe
                  src="${U.escapeHtml(embedUrl)}"
                  title="${U.escapeHtml(titleText)}"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
              </div>`
            : `<div class="media-card__thumb">
                <img
                  src="${U.escapeHtml(thumbUrl)}"
                  alt="Miniature ${U.escapeHtml(item.tag)}"
                  loading="lazy"
                >
                <div class="media-card__overlay">
                  ${
                    embedUrl
                      ? `<button
                          class="play-trigger"
                          type="button"
                          data-open-video
                          data-video-kind="embed"
                          data-embed-url="${U.escapeHtml(embedUrl)}"
                          data-external-url="${U.escapeHtml(item.url)}"
                          data-video-title="${U.escapeHtml(titleText)}"
                          data-video-tag="${U.escapeHtml(item.tag)}"
                          aria-label="Lire ${U.escapeHtml(item.tag)}"
                        >
                          ${U.getIcon("play")}
                        </button>`
                      : `<a
                          class="play-trigger"
                          href="${U.escapeHtml(item.url)}"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Regarder ${U.escapeHtml(item.tag)} sur Facebook"
                        >
                          ${U.getIcon("external")}
                        </a>`
                  }
                </div>
                <span class="media-card__tag">${U.escapeHtml(item.tag)}</span>
              </div>`;

        return `
          <article class="media-card reveal">
            ${mediaBox}

            <div class="media-card__body">
              ${
                isFacebook && embedUrl
                  ? `<span class="media-card__tag media-card__tag--inline">${U.escapeHtml(item.tag)}</span>`
                  : ""
              }
              <h3 class="media-card__title" ${dirAttr} ${langAttr}>${U.escapeHtml(titleText)}</h3>
              <p class="media-card__meta">${U.escapeHtml(item.channelNote || "Lien officiel")}</p>
              <div class="media-card__actions">
                ${
                  isFacebook
                    ? `<a
                        class="btn btn--gold"
                        href="${U.escapeHtml(item.url)}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ${U.getIcon("facebook")}
                        <span>Voir sur Facebook</span>
                        ${U.getIcon("external")}
                      </a>
                      ${
                        embedUrl
                          ? `<button
                              class="btn btn--outline"
                              type="button"
                              data-open-video
                              data-video-kind="embed"
                              data-embed-url="${U.escapeHtml(embedUrl)}"
                              data-external-url="${U.escapeHtml(item.url)}"
                              data-video-title="${U.escapeHtml(titleText)}"
                              data-video-tag="${U.escapeHtml(item.tag)}"
                            >
                              ${U.getIcon("play")}
                              <span>Agrandir</span>
                            </button>`
                          : ""
                      }`
                    : `<button
                        class="btn btn--gold"
                        type="button"
                        data-open-video
                        data-video-kind="embed"
                        data-embed-url="${U.escapeHtml(embedUrl || "")}"
                        data-external-url="${U.escapeHtml(item.url)}"
                        data-video-title="${U.escapeHtml(titleText)}"
                        data-video-tag="${U.escapeHtml(item.tag)}"
                      >
                        ${U.getIcon("play")}
                        <span>Regarder la vidéo</span>
                      </button>
                      <a
                        class="btn btn--outline"
                        href="${U.escapeHtml(item.url)}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Ouvrir sur YouTube</span>
                        ${U.getIcon("external")}
                      </a>`
                }
              </div>
            </div>
          </article>`;
      })
      .join("");

    mount.innerHTML = `
      <div class="section-toolbar reveal">
        <div class="section-header">
          <span class="section-eyebrow">${U.escapeHtml(videos.label)}</span>
          <h2 class="section-title" id="videos-heading">${U.escapeHtml(videos.title)}</h2>
          <p class="section-intro">${U.escapeHtml(videos.intro)}</p>
        </div>
        ${
          videos.channelUrl
            ? `<a
                class="btn btn--outline"
                href="${U.escapeHtml(videos.channelUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${U.getIcon("youtube")}
                <span>${U.escapeHtml(videos.channelCtaLabel || "Chaîne YouTube")}</span>
                ${U.getIcon("external")}
              </a>`
            : ""
        }
      </div>
      <div class="cards-grid-3">
        ${cardsHtml}
      </div>
    `;
  }

  function renderAudio(config) {
    const mount = document.getElementById("audio-mount");
    if (!mount || !config.audio) return;
    const { audio } = config;

    const cardsHtml = (audio.items || [])
      .map(
        (track) => `
        <article class="audio-card reveal">
          <div class="audio-card__head">
            <span class="audio-card__icon" aria-hidden="true">${U.getIcon("audio")}</span>
            <div class="audio-card__titles">
              <span class="audio-card__tag">${U.escapeHtml(track.tag)}</span>
              <h3 class="audio-card__title">${U.escapeHtml(track.title)}</h3>
              <p class="audio-card__sub">${U.escapeHtml(track.subtitle || "")}</p>
            </div>
          </div>
          <audio
            class="audio-player"
            controls
            preload="none"
            aria-label="${U.escapeHtml(track.title)}"
          >
            <source src="${U.escapeHtml(track.src)}" type="${U.escapeHtml(track.mime || "audio/mpeg")}">
            Votre navigateur ne prend pas en charge la lecture audio HTML5.
          </audio>
        </article>`
      )
      .join("");

    mount.innerHTML = `
      <div class="section-header reveal">
        <span class="section-eyebrow">${U.escapeHtml(audio.label)}</span>
        <h2 class="section-title" id="audio-heading">${U.escapeHtml(audio.title)}</h2>
        <p class="section-intro">${U.escapeHtml(audio.intro)}</p>
      </div>
      <div class="audio-grid">
        ${cardsHtml}
      </div>
    `;
  }

  function renderLive(config) {
    const mount = document.getElementById("live-mount");
    if (!mount) return;
    const { livePerformances } = config;
    const localVideos = livePerformances.localVideos || [];
    const fbItems = livePerformances.items || [];

    const localHtml = localVideos
      .map(
        (vid) => `
        <article class="session-card reveal">
          <div class="session-card__stage">
            <span class="media-card__tag">${U.escapeHtml(vid.tag)}</span>
            <div class="session-card__frame ${vid.orientation === "portrait" ? "session-card__frame--portrait" : ""}">
              <video
                class="session-video"
                controls
                playsinline
                preload="metadata"
                ${vid.poster ? `poster="${U.escapeHtml(vid.poster)}"` : ""}
                aria-label="${U.escapeHtml(vid.title)}"
              >
                <source src="${U.escapeHtml(vid.src)}" type="video/mp4">
                Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
              </video>
            </div>
          </div>

          <div class="media-card__body">
            <h3 class="media-card__title">${U.escapeHtml(vid.title)}</h3>
            <p class="media-card__desc">${U.escapeHtml(vid.description)}</p>
            <div class="media-card__actions">
              <button
                class="btn btn--outline"
                type="button"
                data-open-video
                data-video-kind="local"
                data-video-src="${U.escapeHtml(vid.src)}"
                data-video-poster="${U.escapeHtml(vid.poster || "")}"
                data-orientation="${U.escapeHtml(vid.orientation || "portrait")}"
                data-video-title="${U.escapeHtml(vid.title)}"
                data-video-tag="${U.escapeHtml(vid.tag)}"
              >
                ${U.getIcon("play")}
                <span>Mode Cinéma</span>
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");

    const fbHtml = fbItems
      .map((item) => {
        const hasCanonicalEmbed = Boolean(item.embedUrl);
        return `
          <article class="media-card reveal">
            ${
              hasCanonicalEmbed
                ? `<div class="media-card__thumb media-card__thumb--embed">
                    <iframe
                      src="${U.escapeHtml(item.embedUrl)}"
                      title="${U.escapeHtml(item.title)}"
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowfullscreen
                    ></iframe>
                  </div>`
                : `<div class="media-card__thumb">
                    <img
                      src="${U.escapeHtml(item.thumbnail)}"
                      alt="${U.escapeHtml(item.thumbnailAlt)}"
                      loading="lazy"
                    >
                    <div class="media-card__overlay">
                      <a
                        class="play-trigger"
                        href="${U.escapeHtml(item.facebookUrl)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Regarder ${U.escapeHtml(item.tag)} sur Facebook"
                      >${U.getIcon("external")}</a>
                    </div>
                    <span class="media-card__tag">${U.escapeHtml(item.tag)}</span>
                  </div>`
            }

            <div class="media-card__body">
              ${
                hasCanonicalEmbed
                  ? `<span class="media-card__tag media-card__tag--inline">${U.escapeHtml(item.tag)}</span>`
                  : ""
              }
              <h3 class="media-card__title">${U.escapeHtml(item.title)}</h3>
              <p class="media-card__desc">${U.escapeHtml(item.description)}</p>
              <div class="media-card__actions">
                <a
                  class="btn btn--gold"
                  href="${U.escapeHtml(item.facebookUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ${U.getIcon("facebook")}
                  <span>Voir sur Facebook</span>
                  ${U.getIcon("external")}
                </a>
                ${
                  hasCanonicalEmbed
                    ? `<button
                        class="btn btn--outline"
                        type="button"
                        data-open-video
                        data-video-kind="embed"
                        data-embed-url="${U.escapeHtml(item.embedUrl)}"
                        data-external-url="${U.escapeHtml(item.facebookUrl)}"
                        data-video-title="${U.escapeHtml(item.title)}"
                        data-video-tag="${U.escapeHtml(item.tag)}"
                      >
                        ${U.getIcon("play")}
                        <span>Agrandir</span>
                      </button>`
                    : ""
                }
              </div>
            </div>
          </article>`;
      })
      .join("");

    mount.innerHTML = `
      <div class="section-header reveal">
        <span class="section-eyebrow">${U.escapeHtml(livePerformances.label)}</span>
        <h2 class="section-title" id="live-heading">${U.escapeHtml(livePerformances.title)}</h2>
        <p class="section-intro">${U.escapeHtml(livePerformances.intro)}</p>
      </div>

      ${
        localVideos.length > 0
          ? `
        <div class="subsection-block">
          <h3 class="subsection-label reveal">${U.escapeHtml(livePerformances.localSessionsTitle || "Interprétations Vocales")}</h3>
          <div class="cards-grid-3">
            ${localHtml}
          </div>
        </div>`
          : ""
      }

      ${
        fbItems.length > 0
          ? `
        <div class="subsection-block">
          <h3 class="subsection-label reveal">${U.escapeHtml(livePerformances.facebookArchiveTitle || "Archive Facebook Live")}</h3>
          <div class="${fbItems.length === 1 ? "cards-grid-single" : "cards-grid-2"}">
            ${fbHtml}
          </div>
        </div>`
          : ""
      }
    `;
  }

  function renderGallery(config) {
    const mount = document.getElementById("gallery-mount");
    if (!mount) return;
    const { gallery } = config;
    const ig = gallery.instagramReference;

    const itemsHtml = (gallery.items || [])
      .map(
        (item, index) => `
        <button
          class="gallery-item"
          type="button"
          data-open-lightbox="${index}"
          aria-label="Ouvrir ${U.escapeHtml(item.category)} dans la visionneuse"
        >
          <div class="gallery-item__media">
            <img
              src="${U.escapeHtml(item.src)}"
              alt="${U.escapeHtml(item.alt)}"
              loading="lazy"
            >
            <span class="gallery-item__zoom" aria-hidden="true">
              ${U.getIcon("zoom")}
            </span>
          </div>
          <div class="gallery-item__info">
            <span class="gallery-item__cat">${U.escapeHtml(item.category)}</span>
            <span class="gallery-item__title">${U.escapeHtml(item.title)}</span>
          </div>
        </button>`
      )
      .join("");

    mount.innerHTML = `
      <div class="section-header reveal">
        <span class="section-eyebrow">${U.escapeHtml(gallery.label)}</span>
        <h2 class="section-title" id="gallery-heading">${U.escapeHtml(gallery.title)}</h2>
        <p class="section-intro">${U.escapeHtml(gallery.intro)}</p>
      </div>

      ${
        ig && ig.url
          ? `
        <div class="ig-banner reveal">
          <div class="ig-banner__copy">
            <span class="ig-banner__eyebrow">${U.escapeHtml(ig.label)}</span>
            <h3 class="ig-banner__title">${U.escapeHtml(ig.title)}</h3>
            <p class="ig-banner__desc">${U.escapeHtml(ig.description)}</p>
          </div>
          <a
            class="btn btn--outline"
            href="${U.escapeHtml(ig.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${U.getIcon("instagram")}
            <span>Voir sur Instagram</span>
            ${U.getIcon("external")}
          </a>
        </div>`
          : ""
      }

      <div class="gallery-controls-bar reveal">
        <span class="gallery-hint">
          Glisser · <strong id="gallery-progress">1 / ${(gallery.items || []).length}</strong>
        </span>
        <div class="gallery-scroll-btns" role="group" aria-label="Contrôles de défilement de la galerie">
          <button
            class="gallery-arrow"
            id="gallery-scroll-prev"
            type="button"
            aria-label="Faire défiler la galerie vers la gauche"
            disabled
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button
            class="gallery-arrow"
            id="gallery-scroll-next"
            type="button"
            aria-label="Faire défiler la galerie vers la droite"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>

      <div
        class="gallery-track reveal"
        id="gallery-track"
        tabindex="0"
        role="region"
        aria-label="Galerie photographique défilante"
      >
        ${itemsHtml}
      </div>
    `;
  }

  function renderNews(config) {
    const mount = document.getElementById("news-mount");
    if (!mount) return;
    const { announcements } = config;
    const post = announcements.featured;
    const bgSrc = post.backgroundImage || post.image;

    mount.innerHTML = `
      <div class="section-header reveal">
        <span class="section-eyebrow">${U.escapeHtml(announcements.label)}</span>
        <h2 class="section-title" id="news-heading">${U.escapeHtml(announcements.title)}</h2>
      </div>

      <a
        class="announcement-card ${bgSrc ? "announcement-card--bg" : ""} reveal"
        href="${U.escapeHtml(post.facebookUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${U.escapeHtml(post.title)} — Ouvrir la publication sur Facebook"
      >
        ${
          bgSrc
            ? `<div class="announcement-card__bg" aria-hidden="true">
                <img src="${U.escapeHtml(bgSrc)}" alt="" loading="lazy">
                <div class="announcement-card__scrim"></div>
              </div>`
            : ""
        }
        <div class="announcement-card__body">
          <div class="announcement-card__meta">
            <span class="announcement-card__badge">${U.escapeHtml(post.badge)}</span>
            ${
              post.date
                ? `<span class="announcement-card__date">${U.escapeHtml(post.date)}</span>`
                : ""
            }
          </div>
          <h3 class="announcement-card__title">${U.escapeHtml(post.title)}</h3>
          <p class="announcement-card__text">${U.escapeHtml(post.summary)}</p>
          <span class="btn btn--gold announcement-card__cta">
            ${U.getIcon("facebook")}
            <span>Voir la publication sur Facebook</span>
            ${U.getIcon("external")}
          </span>
        </div>
      </a>
    `;
  }

  function renderEvents(config) {
    const mount = document.getElementById("events-mount");
    if (!mount) return;
    const { events } = config;
    const items = events.items || [];

    const contentHtml =
      items.length === 0
        ? `
        <div class="events-empty reveal">
          <span class="events-empty__icon" aria-hidden="true">${U.getIcon("calendar")}</span>
          <p class="events-empty__message">${U.escapeHtml(events.emptyMessage)}</p>
          <p class="events-empty__sub">
            Les prochaines dates de concerts, festivals et apparitions sur scène seront publiées ici dès confirmation.
          </p>
          <a class="btn btn--outline" href="#contact">Demander une date ou un concert privé</a>
        </div>`
        : `
        <div class="events-list">
          ${items
            .map(
              (ev) => `
            <article class="event-card reveal">
              ${
                ev.poster
                  ? `<div class="event-card__poster"><img src="${U.escapeHtml(ev.poster)}" alt="${U.escapeHtml(ev.name)}" loading="lazy"></div>`
                  : `<div class="event-card__poster" aria-hidden="true"></div>`
              }
              <div>
                <span class="event-card__date">${U.escapeHtml(ev.date)}</span>
                <h3 class="event-card__name">${U.escapeHtml(ev.name)}</h3>
                <p class="event-card__location">${U.escapeHtml(ev.location)}</p>
              </div>
              ${
                ev.ticketUrl
                  ? `<a class="btn btn--gold" href="${U.escapeHtml(ev.ticketUrl)}" target="_blank" rel="noopener noreferrer">Billetterie / Infos ${U.getIcon("external")}</a>`
                  : `<a class="btn btn--outline" href="#contact">Infos Booking</a>`
              }
            </article>`
            )
            .join("")}
        </div>`;

    mount.innerHTML = `
      <div class="section-header reveal">
        <span class="section-eyebrow">${U.escapeHtml(events.label)}</span>
        <h2 class="section-title" id="events-heading">${U.escapeHtml(events.title)}</h2>
      </div>
      ${contentHtml}
    `;
  }

  function renderContact(config) {
    const mount = document.getElementById("contact-mount");
    if (!mount) return;
    const { contact, artist } = config;

    const whatsappHref = U.buildWhatsAppUrl(
      contact.whatsappNumber,
      contact.whatsappDefaultMessage
    );
    const mailtoHref = U.buildMailtoUrl(
      contact.email,
      `Demande de Booking — ${artist.stageName}`,
      contact.whatsappDefaultMessage
    );

    const socialsHtml = (contact.socials || [])
      .filter((s) => s.available && s.url)
      .map(
        (s) => `
        <a
          class="social-pill"
          href="${U.escapeHtml(s.url)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${U.getIcon(s.id)}
          <span>${U.escapeHtml(s.name)}</span>
          ${U.getIcon("external")}
        </a>`
      )
      .join("");

    mount.innerHTML = `
      <div class="section-header reveal">
        <span class="section-eyebrow">${U.escapeHtml(contact.label)}</span>
        <h2 class="section-title" id="contact-heading">${U.escapeHtml(contact.title)}</h2>
        <p class="section-intro">${U.escapeHtml(contact.intro)}</p>
      </div>

      <div class="contact-grid">
        <div class="contact-panel reveal">
          <h3 class="contact-panel__heading">Contacts Directs &amp; Management</h3>
          <div class="contact-channel-list">
            <div class="contact-channel">
              <span class="contact-channel__label">Réservation WhatsApp</span>
              ${
                whatsappHref
                  ? `<a class="contact-channel__value" href="${U.escapeHtml(whatsappHref)}" target="_blank" rel="noopener noreferrer">
                      ${U.escapeHtml(contact.whatsappDisplay || `+${U.sanitizePhoneDigits(contact.whatsappNumber)}`)}
                    </a>`
                  : `<span class="contact-channel__value contact-channel__value--pending">${U.escapeHtml(contact.whatsappDisplayPlaceholder)}</span>`
              }
            </div>

            <div class="contact-channel">
              <span class="contact-channel__label">E-mail Professionnel</span>
              ${
                mailtoHref
                  ? `<a class="contact-channel__value" href="${U.escapeHtml(mailtoHref)}">${U.escapeHtml(contact.email)}</a>`
                  : `<span class="contact-channel__value contact-channel__value--pending">${U.escapeHtml(contact.emailDisplayPlaceholder)}</span>`
              }
            </div>
          </div>

          <div class="contact-socials">
            <span class="contact-socials__title">Plateformes Officielles</span>
            <div class="social-pill-grid">
              ${socialsHtml}
            </div>
          </div>
        </div>

        <div class="contact-panel reveal">
          <h3 class="contact-panel__heading">Préparer une Demande de Booking</h3>
          <form class="inquiry-form" id="booking-inquiry-form" onsubmit="return false;">
            <div class="form-row-2">
              <div class="form-field">
                <label class="form-label" for="inquiry-type">Type d'événement</label>
                <select class="form-select" id="inquiry-type">
                  <option value="Concert / Festival">Concert / Festival</option>
                  <option value="Gala privé / Soirée">Gala privé / Soirée</option>
                  <option value="Émission TV / Média">Émission TV / Média</option>
                  <option value="Collaboration artistique">Collaboration artistique</option>
                </select>
              </div>
              <div class="form-field">
                <label class="form-label" for="inquiry-date">Date souhaitée</label>
                <input
                  class="form-input"
                  id="inquiry-date"
                  type="text"
                  placeholder="ex. Été 2026 / Date précise"
                >
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="inquiry-location">Ville &amp; Lieu</label>
              <input
                class="form-input"
                id="inquiry-location"
                type="text"
                placeholder="ex. Maghnia, Tlemcen, Oran, Alger, Paris..."
              >
            </div>

            <div class="form-field">
              <label class="form-label" for="inquiry-notes">Précisions complémentaires (Optionnel)</label>
              <textarea
                class="form-textarea"
                id="inquiry-notes"
                placeholder="Capacité estimée du lieu, contexte de l'événement ou nom de l'organisation..."
              ></textarea>
            </div>

            <div class="inquiry-preview" aria-live="polite">
              <strong>Message préparé (WhatsApp / E-mail)</strong>
              <span id="inquiry-preview-text">${U.escapeHtml(contact.whatsappDefaultMessage)}</span>
            </div>

            <div class="inquiry-actions">
              ${
                whatsappHref
                  ? `<a
                      class="btn btn--gold"
                      id="whatsapp-booking-btn"
                      href="${U.escapeHtml(whatsappHref)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ${U.getIcon("whatsapp")}
                      <span>Réserver via WhatsApp</span>
                    </a>`
                  : `<button
                      class="btn btn--gold"
                      id="whatsapp-booking-btn"
                      type="button"
                      aria-disabled="true"
                      title="Configurez whatsappNumber dans artist.config.js pour activer l'envoi WhatsApp direct"
                    >
                      ${U.getIcon("whatsapp")}
                      <span>WhatsApp en attente du numéro</span>
                    </button>`
              }

              ${
                mailtoHref
                  ? `<a class="btn btn--outline" id="email-booking-btn" href="${U.escapeHtml(mailtoHref)}">
                      ${U.getIcon("mail")}
                      <span>Envoyer par e-mail</span>
                    </a>`
                  : ""
              }

              <button class="btn btn--ghost" id="copy-inquiry-btn" type="button">
                ${U.getIcon("copy")}
                <span>Copier le message</span>
              </button>
            </div>
            <p class="copy-feedback" id="copy-feedback" aria-live="polite"></p>
          </form>
        </div>
      </div>
    `;
  }

  function renderFooter(config) {
    const mount = document.getElementById("footer-mount");
    if (!mount) return;
    const { artist, contact } = config;
    const socialsHtml = renderSocialIcons(contact.socials || []);

    mount.innerHTML = `
      <div class="footer-top">
        <div>
          <p class="footer-brand__name">${U.escapeHtml(artist.stageName)}</p>
          <p class="footer-brand__slogan">${U.escapeHtml(artist.footerSlogan)}</p>
        </div>

        <nav class="footer-nav" aria-label="Navigation pied de page">
          <a href="#home">Accueil</a>
          <a href="#about">À propos</a>
          <a href="#videos">Vidéos</a>
          <a href="#audio">Audio</a>
          <a href="#live">Live</a>
          <a href="#gallery">Galerie</a>
          <a href="#events">Événements</a>
          <a href="#contact">Contact</a>
        </nav>

        <div class="social-row" aria-label="Réseaux sociaux en pied de page">
          ${socialsHtml}
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copyright">
          &copy; ${U.escapeHtml(artist.copyrightYear)} ${U.escapeHtml(artist.stageName)}. Tous droits réservés.
        </p>
        <a class="btn btn--ghost" href="#home" aria-label="Revenir en haut de la page">
          <span>Haut de page</span>
          ${U.getIcon("arrowUp")}
        </a>
      </div>
    `;
  }

  function renderAll(config) {
    applyDocumentMetadata(config);
    applyTextBindings(config);
    renderHero(config);
    renderAbout(config);
    renderVideos(config);
    renderAudio(config);
    renderLive(config);
    renderGallery(config);
    renderNews(config);
    renderEvents(config);
    renderContact(config);
    renderFooter(config);
  }

  return {
    renderAll,
  };
})();
