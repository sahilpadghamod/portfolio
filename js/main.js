/* =========================================================
   Sahil Padghamod — Portfolio interactions
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const data = window.SITE_DATA || {};
  const gradients = ["g1", "g2", "g3", "g4", "g5", "g6", "g7"];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PLAY_ICON =
    '<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/></svg>';
  const GH_ICON =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>';

  /* ---------------- Render: Projects ---------------- */
  function renderProjects() {
    const grid = $("#projectsGrid");
    const filters = $("#projectFilters");
    const projects = data.projects || [];
    if (!grid) return;

    grid.innerHTML = projects
      .map((p, i) => {
        const media = p.image
          ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" class="${p.imageFit === "contain" ? "fit-contain" : ""}" />`
          : `<span class="project__icon" aria-hidden="true">${esc(p.icon || "🐍")}</span>`;
        return `
        <article class="project reveal" data-category="${esc(p.category)}" style="--delay:${(i % 3) * 0.08}s">
          <div class="project__media ${p.image ? "" : gradients[i % gradients.length]}">
            ${media}
            <span class="project__cat">${esc(p.category)}</span>
          </div>
          <div class="project__body">
            <h3 class="project__title">${esc(p.title)}</h3>
            <p class="project__desc">${esc(p.description)}</p>
            <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <a class="link-arrow project__link" href="${esc(p.github)}" target="_blank" rel="noopener">${GH_ICON}&nbsp;View on GitHub <span>›</span></a>
          </div>
        </article>`;
      })
      .join("");

    // Filters
    const cats = ["All", ...new Set(projects.map((p) => p.category))];
    filters.innerHTML = cats
      .map((c, i) => `<button class="filter ${i === 0 ? "active" : ""}" data-filter="${esc(c)}" role="tab">${esc(c)}</button>`)
      .join("");
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      $$(".filter", filters).forEach((b) => b.classList.toggle("active", b === btn));
      const f = btn.dataset.filter;
      $$(".project", grid).forEach((card) => {
        const show = f === "All" || card.dataset.category === f;
        card.classList.toggle("hidden", !show);
      });
    });
  }

  /* ---------------- Render: Videos ---------------- */
  const YT_ICON =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>';

  function thumbHTML(v, i, isShort) {
    if (v.youtubeId) {
      const id = esc(v.youtubeId);
      const main = isShort ? "oar2.jpg" : "maxresdefault.jpg";
      return `<div class="video__thumb">
        <img src="https://i.ytimg.com/vi/${id}/${main}" alt="${esc(v.title)} thumbnail" loading="lazy"
             onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'" />
        <span class="play">${PLAY_ICON}</span>
      </div>`;
    }
    return `<div class="video__thumb ${gradients[(i + 2) % gradients.length]}">
      <span class="play">${PLAY_ICON}</span>
      <span class="video__placeholder-text">Add YouTube ID in js/data.js</span>
    </div>`;
  }

  function renderChannels() {
    const el = $("#channelsGrid");
    if (!el) return;
    el.innerHTML = (data.channels || [])
      .map(
        (c, i) => `
        <a class="channel reveal" href="${esc(c.url)}" target="_blank" rel="noopener" style="--delay:${i * 0.08}s">
          <span class="channel__avatar ${gradients[(i * 2 + 2) % gradients.length]}">${esc(c.initials || c.name.charAt(0))}</span>
          <span class="channel__info">
            <span class="channel__name">${esc(c.name)}</span>
            <span class="channel__handle">${esc(c.handle)}</span>
            <span class="channel__desc">${esc(c.description)}</span>
          </span>
          <span class="channel__btn">${YT_ICON} Subscribe</span>
        </a>`
      )
      .join("");
  }

  function renderVideos() {
    const videos = data.videos || [];
    const featuredIdx = Math.max(0, videos.findIndex((v) => v.featured));
    const featured = videos[featuredIdx];
    const rest = videos.filter((_, i) => i !== featuredIdx);

    const fEl = $("#featuredVideo");
    if (featured && fEl) {
      fEl.dataset.youtube = featured.youtubeId || "";
      fEl.setAttribute("role", "button");
      fEl.setAttribute("tabindex", "0");
      fEl.setAttribute("aria-label", `Play ${featured.title}`);
      fEl.innerHTML = `
        ${thumbHTML(featured, 0)}
        <div class="featured-video__overlay">
          <span class="featured-video__label">Featured${featured.channel ? " · " + esc(featured.channel) : ""}</span>
          <h3 class="featured-video__title">${esc(featured.title)}</h3>
          <p class="featured-video__desc">${esc(featured.description)}</p>
        </div>`;
    } else if (fEl) {
      fEl.remove();
    }

    const grid = $("#videosGrid");
    if (!grid) return;
    if (!rest.length) { grid.remove(); return; }
    grid.innerHTML = rest
      .map(
        (v, i) => `
        <article class="video reveal" data-youtube="${esc(v.youtubeId || "")}" role="button" tabindex="0"
                 aria-label="Play ${esc(v.title)}" style="--delay:${(i % 3) * 0.08}s">
          ${thumbHTML(v, i + 1)}
          <div class="video__body">
            ${v.channel ? `<span class="video__channel">${esc(v.channel)}</span>` : ""}
            <h3 class="video__title">${esc(v.title)}</h3>
            <p class="video__desc">${esc(v.description)}</p>
            <div class="tags">${(v.tools || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderShorts() {
    const grid = $("#shortsGrid");
    const shorts = data.shorts || [];
    if (!grid) return;
    if (!shorts.length) { grid.remove(); $(".shorts-head") && $(".shorts-head").remove(); return; }
    grid.innerHTML = shorts
      .map(
        (s, i) => `
        <article class="short reveal" data-youtube="${esc(s.youtubeId || "")}" data-short="1" role="button" tabindex="0"
                 aria-label="Play ${esc(s.title)}" style="--delay:${(i % 4) * 0.06}s">
          ${thumbHTML(s, i + 3, true)}
          <div class="short__overlay">
            ${s.channel ? `<span class="short__channel">${esc(s.channel)}</span>` : ""}
            <h3 class="short__title">${esc(s.title)}</h3>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------------- Render: Skills / Services / Testimonials / Blog ---------------- */
  function renderSkills() {
    const el = $("#skillsGrid");
    if (!el) return;
    el.innerHTML = (data.skills || [])
      .map(
        (s, i) => `
        <div class="skill ${s.size === "large" ? "skill--large" : ""} reveal" style="--delay:${(i % 3) * 0.08}s">
          <span class="skill__icon" aria-hidden="true">${esc(s.icon)}</span>
          <h3 class="skill__title">${esc(s.title)}</h3>
          <div class="tags">${(s.items || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>`
      )
      .join("");
  }

  function renderServices() {
    const el = $("#servicesGrid");
    if (!el) return;
    el.innerHTML = (data.services || [])
      .map(
        (s, i) => `
        <div class="service reveal" style="--delay:${i * 0.08}s">
          <div class="service__icon" aria-hidden="true">${esc(s.icon)}</div>
          <h3 class="service__title">${esc(s.title)}</h3>
          <p class="service__desc">${esc(s.description)}</p>
        </div>`
      )
      .join("");
  }

  function renderTestimonials() {
    const el = $("#testimonialsTrack");
    if (!el) return;
    const card = (t) => `
      <figure class="testimonial">
        <blockquote class="testimonial__quote">“${esc(t.quote)}”</blockquote>
        <figcaption class="testimonial__person">
          <span class="testimonial__avatar">${esc((t.name || "?").charAt(0))}</span>
          <span><span class="testimonial__name">${esc(t.name)}</span><br/><span class="testimonial__role">${esc(t.role)}</span></span>
        </figcaption>
      </figure>`;
    const items = (data.testimonials || []).map(card).join("");
    // Duplicate the list for a seamless infinite loop
    el.innerHTML = `<div class="marquee__track">${items}<div style="display:contents" aria-hidden="true">${items}</div></div>`;
  }

  function renderBlog() {
    const el = $("#blogGrid");
    if (!el) return;
    el.innerHTML = (data.blog || [])
      .map(
        (b, i) => `
        <article class="post reveal" style="--delay:${i * 0.08}s">
          <div class="post__meta"><span class="post__tag">${esc(b.tag)}</span><span>${esc(b.date)}</span></div>
          <h3 class="post__title">${esc(b.title)}</h3>
          <p class="post__excerpt">${esc(b.excerpt)}</p>
          <a class="link-arrow" href="${esc(b.link || "#")}" ${b.link && b.link !== "#" ? 'target="_blank" rel="noopener"' : ""}>Read more <span>›</span></a>
        </article>`
      )
      .join("");
  }

  /* ---------------- Theme toggle ---------------- */
  function initTheme() {
    const btn = $("#themeToggle");
    const meta = $('meta[name="theme-color"]');
    const apply = (t) => {
      document.documentElement.setAttribute("data-theme", t);
      if (meta) meta.setAttribute("content", t === "dark" ? "#000000" : "#ffffff");
    };
    apply(document.documentElement.getAttribute("data-theme") || "dark");
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      localStorage.setItem("theme", next);
    });
  }

  /* ---------------- Nav ---------------- */
  function initNav() {
    const nav = $("#nav");
    const burger = $("#burger");
    const links = $("#navLinks");

    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      links.classList.toggle("open", !open);
    });
    $$("a", links).forEach((a) =>
      a.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        links.classList.remove("open");
      })
    );

    // Active link highlighting
    const sections = $$("a", links)
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            $$("a", links).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));

    return () => nav.classList.toggle("scrolled", window.scrollY > 10);
  }

  /* ---------------- Reveal on scroll ---------------- */
  function initReveal() {
    const els = $$(".reveal");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));

    // Hero items: stagger in on load
    $$(".hero .reveal").forEach((el, i) => {
      el.style.setProperty("--delay", `${i * 0.07}s`);
    });
  }

  /* ---------------- Animated counters ---------------- */
  function initCounters() {
    const nums = $$("[data-count]");
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      if (prefersReduced) { el.textContent = target + suffix; return; }
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
        });
      },
      { threshold: 0.6 }
    );
    nums.forEach((n) => io.observe(n));
  }

  /* ---------------- Sticky statement: words light up as you scroll ---------------- */
  function initStatement() {
    const text = $("#statementText");
    const section = $(".statement");
    if (!text || !section) return () => {};
    const words = text.textContent.trim().split(/\s+/);
    text.innerHTML = words.map((w) => `<span class="word">${esc(w)}</span>`).join(" ");
    const spans = $$(".word", text);
    if (prefersReduced) { spans.forEach((s) => s.classList.add("lit")); return () => {}; }

    return () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / (total * 0.85), 0), 1);
      const litCount = Math.round(progress * spans.length);
      spans.forEach((s, i) => s.classList.toggle("lit", i < litCount));
    };
  }

  /* ---------------- Hero fade / scale on scroll ---------------- */
  function initHeroParallax() {
    const content = $("#heroContent");
    if (!content || prefersReduced) return () => {};
    return () => {
      const y = window.scrollY;
      const h = window.innerHeight;
      if (y > h) return;
      const p = y / h;
      content.style.transform = `translateY(${y * 0.25}px) scale(${1 - p * 0.08})`;
      content.style.opacity = String(1 - p * 1.2);
    };
  }

  /* ---------------- Video modal ---------------- */
  function initVideoModal() {
    const modal = $("#videoModal");
    const frame = $("#modalFrame");
    let lastFocus = null;

    const open = (id, isShort) => {
      lastFocus = document.activeElement;
      modal.classList.toggle("modal--short", !!isShort);
      if (id) {
        frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0"
          title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      } else {
        frame.innerHTML = `<div class="modal__msg">
          <h3>Video coming soon</h3>
          <p>Meanwhile, watch all my AI history videos on YouTube.</p>
          <p style="margin-top:20px"><a class="btn btn--primary" href="https://www.youtube.com/@HistorySaved" target="_blank" rel="noopener">Open History Saved</a></p>
        </div>`;
      }
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      $(".modal__close", modal).focus();
    };
    const close = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      setTimeout(() => (frame.innerHTML = ""), 350);
      if (lastFocus) lastFocus.focus();
    };

    document.addEventListener("click", (e) => {
      const card = e.target.closest("[data-youtube]");
      if (card) { open(card.dataset.youtube, card.dataset.short); return; }
      if (e.target.closest("[data-close]")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) close();
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-youtube]")) {
        e.preventDefault();
        open(e.target.dataset.youtube, e.target.dataset.short);
      }
    });
  }

  /* ---------------- Contact form (opens email app, no backend needed) ---------------- */
  function initContactForm() {
    const form = $("#contactForm");
    const note = $("#formNote");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      $$("[required]", form).forEach((input) => {
        const ok = input.type === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()) : input.value.trim() !== "";
        input.closest(".field").classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      });
      if (!valid) {
        note.className = "form__note error";
        note.textContent = "Please fill in your name, a valid email and a message.";
        return;
      }
      note.className = "form__note success";

      const fd = new FormData(form);
      const subject = fd.get("subject") || `Portfolio enquiry from ${fd.get("name")}`;
      const body = `${fd.get("message")}\n\n— ${fd.get("name")} (${fd.get("email")})`;
      window.location.href =
        `mailto:padghamodsahil277@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      note.textContent = "Opening your email app… Thanks for reaching out!";
      form.reset();
    });
  }

  /* ---------------- Boot ---------------- */
  renderProjects();
  renderChannels();
  renderVideos();
  renderShorts();
  renderSkills();
  renderServices();
  renderBlog();

  initTheme();
  const onScrollNav = initNav();
  const onScrollStatement = initStatement();
  const onScrollHero = initHeroParallax();
  initReveal();
  initCounters();
  initVideoModal();
  initContactForm();
  $("#year").textContent = new Date().getFullYear();

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScrollNav();
      onScrollStatement();
      onScrollHero();
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
