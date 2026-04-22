/**
 * Content Loader — fetches JSON data from /content/ and renders page sections
 * dynamically. Edit the JSON files to update text, images, and links without
 * touching HTML.
 */

const ContentLoader = {
  cache: {},

  IconLibrary: {
    stethoscope: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M4.8 2.3A.3.3 0 1 0 5 2h0a2 2 0 0 0-2 2v12a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h0a.3.3 0 1 0 .2.3"/><path d="M9 16V2h1"/><path d="M9 19c0 .5-.5 1-1 1s-1-.5-1-1 .5-1 1-1 1 .5 1 1Z"/><path d="M12 4h10"/><path d="M18 4v8"/><path d="M15 12a3 3 0 0 0 6 0"/></svg>`,
    brain: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z"/></svg>`,
    pill: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`,
    microscope: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 1 1-2-2V6h6v4.13"/><path d="M12 9s4 2 4 6"/><path d="M12 3a3 3 0 1 1-1 0h1Z"/></svg>`,
    clipboard: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>`,
    refresh: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>`,
    hospital: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M12 6v4"/><path d="M14 14h-4"/><path d="M14 18h-4"/><path d="M14 8h-4"/><path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/></svg>`,
    heart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    mail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    "map-pin": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    file: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    users: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M14.5 9a2.91 2.91 0 0 1 0 5"/></svg>`,
    video: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>`,
    home: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    alert: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    facebook: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    instagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
    whatsapp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/><path d="M17.5 17.5h.01"/><path d="M12 17.5h.01"/><path d="M6.5 17.5h.01"/><path d="M17.5 12h.01"/><path d="M12 12h.01"/><path d="M6.5 12h.01"/><path d="M17.5 6.5h.01"/><path d="M12 6.5h.01"/><path d="M6.5 6.5h.01"/></svg>`
  },

  getIcon(name, fallback = '') {
    const raw = this.IconLibrary[name];
    if (raw) {
      // Inject icon name as a class (e.g., icon-stethoscope)
      return raw.replace('icon-svg"', `icon-svg icon-${name}"`);
    }
    return fallback;
  },

  async load(file) {
    if (window.location.protocol === 'file:') {
      console.error('ERROR: Local file protocol detected. Browsers block "fetch" requests to local files for security (CORS). Please run a local web server (e.g., npx serve . or python -m http.server).');
      // Show on-page warning if it doesn't exist
      if (!document.getElementById('protocol-warning')) {
        const div = document.createElement('div');
        div.id = 'protocol-warning';
        div.style = 'position:fixed; top:0; left:0; right:0; background:#fef2f2; color:#991b1b; padding:12px; font-size:14px; text-align:center; z-index:9999; border-bottom:1px solid #fecaca;';
        div.innerHTML = `⚠️ <strong>Note:</strong> Browsers block content loading from <code>file://</code> URLs. <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS" target="_blank" style="color:inherit; text-decoration:underline;">Learn More</a>. Try running a local server to view the full site.`;
        document.body.prepend(div);
      }
    }

    if (this.cache[file]) return this.cache[file];
    try {
      const res = await fetch(`content/${file}`);
      const data = await res.json();
      this.cache[file] = data;
      return data;
    } catch (e) {
      console.warn(`ContentLoader: could not load content/${file}`, e);
      return null;
    }
  },

  /* ---------- Shared Components ---------- */

  async renderNav() {
    const site = await this.load('site.json');
    if (!site) return;

    // Announcement bar
    const bar = document.querySelector('.announcement-bar');
    if (bar) {
      const a = site.announcement;
      bar.innerHTML = `
        <span>📢 ${a.text} <a href="${a.bookingUrl}">${a.bookingLinkText}</a> for live booking availability</span>
        <span class="social-links">
          ${a.socialLinks.map(s =>
        `<a href="${s.url}" title="${s.platform}">${this.getIcon(s.icon, s.icon)}</a>`
      ).join('')}
        </span>
      `;
    }

    // Logo
    const logo = document.querySelector('.nav-logo');
    if (logo) {
      logo.innerHTML = `
        <div class="logo-icon">${site.site.logoInitials}</div>
        <span>${site.site.name}</span>
      `;
    }

    // Nav links
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
      let linksHtml = site.navigation.map(n =>
        `<a href="${n.href}">${n.label}</a>`
      ).join('');

      // Add Live Wait Pill if enabled
      if (site.announcement.liveStatus && site.announcement.liveStatus.enabled) {
        const s = site.announcement.liveStatus;
        linksHtml += `
          <div class="live-status-pill ${s.pulse ? 'pulse' : ''}">
            <span class="status-dot"></span>
            <span class="status-label">${s.label}: <strong>${s.waitTime}</strong></span>
          </div>
        `;
      }

      // Add persistent CTA
      linksHtml += `<a href="contact.html" class="btn btn-accent btn-sm btn-nav-cta" style="margin-left: 12px; white-space: nowrap;">Book Now</a>`;
      navLinks.innerHTML = linksHtml;
    }

    // Inject Marquee if exists
    if (site.announcement.marquee && !document.querySelector('.marquee-bar')) {
      const marqueeDiv = document.createElement('div');
      marqueeDiv.className = 'marquee-bar';
      marqueeDiv.innerHTML = `<div class="marquee-content">${site.announcement.marquee} &nbsp;&nbsp; • &nbsp;&nbsp; ${site.announcement.marquee}</div>`;

      // Insert after announcement-bar or at the top of body
      const promoBar = document.querySelector('.announcement-bar');
      if (promoBar) {
        promoBar.insertAdjacentElement('afterend', marqueeDiv);
      } else {
        document.body.prepend(marqueeDiv);
      }
    }

    // Global Features (WhatsApp, etc.)
    this.renderGlobalFeatures(site);

    // SEO & Schema
    this.renderSEO(site);

    // Footer
    this.renderFooter(site);
  },

  renderGlobalFeatures(site) {
    // WhatsApp FAB
    if (site.announcement.whatsapp && site.announcement.whatsapp.enabled && !document.querySelector('.whatsapp-fab')) {
      const w = site.announcement.whatsapp;
      const fab = document.createElement('a');
      fab.className = 'whatsapp-fab';
      fab.href = `https://wa.me/${w.number}?text=${encodeURIComponent(w.message)}`;
      fab.target = "_blank";
      fab.innerHTML = this.getIcon('whatsapp');
      fab.title = "Chat with Clinical Support";
      document.body.appendChild(fab);
    }
  },

  renderSEO(site) {
    if (!site || document.getElementById('medical-schema')) return;

    // Inject MedicalBusiness Schema
    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": site.site.fullName,
      "description": site.site.description,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": `${site.contact.address.line1}, ${site.contact.address.line2}`,
        "addressLocality": site.contact.address.city,
        "addressRegion": site.contact.address.province,
        "postalCode": site.contact.address.postal,
        "addressCountry": "CA"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": site.contact.geo.latitude,
        "longitude": site.contact.geo.longitude
      },
      "telephone": site.contact.phone,
      "email": site.contact.email,
      "openingHours": site.contact.openingHours,
      "url": window.location.origin
    };

    const script = document.createElement('script');
    script.id = 'medical-schema';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    // Update Meta Keywords
    if (site.contact.seo && site.contact.seo.keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.content = site.contact.seo.keywords;
    }
  },

  renderFooter(site) {
    const footer = document.querySelector('.footer');
    if (!footer) return;
    const c = site.contact;
    const addr = c.address;
    const policies = site.footerPolicies.map(p =>
      `<a href="${p.href}">${p.label}</a>`
    ).join('');
    const navLinks = site.navigation.slice(0, 4).map(n =>
      `<li><a href="${n.href}">${n.label}</a></li>`
    ).join('');

    const gridCont = footer.querySelector('.footer-grid');
    if (gridCont) {
      gridCont.innerHTML = `
        <div class="footer-brand">
          <div class="logo-text">${site.site.name}</div>
          <p>${site.site.fullName} — ${site.site.tagline.split(',')[0]}.</p>
          <div class="footer-contact-icons" style="margin-top:20px; display:flex; flex-direction:column; gap:12px;">
             <div style="display:flex; align-items:center; gap:10px; font-size:0.9rem; color:var(--footer-text);">
                ${this.getIcon('phone')} <span>${c.phone}</span>
             </div>
             <div style="display:flex; align-items:center; gap:10px; font-size:0.9rem; color:var(--footer-text);">
                ${this.getIcon('mail')} <span>${c.email}</span>
             </div>
             <div style="display:flex; align-items:center; gap:10px; font-size:0.9rem; color:var(--footer-text);">
                ${this.getIcon('map-pin')} <span>${addr.line1}, ${addr.city}</span>
             </div>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>${navLinks}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="faq.html">FAQ</a></li>
            <li><a href="mailto:${c.email}">${c.email}</a></li>
            <li>${c.phone}</li>
          </ul>
        </div>
        <div>
          <h4>Address</h4>
          <p>${addr.line1}<br>${addr.line2}<br>${addr.city}, ${addr.province}<br>${addr.postal}</p>
        </div>
      `;
    }

    const botCont = footer.querySelector('.footer-bottom');
    if (botCont) {
      botCont.innerHTML = `
        <p>${site.site.copyright}</p>
        <div class="footer-policies">${policies}</div>
        <div class="theme-switcher">
          <select id="theme-select" aria-label="Switch theme"></select>
        </div>
      `;
    }
  },

  /* ---------- Home Page ---------- */

  async renderHome() {
    const data = await this.load('home.json');
    if (!data) return;

    const sData = await this.load('services.json'); // Also get services for prep info

    // Hero
    const heroSection = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    if (heroSection && data.hero) {
      if (heroContent) {
        heroContent.querySelector('h1').textContent = data.hero.title;
        heroContent.querySelector('p').textContent = data.hero.subtitle;
      }
      if (data.hero.backgroundImage) {
        heroSection.style.backgroundImage = `var(--hero-overlay), url(${data.hero.backgroundImage})`;
        heroSection.style.backgroundSize = 'cover';
        heroSection.style.backgroundPosition = 'center';
      }
    }

    // Services
    const grid = document.querySelector('.services-grid');
    if (grid && data.services) {
      grid.innerHTML = data.services.items.map(s => {
        // Find matching prep from services.json
        const fullService = sData?.services?.find(fs => fs.title === s.title);
        const prep = fullService?.prep;

        return `
          <div class="service-card fade-in">
            <div class="card-icon icon-${s.icon}">${this.getIcon(s.icon, s.icon)}</div>
            <h3>${s.title}</h3>
            <p>${s.description}</p>
            <div class="card-meta">
              <span class="price">${s.price}</span>
              <span class="duration">${s.duration}</span>
            </div>

            ${prep ? `
              <div class="service-prep">
                <h4>Patient Preparation</h4>
                <ul>
                  ${prep.map(item => `<li>${item}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            <a href="${s.ctaHref}" class="btn btn-accent btn-sm" style="margin-top: 15px;">${s.ctaText}</a>
          </div>
        `;
      }).join('');
    }

    // Mission
    const mission = document.querySelector('.mission-section .container');
    if (mission && data.mission) {
      mission.querySelector('h2').textContent = data.mission.title;
      mission.querySelector('p').textContent = data.mission.text;
    }

    // Resources
    const resGrid = document.querySelector('.resources-grid');
    if (resGrid && data.resources) {
      resGrid.innerHTML = data.resources.items.map(r => `
        <div class="resource-card fade-in">
          <div class="res-icon icon-${r.icon}">${this.getIcon(r.icon, r.icon)}</div>
          <h3>${r.title}</h3>
          <p>${r.description}</p>
          <a href="${r.ctaHref}" class="btn btn-accent btn-sm">${r.ctaText}</a>
        </div>
      `).join('');
    }

    // Testimonials
    const testSection = document.querySelector('.testimonials-section');
    const testGrid = document.querySelector('.testimonials-grid');
    if (testSection && testGrid && data.testimonials) {
      testSection.querySelector('.section-badge').textContent = data.testimonials.badge;
      testSection.querySelector('h2').textContent = data.testimonials.title;
      testGrid.innerHTML = data.testimonials.items.map(t => `
        <div class="testimonial-card fade-in">
          <div class="quote-icon">“</div>
          <p class="testimonial-text">${t.text}</p>
          <div class="testimonial-author">
            <strong>${t.name}</strong>
            <span>${t.role}</span>
          </div>
        </div>
      `).join('');
    }
  },

  /* ---------- Services Page ---------- */

  async renderServices() {
    const data = await this.load('services.json');
    if (!data) return;

    const banner = document.querySelector('.page-banner');
    if (banner) {
      banner.querySelector('h1').textContent = data.banner.title;
      banner.querySelector('p').textContent = data.banner.subtitle;
    }

    const grid = document.querySelector('#services-offered .services-grid');
    if (grid) {
      grid.innerHTML = data.services.map(s => `
        <div class="service-card fade-in">
          <div class="card-icon icon-${s.icon}">${this.getIcon(s.icon, s.icon)}</div>
          <div class="card-meta">
            <span class="price">${s.price}</span>
            <span class="duration">${s.duration}</span>
          </div>
          <h3>${s.number}. ${s.title}</h3>
          <p>${s.description}</p>
          
          ${s.prep ? `
            <div class="service-prep">
              <h4>Patient Preparation</h4>
              <ul>
                ${s.prep.map(item => `<li>${item}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          <a href="${s.ctaHref}" class="btn btn-primary btn-sm" style="margin-top: 15px;">${s.ctaText}</a>
        </div>
      `).join('');
    }

    const notGrid = document.querySelector('#services-not-offered .services-grid');
    if (notGrid && data.notOffered) {
      notGrid.innerHTML = data.notOffered.items.map(n => `
        <div class="service-card fade-in" style="border-left:4px solid var(--primary); display: flex; align-items: flex-start; gap: 15px;">
          <div style="color: var(--primary); margin-top: 5px;">${this.getIcon('alert', '❌')}</div>
          <div>
            <h3>${n.title}</h3>
            <p>${n.description}</p>
          </div>
        </div>
      `).join('');
    }
  },

  /* ---------- Team Page ---------- */

  async renderTeam() {
    const data = await this.load('team.json');
    if (!data) return;

    const banner = document.querySelector('.page-banner');
    if (banner) {
      banner.querySelector('h1').textContent = data.banner.title;
      banner.querySelector('p').textContent = data.banner.subtitle;
    }

    const grid = document.querySelector('.team-grid');
    if (grid) {
      grid.innerHTML = data.members.map(m => {
        const photoContent = m.photo
          ? `<img src="${m.photo}" alt="${m.name}">`
          : `<span class="photo-placeholder">${this.getIcon(m.iconName, m.photoIcon)}</span>`;
        return `
          <div class="team-card fade-in">
            <div class="card-photo">${photoContent}</div>
            <div class="card-body">
              <div class="card-role">${m.role}</div>
              <h3>${m.name}</h3>
              <p>${m.bio}</p>
            </div>
          </div>
        `;
      }).join('');
    }
  },

  /* ---------- FAQ Page ---------- */

  async renderFAQ() {
    const data = await this.load('faq.json');
    if (!data) return;

    const banner = document.querySelector('.page-banner');
    if (banner) {
      banner.querySelector('h1').textContent = data.banner.title;
      banner.querySelector('p').textContent = data.banner.subtitle;
    }

    const list = document.querySelector('.faq-list');
    if (list) {
      list.innerHTML = data.questions.map(q => `
        <div class="faq-item fade-in">
          <button class="faq-question">
            ${q.question}
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">
            <div class="faq-answer-inner">${q.answer}</div>
          </div>
        </div>
      `).join('');
    }
  },

  /* ---------- Contact Page ---------- */

  async renderContact() {
    const data = await this.load('contact.json');
    if (!data) return;

    const banner = document.querySelector('.page-banner');
    if (banner) {
      banner.querySelector('h1').textContent = data.banner.title;
      banner.querySelector('p').textContent = data.banner.subtitle;
    }

    const infoContainer = document.querySelector('#contact-info');
    if (infoContainer) {
      infoContainer.innerHTML = data.infoCards.map(c => `
        <div class="contact-info-card">
          <div class="info-icon icon-${c.icon}">${this.getIcon(c.icon, c.icon)}</div>
          <h3>${c.title}</h3>
          <p>${c.html}</p>
        </div>
      `).join('');
    }
  },

  /* ---------- Recovery Protocols Page ---------- */

  async renderProtocols() {
    const data = await this.load('protocols.json');
    if (!data) return;

    const banner = document.querySelector('.page-banner');
    if (banner) {
      banner.querySelector('h1').textContent = data.banner.title;
      banner.querySelector('p').textContent = data.banner.subtitle;
    }

    const grid = document.querySelector('#protocols-grid');
    if (grid) {
      grid.innerHTML = data.protocols.map(p => `
        <div class="service-card fade-in" style="height: 100%;">
          <div class="card-icon icon-${p.icon}">${this.getIcon(p.icon, p.icon)}</div>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div style="margin-top: 15px; border-top: 1px solid var(--border-light); padding-top: 15px;">
            <ul style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: 8px;">
              ${p.steps.map(s => `<li style="font-size: 0.9rem; color: var(--text-muted); display: flex; gap: 8px;">
                <span style="color: var(--primary);">•</span> ${s}
              </li>`).join('')}
            </ul>
          </div>
          <div class="card-meta" style="margin-top: 20px;">
            <span class="duration" style="font-weight: 600;">Est. Time: ${p.estimatedTime}</span>
          </div>
        </div>
      `).join('');
    }
  },

  /* ---------- Wellness Hub Page ---------- */

  async renderHub() {
    const data = await this.load('hub.json');
    if (!data) return;

    const banner = document.querySelector('.page-banner');
    if (banner) {
      banner.querySelector('h1').textContent = data.banner.title;
      banner.querySelector('p').textContent = data.banner.subtitle;
    }

    const container = document.querySelector('#hub-container');
    if (container) {
      container.innerHTML = data.sections.map(sec => `
        <section class="section ${sec.title === 'Video Education' ? '' : 'section-alt'}">
          <div class="container">
            <div class="section-header fade-in">
              <h2>${sec.title}</h2>
              <p>${sec.subtitle}</p>
            </div>
            <div class="services-grid">
              ${sec.items.map(item => `
                <div class="service-card fade-in" style="border-top: 4px solid var(--primary);">
                  <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--primary); font-weight: 700; margin-bottom: 8px;">
                    ${item.type} ${item.duration ? `• ${item.duration}` : ''}
                  </div>
                  <h3>${item.title}</h3>
                  <p>${item.description}</p>
                  <a href="${item.link}" class="btn btn-accent btn-sm" style="margin-top: 15px;">View Resource</a>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      `).join('');
    }
  },

  /* ---------- Triage Assistant Page ---------- */

  async renderTriage() {
    const data = await this.load('triage.json');
    if (!data || !data.triage) return;

    const triage = data.triage;
    const container = document.querySelector('#triage-card');
    if (!container) return;

    let currentState = triage.startNode;

    const renderNode = (nodeKey) => {
      const node = triage.nodes[nodeKey];
      if (!node) return;

      container.classList.add('fade-out');

      setTimeout(() => {
        if (node.type === 'result') {
          container.innerHTML = `
            <div class="triage-result">
              <div class="result-badge">Recommendation</div>
              <h2>${node.title}</h2>
              <p>${node.description}</p>
              <div class="triage-actions">
                <a href="${node.url}" class="btn btn-primary">${node.cta}</a>
                ${node.secondaryUrl ? `<a href="${node.secondaryUrl}" class="btn btn-outline-dark">${node.secondaryText}</a>` : ''}
                <button class="btn-text" id="restart-triage" style="margin-top: 20px; color: var(--text-muted); font-size: 0.85rem; cursor: pointer; background: none; border: none; text-decoration: underline;">Start Over</button>
              </div>
            </div>
          `;
          document.getElementById('restart-triage')?.addEventListener('click', () => renderNode(triage.startNode));
        } else {
          container.innerHTML = `
            <div class="triage-question">
              <div class="step-indicator">Step ${this.getStepNumber(nodeKey, triage)}</div>
              <h2>${node.question}</h2>
              <div class="triage-options">
                ${node.options.map(opt => `
                  <button class="triage-option-btn" data-next="${opt.next}">
                    <span>${opt.text}</span>
                    <span class="icon-chevron">→</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `;

          container.querySelectorAll('.triage-option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              renderNode(btn.dataset.next);
            });
          });
        }

        container.classList.remove('fade-out');
        container.classList.add('fade-in');
      }, 300);
    };

    // Helper to get step number (mock for now, or could compute)
    this.getStepNumber = (key, triage) => {
      if (key === triage.startNode) return 1;
      return 2; // Simple version
    };

    renderNode(currentState);
  }
};

/* Auto-detect page and render content */
document.addEventListener('DOMContentLoaded', async () => {
  await ContentLoader.renderNav();

  const path = window.location.pathname.split('/').pop() || 'index.html';
  const page = path.endsWith('.html') ? path : (path === '' ? 'index.html' : path + '.html');

  switch (page) {
    case 'index.html':
      await ContentLoader.renderHome();
      break;
    case 'services.html':
      await ContentLoader.renderServices();
      break;
    case 'team.html':
      await ContentLoader.renderTeam();
      break;
    case 'faq.html':
      await ContentLoader.renderFAQ();
      break;
    case 'contact.html':
      await ContentLoader.renderContact();
      break;
    case 'protocols.html':
      await ContentLoader.renderProtocols();
      break;
    case 'hub.html':
      await ContentLoader.renderHub();
      break;
    case 'triage.html':
      await ContentLoader.renderTriage();
      break;
  }

  // Re-init scroll animations for dynamically inserted elements
  if (typeof initScrollAnimations === 'function') initScrollAnimations();
  if (typeof initFAQ === 'function') initFAQ();
  if (typeof initThemeSwitcher === 'function') initThemeSwitcher();
});
