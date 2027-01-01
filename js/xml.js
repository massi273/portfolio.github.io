const PortfolioXML = (() => {
  const ICONS = {
    user: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.42 0-8 2.24-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.76-3.58-5-8-5Z"/></svg>`,
    projects: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/><path d="m7 13 3-3 3 2 4-4"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    graduation: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm0 14L5 13.18V17c0 2 3.13 4 7 4s7-2 7-4v-3.82L12 17Z"/></svg>`,
    diploma: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><line x1="7" y1="9" x2="13" y2="9"/><line x1="7" y1="13" x2="11" y2="13"/><circle cx="16.5" cy="12.5" r="2.2"/><path d="M15.2 14.3 14.5 20l2-1.2 2 1.2-.7-5.7"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.22-3.37-1.22-.46-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18.34H5.67V9.75h2.67v8.59ZM7 8.56a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1Zm11.34 9.78h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.66V9.75h2.56v1.17h.04c.36-.68 1.23-1.39 2.52-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72Z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.49 15L2 22l5.15-1.48A9.9 9.9 0 1 0 12.04 2Zm5.78 14.08c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11a16.8 16.8 0 0 1-1.65-.61c-2.9-1.26-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.51-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38Z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    paperclip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2 .01 7Z"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><line x1="11" y1="18" x2="13" y2="18"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    desktop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z"/></svg>`
  };

  function icon(name) {
    return ICONS[name] || ICONS.info;
  }

  function iconEl(name) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(icon(name), 'image/svg+xml');
    return document.importNode(doc.documentElement, true);
  }

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === 'object') {
      Object.entries(attrs).forEach(([key, val]) => {
        if (val === undefined || val === null || val === false) return;
        if (key === 'className') {
          node.className = val;
        } else if (key === 'textContent') {
          node.textContent = val;
        } else if (key === 'hidden') {
          node.hidden = Boolean(val);
        } else if (key === 'style' && typeof val === 'object') {
          Object.assign(node.style, val);
        } else if (key === 'dataset' && typeof val === 'object') {
          Object.entries(val).forEach(([dk, dv]) => {
            node.dataset[dk] = String(dv);
          });
        } else if (val === true) {
          node.setAttribute(key, '');
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    children.flat().forEach((child) => {
      if (child === undefined || child === null || child === false) return;
      node.appendChild(typeof child === 'string' || typeof child === 'number'
        ? document.createTextNode(String(child))
        : child);
    });
    return node;
  }

  function escapeHTML(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function safeEmail(raw = '', fallback = '') {
    const val = String(raw || '').trim();
    return /^[^\s@<>()[\]\\.,;:"']+@[^\s@<>()[\]\\.,;:"']+\.[^\s@<>()[\]\\.,;:"']{2,}$/.test(val)
      ? val
      : fallback;
  }

  function safeUrl(raw = '', mode = 'href', fallback = '#') {
    if (mode !== 'href' && mode !== 'media' && mode !== 'iframe') {
      fallback = mode;
      mode = 'href';
    }
    const val = String(raw || '').trim();
    if (!val || /[\x00-\x1f\x7f\\]/.test(val)) return fallback;

    if (mode === 'iframe') {
      if (val.includes('..')) return fallback;
      return /^demos\/[a-zA-Z0-9_/-]+\.html$/i.test(val) ? val : fallback;
    }

    if (mode === 'href' && val === '#') return '#';
    if (mode === 'href' && /^#[a-zA-Z0-9_-]+$/.test(val)) return val;
    if (mode === 'href' && /^mailto:/i.test(val)) {
      const addr = val.slice(7).split('?')[0];
      return safeEmail(addr) ? val : fallback;
    }

    if (val.startsWith('//')) return fallback;
    if (/^[a-z][a-z0-9+.-]*:/i.test(val)) {
      try {
        const parsed = new URL(val);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return val;
      } catch {
        return fallback;
      }
      return fallback;
    }

    if (val.includes('..')) return fallback;
    if (/^(?:\.\/)?[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_.-]+)*(?:\.(?:html|pdf|png|jpe?g|webp|svg|gif))?$/i.test(val)) {
      return val;
    }
    return fallback;
  }

  function text(parent, tagName, fallback = '') {
    if (!parent) return fallback;
    const node = parent.querySelector(tagName);
    return node ? node.textContent.trim() : fallback;
  }

  async function loadXML(path) {
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Impossible de charger ${path} (HTTP ${response.status})`);
    }
    const raw = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(raw, 'application/xml');
    const parseError = doc.querySelector('parsererror');
    if (parseError) {
      throw new Error(`Erreur de syntaxe XML dans ${path}`);
    }
    return doc;
  }

  const LANGUAGES = [
    { code: 'fr', label: 'Français', native: 'Français', flag: '🇫🇷', dir: 'ltr' },
    { code: 'en', label: 'Anglais', native: 'English', flag: '🇬🇧', dir: 'ltr' },
    { code: 'es', label: 'Espagnol', native: 'Español', flag: '🇪🇸', dir: 'ltr' },
    { code: 'de', label: 'Allemand', native: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
    { code: 'it', label: 'Italien', native: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
    { code: 'ar', label: 'Arabe', native: 'العربية', flag: '🇸🇦', dir: 'rtl' }
  ];

  const TRANSLATIONS = {
    fr: {
      'nav.informations': 'Informations personnelles',
      'nav.projets': 'Projets réalisés',
      'nav.experiences': 'Expérience professionnelle',
      'nav.competences': 'Compétences',
      'nav.parametres': 'Paramètres',
      'nav.apropos': 'À propos du site',
      'info.nom': 'Nom',
      'info.prenom': 'Prénom',
      'info.adresse': 'Adresse',
      'info.telephone': 'Numéro de Téléphone',
      'info.email': 'Email',
      'info.username': 'Username',
      'info.btn.github': 'Accéder à GitHub',
      'info.btn.linkedin': 'Accéder à LinkedIn',
      'info.btn.whatsapp': 'Accéder à WhatsApp',
      'info.title.github': 'Profil GitHub:',
      'info.title.linkedin': 'Profil LinkedIn:',
      'info.title.whatsapp': 'WhatsApp',
      'contact.label': 'Email',
      'contact.emailPlaceholder': 'Écrire votre email',
      'contact.msgPlaceholder': 'Votre message ici ...',
      'contact.attachTitle': 'Joindre un fichier',
      'contact.sendTitle': 'Envoyer le message',
      'contact.fileSelected': 'Fichier sélectionné',
      'contact.fillRequired': 'Veuillez renseigner votre email et votre message.',
      'contact.mailOpened': 'Client mail ouvert avec votre message.',
      'projects.title': 'Projets réalisés',
      'projects.subtitle': '{n} projet{s} — chargés depuis data/projets.xml',
      'projects.details': 'Voir les détails',
      'projects.simulate': 'Simuler',
      'projects.live': 'En ligne',
      'projects.github': 'GitHub',
      'projects.type.mobile': 'Mobile',
      'projects.type.web': 'Web',
      'projects.type.desktop': 'Desktop',
      'projects.type.systeme': 'Système',
      'exp.title': 'Expérience professionnelle',
      'exp.all': 'Toutes',
      'exp.stage': 'Stages',
      'exp.projet': 'Projets académiques',
      'exp.badge.stage': 'Stage',
      'exp.badge.projet': 'Projet académique',
      'exp.empty': 'Aucune entrée dans cette catégorie pour le moment.',
      'skills.title': 'Compétences',
      'skills.subtitle': 'Stack technique & savoir-faire',
      'settings.title': 'Paramètres',
      'settings.subtitle': 'Préférences sauvegardées dans le navigateur',
      'settings.lang.title': 'Langue de l’interface',
      'settings.lang.desc': 'Choisis la langue d’affichage du portfolio (support RTL pour l’arabe).',
      'settings.theme.title': 'Thème d’affichage',
      'settings.theme.desc': 'Mode clair de la maquette, sombre ou automatique selon ton système.',
      'settings.theme.light': 'Clair',
      'settings.theme.dark': 'Sombre',
      'settings.theme.system': 'Système',
      'settings.accent.title': 'Couleur d’accentuation',
      'settings.accent.desc': 'Personnalise la couleur principale de la barre latérale.',
      'settings.accent.teal': 'Cyan',
      'settings.accent.green': 'Vert',
      'settings.accent.blue': 'Bleu',
      'settings.accent.purple': 'Violet',
      'settings.accent.orange': 'Orange',
      'settings.font.title': 'Taille du texte',
      'settings.font.desc': 'Ajuste le confort de lecture sur tout le portfolio.',
      'settings.font.small': 'Compact',
      'settings.font.normal': 'Normal',
      'settings.font.large': 'Grand',
      'settings.border.title': 'Style des cartes',
      'settings.border.desc': 'Bordures marquées fidèles à la maquette ou rendu plus doux.',
      'settings.border.bold': 'Marqué',
      'settings.border.soft': 'Doux',
      'settings.layout.title': 'Largeur d’affichage',
      'settings.layout.desc': 'Occupe tout l’écran ou centre le contenu pour les très grands écrans.',
      'settings.layout.full': 'Pleine largeur',
      'settings.layout.centered': 'Centrée',
      'settings.motion.title': 'Animations',
      'settings.motion.desc': 'Active ou réduit les transitions visuelles de l’interface.',
      'settings.motion.on': 'Activées',
      'settings.motion.reduced': 'Réduites',
      'settings.reset.title': 'Réinitialiser',
      'settings.reset.desc': 'Revenir à l’apparence et à la langue par défaut.',
      'settings.reset.btn': 'Réinitialiser les préférences',
      'settings.reset.toast': 'Préférences réinitialisées.',
      'settings.toast.lang': 'Langue appliquée',
      'about.title': 'À propos du site',
      'about.subtitle': 'Architecture modulaire HTML / CSS / JS + XML',
      'about.how': 'Fonctionnement',
      'about.cv': 'Ouvrir mon CV (PDF)',
      'about.explore': 'Explorer les projets',
      'about.li1': 'Conçu et développé par',
      'about.li2': 'Toutes les données (profil, formations, expériences, compétences, projets, menu) sont séparées dans data/*.xml.',
      'about.li3': 'Les pages de détails (projet.html?id=...) intègrent un simulateur mobile ou web pour tester les démos en direct.',
      'about.li4': 'Zéro framework lourd : rapide, léger, facile à maintenir et à déployer sur GitHub Pages.',
      'detail.back': '← Retour aux projets',
      'detail.live': 'Voir en ligne',
      'detail.demo': 'Ouvrir la démo plein écran',
      'detail.github': 'Code GitHub',
      'detail.year': 'Année',
      'detail.role': 'Rôle',
      'detail.status': 'Statut',
      'detail.presentation': 'Présentation',
      'detail.objective': 'Objectif',
      'detail.features': 'Fonctionnalités clés',
      'detail.gallery': 'Captures d’écran',
      'detail.simMobile': 'Simulateur mobile',
      'detail.simWeb': 'Simulation interactive',
      'detail.simulate': 'Simuler le projet',
      'detail.simSoonTitle': 'Simulation bientôt disponible',
      'detail.simSoonDesc': 'Cet espace est prêt pour accueillir la page web interactive de simulation de ce projet.',
      'detail.simSoonHint': 'Ajoute ta page dans :',
      'detail.notFound': 'Projet introuvable',
      'detail.type.mobile': 'Application mobile',
      'detail.type.web': 'Site web',
      'detail.type.desktop': 'Application desktop',
      'detail.type.systeme': 'Programmation système'
    },
    en: {
      'nav.informations': 'Personal Information',
      'nav.projets': 'Projects',
      'nav.experiences': 'Work Experience',
      'nav.competences': 'Skills',
      'nav.parametres': 'Settings',
      'nav.apropos': 'About this site',
      'info.nom': 'Last name',
      'info.prenom': 'First name',
      'info.adresse': 'Address',
      'info.telephone': 'Phone number',
      'info.email': 'Email',
      'info.username': 'Username',
      'info.btn.github': 'Open GitHub',
      'info.btn.linkedin': 'Open LinkedIn',
      'info.btn.whatsapp': 'Open WhatsApp',
      'info.title.github': 'GitHub Profile:',
      'info.title.linkedin': 'LinkedIn Profile:',
      'info.title.whatsapp': 'WhatsApp',
      'contact.label': 'Email',
      'contact.emailPlaceholder': 'Enter your email',
      'contact.msgPlaceholder': 'Write your message here ...',
      'contact.attachTitle': 'Attach a file',
      'contact.sendTitle': 'Send message',
      'contact.fileSelected': 'Selected file',
      'contact.fillRequired': 'Please enter your email and message.',
      'contact.mailOpened': 'Mail client opened with your message.',
      'projects.title': 'Projects',
      'projects.subtitle': '{n} project{s} — loaded from data/projets.xml',
      'projects.details': 'View details',
      'projects.simulate': 'Simulate',
      'projects.live': 'Live',
      'projects.github': 'GitHub',
      'projects.type.mobile': 'Mobile',
      'projects.type.web': 'Web',
      'projects.type.desktop': 'Desktop',
      'projects.type.systeme': 'System',
      'exp.title': 'Work Experience',
      'exp.all': 'All',
      'exp.stage': 'Internships',
      'exp.projet': 'Academic projects',
      'exp.badge.stage': 'Internship',
      'exp.badge.projet': 'Academic project',
      'exp.empty': 'No entries in this category yet.',
      'skills.title': 'Skills',
      'skills.subtitle': 'Tech stack & expertise',
      'settings.title': 'Settings',
      'settings.subtitle': 'Preferences saved in your browser',
      'settings.lang.title': 'Interface language',
      'settings.lang.desc': 'Choose the display language of the portfolio (with RTL support for Arabic).',
      'settings.theme.title': 'Display theme',
      'settings.theme.desc': 'Classic light mode, dark mode, or automatic system preference.',
      'settings.theme.light': 'Light',
      'settings.theme.dark': 'Dark',
      'settings.theme.system': 'System',
      'settings.accent.title': 'Accent color',
      'settings.accent.desc': 'Customize the primary color of the sidebar.',
      'settings.accent.teal': 'Cyan',
      'settings.accent.green': 'Green',
      'settings.accent.blue': 'Blue',
      'settings.accent.purple': 'Purple',
      'settings.accent.orange': 'Orange',
      'settings.font.title': 'Text size',
      'settings.font.desc': 'Adjust reading comfort across the entire portfolio.',
      'settings.font.small': 'Compact',
      'settings.font.normal': 'Normal',
      'settings.font.large': 'Large',
      'settings.border.title': 'Card style',
      'settings.border.desc': 'Bold wireframe borders or a softer modern look.',
      'settings.border.bold': 'Bold',
      'settings.border.soft': 'Soft',
      'settings.layout.title': 'Display width',
      'settings.layout.desc': 'Fill the entire screen or center content on wide monitors.',
      'settings.layout.full': 'Full width',
      'settings.layout.centered': 'Centered',
      'settings.motion.title': 'Animations',
      'settings.motion.desc': 'Enable or reduce visual transitions across the UI.',
      'settings.motion.on': 'Enabled',
      'settings.motion.reduced': 'Reduced',
      'settings.reset.title': 'Reset',
      'settings.reset.desc': 'Restore default appearance and language.',
      'settings.reset.btn': 'Reset preferences',
      'settings.reset.toast': 'Preferences reset.',
      'settings.toast.lang': 'Language applied',
      'about.title': 'About this site',
      'about.subtitle': 'Modular HTML / CSS / JS + XML architecture',
      'about.how': 'How it works',
      'about.cv': 'Open my CV (PDF)',
      'about.explore': 'Explore projects',
      'about.li1': 'Designed and built by',
      'about.li2': 'All data (profile, education, experience, skills, projects, menu) lives in data/*.xml.',
      'about.li3': 'Detail pages (projet.html?id=...) embed a phone or browser simulator for live demos.',
      'about.li4': 'No heavy framework: fast, lightweight, easy to maintain and host on GitHub Pages.',
      'detail.back': '← Back to projects',
      'detail.live': 'View live',
      'detail.demo': 'Open full-screen demo',
      'detail.github': 'GitHub code',
      'detail.year': 'Year',
      'detail.role': 'Role',
      'detail.status': 'Status',
      'detail.presentation': 'Overview',
      'detail.objective': 'Objective',
      'detail.features': 'Key features',
      'detail.gallery': 'Screenshots',
      'detail.simMobile': 'Mobile simulator',
      'detail.simWeb': 'Interactive simulation',
      'detail.simulate': 'Simulate project',
      'detail.simSoonTitle': 'Simulation coming soon',
      'detail.simSoonDesc': 'This slot is ready to host the interactive simulation web page for this project.',
      'detail.simSoonHint': 'Add your page at:',
      'detail.notFound': 'Project not found',
      'detail.type.mobile': 'Mobile app',
      'detail.type.web': 'Website',
      'detail.type.desktop': 'Desktop app',
      'detail.type.systeme': 'Systems programming'
    },
    es: {
      'nav.informations': 'Información personal',
      'nav.projets': 'Proyectos realizados',
      'nav.experiences': 'Experiencia profesional',
      'nav.competences': 'Habilidades',
      'nav.parametres': 'Configuración',
      'nav.apropos': 'Acerca del sitio',
      'info.nom': 'Apellido',
      'info.prenom': 'Nombre',
      'info.adresse': 'Dirección',
      'info.telephone': 'Teléfono',
      'info.email': 'Correo',
      'info.username': 'Usuario',
      'info.btn.github': 'Ir a GitHub',
      'info.btn.linkedin': 'Ir a LinkedIn',
      'info.btn.whatsapp': 'Ir a WhatsApp',
      'info.title.github': 'Perfil GitHub:',
      'info.title.linkedin': 'Perfil LinkedIn:',
      'info.title.whatsapp': 'WhatsApp',
      'contact.label': 'Email',
      'contact.emailPlaceholder': 'Escribe tu correo electrónico',
      'contact.msgPlaceholder': 'Tu mensaje aquí ...',
      'contact.attachTitle': 'Adjuntar archivo',
      'contact.sendTitle': 'Enviar mensaje',
      'contact.fileSelected': 'Archivo seleccionado',
      'contact.fillRequired': 'Por favor, indica tu correo y tu mensaje.',
      'contact.mailOpened': 'Cliente de correo abierto con tu mensaje.',
      'projects.title': 'Proyectos realizados',
      'projects.subtitle': '{n} proyecto{s} — cargados desde data/projets.xml',
      'projects.details': 'Ver detalles',
      'projects.simulate': 'Simular',
      'projects.live': 'En línea',
      'projects.github': 'GitHub',
      'projects.type.mobile': 'Móvil',
      'projects.type.web': 'Web',
      'projects.type.desktop': 'Escritorio',
      'projects.type.systeme': 'Sistema',
      'exp.title': 'Experiencia profesional',
      'exp.all': 'Todas',
      'exp.stage': 'Prácticas',
      'exp.projet': 'Proyectos académicos',
      'exp.badge.stage': 'Prácticas',
      'exp.badge.projet': 'Proyecto académico',
      'exp.empty': 'Aún no hay entradas en esta categoría.',
      'skills.title': 'Habilidades',
      'skills.subtitle': 'Stack técnico y conocimientos',
      'settings.title': 'Configuración',
      'settings.subtitle': 'Preferencias guardadas en el navegador',
      'settings.lang.title': 'Idioma de la interfaz',
      'settings.lang.desc': 'Elige el idioma de visualización del portafolio (con soporte RTL para árabe).',
      'settings.theme.title': 'Tema',
      'settings.theme.desc': 'Modo claro, oscuro o automático según tu sistema.',
      'settings.theme.light': 'Claro',
      'settings.theme.dark': 'Oscuro',
      'settings.theme.system': 'Sistema',
      'settings.accent.title': 'Color de acento',
      'settings.accent.desc': 'Personaliza el color principal de la barra lateral.',
      'settings.accent.teal': 'Cian',
      'settings.accent.green': 'Verde',
      'settings.accent.blue': 'Azul',
      'settings.accent.purple': 'Morado',
      'settings.accent.orange': 'Naranja',
      'settings.font.title': 'Tamaño del texto',
      'settings.font.desc': 'Ajusta la comodidad de lectura en todo el sitio.',
      'settings.font.small': 'Compacto',
      'settings.font.normal': 'Normal',
      'settings.font.large': 'Grande',
      'settings.border.title': 'Estilo de tarjetas',
      'settings.border.desc': 'Bordes marcados o estilo más suave.',
      'settings.border.bold': 'Marcado',
      'settings.border.soft': 'Suave',
      'settings.layout.title': 'Ancho de pantalla',
      'settings.layout.desc': 'Ocupa toda la pantalla o centra el contenido.',
      'settings.layout.full': 'Ancho completo',
      'settings.layout.centered': 'Centrado',
      'settings.motion.title': 'Animaciones',
      'settings.motion.desc': 'Activa o reduce las transiciones visuales.',
      'settings.motion.on': 'Activadas',
      'settings.motion.reduced': 'Reducidas',
      'settings.reset.title': 'Restablecer',
      'settings.reset.desc': 'Volver a la apariencia e idioma predeterminados.',
      'settings.reset.btn': 'Restablecer preferencias',
      'settings.reset.toast': 'Preferencias restablecidas.',
      'settings.toast.lang': 'Idioma aplicado',
      'about.title': 'Acerca del sitio',
      'about.subtitle': 'Arquitectura modular HTML / CSS / JS + XML',
      'about.how': 'Funcionamiento',
      'about.cv': 'Abrir mi CV (PDF)',
      'about.explore': 'Explorar proyectos',
      'about.li1': 'Diseñado y desarrollado por',
      'about.li2': 'Todos los datos se almacenan por separado en data/*.xml.',
      'about.li3': 'Las páginas de detalles incluyen un simulador móvil o web.',
      'about.li4': 'Sin frameworks pesados: rápido, ligero y fácil de publicar en GitHub Pages.',
      'detail.back': '← Volver a proyectos',
      'detail.live': 'Ver en línea',
      'detail.demo': 'Abrir demo en pantalla completa',
      'detail.github': 'Código GitHub',
      'detail.year': 'Año',
      'detail.role': 'Rol',
      'detail.status': 'Estado',
      'detail.presentation': 'Presentación',
      'detail.objective': 'Objetivo',
      'detail.features': 'Funcionalidades clave',
      'detail.gallery': 'Capturas de pantalla',
      'detail.simMobile': 'Simulador móvil',
      'detail.simWeb': 'Simulación interactiva',
      'detail.simulate': 'Simular proyecto',
      'detail.simSoonTitle': 'Simulación próximamente',
      'detail.simSoonDesc': 'Este espacio está listo para alojar la página web interactiva de simulación de este proyecto.',
      'detail.simSoonHint': 'Añade tu página en:',
      'detail.notFound': 'Proyecto no encontrado',
      'detail.type.mobile': 'Aplicación móvil',
      'detail.type.web': 'Sitio web',
      'detail.type.desktop': 'Aplicación de escritorio',
      'detail.type.systeme': 'Programación de sistemas'
    },
    de: {
      'nav.informations': 'Persönliche Daten',
      'nav.projets': 'Projekte',
      'nav.experiences': 'Berufserfahrung',
      'nav.competences': 'Fähigkeiten',
      'nav.parametres': 'Einstellungen',
      'nav.apropos': 'Über diese Seite',
      'info.nom': 'Nachname',
      'info.prenom': 'Vorname',
      'info.adresse': 'Adresse',
      'info.telephone': 'Telefon',
      'info.email': 'E-Mail',
      'info.username': 'Benutzername',
      'info.btn.github': 'GitHub öffnen',
      'info.btn.linkedin': 'LinkedIn öffnen',
      'info.btn.whatsapp': 'WhatsApp öffnen',
      'info.title.github': 'GitHub-Profil:',
      'info.title.linkedin': 'LinkedIn-Profil:',
      'info.title.whatsapp': 'WhatsApp',
      'contact.label': 'E-Mail',
      'contact.emailPlaceholder': 'Ihre E-Mail-Adresse',
      'contact.msgPlaceholder': 'Ihre Nachricht hier ...',
      'contact.attachTitle': 'Datei anhängen',
      'contact.sendTitle': 'Nachricht senden',
      'contact.fileSelected': 'Ausgewählte Datei',
      'contact.fillRequired': 'Bitte geben Sie Ihre E-Mail und Nachricht ein.',
      'contact.mailOpened': 'E-Mail-Programm mit Ihrer Nachricht geöffnet.',
      'projects.title': 'Projekte',
      'projects.subtitle': '{n} Projekt{s} — aus data/projets.xml geladen',
      'projects.details': 'Details ansehen',
      'projects.simulate': 'Simulieren',
      'projects.live': 'Online',
      'projects.github': 'GitHub',
      'projects.type.mobile': 'Mobil',
      'projects.type.web': 'Web',
      'projects.type.desktop': 'Desktop',
      'projects.type.systeme': 'System',
      'exp.title': 'Berufserfahrung',
      'exp.all': 'Alle',
      'exp.stage': 'Praktika',
      'exp.projet': 'Studienprojekte',
      'exp.badge.stage': 'Praktikum',
      'exp.badge.projet': 'Studienprojekt',
      'exp.empty': 'In dieser Kategorie gibt es noch keine Einträge.',
      'skills.title': 'Fähigkeiten',
      'skills.subtitle': 'Tech-Stack & Kompetenzen',
      'settings.title': 'Einstellungen',
      'settings.subtitle': 'Im Browser gespeicherte Einstellungen',
      'settings.lang.title': 'Oberflächensprache',
      'settings.lang.desc': 'Wähle die Anzeigesprache des Portfolios (mit RTL-Unterstützung für Arabisch).',
      'settings.theme.title': 'Design-Modus',
      'settings.theme.desc': 'Heller Modus, dunkler Modus oder automatisch nach System.',
      'settings.theme.light': 'Hell',
      'settings.theme.dark': 'Dunkel',
      'settings.theme.system': 'System',
      'settings.accent.title': 'Akzentfarbe',
      'settings.accent.desc': 'Passe die Hauptfarbe der Seitenleiste an.',
      'settings.accent.teal': 'Cyan',
      'settings.accent.green': 'Grün',
      'settings.accent.blue': 'Blau',
      'settings.accent.purple': 'Violett',
      'settings.accent.orange': 'Orange',
      'settings.font.title': 'Textgröße',
      'settings.font.desc': 'Passe die Lesbarkeit im gesamten Portfolio an.',
      'settings.font.small': 'Kompakt',
      'settings.font.normal': 'Normal',
      'settings.font.large': 'Groß',
      'settings.border.title': 'Kartenstil',
      'settings.border.desc': 'Markante Rahmen oder sanfterer Look.',
      'settings.border.bold': 'Markant',
      'settings.border.soft': 'Sanft',
      'settings.layout.title': 'Anzeigebreite',
      'settings.layout.desc': 'Volle Breite nutzen oder auf großen Bildschirmen zentrieren.',
      'settings.layout.full': 'Volle Breite',
      'settings.layout.centered': 'Zentriert',
      'settings.motion.title': 'Animationen',
      'settings.motion.desc': 'Visuelle Übergänge aktivieren oder reduzieren.',
      'settings.motion.on': 'Aktiv',
      'settings.motion.reduced': 'Reduziert',
      'settings.reset.title': 'Zurücksetzen',
      'settings.reset.desc': 'Standard-Design und Sprache wiederherstellen.',
      'settings.reset.btn': 'Einstellungen zurücksetzen',
      'settings.reset.toast': 'Einstellungen zurückgesetzt.',
      'settings.toast.lang': 'Sprache angewendet',
      'about.title': 'Über diese Seite',
      'about.subtitle': 'Modulare HTML / CSS / JS + XML Architektur',
      'about.how': 'Funktionsweise',
      'about.cv': 'Lebenslauf öffnen (PDF)',
      'about.explore': 'Projekte ansehen',
      'about.li1': 'Entworfen und entwickelt von',
      'about.li2': 'Alle Daten liegen getrennt in data/*.xml.',
      'about.li3': 'Detailseiten enthalten einen Smartphone- oder Browser-Simulator.',
      'about.li4': 'Ohne schweres Framework: schnell, leicht und ideal für GitHub Pages.',
      'detail.back': '← Zurück zu Projekten',
      'detail.live': 'Online ansehen',
      'detail.demo': 'Demo im Vollbild',
      'detail.github': 'GitHub-Code',
      'detail.year': 'Jahr',
      'detail.role': 'Rolle',
      'detail.status': 'Status',
      'detail.presentation': 'Überblick',
      'detail.objective': 'Ziel',
      'detail.features': 'Hauptfunktionen',
      'detail.gallery': 'Screenshots',
      'detail.simMobile': 'Mobil-Simulator',
      'detail.simWeb': 'Interaktive Simulation',
      'detail.simulate': 'Projekt simulieren',
      'detail.simSoonTitle': 'Simulation demnächst verfügbar',
      'detail.simSoonDesc': 'Dieser Bereich ist bereit für die interaktive Simulationsseite dieses Projekts.',
      'detail.simSoonHint': 'Lege deine Seite hier ab:',
      'detail.notFound': 'Projekt nicht gefunden',
      'detail.type.mobile': 'Mobile App',
      'detail.type.web': 'Webseite',
      'detail.type.desktop': 'Desktop-App',
      'detail.type.systeme': 'Systemprogrammierung'
    },
    it: {
      'nav.informations': 'Informazioni personali',
      'nav.projets': 'Progetti realizzati',
      'nav.experiences': 'Esperienza professionale',
      'nav.competences': 'Competenze',
      'nav.parametres': 'Impostazioni',
      'nav.apropos': 'Info sul sito',
      'info.nom': 'Cognome',
      'info.prenom': 'Nome',
      'info.adresse': 'Indirizzo',
      'info.telephone': 'Telefono',
      'info.email': 'Email',
      'info.username': 'Username',
      'info.btn.github': 'Apri GitHub',
      'info.btn.linkedin': 'Apri LinkedIn',
      'info.btn.whatsapp': 'Apri WhatsApp',
      'info.title.github': 'Profilo GitHub:',
      'info.title.linkedin': 'Profilo LinkedIn:',
      'info.title.whatsapp': 'WhatsApp',
      'contact.label': 'Email',
      'contact.emailPlaceholder': 'Inserisci la tua email',
      'contact.msgPlaceholder': 'Il tuo messaggio qui ...',
      'contact.attachTitle': 'Allega un file',
      'contact.sendTitle': 'Invia messaggio',
      'contact.fileSelected': 'File selezionato',
      'contact.fillRequired': 'Inserisci la tua email e il messaggio.',
      'contact.mailOpened': 'Client email aperto con il tuo messaggio.',
      'projects.title': 'Progetti realizzati',
      'projects.subtitle': '{n} progett{s} — caricati da data/projets.xml',
      'projects.details': 'Vedi dettagli',
      'projects.simulate': 'Simula',
      'projects.live': 'Online',
      'projects.github': 'GitHub',
      'projects.type.mobile': 'Mobile',
      'projects.type.web': 'Web',
      'projects.type.desktop': 'Desktop',
      'projects.type.systeme': 'Sistema',
      'exp.title': 'Esperienza professionale',
      'exp.all': 'Tutte',
      'exp.stage': 'Stage / Tirocini',
      'exp.projet': 'Progetti accademici',
      'exp.badge.stage': 'Stage',
      'exp.badge.projet': 'Progetto accademico',
      'exp.empty': 'Nessuna voce in questa categoria al momento.',
      'skills.title': 'Competenze',
      'skills.subtitle': 'Stack tecnico e conoscenze',
      'settings.title': 'Impostazioni',
      'settings.subtitle': 'Preferenze salvate nel browser',
      'settings.lang.title': 'Lingua dell’interfaccia',
      'settings.lang.desc': 'Scegli la lingua del portfolio (con supporto RTL per l’arabo).',
      'settings.theme.title': 'Tema',
      'settings.theme.desc': 'Modalità chiara, scura o automatica del sistema.',
      'settings.theme.light': 'Chiaro',
      'settings.theme.dark': 'Scuro',
      'settings.theme.system': 'Sistema',
      'settings.accent.title': 'Colore di accento',
      'settings.accent.desc': 'Personalizza il colore principale della barra laterale.',
      'settings.accent.teal': 'Ciano',
      'settings.accent.green': 'Verde',
      'settings.accent.blue': 'Blu',
      'settings.accent.purple': 'Viola',
      'settings.accent.orange': 'Arancione',
      'settings.font.title': 'Dimensione testo',
      'settings.font.desc': 'Regola il comfort di lettura in tutto il sito.',
      'settings.font.small': 'Compatto',
      'settings.font.normal': 'Normale',
      'settings.font.large': 'Grande',
      'settings.border.title': 'Stile schede',
      'settings.border.desc': 'Bordi marcati o aspetto più morbido.',
      'settings.border.bold': 'Marcato',
      'settings.border.soft': 'Morbido',
      'settings.layout.title': 'Larghezza',
      'settings.layout.desc': 'Occupa tutto lo schermo o centra il contenuto.',
      'settings.layout.full': 'Piena larghezza',
      'settings.layout.centered': 'Centrata',
      'settings.motion.title': 'Animazioni',
      'settings.motion.desc': 'Attiva o riduce le transizioni visive.',
      'settings.motion.on': 'Attive',
      'settings.motion.reduced': 'Ridotte',
      'settings.reset.title': 'Ripristina',
      'settings.reset.desc': 'Torna all’aspetto e alla lingua predefiniti.',
      'settings.reset.btn': 'Ripristina preferenze',
      'settings.reset.toast': 'Preferenze ripristinate.',
      'settings.toast.lang': 'Lingua applicata',
      'about.title': 'Info sul sito',
      'about.subtitle': 'Architettura modulare HTML / CSS / JS + XML',
      'about.how': 'Come funziona',
      'about.cv': 'Apri il mio CV (PDF)',
      'about.explore': 'Esplora i progetti',
      'about.li1': 'Progettato e sviluppato da',
      'about.li2': 'Tutti i dati sono separati in data/*.xml.',
      'about.li3': 'Le pagine di dettaglio integrano un simulatore mobile o web.',
      'about.li4': 'Nessun framework pesante: veloce, leggero e pronto per GitHub Pages.',
      'detail.back': '← Torna ai progetti',
      'detail.live': 'Vedi online',
      'detail.demo': 'Apri demo a schermo intero',
      'detail.github': 'Codice GitHub',
      'detail.year': 'Anno',
      'detail.role': 'Ruolo',
      'detail.status': 'Stato',
      'detail.presentation': 'Presentazione',
      'detail.objective': 'Obiettivo',
      'detail.features': 'Funzionalità principali',
      'detail.gallery': 'Screenshot',
      'detail.simMobile': 'Simulatore mobile',
      'detail.simWeb': 'Simulazione interattiva',
      'detail.simulate': 'Simula progetto',
      'detail.simSoonTitle': 'Simulazione in arrivo',
      'detail.simSoonDesc': 'Questo spazio è pronto per ospitare la pagina web interattiva di simulazione del progetto.',
      'detail.simSoonHint': 'Aggiungi la tua pagina in:',
      'detail.notFound': 'Progetto non trovato',
      'detail.type.mobile': 'App mobile',
      'detail.type.web': 'Sito web',
      'detail.type.desktop': 'App desktop',
      'detail.type.systeme': 'Programmazione di sistema'
    },
    ar: {
      'nav.informations': 'المعلومات الشخصية',
      'nav.projets': 'المشاريع المنجزة',
      'nav.experiences': 'الخبرة المهنية',
      'nav.competences': 'المهارات',
      'nav.parametres': 'الإعدادات',
      'nav.apropos': 'حول الموقع',
      'info.nom': 'اللقب',
      'info.prenom': 'الاسم',
      'info.adresse': 'العنوان',
      'info.telephone': 'رقم الهاتف',
      'info.email': 'البريد الإلكتروني',
      'info.username': 'اسم المستخدم',
      'info.btn.github': 'فتح GitHub',
      'info.btn.linkedin': 'فتح LinkedIn',
      'info.btn.whatsapp': 'فتح WhatsApp',
      'info.title.github': 'حساب GitHub:',
      'info.title.linkedin': 'حساب LinkedIn:',
      'info.title.whatsapp': 'WhatsApp',
      'contact.label': 'البريد',
      'contact.emailPlaceholder': 'أكتب بريدك الإلكتروني',
      'contact.msgPlaceholder': 'أكتب رسالتك هنا ...',
      'contact.attachTitle': 'إرفاق ملف',
      'contact.sendTitle': 'إرسال الرسالة',
      'contact.fileSelected': 'الملف المحدد',
      'contact.fillRequired': 'يرجى إدخال البريد الإلكتروني والرسالة.',
      'contact.mailOpened': 'تم فتح تطبيق البريد برسالتك.',
      'projects.title': 'المشاريع المنجزة',
      'projects.subtitle': '{n} مشروع — محملة من data/projets.xml',
      'projects.details': 'عرض التفاصيل',
      'projects.simulate': 'محاكاة',
      'projects.live': 'مباشر',
      'projects.github': 'GitHub',
      'projects.type.mobile': 'هاتف',
      'projects.type.web': 'ويب',
      'projects.type.desktop': 'سطح المكتب',
      'projects.type.systeme': 'نظام',
      'exp.title': 'الخبرة المهنية',
      'exp.all': 'الكل',
      'exp.stage': 'التدريبات',
      'exp.projet': 'المشاريع الأكاديمية',
      'exp.badge.stage': 'تدريب',
      'exp.badge.projet': 'مشروع أكاديمي',
      'exp.empty': 'لا توجد عناصر في هذه الفئة حالياً.',
      'skills.title': 'المهارات',
      'skills.subtitle': 'التقنيات والخبرات',
      'settings.title': 'الإعدادات',
      'settings.subtitle': 'التفضيلات محفوظة في المتصفح',
      'settings.lang.title': 'لغة الواجهة',
      'settings.lang.desc': 'اختر لغة عرض الموقع (مع دعم اتجاه من اليمين إلى اليسار للعربية).',
      'settings.theme.title': 'المظهر',
      'settings.theme.desc': 'الوضع الفاتح أو الداكن أو التلقائي حسب النظام.',
      'settings.theme.light': 'فاتح',
      'settings.theme.dark': 'داكن',
      'settings.theme.system': 'النظام',
      'settings.accent.title': 'لون التمييز',
      'settings.accent.desc': 'خصّص اللون الرئيسي للقائمة الجانبية.',
      'settings.accent.teal': 'سماوي',
      'settings.accent.green': 'أخضر',
      'settings.accent.blue': 'أزرق',
      'settings.accent.purple': 'بنفسجي',
      'settings.accent.orange': 'برتقالي',
      'settings.font.title': 'حجم الخط',
      'settings.font.desc': 'اضبط حجم القراءة في كامل الموقع.',
      'settings.font.small': 'صغير',
      'settings.font.normal': 'عادي',
      'settings.font.large': 'كبير',
      'settings.border.title': 'نمط البطاقات',
      'settings.border.desc': 'حدود بارزة أو تصميم أنعم وأخف.',
      'settings.border.bold': 'بارز',
      'settings.border.soft': 'ناعم',
      'settings.layout.title': 'عرض المحتوى',
      'settings.layout.desc': 'استخدام كامل عرض الشاشة أو توسيط المحتوى.',
      'settings.layout.full': 'عرض كامل',
      'settings.layout.centered': 'متوسط',
      'settings.motion.title': 'الحركات والانتقالات',
      'settings.motion.desc': 'تفعيل أو تقليل الانتقالات البصرية.',
      'settings.motion.on': 'مفعّلة',
      'settings.motion.reduced': 'مخففة',
      'settings.reset.title': 'إعادة الضبط',
      'settings.reset.desc': 'العودة إلى المظهر واللغة الافتراضيين.',
      'settings.reset.btn': 'إعادة ضبط الإعدادات',
      'settings.reset.toast': 'تمت إعادة ضبط الإعدادات.',
      'settings.toast.lang': 'تم تطبيق اللغة',
      'about.title': 'حول الموقع',
      'about.subtitle': 'هيكلة معيارية HTML / CSS / JS + XML',
      'about.how': 'كيف يعمل',
      'about.cv': 'فتح السيرة الذاتية (PDF)',
      'about.explore': 'تصفح المشاريع',
      'about.li1': 'صُمّم وطُوّر بواسطة',
      'about.li2': 'جميع البيانات مفصولة في ملفات data/*.xml.',
      'about.li3': 'صفحات التفاصيل تتضمن محاكياً للهاتف أو المتصفح.',
      'about.li4': 'بدون أطر عمل ثقيلة: سريع وخفيف وسهل النشر على GitHub Pages.',
      'detail.back': 'العودة إلى المشاريع →',
      'detail.live': 'عرض مباشر',
      'detail.demo': 'فتح العرض بملء الشاشة',
      'detail.github': 'كود GitHub',
      'detail.year': 'السنة',
      'detail.role': 'الدور',
      'detail.status': 'الحالة',
      'detail.presentation': 'نظرة عامة',
      'detail.objective': 'الهدف',
      'detail.features': 'المميزات الرئيسية',
      'detail.gallery': 'لقطات الشاشة',
      'detail.simMobile': 'محاكي الهاتف',
      'detail.simWeb': 'محاكاة تفاعلية',
      'detail.simulate': 'محاكاة المشروع',
      'detail.simSoonTitle': 'المحاكاة قريباً',
      'detail.simSoonDesc': 'هذه المساحة جاهزة لاستضافة صفحة الويب التفاعلية لمحاكاة هذا المشروع.',
      'detail.simSoonHint': 'أضف صفحتك في:',
      'detail.notFound': 'المشروع غير موجود',
      'detail.type.mobile': 'تطبيق هاتف',
      'detail.type.web': 'موقع ويب',
      'detail.type.desktop': 'تطبيق سطح مكتب',
      'detail.type.systeme': 'برمجة أنظمة'
    }
  };

  const PREFS_KEY = 'massinissa_portfolio_prefs';
  const DEFAULT_PREFS = {
    lang: 'fr',
    theme: 'light',
    accent: 'teal',
    font: 'normal',
    border: 'bold',
    layout: 'full',
    motion: 'on'
  };

  const systemDarkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      return { ...DEFAULT_PREFS, ...saved };
    } catch {
      return { ...DEFAULT_PREFS };
    }
  }

  function resolveTheme(themePref) {
    if (themePref === 'system') {
      return systemDarkQuery && systemDarkQuery.matches ? 'dark' : 'light';
    }
    return themePref === 'dark' ? 'dark' : 'light';
  }

  function applyPrefs(prefs) {
    const root = document.documentElement;
    const langMeta = LANGUAGES.find((l) => l.code === prefs.lang) || LANGUAGES[0];
    root.setAttribute('lang', langMeta.code);
    root.setAttribute('dir', langMeta.dir);
    root.setAttribute('data-theme', resolveTheme(prefs.theme));
    root.setAttribute('data-accent', prefs.accent);
    root.setAttribute('data-font', prefs.font);
    root.setAttribute('data-border', prefs.border);
    root.setAttribute('data-layout', prefs.layout);
    root.setAttribute('data-motion', prefs.motion);
  }

  function savePrefs(prefs) {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    applyPrefs(prefs);
  }

  if (systemDarkQuery) {
    const onSystemChange = () => {
      const prefs = loadPrefs();
      if (prefs.theme === 'system') applyPrefs(prefs);
    };
    if (systemDarkQuery.addEventListener) systemDarkQuery.addEventListener('change', onSystemChange);
    else if (systemDarkQuery.addListener) systemDarkQuery.addListener(onSystemChange);
  }

  function t(key, fallback = '') {
    const lang = loadPrefs().lang || 'fr';
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
    return dict[key] ?? TRANSLATIONS.fr[key] ?? fallback;
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function setupMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (!toggle || !sidebar || !overlay) return;

    const close = () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const open = sidebar.classList.toggle('open');
      overlay.classList.toggle('show', open);
      toggle.setAttribute('aria-expanded', String(open));
    });

    overlay.addEventListener('click', close);
    return close;
  }

  function applyBrand(profilDoc) {
    const invite = text(profilDoc, 'invite', 'root@massinissa:~$');
    const pseudo = text(profilDoc, 'pseudo', 'massinissa');
    const hex = text(profilDoc, 'hex', '0x4D415353494E49535341');

    const promptEl = document.getElementById('brandPrompt');
    const handleEl = document.getElementById('brandHandle');
    const hexEl = document.getElementById('brandHex');

    if (promptEl) promptEl.textContent = invite;
    if (handleEl) handleEl.textContent = `<${pseudo}_>`;
    if (hexEl) hexEl.textContent = hex;
  }

  function renderSidebarNav(sectionsDoc, activeId, onNavigate) {
    const topList = document.getElementById('navTop');
    const bottomList = document.getElementById('navBottom');
    if (!topList || !bottomList) return;

    topList.replaceChildren();
    bottomList.replaceChildren();

    const nodes = Array.from(sectionsDoc.querySelectorAll('section'));
    nodes.forEach((node) => {
      const id = node.getAttribute('id') || '';
      const iconName = node.getAttribute('icone') || 'info';
      const position = node.getAttribute('position') || 'haut';
      const label = t(`nav.${id}`, node.textContent.trim());

      const btn = el(
        'button',
        {
          type: 'button',
          className: 'nav-link' + (id === activeId ? ' active' : ''),
          dataset: { section: id }
        },
        el('span', { className: 'nav-icon' }, iconEl(iconName)),
        el('span', { className: 'nav-label', textContent: label })
      );
      btn.addEventListener('click', () => onNavigate(id));

      const li = el('li', { className: 'nav-item' }, btn);
      (position === 'bas' ? bottomList : topList).appendChild(li);
    });
  }

  function renderLoadError(container, error) {
    const card = el(
      'div',
      { className: 'card' },
      el('h2', {
        className: 'section-title',
        style: { marginBottom: '10px' },
        textContent: 'Impossible de lire les fichiers XML'
      }),
      el('p', {
        className: 'detail-text',
        style: { marginBottom: '12px' },
        textContent: error && error.message ? error.message : 'Erreur de chargement'
      }),
      el(
        'p',
        { className: 'setting-desc' },
        'Astuce : les navigateurs bloquent ',
        el('code', { textContent: 'fetch()' }),
        ' sur ',
        el('code', { textContent: 'file://' }),
        '. Lance un serveur local dans le dossier du projet, par exemple :'
      ),
      el('pre', {
        className: 'about-code',
        style: { marginTop: '12px' },
        textContent: 'python -m http.server 8000\n# puis ouvre http://localhost:8000'
      })
    );
    container.replaceChildren(el('section', { className: 'section-view' }, card));
  }

  applyPrefs(loadPrefs());

  return {
    icon,
    iconEl,
    el,
    escapeHTML,
    safeUrl,
    safeEmail,
    text,
    LANGUAGES,
    t,
    loadXML,
    loadPrefs,
    savePrefs,
    DEFAULT_PREFS,
    showToast,
    setupMobileMenu,
    applyBrand,
    renderSidebarNav,
    renderLoadError
  };
})();
