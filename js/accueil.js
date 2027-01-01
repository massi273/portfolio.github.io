(async function initAccueil() {
  const main = document.getElementById('mainContent');
  const closeMobileMenu = PortfolioXML.setupMobileMenu() || (() => {});
  const { el, iconEl, safeUrl, safeEmail, text, t } = PortfolioXML;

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

    const infoItem = (label, value) =>
      el('div', { className: 'info-item' }, `${label}: `, el('span', { textContent: value }));

    const infoBanner = el(
      'div',
      { className: 'card info-banner' },
      el(
        'div',
        { className: 'info-row' },
        infoItem(t('info.nom'), text(p, 'nom')),
        infoItem(t('info.prenom'), text(p, 'prenom')),
        el('div', { className: 'info-item' }, `${t('info.adresse')} : `, el('span', { textContent: text(p, 'adresse') })),
        infoItem(t('info.telephone'), text(p, 'telephone'))
      ),
      el(
        'div',
        { className: 'info-row info-row--centered' },
        infoItem(t('info.email'), text(p, 'email'))
      )
    );

    const eduEntries = Array.from(state.formations.querySelectorAll('formation')).map((f) => {
      const icone = f.getAttribute('icone') || 'graduation';
      return el(
        'div',
        { className: 'edu-entry' },
        el('div', { className: 'edu-icon' }, iconEl(icone)),
        el('div', { textContent: text(f, 'titre') })
      );
    });

    const eduCard = el('article', { className: 'card edu-card' }, eduEntries);

    const socialCards = Array.from(p.querySelectorAll('reseaux > reseau')).map((r) => {
      const id = r.getAttribute('id') || 'info';
      const titre = t(`info.title.${id}`, text(r, 'titre'));
      const username = text(r, 'username');
      const url = safeUrl(text(r, 'url', '#'), 'href', '#');
      const bouton = t(`info.btn.${id}`, text(r, 'bouton', 'Ouvrir'));

      return el(
        'article',
        { className: 'card social-card' },
        el(
          'div',
          null,
          el(
            'div',
            { className: 'social-header' },
            el('div', { className: 'social-icon' }, iconEl(id)),
            el('span', { textContent: titre })
          ),
          el('div', {
            className: 'social-body',
            style: { marginTop: '16px' },
            textContent: username ? `${t('info.username')}: ${username}` : ''
          })
        ),
        el('a', {
          className: 'btn-dark',
          href: url,
          target: '_blank',
          rel: 'noopener noreferrer',
          textContent: bouton
        })
      );
    });

    const profileGrid = el('div', { className: 'profile-grid' }, eduCard, socialCards);

    const attachName = el('span', {
      className: 'attachment-name',
      id: 'attachmentName',
      textContent: state.selectedFileName
    });
    const attachInput = el('input', { type: 'file', id: 'attachmentInput', hidden: true });
    const attachBtn = el(
      'button',
      {
        type: 'button',
        className: 'icon-btn',
        id: 'attachBtn',
        title: t('contact.attachTitle'),
        'aria-label': t('contact.attachTitle')
      },
      iconEl('paperclip')
    );
    const sendBtn = el(
      'button',
      {
        type: 'submit',
        className: 'icon-btn',
        title: t('contact.sendTitle'),
        'aria-label': t('contact.sendTitle')
      },
      iconEl('send')
    );

    const senderInput = el('input', {
      type: 'email',
      id: 'senderEmail',
      className: 'contact-input',
      placeholder: t('contact.emailPlaceholder'),
      required: true
    });
    const messageArea = el('textarea', {
      id: 'messageBody',
      className: 'contact-textarea',
      placeholder: t('contact.msgPlaceholder'),
      required: true
    });

    const contactForm = el(
      'form',
      { className: 'card contact-card', id: 'contactForm' },
      el(
        'div',
        { className: 'contact-header' },
        el(
          'label',
          { for: 'senderEmail', className: 'contact-label' },
          iconEl('mail'),
          el('span', { textContent: t('contact.label') })
        ),
        el('div', { className: 'contact-email-wrap' }, senderInput)
      ),
      el(
        'div',
        { className: 'message-box' },
        messageArea,
        el('div', { className: 'message-actions' }, attachName, attachInput, attachBtn, sendBtn)
      )
    );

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
      const targetEmail = safeEmail(text(state.profil, 'email'), '');
      const sender = senderInput.value.trim();
      const body = messageArea.value.trim();

      if (!sender || !body) {
        PortfolioXML.showToast(t('contact.fillRequired'));
        return;
      }
      if (!targetEmail) {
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

    main.replaceChildren(el('section', { className: 'section-view' }, infoBanner, profileGrid, contactForm));
  }

  function renderProjets() {
    const nodes = Array.from(state.projets.querySelectorAll('projet'));
    const typeMap = {
      mobile: { label: t('projects.type.mobile'), icon: 'phone' },
      web: { label: t('projects.type.web'), icon: 'globe' },
      desktop: { label: t('projects.type.desktop'), icon: 'desktop' },
      systeme: { label: t('projects.type.systeme'), icon: 'terminal' }
    };

    const cards = nodes.map((node) => {
      const id = node.getAttribute('id') || '';
      const encodedId = encodeURIComponent(id);
      const titre = text(node, 'titre');
      const type = text(node, 'type', 'web');
      const date = text(node, 'date');
      const resume = text(node, 'resume');
      const image = safeUrl(text(node, 'image'), 'media', '');
      const github = safeUrl(text(node, 'github'), 'href', '');
      const live = safeUrl(text(node, 'live'), 'href', '');
      const typeMeta = typeMap[type] || { label: t('projects.type.web'), icon: 'globe' };

      const fallback = el(
        'div',
        { className: 'project-thumb-fallback', hidden: Boolean(image) },
        iconEl(typeMeta.icon),
        el('span', { textContent: titre })
      );

      const thumbChildren = [];
      if (image) {
        const img = el('img', {
          src: image,
          alt: titre,
          dataset: { fallbackIcon: type }
        });
        const showFallback = () => {
          img.hidden = true;
          fallback.hidden = false;
        };
        img.addEventListener('error', showFallback);
        img.addEventListener('load', () => {
          if (img.naturalWidth === 0) showFallback();
        });
        thumbChildren.push(img);
      }
      thumbChildren.push(fallback, el('span', { className: 'project-badge', textContent: typeMeta.label }));

      const tagsEl = el(
        'div',
        { className: 'tags-list' },
        Array.from(node.querySelectorAll('tag')).map((tag) =>
          el('span', { className: 'tag', textContent: tag.textContent.trim() })
        )
      );

      const footerButtons = [
        el('a', {
          className: 'btn-dark',
          href: `projet.html?id=${encodedId}`,
          textContent: t('projects.details')
        }),
        el(
          'a',
          { className: 'btn-simulate', href: `projet.html?id=${encodedId}#simulateur` },
          iconEl('play'),
          el('span', { textContent: t('projects.simulate') })
        )
      ];

      if (live) {
        footerButtons.push(
          el('a', {
            className: 'btn-outline',
            href: live,
            target: '_blank',
            rel: 'noopener noreferrer',
            textContent: t('projects.live')
          })
        );
      }
      if (github) {
        footerButtons.push(
          el('a', {
            className: 'btn-outline',
            href: github,
            target: '_blank',
            rel: 'noopener noreferrer',
            textContent: t('projects.github')
          })
        );
      }

      return el(
        'article',
        { className: 'card project-card' },
        el('div', { className: 'project-thumb' }, thumbChildren),
        el(
          'div',
          { className: 'project-content' },
          el(
            'div',
            { className: 'project-top' },
            el('h3', { className: 'project-title', textContent: titre }),
            el('span', { className: 'project-date', textContent: date })
          ),
          el('p', { className: 'project-desc', textContent: resume }),
          tagsEl,
          el('div', { className: 'project-footer' }, footerButtons)
        )
      );
    });

    const subtitle = t('projects.subtitle')
      .replace('{n}', String(nodes.length))
      .replace('{s}', nodes.length > 1 ? 's' : '');

    main.replaceChildren(
      el(
        'section',
        { className: 'section-view' },
        el(
          'div',
          { className: 'section-header' },
          el('h1', { className: 'section-title', textContent: t('projects.title') }),
          el('span', { className: 'section-subtitle', textContent: subtitle })
        ),
        el('div', { className: 'projects-grid' }, cards)
      )
    );

    main.querySelectorAll('.project-thumb img').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) {
        img.hidden = true;
        const fb = img.nextElementSibling;
        if (fb) fb.hidden = false;
      }
    });
  }

  function renderExperiences() {
    const rawNodes = Array.from(state.experiences.querySelectorAll('experience'));

    const items = rawNodes.map((node) => {
      const poste = text(node, 'poste');
      const attrType = (node.getAttribute('type') || '').toLowerCase();
      const type = attrType === 'stage' || attrType === 'projet'
        ? attrType
        : (/stage/i.test(poste) ? 'stage' : 'projet');

      return {
        type,
        poste,
        entreprise: text(node, 'entreprise'),
        periode: text(node, 'periode'),
        lieu: text(node, 'lieu'),
        description: text(node, 'description'),
        tags: Array.from(node.querySelectorAll('tag'))
          .map((tag) => tag.textContent.trim())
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

    const tabs = [
      { id: 'all', label: t('exp.all'), count: counts.all },
      { id: 'stage', label: t('exp.stage'), count: counts.stage },
      { id: 'projet', label: t('exp.projet'), count: counts.projet }
    ];

    const filterBar = el(
      'nav',
      { className: 'exp-filter-bar', role: 'tablist', 'aria-label': 'Filtrer les expériences' },
      tabs.map((tab) => {
        const btn = el(
          'button',
          {
            type: 'button',
            className: 'exp-tab' + (filter === tab.id ? ' active' : ''),
            dataset: { expFilter: tab.id },
            role: 'tab',
            'aria-selected': String(filter === tab.id)
          },
          el('span', { textContent: tab.label }),
          el('span', { className: 'exp-tab-count', textContent: String(tab.count) })
        );
        btn.addEventListener('click', () => {
          if (tab.id === state.expFilter) return;
          state.expFilter = tab.id;
          renderExperiences();
        });
        return btn;
      })
    );

    const timelineContent = visible.length
      ? visible.map((item) => {
          const isStage = item.type === 'stage';
          const metaChips = [];
          if (item.periode) {
            metaChips.push(
              el('span', { className: 'exp-chip' }, iconEl('calendar'), el('span', { textContent: item.periode }))
            );
          }
          if (item.lieu) {
            metaChips.push(
              el('span', { className: 'exp-chip' }, iconEl('pin'), el('span', { textContent: item.lieu }))
            );
          }

          return el(
            'div',
            { className: 'exp-item' + (isStage ? ' is-stage' : '') },
            el('div', { className: 'exp-marker', 'aria-hidden': 'true' }),
            el(
              'article',
              { className: 'card exp-card' + (isStage ? ' is-stage' : '') },
              el(
                'div',
                { className: 'exp-header' },
                el(
                  'div',
                  { className: 'exp-heading' },
                  el('span', {
                    className: 'exp-type-badge' + (isStage ? ' is-stage' : ''),
                    textContent: isStage ? t('exp.badge.stage') : t('exp.badge.projet')
                  }),
                  el('h3', { className: 'exp-role', textContent: item.poste }),
                  item.entreprise ? el('div', { className: 'exp-company', textContent: item.entreprise }) : null
                ),
                metaChips.length ? el('div', { className: 'exp-meta' }, metaChips) : null
              ),
              item.description ? el('p', { className: 'exp-desc', textContent: item.description }) : null,
              item.tags.length
                ? el('div', { className: 'tags-list' }, item.tags.map((tg) => el('span', { className: 'tag', textContent: tg })))
                : null
            )
          );
        })
      : [el('div', { className: 'card exp-empty', textContent: t('exp.empty') })];

    main.replaceChildren(
      el(
        'section',
        { className: 'section-view' },
        el(
          'div',
          { className: 'section-header' },
          el('h1', { className: 'section-title', textContent: t('exp.title') }),
          el('span', {
            className: 'section-subtitle',
            textContent: `${counts.stage} ${t('exp.stage')} · ${counts.projet} ${t('exp.projet')}`
          })
        ),
        filterBar,
        el('div', { className: 'exp-timeline' + (visible.length === 1 ? ' is-single' : '') }, timelineContent)
      )
    );
  }

  function renderCompetences() {
    const cats = Array.from(state.competences.querySelectorAll('categorie'));

    const cards = cats.map((cat) => {
      const nom = cat.getAttribute('nom') || 'Compétences';
      const rows = Array.from(cat.querySelectorAll('competence')).map((c) => {
        const label = c.getAttribute('nom') || '';
        const niveau = Math.min(100, Math.max(0, parseInt(c.getAttribute('niveau') || '0', 10) || 0));
        return el(
          'div',
          { className: 'skill-row' },
          el(
            'div',
            { className: 'skill-info' },
            el('span', { textContent: label }),
            el('span', { textContent: `${niveau}%` })
          ),
          el(
            'div',
            { className: 'skill-bar' },
            el('div', { className: 'skill-fill', style: { width: `${niveau}%` } })
          )
        );
      });

      return el(
        'article',
        { className: 'card' },
        el('h3', { className: 'skill-cat-title', textContent: nom }),
        el('div', { className: 'skill-items' }, rows)
      );
    });

    main.replaceChildren(
      el(
        'section',
        { className: 'section-view' },
        el(
          'div',
          { className: 'section-header' },
          el('h1', { className: 'section-title', textContent: t('skills.title') }),
          el('span', { className: 'section-subtitle', textContent: t('skills.subtitle') })
        ),
        el('div', { className: 'skills-grid' }, cards)
      )
    );
  }

  function renderParametres() {
    const prefs = PortfolioXML.loadPrefs();

    const makeOptionBtn = (prefKey, value, label, colorHex = '') => {
      const btn = el(
        'button',
        {
          type: 'button',
          className: 'option-btn' + (prefs[prefKey] === value ? ' active' : '')
        },
        colorHex ? el('span', { className: 'color-dot', style: { background: colorHex } }) : null,
        label
      );
      btn.addEventListener('click', () => {
        const next = { ...PortfolioXML.loadPrefs(), [prefKey]: value };
        PortfolioXML.savePrefs(next);
        renderParametres();
        PortfolioXML.showToast(label);
      });
      return btn;
    };

    const langGrid = el(
      'div',
      { className: 'lang-grid' },
      PortfolioXML.LANGUAGES.map((l) => {
        const btn = el(
          'button',
          {
            type: 'button',
            className: 'lang-btn' + (prefs.lang === l.code ? ' active' : '')
          },
          el('span', { className: 'lang-flag', 'aria-hidden': 'true', textContent: l.flag }),
          el(
            'span',
            { className: 'lang-meta' },
            el('span', { className: 'lang-native', textContent: l.native }),
            el('span', { className: 'lang-sub', textContent: l.label })
          )
        );
        btn.addEventListener('click', () => {
          const next = { ...PortfolioXML.loadPrefs(), lang: l.code };
          PortfolioXML.savePrefs(next);
          PortfolioXML.renderSidebarNav(state.sections, state.activeSection, (id) => navigate(id));
          renderParametres();
          PortfolioXML.showToast(`${PortfolioXML.t('settings.toast.lang')} : ${l.native}`);
        });
        return btn;
      })
    );

    const settingCard = (titleKey, descKey, content, full = false) =>
      el(
        'article',
        { className: 'card setting-group' + (full ? ' settings-card-full' : '') },
        el(
          'div',
          null,
          el('h3', { className: 'setting-title', textContent: t(titleKey) }),
          el('p', { className: 'setting-desc', textContent: t(descKey) })
        ),
        content
      );

    const resetBtn = el('button', {
      type: 'button',
      className: 'btn-outline',
      id: 'resetPrefsBtn',
      textContent: t('settings.reset.btn')
    });
    resetBtn.addEventListener('click', () => {
      PortfolioXML.savePrefs(PortfolioXML.DEFAULT_PREFS);
      PortfolioXML.renderSidebarNav(state.sections, state.activeSection, (id) => navigate(id));
      renderParametres();
      PortfolioXML.showToast(PortfolioXML.t('settings.reset.toast'));
    });

    main.replaceChildren(
      el(
        'section',
        { className: 'section-view' },
        el(
          'div',
          { className: 'section-header' },
          el('h1', { className: 'section-title', textContent: t('settings.title') }),
          el('span', { className: 'section-subtitle', textContent: t('settings.subtitle') })
        ),
        el(
          'div',
          { className: 'settings-grid' },
          settingCard('settings.lang.title', 'settings.lang.desc', langGrid, true),
          settingCard(
            'settings.theme.title',
            'settings.theme.desc',
            el(
              'div',
              { className: 'option-row' },
              makeOptionBtn('theme', 'light', t('settings.theme.light')),
              makeOptionBtn('theme', 'dark', t('settings.theme.dark')),
              makeOptionBtn('theme', 'system', t('settings.theme.system'))
            )
          ),
          settingCard(
            'settings.accent.title',
            'settings.accent.desc',
            el(
              'div',
              { className: 'option-row' },
              makeOptionBtn('accent', 'teal', t('settings.accent.teal'), '#28c2bc'),
              makeOptionBtn('accent', 'green', t('settings.accent.green'), '#22c55e'),
              makeOptionBtn('accent', 'blue', t('settings.accent.blue'), '#38bdf8'),
              makeOptionBtn('accent', 'purple', t('settings.accent.purple'), '#a78bfa'),
              makeOptionBtn('accent', 'orange', t('settings.accent.orange'), '#fb923c')
            )
          ),
          settingCard(
            'settings.font.title',
            'settings.font.desc',
            el(
              'div',
              { className: 'option-row' },
              makeOptionBtn('font', 'small', t('settings.font.small')),
              makeOptionBtn('font', 'normal', t('settings.font.normal')),
              makeOptionBtn('font', 'large', t('settings.font.large'))
            )
          ),
          settingCard(
            'settings.border.title',
            'settings.border.desc',
            el(
              'div',
              { className: 'option-row' },
              makeOptionBtn('border', 'bold', t('settings.border.bold')),
              makeOptionBtn('border', 'soft', t('settings.border.soft'))
            )
          ),
          settingCard(
            'settings.layout.title',
            'settings.layout.desc',
            el(
              'div',
              { className: 'option-row' },
              makeOptionBtn('layout', 'full', t('settings.layout.full')),
              makeOptionBtn('layout', 'centered', t('settings.layout.centered'))
            )
          ),
          settingCard(
            'settings.motion.title',
            'settings.motion.desc',
            el(
              'div',
              { className: 'option-row' },
              makeOptionBtn('motion', 'on', t('settings.motion.on')),
              makeOptionBtn('motion', 'reduced', t('settings.motion.reduced'))
            )
          ),
          settingCard('settings.reset.title', 'settings.reset.desc', el('div', { className: 'option-row' }, resetBtn), true)
        )
      )
    );
  }

  function renderApropos() {
    const cvUrl = safeUrl(text(state.profil, 'cv', 'assets/cv.pdf'), 'href', '#');
    const nom = `${text(state.profil, 'prenom')} ${text(state.profil, 'nom')}`.trim();

    const gotoBtn = el('button', {
      type: 'button',
      className: 'btn-outline',
      id: 'gotoProjectsBtn',
      textContent: t('about.explore')
    });
    gotoBtn.addEventListener('click', () => navigate('projets'));

    main.replaceChildren(
      el(
        'section',
        { className: 'section-view' },
        el(
          'div',
          { className: 'section-header' },
          el('h1', { className: 'section-title', textContent: t('about.title') }),
          el('span', { className: 'section-subtitle', textContent: t('about.subtitle') })
        ),
        el(
          'article',
          { className: 'card' },
          el('h3', { className: 'skill-cat-title', textContent: t('about.how') }),
          el(
            'ul',
            { className: 'about-list' },
            el('li', null, `${t('about.li1')} `, el('strong', { textContent: nom }), '.'),
            el('li', { textContent: t('about.li2') }),
            el('li', { textContent: t('about.li3') }),
            el('li', { textContent: t('about.li4') })
          ),
          el(
            'div',
            { style: { marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '10px' } },
            el('a', {
              className: 'btn-dark',
              style: { width: 'auto' },
              href: cvUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              textContent: t('about.cv')
            }),
            gotoBtn
          )
        )
      )
    );
  }
})();
