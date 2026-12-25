(() => {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;

  const byId = (id) => document.getElementById(id);
  const safeUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "#";
    } catch {
      return "#";
    }
  };

  const icons = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.62 5.24-5.12 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 5.1a5.6 5.6 0 0 1-3.4-3.4A6.2 6.2 0 0 1 16 .3h-4.1v14.2a3.1 3.1 0 1 1-2.8-3.1v-4.2a7.3 7.3 0 1 0 6.9 7.3V7.3a9.7 9.7 0 0 0 5.4 1.7V4.9a5.6 5.6 0 0 1-1.8.2Z"/></svg>'
  };

  document.title = `${content.name} — about me`;
  byId("hero-title").innerHTML = `${escapeHtml(content.name).replace(".", '<span class="name-dot">.</span>')}`;
  byId("tagline").textContent = content.tagline;
  byId("about-copy").textContent = content.about;
  byId("occupation").textContent = content.occupation;
  byId("location").textContent = content.location;
  byId("year").textContent = new Date().getFullYear();

  const avatar = byId("avatar");
  avatar.src = safeUrl(content.avatar);
  avatar.addEventListener("error", () => avatar.remove(), { once: true });

  const socialLinks = byId("social-links");
  const cards = byId("link-cards");
  content.socials.forEach((social, index) => {
    const url = safeUrl(social.url);
    const icon = icons[social.icon] || '<span aria-hidden="true">↗</span>';

    const socialLink = document.createElement("a");
    socialLink.className = "social-link";
    socialLink.href = url;
    socialLink.target = "_blank";
    socialLink.rel = "noopener noreferrer";
    socialLink.setAttribute("aria-label", `${social.label} (opens in a new tab)`);
    socialLink.innerHTML = `${icon}<span>${escapeHtml(social.label)}</span><span class="external-mark" aria-hidden="true">↗</span>`;
    socialLinks.append(socialLink);

    const card = document.createElement("a");
    card.className = "link-card reveal";
    card.href = url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.style.setProperty("--card-order", index);
    card.innerHTML = `<span class="link-card-icon">${icon}</span><span class="link-card-copy"><span class="link-card-label">${escapeHtml(social.label)}</span><span class="link-card-user">${escapeHtml(social.username || social.url)}</span></span><span class="link-card-arrow" aria-hidden="true">↗</span>`;
    cards.append(card);
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }
})();