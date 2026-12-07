/**
 * ============================================================================
 * CONTRÔLEUR APPLICATIF — NAVIGATION, MODALES VIDÉO, VISIONNEUSE & FORMULAIRE
 * ============================================================================
 */

(function () {
  const U = window.AppUtils;
  const R = window.AppRenderer;
  const config = window.ARTIST_CONFIG;

  if (!config || !U || !R) return;

  let activeLightboxIndex = 0;
  let lastFocusedTrigger = null;

  function initScrollChrome() {
    const header = document.getElementById("site-header");
    const backToTop = document.getElementById("back-to-top");

    const syncScrollUI = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 40);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 520);
    };

    window.addEventListener("scroll", syncScrollUI, { passive: true });
    syncScrollUI();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initSectionObserver() {
    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    const sectionIds = ["home", "about", "music", "videos", "live", "gallery", "events", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const match = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", match);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "120px 0px 80px 0px", threshold: 0.01 }
    );

    revealEls.forEach((el) => observer.observe(el));

    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const targetId = link.getAttribute("href").slice(1);
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        targetEl.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      }
    });
  }

  function initMobileDrawer() {
    const toggleBtn = document.getElementById("nav-toggle");
    const closeBtn = document.getElementById("nav-close");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    const setDrawerState = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("modal-open", open);

      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open) {
        toggleBtn.focus();
      }
    };

    toggleBtn.addEventListener("click", () => setDrawerState(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawerState(false));

    drawer.querySelectorAll("[data-close-drawer], .mobile-link").forEach((el) => {
      el.addEventListener("click", () => setDrawerState(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerState(false);
      }
    });
  }

  function initMusicFiltering() {
    const musicMount = document.getElementById("music-mount");
    if (!musicMount) return;

    musicMount.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-music-filter]");
      if (!btn) return;
      const category = btn.getAttribute("data-music-filter");
      R.renderMusic(config, category);
    });
  }

  function pauseAllInlineVideos(exceptVideo) {
    document.querySelectorAll(".session-video").forEach((video) => {
      if (video !== exceptVideo && !video.paused) {
        video.pause();
      }
    });
  }

  function initInlineVideos() {
    document.addEventListener(
      "play",
      (e) => {
        if (e.target && e.target.classList && e.target.classList.contains("session-video")) {
          pauseAllInlineVideos(e.target);
        }
      },
      true
    );
  }

  function initVideoModal() {
    const modal = document.getElementById("video-modal");
    const dialog = document.getElementById("video-modal-dialog");
    const frameWrap = document.getElementById("video-modal-frame-wrap");
    const iframe = document.getElementById("video-modal-iframe");
    const player = document.getElementById("video-modal-player");
    const titleEl = document.getElementById("video-modal-title");
    const tagEl = document.getElementById("video-modal-tag");
    const fallbackBox = document.getElementById("video-modal-fallback");
    const extEl = document.getElementById("video-modal-external");
    const closeBtn = document.getElementById("video-modal-close");

    if (!modal || !iframe || !player) return;

    const openVideoModal = (trigger) => {
      const kind = trigger.getAttribute("data-video-kind") || "embed";
      const title = trigger.getAttribute("data-video-title") || "Vidéo officielle";
      const tag = trigger.getAttribute("data-video-tag") || "VIDÉO";
      const orientation = trigger.getAttribute("data-orientation") || "landscape";

      pauseAllInlineVideos(null);
      lastFocusedTrigger = trigger;
      if (tagEl) tagEl.textContent = tag;
      if (titleEl) titleEl.textContent = title;

      if (kind === "local") {
        const src = trigger.getAttribute("data-video-src");
        const poster = trigger.getAttribute("data-video-poster");
        if (!src) return;

        iframe.hidden = true;
        iframe.src = "";
        player.hidden = false;
        if (poster) player.setAttribute("poster", poster);
        else player.removeAttribute("poster");
        player.src = src;

        if (frameWrap) {
          frameWrap.classList.toggle("video-modal__frame-wrap--portrait", orientation === "portrait");
        }
        if (dialog) {
          dialog.classList.toggle("modal__dialog--portrait", orientation === "portrait");
        }
        if (fallbackBox) fallbackBox.hidden = true;

        modal.hidden = false;
        document.body.classList.add("modal-open");
        player.play().catch(() => { });
        if (closeBtn) closeBtn.focus();
        return;
      }

      const embedUrl = trigger.getAttribute("data-embed-url");
      const externalUrl = trigger.getAttribute("data-external-url");
      if (!embedUrl) {
        if (externalUrl) window.open(externalUrl, "_blank", "noopener,noreferrer");
        return;
      }

      player.pause();
      player.hidden = true;
      player.removeAttribute("src");
      player.load();

      if (frameWrap) frameWrap.classList.remove("video-modal__frame-wrap--portrait");
      if (dialog) dialog.classList.remove("modal__dialog--portrait");
      if (fallbackBox) fallbackBox.hidden = false;
      if (extEl) extEl.href = externalUrl || "#";

      iframe.hidden = false;
      iframe.src = embedUrl;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    };

    const closeVideoModal = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      iframe.src = "";
      iframe.hidden = true;
      player.pause();
      player.hidden = true;
      player.removeAttribute("src");
      player.load();
      if (frameWrap) frameWrap.classList.remove("video-modal__frame-wrap--portrait");
      if (dialog) dialog.classList.remove("modal__dialog--portrait");
      document.body.classList.remove("modal-open");
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
        lastFocusedTrigger = null;
      }
    };

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-video]");
      if (trigger) {
        openVideoModal(trigger);
        return;
      }
      if (e.target.closest("[data-close-video]") || e.target.closest("#video-modal-close")) {
        closeVideoModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeVideoModal();
      }
    });
  }

  function initGalleryLightbox() {
    const modal = document.getElementById("lightbox-modal");
    const imgEl = document.getElementById("lightbox-img");
    const catEl = document.getElementById("lightbox-category");
    const titleEl = document.getElementById("lightbox-title");
    const capEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const closeBtn = document.getElementById("lightbox-close");
    const items = (config.gallery && config.gallery.items) || [];

    if (!modal || !imgEl || items.length === 0) return;

    const showSlide = (index) => {
      activeLightboxIndex = (index + items.length) % items.length;
      const item = items[activeLightboxIndex];
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      if (catEl) catEl.textContent = item.category;
      if (titleEl) titleEl.textContent = item.title;
      if (capEl) capEl.textContent = item.caption;
      if (counterEl) counterEl.textContent = `${activeLightboxIndex + 1} / ${items.length}`;
    };

    const openLightbox = (index, trigger) => {
      lastFocusedTrigger = trigger;
      showSlide(index);
      modal.hidden = false;
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
        lastFocusedTrigger = null;
      }
    };

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-lightbox]");
      if (trigger) {
        const idx = parseInt(trigger.getAttribute("data-open-lightbox"), 10) || 0;
        openLightbox(idx, trigger);
        return;
      }
      if (e.target.closest("[data-close-lightbox]") || e.target.closest("#lightbox-close")) {
        closeLightbox();
      }
    });

    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(activeLightboxIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(activeLightboxIndex + 1));

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(activeLightboxIndex - 1);
      if (e.key === "ArrowRight") showSlide(activeLightboxIndex + 1);
    });
  }

  function initInquiryComposer() {
    const typeEl = document.getElementById("inquiry-type");
    const dateEl = document.getElementById("inquiry-date");
    const locEl = document.getElementById("inquiry-location");
    const notesEl = document.getElementById("inquiry-notes");
    const previewEl = document.getElementById("inquiry-preview-text");
    const waBtn = document.getElementById("whatsapp-booking-btn");
    const emailBtn = document.getElementById("email-booking-btn");
    const copyBtn = document.getElementById("copy-inquiry-btn");
    const feedbackEl = document.getElementById("copy-feedback");

    if (!previewEl) return;

    const buildMessage = () => {
      const parts = [config.contact.whatsappDefaultMessage];
      const details = [];
      if (typeEl && typeEl.value) details.push(`Type d'événement : ${typeEl.value}`);
      if (dateEl && dateEl.value.trim()) details.push(`Date souhaitée : ${dateEl.value.trim()}`);
      if (locEl && locEl.value.trim()) details.push(`Ville / Lieu : ${locEl.value.trim()}`);
      if (notesEl && notesEl.value.trim()) details.push(`Précisions : ${notesEl.value.trim()}`);
      if (details.length > 0) parts.push(details.join(" | "));
      return parts.join("\n");
    };

    const updateLinks = () => {
      const msg = buildMessage();
      previewEl.textContent = msg;

      const waUrl = U.buildWhatsAppUrl(config.contact.whatsappNumber, msg);
      if (waBtn && waBtn.tagName === "A" && waUrl) {
        waBtn.href = waUrl;
      }

      const mailUrl = U.buildMailtoUrl(
        config.contact.email,
        `Demande de Booking — ${config.artist.stageName}`,
        msg
      );
      if (emailBtn && mailUrl) {
        emailBtn.href = mailUrl;
      }
    };

    [typeEl, dateEl, locEl, notesEl].forEach((field) => {
      if (field) field.addEventListener("input", updateLinks);
    });

    if (waBtn && waBtn.tagName === "BUTTON") {
      waBtn.addEventListener("click", () => {
        if (feedbackEl) {
          feedbackEl.textContent =
            "Le numéro WhatsApp reste à renseigner dans config/artist.config.js. Vous pouvez déjà copier le message ci-dessus.";
        }
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const msg = buildMessage();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(msg);
          } else {
            const temp = document.createElement("textarea");
            temp.value = msg;
            temp.setAttribute("readonly", "");
            temp.style.position = "absolute";
            temp.style.left = "-9999px";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          if (feedbackEl) {
            feedbackEl.textContent = "Message de réservation copié dans le presse-papiers.";
            setTimeout(() => {
              feedbackEl.textContent = "";
            }, 3500);
          }
        } catch (err) {
          if (feedbackEl) {
            feedbackEl.textContent = "Échec de la copie automatique. Veuillez sélectionner et copier le texte manuellement.";
          }
        }
      });
    }

    updateLinks();
  }

  function initGalleryCarousel() {
    const track = document.getElementById("gallery-track");
    const prevBtn = document.getElementById("gallery-scroll-prev");
    const nextBtn = document.getElementById("gallery-scroll-next");
    const progressEl = document.getElementById("gallery-progress");

    if (!track) return;
    const cards = Array.from(track.querySelectorAll(".gallery-item"));
    if (cards.length === 0) return;

    const getStepWidth = () => {
      const firstCard = cards[0];
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap || "20") || 20;
      return firstCard.getBoundingClientRect().width + gap;
    };

    const syncButtons = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const x = track.scrollLeft;
      if (prevBtn) prevBtn.disabled = x <= 4;
      if (nextBtn) nextBtn.disabled = x >= maxScroll - 4;

      if (progressEl) {
        const step = Math.max(1, getStepWidth());
        const idx = Math.min(cards.length, Math.max(1, Math.round(x / step) + 1));
        progressEl.textContent = `${idx} / ${cards.length}`;
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -getStepWidth(), behavior: "smooth" });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: getStepWidth(), behavior: "smooth" });
      });
    }

    track.addEventListener("scroll", syncButtons, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        track.scrollBy({ left: getStepWidth(), behavior: "smooth" });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        track.scrollBy({ left: -getStepWidth(), behavior: "smooth" });
      }
    });

    window.addEventListener("resize", syncButtons, { passive: true });
    syncButtons();
  }

  document.addEventListener("DOMContentLoaded", () => {
    R.renderAll(config);
    initScrollChrome();
    initSectionObserver();
    initScrollReveal();
    initMobileDrawer();
    initMusicFiltering();
    initInlineVideos();
    initVideoModal();
    initGalleryCarousel();
    initGalleryLightbox();
    initInquiryComposer();
  });
})();
