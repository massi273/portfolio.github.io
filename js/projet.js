(async function initProjet() {
  const main = document.getElementById('projetMain');
  PortfolioXML.setupMobileMenu();

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');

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

    if (!projectId) {
      throw new Error('Aucun identifiant de projet fourni (?id=...).');
    }

    const indexEntry = projetsIndex.querySelector(`projet[id="${CSS.escape(projectId)}"]`);
    const xmlPath = indexEntry
      ? PortfolioXML.text(indexEntry, 'fichier', `data/projets/${projectId}.xml`)
      : `data/projets/${projectId}.xml`;

    const detailDoc = await PortfolioXML.loadXML(xmlPath);
    renderDetail(detailDoc);
  } catch (error) {
    console.error(error);
    main.innerHTML = `
      <section class="project-detail-view">
        <div class="detail-topbar">
          <a href="index.html#projets" class="btn-outline">${PortfolioXML.escapeHTML(PortfolioXML.t('detail.back'))}</a>
        </div>
        <div class="card">
          <h1 class="detail-title" style="margin-bottom:10px;">${PortfolioXML.escapeHTML(PortfolioXML.t('detail.notFound'))}</h1>
          <p class="detail-text">${PortfolioXML.escapeHTML(error.message)}</p>
        </div>
      </section>
    `;
  }

  function renderDetail(doc) {
    const esc = PortfolioXML.escapeHTML;
    const root = doc.querySelector('projet');
    const titre = esc(PortfolioXML.text(root, 'titre', 'Projet'));
    const sousTitre = esc(PortfolioXML.text(root, 'sousTitre'));
    const type = PortfolioXML.text(root, 'type', 'web');
    const date = esc(PortfolioXML.text(root, 'date'));
    const role = esc(PortfolioXML.text(root, 'role'));
    const statut = esc(PortfolioXML.text(root, 'statut'));
    const description = esc(PortfolioXML.text(root, 'description'));
    const objectif = esc(PortfolioXML.text(root, 'objectif'));
    const demo = PortfolioXML.safeUrl(PortfolioXML.text(root, 'demo') || PortfolioXML.text(root, 'simulation'), '');
    const live = PortfolioXML.safeUrl(PortfolioXML.text(root, 'live'), '');
    const github = PortfolioXML.safeUrl(PortfolioXML.text(root, 'github'), '');
    const simPath = `demos/${projectId}/index.html`;

    const t = PortfolioXML.t;
    const typeLabel = esc(t(`detail.type.${type}`, t('detail.type.web')));

    document.title = `${PortfolioXML.text(root, 'titre', 'Projet')} — Massinissa Brakni`;

    const tagsHTML = Array.from(root.querySelectorAll('tags > tag'))
      .map((t) => `<span class="tag">${esc(t.textContent.trim())}</span>`)
      .join('');

    const featuresHTML = Array.from(root.querySelectorAll('fonctionnalites > item'))
      .map((item) => `<li>${esc(item.textContent.trim())}</li>`)
      .join('');

    const galleryHTML = Array.from(root.querySelectorAll('images > image'))
      .map((imgNode) => {
        const src = esc(imgNode.textContent.trim());
        const legende = esc(imgNode.getAttribute('legende') || 'Capture du projet');
        return `
          <figure class="gallery-item">
            <img src="${src}" alt="${legende}" />
            <div class="gallery-fallback" hidden>${legende}</div>
            <figcaption class="gallery-caption">${legende}</figcaption>
          </figure>
        `;
      })
      .join('');

    const demoHTML = demo
      ? (type === 'mobile'
          ? `
            <article class="card" id="simulateur">
              <h2 class="detail-block-title">${esc(t('detail.simMobile'))}</h2>
              <div class="simulator-wrapper">
                <div class="phone-frame">
                  <div class="phone-notch"></div>
                  <div class="phone-screen">
                    <iframe src="${esc(demo)}" title="${titre}" sandbox="allow-scripts allow-same-origin allow-forms"></iframe>
                  </div>
                  <div class="phone-home-bar"></div>
                </div>
              </div>
            </article>
          `
          : `
            <article class="card" id="simulateur">
              <h2 class="detail-block-title">${esc(t('detail.simWeb'))}</h2>
              <div class="browser-frame">
                <div class="browser-bar">
                  <span class="browser-dot red"></span>
                  <span class="browser-dot yellow"></span>
                  <span class="browser-dot green"></span>
                  <span class="browser-url">${esc(demo)}</span>
                </div>
                <div class="browser-screen">
                  <iframe src="${esc(demo)}" title="${titre}" sandbox="allow-scripts allow-same-origin allow-forms"></iframe>
                </div>
              </div>
            </article>
          `)
      : `
        <article class="card" id="simulateur">
          <h2 class="detail-block-title">${esc(t('detail.simWeb'))}</h2>
          <div class="sim-placeholder">
            <div class="sim-placeholder-icon">${PortfolioXML.icon('play')}</div>
            <h3 class="sim-placeholder-title">${esc(t('detail.simSoonTitle'))}</h3>
            <p class="sim-placeholder-desc">${esc(t('detail.simSoonDesc'))}</p>
            <div class="sim-placeholder-path">
              <span>${esc(t('detail.simSoonHint'))}</span>
              <code>${esc(simPath)}</code>
            </div>
            ${live ? `<a class="btn-dark" style="width:auto;" href="${esc(live)}" target="_blank" rel="noopener noreferrer">${esc(t('detail.live'))}</a>` : ''}
          </div>
        </article>
      `;

    main.innerHTML = `
      <section class="project-detail-view">
        <div class="detail-topbar">
          <a href="index.html#projets" class="btn-outline">${esc(t('detail.back'))}</a>
          <div class="detail-actions">
            <a class="btn-simulate" href="#simulateur">
              ${PortfolioXML.icon('play')}
              <span>${esc(t('detail.simulate'))}</span>
            </a>
            ${live ? `<a class="btn-dark" href="${esc(live)}" target="_blank" rel="noopener noreferrer">${esc(t('detail.live'))}</a>` : ''}
            ${demo ? `<a class="btn-dark" href="${esc(demo)}" target="_blank" rel="noopener noreferrer">${esc(t('detail.demo'))}</a>` : ''}
            ${github ? `<a class="btn-outline" href="${esc(github)}" target="_blank" rel="noopener noreferrer">${esc(t('detail.github'))}</a>` : ''}
          </div>
        </div>

        <article class="card detail-hero">
          <div class="detail-header-row">
            <div>
              <h1 class="detail-title">${titre}</h1>
              ${sousTitre ? `<p class="detail-subtitle">${sousTitre}</p>` : ''}
            </div>
            <span class="tag">${typeLabel}</span>
          </div>
          <div class="tags-list">${tagsHTML}</div>
          <div class="detail-meta-grid">
            <div class="meta-box">
              <span class="meta-label">${esc(t('detail.year'))}</span>
              <span class="meta-value">${date || '—'}</span>
            </div>
            <div class="meta-box">
              <span class="meta-label">${esc(t('detail.role'))}</span>
              <span class="meta-value">${role || '—'}</span>
            </div>
            <div class="meta-box">
              <span class="meta-label">${esc(t('detail.status'))}</span>
              <span class="meta-value">${statut || '—'}</span>
            </div>
          </div>
        </article>

        <div class="detail-body-grid ${(type !== 'mobile' || !demo) ? 'web-layout' : ''}">
          <div class="detail-stack-cards">
            <article class="card">
              <h2 class="detail-block-title">${esc(t('detail.presentation'))}</h2>
              <p class="detail-text">${description}</p>
            </article>

            ${objectif ? `
              <article class="card">
                <h2 class="detail-block-title">${esc(t('detail.objective'))}</h2>
                <p class="detail-text">${objectif}</p>
              </article>
            ` : ''}

            ${featuresHTML ? `
              <article class="card">
                <h2 class="detail-block-title">${esc(t('detail.features'))}</h2>
                <ul class="feature-list">${featuresHTML}</ul>
              </article>
            ` : ''}

            ${galleryHTML ? `
              <article class="card">
                <h2 class="detail-block-title">${esc(t('detail.gallery'))}</h2>
                <div class="gallery-grid">${galleryHTML}</div>
              </article>
            ` : ''}
          </div>

          ${demoHTML}
        </div>
      </section>
    `;

    main.querySelectorAll('.gallery-item img').forEach((img) => {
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

    if (window.location.hash === '#simulateur') {
      const simEl = document.getElementById('simulateur');
      if (simEl) {
        setTimeout(() => simEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    }
  }
})();
