(async function initProjet() {
  const main = document.getElementById('projetMain');
  const { el, iconEl, safeUrl, text, t } = PortfolioXML;
  PortfolioXML.setupMobileMenu();

  const params = new URLSearchParams(window.location.search);
  const requestedId = (params.get('id') || '').trim();

  function renderNotFound() {
    main.replaceChildren(
      el(
        'section',
        { className: 'project-detail-view' },
        el(
          'div',
          { className: 'detail-topbar' },
          el('a', { href: 'index.html#projets', className: 'btn-outline', textContent: t('detail.back') })
        ),
        el(
          'div',
          { className: 'card' },
          el('h1', {
            className: 'detail-title',
            style: { marginBottom: '10px' },
            textContent: t('detail.notFound')
          }),
          el('p', { className: 'detail-text', textContent: t('detail.notFound') })
        )
      )
    );
  }

  try {
    const [profil, sections, projetsIndex] = await Promise.all([
      PortfolioXML.loadXML('data/profil.xml'),
      PortfolioXML.loadXML('data/sections.xml'),
      PortfolioXML.loadXML('data/projets.xml')
    ]);

    PortfolioXML.applyBrand(profil);
    PortfolioXML.renderSidebarNav(sections, 'projets', (sectionId) => {
      window.location.href = `index.html#${sectionId}`;
    });

    if (!requestedId) {
      renderNotFound();
      return;
    }

    const indexEntry = Array.from(projetsIndex.querySelectorAll('projet')).find(
      (node) => node.getAttribute('id') === requestedId
    );
    if (!indexEntry) {
      renderNotFound();
      return;
    }

    const validatedId = indexEntry.getAttribute('id');
    const rawXmlPath = text(indexEntry, 'fichier', '');
    if (!/^data\/projets\/[a-z0-9_-]+\.xml$/i.test(rawXmlPath)) {
      renderNotFound();
      return;
    }

    const detailDoc = await PortfolioXML.loadXML(rawXmlPath);
    renderDetail(detailDoc, validatedId);
  } catch (error) {
    console.error(error);
    renderNotFound();
  }

  function renderDetail(doc, projectId) {
    const root = doc.querySelector('projet');
    if (!root) {
      renderNotFound();
      return;
    }

    const titre = text(root, 'titre', 'Projet');
    const sousTitre = text(root, 'sousTitre');
    const type = text(root, 'type', 'web');
    const date = text(root, 'date');
    const role = text(root, 'role');
    const statut = text(root, 'statut');
    const description = text(root, 'description');
    const objectif = text(root, 'objectif');
    const demoRaw = text(root, 'demo') || text(root, 'simulation');
    const demo = safeUrl(demoRaw, 'iframe', '');
    const live = safeUrl(text(root, 'live'), 'href', '');
    const github = safeUrl(text(root, 'github'), 'href', '');
    const simPath = `demos/${projectId}/index.html`;
    const typeLabel = t(`detail.type.${type}`, t('detail.type.web'));

    document.title = `${titre} — Massinissa Brakni`;

    const actionButtons = [
      el(
        'a',
        { className: 'btn-simulate', href: '#simulateur' },
        iconEl('play'),
        el('span', { textContent: t('detail.simulate') })
      )
    ];
    if (live) {
      actionButtons.push(
        el('a', {
          className: 'btn-dark',
          href: live,
          target: '_blank',
          rel: 'noopener noreferrer',
          textContent: t('detail.live')
        })
      );
    }
    if (demo) {
      actionButtons.push(
        el('a', {
          className: 'btn-dark',
          href: demo,
          target: '_blank',
          rel: 'noopener noreferrer',
          textContent: t('detail.demo')
        })
      );
    }
    if (github) {
      actionButtons.push(
        el('a', {
          className: 'btn-outline',
          href: github,
          target: '_blank',
          rel: 'noopener noreferrer',
          textContent: t('detail.github')
        })
      );
    }

    const topbar = el(
      'div',
      { className: 'detail-topbar' },
      el('a', { href: 'index.html#projets', className: 'btn-outline', textContent: t('detail.back') }),
      el('div', { className: 'detail-actions' }, actionButtons)
    );

    const tagsEl = el(
      'div',
      { className: 'tags-list' },
      Array.from(root.querySelectorAll('tags > tag')).map((tag) =>
        el('span', { className: 'tag', textContent: tag.textContent.trim() })
      )
    );

    const metaBox = (label, value) =>
      el(
        'div',
        { className: 'meta-box' },
        el('span', { className: 'meta-label', textContent: label }),
        el('span', { className: 'meta-value', textContent: value || '—' })
      );

    const hero = el(
      'article',
      { className: 'card detail-hero' },
      el(
        'div',
        { className: 'detail-header-row' },
        el(
          'div',
          null,
          el('h1', { className: 'detail-title', textContent: titre }),
          sousTitre ? el('p', { className: 'detail-subtitle', textContent: sousTitre }) : null
        ),
        el('span', { className: 'tag', textContent: typeLabel })
      ),
      tagsEl,
      el(
        'div',
        { className: 'detail-meta-grid' },
        metaBox(t('detail.year'), date),
        metaBox(t('detail.role'), role),
        metaBox(t('detail.status'), statut)
      )
    );

    const stackCards = [
      el(
        'article',
        { className: 'card' },
        el('h2', { className: 'detail-block-title', textContent: t('detail.presentation') }),
        el('p', { className: 'detail-text', textContent: description })
      )
    ];

    if (objectif) {
      stackCards.push(
        el(
          'article',
          { className: 'card' },
          el('h2', { className: 'detail-block-title', textContent: t('detail.objective') }),
          el('p', { className: 'detail-text', textContent: objectif })
        )
      );
    }

    const features = Array.from(root.querySelectorAll('fonctionnalites > item'));
    if (features.length) {
      stackCards.push(
        el(
          'article',
          { className: 'card' },
          el('h2', { className: 'detail-block-title', textContent: t('detail.features') }),
          el(
            'ul',
            { className: 'feature-list' },
            features.map((item) => el('li', { textContent: item.textContent.trim() }))
          )
        )
      );
    }

    const galleryNodes = Array.from(root.querySelectorAll('images > image'))
      .map((imgNode) => {
        const src = safeUrl(imgNode.textContent.trim(), 'media', '');
        const legende = imgNode.getAttribute('legende') || 'Capture du projet';
        if (!src) return null;

        const fallback = el('div', { className: 'gallery-fallback', hidden: true, textContent: legende });
        const img = el('img', { src, alt: legende });
        const showFallback = () => {
          img.hidden = true;
          fallback.hidden = false;
        };
        img.addEventListener('error', showFallback);
        img.addEventListener('load', () => {
          if (img.naturalWidth === 0) showFallback();
        });

        return el(
          'figure',
          { className: 'gallery-item' },
          img,
          fallback,
          el('figcaption', { className: 'gallery-caption', textContent: legende })
        );
      })
      .filter(Boolean);

    if (galleryNodes.length) {
      stackCards.push(
        el(
          'article',
          { className: 'card' },
          el('h2', { className: 'detail-block-title', textContent: t('detail.gallery') }),
          el('div', { className: 'gallery-grid' }, galleryNodes)
        )
      );
    }

    let simCard;
    if (demo) {
      const iframe = el('iframe', {
        src: demo,
        title: titre,
        sandbox: 'allow-scripts allow-forms'
      });
      if (type === 'mobile') {
        simCard = el(
          'article',
          { className: 'card', id: 'simulateur' },
          el('h2', { className: 'detail-block-title', textContent: t('detail.simMobile') }),
          el(
            'div',
            { className: 'simulator-wrapper' },
            el(
              'div',
              { className: 'phone-frame' },
              el('div', { className: 'phone-notch' }),
              el('div', { className: 'phone-screen' }, iframe),
              el('div', { className: 'phone-home-bar' })
            )
          )
        );
      } else {
        simCard = el(
          'article',
          { className: 'card', id: 'simulateur' },
          el('h2', { className: 'detail-block-title', textContent: t('detail.simWeb') }),
          el(
            'div',
            { className: 'browser-frame' },
            el(
              'div',
              { className: 'browser-bar' },
              el('span', { className: 'browser-dot red' }),
              el('span', { className: 'browser-dot yellow' }),
              el('span', { className: 'browser-dot green' }),
              el('span', { className: 'browser-url', textContent: demo })
            ),
            el('div', { className: 'browser-screen' }, iframe)
          )
        );
      }
    } else {
      simCard = el(
        'article',
        { className: 'card', id: 'simulateur' },
        el('h2', { className: 'detail-block-title', textContent: t('detail.simWeb') }),
        el(
          'div',
          { className: 'sim-placeholder' },
          el('div', { className: 'sim-placeholder-icon' }, iconEl('play')),
          el('h3', { className: 'sim-placeholder-title', textContent: t('detail.simSoonTitle') }),
          el('p', { className: 'sim-placeholder-desc', textContent: t('detail.simSoonDesc') }),
          el(
            'div',
            { className: 'sim-placeholder-path' },
            el('span', { textContent: t('detail.simSoonHint') }),
            el('code', { textContent: simPath })
          ),
          live
            ? el('a', {
                className: 'btn-dark',
                style: { width: 'auto' },
                href: live,
                target: '_blank',
                rel: 'noopener noreferrer',
                textContent: t('detail.live')
              })
            : null
        )
      );
    }

    const bodyGrid = el(
      'div',
      { className: 'detail-body-grid' + ((type !== 'mobile' || !demo) ? ' web-layout' : '') },
      el('div', { className: 'detail-stack-cards' }, stackCards),
      simCard
    );

    main.replaceChildren(el('section', { className: 'project-detail-view' }, topbar, hero, bodyGrid));

    main.querySelectorAll('.gallery-item img').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) {
        img.hidden = true;
        const fb = img.nextElementSibling;
        if (fb) fb.hidden = false;
      }
    });

    if (window.location.hash === '#simulateur') {
      const simEl = document.getElementById('simulateur');
      if (simEl) {
        setTimeout(() => simEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    }
  }
})();
