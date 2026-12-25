(async function initAccueil() {
  const main = document.getElementById('mainContent');
  const closeMobileMenu = PortfolioXML.setupMobileMenu() || (() => {});

  const state = {
    profil: null,
    formations: null,
    experiences: null,
    competences: null,
    projets: null,
    sections: null,
    activeSection: 'informations',
    expFilter: 'all',
    selectedFileName: ''
  };

  try {
    const [profil, formations, experiences, competences, projets, sections] = await Promise.all([
      PortfolioXML.loadXML('data/profil.xml'),
      PortfolioXML.loadXML('data/formations.xml'),
      PortfolioXML.loadXML('data/experiences.xml'),
      PortfolioXML.loadXML('data/competences.xml'),
      PortfolioXML.loadXML('data/projets.xml'),
      PortfolioXML.loadXML('data/sections.xml')
    ]);

    state.profil = profil;
    state.formations = formations;
    state.experiences = experiences;
    state.competences = competences;
    state.projets = projets;
    state.sections = sections;

    PortfolioXML.applyBrand(profil);

    const validIds = Array.from(sections.querySelectorAll('section')).map((s) => s.getAttribute('id'));
    const defaultNode = sections.querySelector('section[actif="true"]') || sections.querySelector('section');
    const hashId = window.location.hash.replace('#', '');
    state.activeSection = validIds.includes(hashId)
      ? hashId
      : (defaultNode ? defaultNode.getAttribute('id') : 'informations');

    const brandCard = document.getElementById('brandCard');
    if (brandCard) {
      brandCard.addEventListener('click', (e) => {
        e.preventDefault();
        navigate('informations');
      });
    }

    window.addEventListener('hashchange', () => {
      const next = window.location.hash.replace('#', '');
      if (validIds.includes(next) && next !== state.activeSection) {
        navigate(next, false);
      }
    });

    renderAll();
  } catch (error) {
    console.error(error);
    PortfolioXML.renderLoadError(main, error);
  }

  function navigate(sectionId, updateHash = true) {
    state.activeSection = sectionId;
    if (updateHash) {
      history.replaceState(null, '', `#${sectionId}`);
    }
    closeMobileMenu();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderAll() {
    PortfolioXML.renderSidebarNav(state.sections, state.activeSection, (id) => navigate(id));

    switch (state.activeSection) {
      case 'informations':
        renderInformations();
        break;
      case 'projets':
        renderProjets();
        break;
      case 'experiences':
        renderExperiences();
        break;
      case 'competences':
        renderCompetences();
        break;
      case 'parametres':
        renderParametres();
        break;
      case 'apropos':
        renderApropos();
        break;
      default:
        renderInformations();
    }
  }

  function renderInformations() {
    const p = state.profil;
    const esc = PortfolioXML.escapeHTML;
    const t = PortfolioXML.t;
    const txt = (tag) => esc(PortfolioXML.text(p, tag));

    const formationsHTML = Array.from(state.formations.querySelectorAll('formation'))
      .map((f) => {
        const icone = f.getAttribute('icone') || 'graduation';
        const titre = esc(PortfolioXML.text(f, 'titre'));
        return `
          <div class="edu-entry">
            <div class="edu-icon">${PortfolioXML.icon(icone)}</div>
            <div>${titre}</div>
          </div>
        `;
      })
      .join('');

    const reseauxHTML = Array.from(p.querySelectorAll('reseaux > reseau'))
      .map((r) => {
        const id = r.getAttribute('id') || 'info';
        const titre = esc(t(`info.title.${id}`, PortfolioXML.text(r, 'titre')));
        const username = PortfolioXML.text(r, 'username');
        const url = esc(PortfolioXML.safeUrl(PortfolioXML.text(r, 'url', '#')));
        const bouton = esc(t(`info.btn.${id}`, PortfolioXML.text(r, 'bouton', 'Ouvrir')));
        return `
          <article class="card social-card">
            <div>
              <div class="social-header">
                <div class="social-icon">${PortfolioXML.icon(id)}</div>
                <span>${titre}</span>
              </div>
              <div class="social-body" style="margin-top:16px;">
                ${username ? `${esc(t('info.username'))}: ${esc(username)}` : ''}
              </div>
            </div>
            <a class="btn-dark" href="${url}" target="_blank" rel="noopener noreferrer">${bouton}</a>
          </article>
        `;
      })
      .join('');

    main.innerHTML = `
      <section class="section-view">
        <div class="card info-banner">
          <div class="info-row">
            <div class="info-item">${esc(t('info.nom'))}: <span>${txt('nom')}</span></div>
            <div class="info-item">${esc(t('info.prenom'))}: <span>${txt('prenom')}</span></div>
            <div class="info-item">${esc(t('info.adresse'))} : <span>${txt('adresse')}</span></div>
            <div class="info-item">${esc(t('info.telephone'))}: <span>${txt('telephone')}</span></div>
          </div>
          <div class="info-row info-row--centered">
            <div class="info-item">${esc(t('info.email'))}: <span>${txt('email')}</span></div>
          </div>
        </div>

        <div class="profile-grid">
          <article class="card edu-card">
            ${formationsHTML}
          </article>
          ${reseauxHTML}
        </div>

        <form class="card contact-card" id="contactForm">
          <div class="contact-header">
            <label for="senderEmail" class="contact-label">
              ${PortfolioXML.icon('mail')}
              <span>${esc(t('contact.label'))}</span>
            </label>
            <div class="contact-email-wrap">
              <input
                type="email"
                id="senderEmail"
                class="contact-input"
                placeholder="${esc(t('contact.emailPlaceholder'))}"
                required
              />
            </div>
          </div>

          <div class="message-box">
            <textarea
              id="messageBody"
              class="contact-textarea"
              placeholder="${esc(t('contact.msgPlaceholder'))}"
              required
            ></textarea>
            <div class="message-actions">
              <span class="attachment-name" id="attachmentName">${esc(state.selectedFileName)}</span>
              <input type="file" id="attachmentInput" hidden />
              <button type="button" class="icon-btn" id="attachBtn" title="${esc(t('contact.attachTitle'))}" aria-label="${esc(t('contact.attachTitle'))}">
                ${PortfolioXML.icon('paperclip')}
              </button>
              <button type="submit" class="icon-btn" title="${esc(t('contact.sendTitle'))}" aria-label="${esc(t('contact.sendTitle'))}">
                ${PortfolioXML.icon('send')}
              </button>
            </div>
          </div>
        </form>
      </section>
    `;

    const attachBtn = document.getElementById('attachBtn');
    const attachInput = document.getElementById('attachmentInput');
    const attachName = document.getElementById('attachmentName');
    const contactForm = document.getElementById('contactForm');

    attachBtn.addEventListener('click', () => attachInput.click());
    attachInput.addEventListener('change', () => {
      const file = attachInput.files && attachInput.files[0];
      state.selectedFileName = file ? file.name : '';
      attachName.textContent = state.selectedFileName;
      if (file) {
        PortfolioXML.showToast(`${t('contact.fileSelected')} : ${file.name}`);
      }
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const targetEmail = PortfolioXML.text(state.profil, 'email', 'massinissabrakni@gmail.com');
      const sender = document.getElementById('senderEmail').value.trim();
      const body = document.getElementById('messageBody').value.trim();

      if (!sender || !body) {
        PortfolioXML.showToast(t('contact.fillRequired'));
        return;
      }

      const subject = encodeURIComponent(`Contact Portfolio — ${sender}`);
      const fullBody = encodeURIComponent(
        `De : ${sender}\n` +
        (state.selectedFileName ? `Pièce jointe à ajouter : ${state.selectedFileName}\n` : '') +
        `\n${body}`
      );

      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${fullBody}`;
      PortfolioXML.showToast(t('contact.mailOpened'));
    });
  }

  function renderProjets() {
    const esc = PortfolioXML.escapeHTML;
    const t = PortfolioXML.t;
    const nodes = Array.from(state.projets.querySelectorAll('projet'));

    const cardsHTML = nodes
      .map((node) => {
        const id = esc(node.getAttribute('id') || '');
        const titre = esc(PortfolioXML.text(node, 'titre'));
        const type = PortfolioXML.text(node, 'type', 'web');
        const date = esc(PortfolioXML.text(node, 'date'));
        const resume = esc(PortfolioXML.text(node, 'resume'));
        const image = PortfolioXML.safeUrl(PortfolioXML.text(node, 'image'), '');
        const github = PortfolioXML.safeUrl(PortfolioXML.text(node, 'github'), '');
        const live = PortfolioXML.safeUrl(PortfolioXML.text(node, 'live'), '');
        const tags = Array.from(node.querySelectorAll('tag'))
          .map((tag) => `<span class="tag">${esc(tag.textContent.trim())}</span>`)
          .join('');
        const typeMeta = {
          mobile: { label: t('projects.type.mobile'), icon: 'phone' },
          web: { label: t('projects.type.web'), icon: 'globe' },
          desktop: { label: t('projects.type.desktop'), icon: 'desktop' },
          systeme: { label: t('projects.type.systeme'), icon: 'terminal' }
        }[type] || { label: t('projects.type.web'), icon: 'globe' };
        const fallbackIcon = PortfolioXML.icon(typeMeta.icon);
        const typeLabel = esc(typeMeta.label);

        const thumbHTML = image
          ? `
              <img src="${esc(image)}" alt="${titre}" data-fallback-icon="${esc(type)}" />
              <div class="project-thumb-fallback" hidden>
                ${fallbackIcon}
                <span>${titre}</span>
              </div>
            `
          : `
              <div class="project-thumb-fallback">
                ${fallbackIcon}
                <span>${titre}</span>
              </div>
            `;

        return `
          <article class="card project-card">
            <div class="project-thumb">
              ${thumbHTML}
              <span class="project-badge">${typeLabel}</span>
            </div>
            <div class="project-content">
              <div class="project-top">
                <h3 class="project-title">${titre}</h3>
                <span class="project-date">${date}</span>
              </div>
              <p class="project-desc">${resume}</p>
              <div class="tags-list">${tags}</div>
              <div class="project-footer">
                <a class="btn-dark" href="projet.html?id=${id}">${esc(t('projects.details'))}</a>
                <a class="btn-simulate" href="projet.html?id=${id}#simulateur">
                  ${PortfolioXML.icon('play')}
                  <span>${esc(t('projects.simulate'))}</span>
                </a>
                ${live ? `<a class="btn-outline" href="${esc(live)}" target="_blank" rel="noopener noreferrer">${esc(t('projects.live'))}</a>` : ''}
                ${github ? `<a class="btn-outline" href="${esc(github)}" target="_blank" rel="noopener noreferrer">${esc(t('projects.github'))}</a>` : ''}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const subtitle = t('projects.subtitle')
      .replace('{n}', String(nodes.length))
      .replace('{s}', nodes.length > 1 ? 's' : '');

    main.innerHTML = `
      <section class="section-view">
        <div class="section-header">
          <h1 class="section-title">${esc(t('projects.title'))}</h1>
          <span class="section-subtitle">${esc(subtitle)}</span>
        </div>
        <div class="projects-grid">${cardsHTML}</div>
      </section>
    `;

    main.querySelectorAll('.project-thumb img').forEach((img) => {
      const showFallback = () => {
        img.hidden = true;
        const fallback = img.nextElementSibling;
        if (fallback) fallback.hidden = false;
      };
      img.addEventListener('error', showFallback);
      img.addEventListener('load', () => {
        if (img.naturalWidth === 0) showFallback();
      });
      if (img.complete && img.naturalWidth === 0) showFallback();
    });
  }

  function renderExperiences() {
    const esc = PortfolioXML.escapeHTML;
    const rawNodes = Array.from(state.experiences.querySelectorAll('experience'));

    const items = rawNodes.map((node) => {
      const poste = PortfolioXML.text(node, 'poste');
      const attrType = (node.getAttribute('type') || '').toLowerCase();
      const type = attrType === 'stage' || attrType === 'projet'
        ? attrType
        : (/stage/i.test(poste) ? 'stage' : 'projet');

      return {
        type,
        poste,
        entreprise: PortfolioXML.text(node, 'entreprise'),
        periode: PortfolioXML.text(node, 'periode'),
        lieu: PortfolioXML.text(node, 'lieu'),
        description: PortfolioXML.text(node, 'description'),
        tags: Array.from(node.querySelectorAll('tag'))
          .map((t) => t.textContent.trim())
          .filter(Boolean)
      };
    });

    const counts = {
      all: items.length,
      stage: items.filter((i) => i.type === 'stage').length,
      projet: items.filter((i) => i.type === 'projet').length
    };

    const filter = state.expFilter || 'all';
    const visible = filter === 'all' ? items : items.filter((i) => i.type === filter);

    const t = PortfolioXML.t;
    const tabs = [
      { id: 'all', label: t('exp.all'), count: counts.all },
      { id: 'stage', label: t('exp.stage'), count: counts.stage },
      { id: 'projet', label: t('exp.projet'), count: counts.projet }
    ];

    const filterBarHTML = tabs
      .map(
        (tab) => `
          <button
            type="button"
            class="exp-tab${filter === tab.id ? ' active' : ''}"
            data-exp-filter="${tab.id}"
            role="tab"
            aria-selected="${filter === tab.id}"
          >
            <span>${esc(tab.label)}</span>
            <span class="exp-tab-count">${tab.count}</span>
          </button>
        `
      )
      .join('');

    const timelineHTML = visible.length
      ? visible
          .map((item) => {
            const isStage = item.type === 'stage';
            const typeBadge = isStage ? esc(t('exp.badge.stage')) : esc(t('exp.badge.projet'));
            const metaChips = [
              item.periode
                ? `<span class="exp-chip">${PortfolioXML.icon('calendar')}<span>${esc(item.periode)}</span></span>`
                : '',
              item.lieu
                ? `<span class="exp-chip">${PortfolioXML.icon('pin')}<span>${esc(item.lieu)}</span></span>`
                : ''
            ]
              .filter(Boolean)
              .join('');

            const tagsHTML = item.tags.length
              ? `<div class="tags-list">${item.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>`
              : '';

            return `
              <div class="exp-item${isStage ? ' is-stage' : ''}">
                <div class="exp-marker" aria-hidden="true"></div>
                <article class="card exp-card${isStage ? ' is-stage' : ''}">
                  <div class="exp-header">
                    <div class="exp-heading">
                      <span class="exp-type-badge${isStage ? ' is-stage' : ''}">${typeBadge}</span>
                      <h3 class="exp-role">${esc(item.poste)}</h3>
                      ${item.entreprise ? `<div class="exp-company">${esc(item.entreprise)}</div>` : ''}
                    </div>
                    ${metaChips ? `<div class="exp-meta">${metaChips}</div>` : ''}
                  </div>
                  ${item.description ? `<p class="exp-desc">${esc(item.description)}</p>` : ''}
                  ${tagsHTML}
                </article>
              </div>
            `;
          })
          .join('')
      : `<div class="card exp-empty">${esc(t('exp.empty'))}</div>`;

    main.innerHTML = `
      <section class="section-view">
        <div class="section-header">
          <h1 class="section-title">${esc(t('exp.title'))}</h1>
          <span class="section-subtitle">${counts.stage} ${esc(t('exp.stage'))} · ${counts.projet} ${esc(t('exp.projet'))}</span>
        </div>

        <nav class="exp-filter-bar" role="tablist" aria-label="Filtrer les expériences">
          ${filterBarHTML}
        </nav>

        <div class="exp-timeline${visible.length === 1 ? ' is-single' : ''}">${timelineHTML}</div>
      </section>
    `;

    main.querySelectorAll('[data-exp-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.dataset.expFilter;
        if (nextFilter === state.expFilter) return;
        state.expFilter = nextFilter;
        renderExperiences();
      });
    });
  }

  function renderCompetences() {
    const esc = PortfolioXML.escapeHTML;
    const cats = Array.from(state.competences.querySelectorAll('categorie'));

    const gridHTML = cats
      .map((cat) => {
        const nom = esc(cat.getAttribute('nom') || 'Compétences');
        const items = Array.from(cat.querySelectorAll('competence'))
          .map((c) => {
            const label = esc(c.getAttribute('nom') || '');
            const niveau = Math.min(100, Math.max(0, parseInt(c.getAttribute('niveau') || '0', 10)));
            return `
              <div class="skill-row">
                <div class="skill-info">
                  <span>${label}</span>
                  <span>${niveau}%</span>
                </div>
                <div class="skill-bar">
                  <div class="skill-fill" style="width:${niveau}%"></div>
                </div>
              </div>
            `;
          })
          .join('');

        return `
          <article class="card">
            <h3 class="skill-cat-title">${nom}</h3>
            <div class="skill-items">${items}</div>
          </article>
        `;
      })
      .join('');

    main.innerHTML = `
      <section class="section-view">
        <div class="section-header">
          <h1 class="section-title">${esc(PortfolioXML.t('skills.title'))}</h1>
          <span class="section-subtitle">${esc(PortfolioXML.t('skills.subtitle'))}</span>
        </div>
        <div class="skills-grid">${gridHTML}</div>
      </section>
    `;
  }

  function renderParametres() {
    const prefs = PortfolioXML.loadPrefs();
    const esc = PortfolioXML.escapeHTML;
    const t = PortfolioXML.t;
    const active = (ok) => (ok ? ' active' : '');

    const langBtnsHTML = PortfolioXML.LANGUAGES.map(
      (l) => `
        <button type="button" class="lang-btn${active(prefs.lang === l.code)}" data-lang="${l.code}">
          <span class="lang-flag" aria-hidden="true">${l.flag}</span>
          <span class="lang-meta">
            <span class="lang-native">${esc(l.native)}</span>
            <span class="lang-sub">${esc(l.label)}</span>
          </span>
        </button>
      `
    ).join('');

    main.innerHTML = `
      <section class="section-view">
        <div class="section-header">
          <h1 class="section-title">${esc(t('settings.title'))}</h1>
          <span class="section-subtitle">${esc(t('settings.subtitle'))}</span>
        </div>

        <div class="settings-grid">
          <article class="card setting-group settings-card-full">
            <div>
              <h3 class="setting-title">${esc(t('settings.lang.title'))}</h3>
              <p class="setting-desc">${esc(t('settings.lang.desc'))}</p>
            </div>
            <div class="lang-grid">${langBtnsHTML}</div>
          </article>

          <article class="card setting-group">
            <div>
              <h3 class="setting-title">${esc(t('settings.theme.title'))}</h3>
              <p class="setting-desc">${esc(t('settings.theme.desc'))}</p>
            </div>
            <div class="option-row">
              <button type="button" class="option-btn${active(prefs.theme === 'light')}" data-theme="light">${esc(t('settings.theme.light'))}</button>
              <button type="button" class="option-btn${active(prefs.theme === 'dark')}" data-theme="dark">${esc(t('settings.theme.dark'))}</button>
              <button type="button" class="option-btn${active(prefs.theme === 'system')}" data-theme="system">${esc(t('settings.theme.system'))}</button>
            </div>
          </article>

          <article class="card setting-group">
            <div>
              <h3 class="setting-title">${esc(t('settings.accent.title'))}</h3>
              <p class="setting-desc">${esc(t('settings.accent.desc'))}</p>
            </div>
            <div class="option-row">
              <button type="button" class="option-btn${active(prefs.accent === 'teal')}" data-accent="teal">
                <span class="color-dot" style="background:#28c2bc"></span>${esc(t('settings.accent.teal'))}
              </button>
              <button type="button" class="option-btn${active(prefs.accent === 'green')}" data-accent="green">
                <span class="color-dot" style="background:#22c55e"></span>${esc(t('settings.accent.green'))}
              </button>
              <button type="button" class="option-btn${active(prefs.accent === 'blue')}" data-accent="blue">
                <span class="color-dot" style="background:#38bdf8"></span>${esc(t('settings.accent.blue'))}
              </button>
              <button type="button" class="option-btn${active(prefs.accent === 'purple')}" data-accent="purple">
                <span class="color-dot" style="background:#a78bfa"></span>${esc(t('settings.accent.purple'))}
              </button>
              <button type="button" class="option-btn${active(prefs.accent === 'orange')}" data-accent="orange">
                <span class="color-dot" style="background:#fb923c"></span>${esc(t('settings.accent.orange'))}
              </button>
            </div>
          </article>

          <article class="card setting-group">
            <div>
              <h3 class="setting-title">${esc(t('settings.font.title'))}</h3>
              <p class="setting-desc">${esc(t('settings.font.desc'))}</p>
            </div>
            <div class="option-row">
              <button type="button" class="option-btn${active(prefs.font === 'small')}" data-font="small">${esc(t('settings.font.small'))}</button>
              <button type="button" class="option-btn${active(prefs.font === 'normal')}" data-font="normal">${esc(t('settings.font.normal'))}</button>
              <button type="button" class="option-btn${active(prefs.font === 'large')}" data-font="large">${esc(t('settings.font.large'))}</button>
            </div>
          </article>

          <article class="card setting-group">
            <div>
              <h3 class="setting-title">${esc(t('settings.border.title'))}</h3>
              <p class="setting-desc">${esc(t('settings.border.desc'))}</p>
            </div>
            <div class="option-row">
              <button type="button" class="option-btn${active(prefs.border === 'bold')}" data-border="bold">${esc(t('settings.border.bold'))}</button>
              <button type="button" class="option-btn${active(prefs.border === 'soft')}" data-border="soft">${esc(t('settings.border.soft'))}</button>
            </div>
          </article>

          <article class="card setting-group">
            <div>
              <h3 class="setting-title">${esc(t('settings.layout.title'))}</h3>
              <p class="setting-desc">${esc(t('settings.layout.desc'))}</p>
            </div>
            <div class="option-row">
              <button type="button" class="option-btn${active(prefs.layout === 'full')}" data-layout="full">${esc(t('settings.layout.full'))}</button>
              <button type="button" class="option-btn${active(prefs.layout === 'centered')}" data-layout="centered">${esc(t('settings.layout.centered'))}</button>
            </div>
          </article>

          <article class="card setting-group">
            <div>
              <h3 class="setting-title">${esc(t('settings.motion.title'))}</h3>
              <p class="setting-desc">${esc(t('settings.motion.desc'))}</p>
            </div>
            <div class="option-row">
              <button type="button" class="option-btn${active(prefs.motion === 'on')}" data-motion="on">${esc(t('settings.motion.on'))}</button>
              <button type="button" class="option-btn${active(prefs.motion === 'reduced')}" data-motion="reduced">${esc(t('settings.motion.reduced'))}</button>
            </div>
          </article>

          <article class="card setting-group settings-card-full">
            <div>
              <h3 class="setting-title">${esc(t('settings.reset.title'))}</h3>
              <p class="setting-desc">${esc(t('settings.reset.desc'))}</p>
            </div>
            <div class="option-row">
              <button type="button" class="btn-outline" id="resetPrefsBtn">${esc(t('settings.reset.btn'))}</button>
            </div>
          </article>
        </div>
      </section>
    `;

    const bindPref = (attr, key) => {
      main.querySelectorAll(`[data-${attr}]`).forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset[attr];
          const next = { ...PortfolioXML.loadPrefs(), [key]: val };
          PortfolioXML.savePrefs(next);
          if (key === 'lang') {
            PortfolioXML.renderSidebarNav(state.sections, state.activeSection, (id) => navigate(id));
            renderParametres();
            const langObj = PortfolioXML.LANGUAGES.find((l) => l.code === val);
            PortfolioXML.showToast(`${PortfolioXML.t('settings.toast.lang')} : ${langObj ? langObj.native : val}`);
          } else {
            renderParametres();
            PortfolioXML.showToast(btn.textContent.trim());
          }
        });
      });
    };

    bindPref('lang', 'lang');
    bindPref('theme', 'theme');
    bindPref('accent', 'accent');
    bindPref('font', 'font');
    bindPref('border', 'border');
    bindPref('layout', 'layout');
    bindPref('motion', 'motion');

    document.getElementById('resetPrefsBtn').addEventListener('click', () => {
      PortfolioXML.savePrefs(PortfolioXML.DEFAULT_PREFS);
      PortfolioXML.renderSidebarNav(state.sections, state.activeSection, (id) => navigate(id));
      renderParametres();
      PortfolioXML.showToast(PortfolioXML.t('settings.reset.toast'));
    });
  }

  function renderApropos() {
    const esc = PortfolioXML.escapeHTML;
    const t = PortfolioXML.t;
    const cvUrl = esc(PortfolioXML.text(state.profil, 'cv', 'assets/cv.pdf'));
    const nom = esc(
      `${PortfolioXML.text(state.profil, 'prenom')} ${PortfolioXML.text(state.profil, 'nom')}`
    );

    main.innerHTML = `
      <section class="section-view">
        <div class="section-header">
          <h1 class="section-title">${esc(t('about.title'))}</h1>
          <span class="section-subtitle">${esc(t('about.subtitle'))}</span>
        </div>

        <div class="about-grid">
          <article class="card">
            <h3 class="skill-cat-title">${esc(t('about.how'))}</h3>
            <ul class="about-list">
              <li>${esc(t('about.li1'))} <strong>${nom}</strong>.</li>
              <li>${esc(t('about.li2'))}</li>
              <li>${esc(t('about.li3'))}</li>
              <li>${esc(t('about.li4'))}</li>
            </ul>
            <div style="margin-top:18px; display:flex; flex-wrap:wrap; gap:10px;">
              <a class="btn-dark" style="width:auto;" href="${cvUrl}" target="_blank" rel="noopener noreferrer">${esc(t('about.cv'))}</a>
              <button type="button" class="btn-outline" id="gotoProjectsBtn">${esc(t('about.explore'))}</button>
            </div>
          </article>

          <article class="card">
            <h3 class="skill-cat-title">${esc(t('about.add'))}</h3>
            <pre class="about-code">1. Créer data/projets/mon-projet.xml
2. Ajouter l'entrée dans data/projets.xml
3. Placer les images dans
   assets/images/projets/mon-projet/
4. (Optionnel) Démo dans
   demos/mon-projet/index.html</pre>
          </article>
        </div>
      </section>
    `;

    document.getElementById('gotoProjectsBtn').addEventListener('click', () => navigate('projets'));
  }
})();
