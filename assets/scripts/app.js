(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;

  const { profile, pages, navigation } = content;
  const current = document.body.dataset.page;
  const page = pages[current] || pages.notFound;
  const links = Object.fromEntries(navigation.map(item => [item.page, item.href]));
  const levels = [
    { group: "prebac", anchor: "prebac-title", title: pages.teaching.preBacTitle },
    { group: "postbac", anchor: "postbac-title", title: pages.teaching.postBacTitle }
  ];

  const icons = {
    file: '<path d="M5 3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1ZM14 2v6h5M8.5 12h7M8.5 16h5"/>',
    mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6"/>',
    research: '<path d="M2 19h20M5 22V2M1.5 16c3.5 0 6-12 10.5-12s4 12 10.5 12"/><path d="M12 5v14" stroke-dasharray="1 3"/>',
    book: '<path d="M12 6c-3-2-6.5-2.8-10-2v15c3.5-.8 7 0 10 2 3-2 6.5-2.8 10-2V4c-3.5-.8-7 0-10 2Zm0 0v15"/>',
    github: '<path d="M9 21.6v-3.2c-3.4.8-4.1-1.6-4.1-1.6-.6-1.4-1.6-1.8-1.6-1.8M15 21.6v-3.8c0-1.2-.5-2-1-2.3 3.2-.4 6.3-1.4 6.3-7.1 0-1.6-.6-2.7-1.4-3.6.1-.4.5-1.8-.2-3.2 0 0-1.1-.3-3.7 1.3a14.6 14.6 0 0 0-6 0C6.4 1.3 5.3 1.6 5.3 1.6c-.7 1.4-.3 2.8-.2 3.2-.8.9-1.4 2-1.4 3.6 0 5.7 3.1 6.7 6.3 7.1-.5.3-1 1.1-1 2.3"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M3 16v4h18v-4"/>',
    moon: '<path d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M5 5l1 1m12 12 1 1M2 12h2m16 0h2M5 19l1-1M18 6l1-1"/>',
    play: '<path d="m8 5 11 7-11 7Z" fill="currentColor"/>',
    pause: '<path d="M9 6v12m6-12v12" stroke-width="3"/>'
  };

  function icon(name) {
    return `<svg class="icon icon-${name}" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  }

  function header() {
    return `<div class="container header-content">
      <a class="brand" href="${links.home}">
        <span class="monogram" aria-hidden="true">ST</span>${profile.name}
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Ouvrir le menu" aria-controls="primary-nav">
        <span></span><span></span>
      </button>
      <nav class="main-nav" id="primary-nav" aria-label="Navigation principale">
        ${navigation.map(item => `<a href="${item.href}" ${item.page === current ? 'aria-current="page"' : ""}>${item.label}</a>`).join("")}
      </nav>
      <button class="theme-toggle" type="button" aria-label="Changer de thème">${icon("moon")}${icon("sun")}</button>
    </div>`;
  }

  function footer() {
    return `<div class="container footer-bar">
      <a href="mailto:${profile.email}">${icon("mail")}${profile.email}</a>
      <a href="${profile.github}">${icon("github")}GitHub</a>
    </div>`;
  }

  function documents(section, group) {
    return content.documents
      .filter(item => item.section === section && (!group || item.group === group))
      .sort((a, b) => Number(b.year) - Number(a.year));
  }

  function heatFigure() {
    const heat = page.heat;
    return `<figure data-heat class="heat">
      <svg class="graph" role="img" aria-labelledby="graph-title graph-detail" viewBox="0 0 555 370">
        <title id="graph-title">Solution de l’équation de la chaleur dans le plan</title>
        <desc id="graph-detail">La hauteur représente la température. Au fil du temps, les deux pics s’étalent et s’aplatissent. La ligne rouge suit la température sur une coupe à y constant.</desc>
        <g fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round">
        <path opacity=".36" stroke-dasharray="3 5" d="M32 256 213 158 514 245"/>
        <path data-guides opacity=".42" stroke-dasharray="3 4"/>
        <g opacity=".66">
          <path d="M32 256V30m-3 8 3-8 3 8M32 256 362 351l-9-6m9 6-10 .7M333 343 534 234l-9 1.5m9-1.5-6 7"/>
        </g>
      </g>
      <g fill="currentColor" font-family="Georgia, serif" font-style="italic" font-size="18">
        <text x="26" y="21">u</text><text x="371" y="357">x</text><text x="539" y="233">y</text>
      </g>
        <g data-surface fill="none" stroke="currentColor" stroke-width=".92" stroke-linecap="round" stroke-linejoin="round"></g>
      </svg>
      <figcaption>
        <span class="equation">${heat.title}</span>
        <button type="button" class="play" aria-label="Animer la diffusion de la chaleur">${icon("play")}${icon("pause")}</button>
        <input aria-label="Temps de diffusion" id="heat-range" type="range" min="0" max="1" value="0" step="0.01">
        <output aria-live="off" for="heat-range">t = 0,00</output>
        <button type="button" class="heat-help" aria-label="Comprendre l’animation" aria-expanded="false" aria-controls="heat-explanation" title="Comprendre l’animation">?</button>
      </figcaption>
    </figure>
    <div id="heat-explanation" class="heat-explanation" hidden>
      <section>
        <h2>${heat.readingTitle}</h2>
        <p>${heat.reading}</p>
        <p>${heat.slice}</p>
      </section>
      <section>
        <h2>${heat.diffusionTitle}</h2>
        <p>${heat.diffusion}</p>
        <p>${heat.model}</p>
      </section>
    </div>`;
  }

  function home() {
    const reports = documents("research").slice(0, 2);
    return `<div class="container">
      <section class="hero" aria-labelledby="profile-name">
        <div class="intro">
          <p class="eyebrow">${page.discipline}</p>
          <h1 id="profile-name">${profile.name}</h1>
          <p class="affiliation">${page.affiliation}</p>
          <p class="bio">${page.introduction}</p>
          <div class="actions">
            <a class="button primary" href="${links.cv}">${icon("file")}${page.cvAction}</a>
            <a class="button" href="${links.contact}">${icon("mail")}${page.contactAction}</a>
          </div>
        </div>
        ${heatFigure()}
      </section>
      <div class="overview">
        <section aria-labelledby="home-research">
          <h2 id="home-research"><a href="${links.research}">${icon("research")}${pages.research.title}</a></h2>
          ${reports.map(item => `<a class="overview-link" href="${links.research}#${item.id}">
            <span>${item.shortTitle || item.title}</span><small>${item.year}</small>
          </a>`).join("")}
        </section>
        <section aria-labelledby="home-teaching">
          <h2 id="home-teaching"><a href="${links.teaching}">${icon("book")}${pages.teaching.title}</a></h2>
          ${levels.map(level => {
            const count = documents("teaching", level.group).length;
            return `<a class="overview-link" href="${links.teaching}#${level.anchor}">
              <span>${level.title}</span><small>${count} document${count > 1 ? "s" : ""}</small>
            </a>`;
          }).join("")}
        </section>
      </div>
    </div>`;
  }

  function pdfLinks(file, title, download = "Télécharger") {
    const preview = pages.cv.preview;
    if (!file) {
      return `<div class="actions" role="group" aria-label="PDF indisponible pour le moment">
        <button class="button" type="button" disabled>${icon("eye")}${preview}</button>
        <button class="button primary" type="button" disabled>${icon("download")}${download}</button>
      </div>`;
    }
    return `<div class="actions">
      <a class="button" href="${file}" target="_blank" rel="noopener">${icon("eye")}${preview}<span class="sr"> · ${title}, nouvel onglet</span></a>
      <a class="button primary" href="${file}" download>${icon("download")}${download}<span class="sr"> · ${title}, PDF</span></a>
    </div>`;
  }

  function documentList(items) {
    if (!items.length) return '<p>Aucun document pour le moment.</p>';
    return `<div class="document-list">${items.map(item => `
      <article id="${item.id}" class="work" tabindex="-1">
        <div>
          <p class="metadata">${item.year} · ${item.kind}</p>
          <h3>${item.title}</h3>
          ${item.summary ? `<p>${item.summary}</p>` : ""}
        </div>
        ${pdfLinks(item.file, item.title)}
      </article>`).join("")}</div>`;
  }

  function research() {
    return `<div class="container interior">
      <h1>${page.title}</h1>
      <section class="interests" aria-labelledby="interests-title">
        <h2 id="interests-title">${page.interestsTitle}</h2>
        <div>${page.interestsText.map(text => `<p>${text}</p>`).join("")}</div>
      </section>
      <section id="travaux-recherche" aria-labelledby="research-documents">
        <h2 id="research-documents">${page.documentsTitle}</h2>
        ${documentList(documents("research"))}
      </section>
    </div>`;
  }

  function teaching() {
    return `<div class="container interior" id="documents-enseignement">
      <h1 id="teaching-documents">${page.title}</h1>
      <p class="lead">${page.introduction}</p>
      ${levels.map(level => `<section class="level" aria-labelledby="${level.anchor}">
        <h2 id="${level.anchor}">${level.title}</h2>
        ${documentList(documents("teaching", level.group))}
      </section>`).join("")}
    </div>`;
  }

  function cv() {
    return `<div class="container interior">
      <div class="cv-heading">
        <h1>${page.title}</h1>
        ${profile.cvFile ? pdfLinks(profile.cvFile, profile.name, page.download) : ""}
      </div>
      <ol class="timeline" aria-label="Parcours académique">
        ${content.cvEntries.map(entry => `<li>
          <span class="period">${entry.period}</span>
          <div><h2>${entry.title}</h2><p class="place">${entry.place}</p><p>${entry.text}</p></div>
        </li>`).join("")}
      </ol>
    </div>`;
  }

  function field(name, label, element) {
    return `<div><label for="${name}">${label}</label>${element}
      <span class="field-error" id="${name}-error"></span></div>`;
  }

  function contact() {
    return `<div class="container interior contact-grid">
      <div>
        <h1>${page.title}</h1>
        <dl>
          <dt>${page.emailLabel}</dt>
          <dd><a href="mailto:${profile.email}">${profile.email}</a>
            <button type="button" class="copy" aria-label="Copier l’adresse électronique" title="Copier l’adresse" data-copy-address>${icon("copy")}</button>
          </dd>
          <dt>${page.githubLabel}</dt>
          <dd><a href="${profile.github}">${profile.github.split("/").filter(Boolean).pop()}</a></dd>
        </dl>
        <p class="status" role="status" data-address-status></p>
      </div>
      <form class="contact-form" novalidate>
        <p>Le formulaire prépare un courriel à relire et à envoyer depuis la messagerie.</p>
        <div class="two-fields">
          ${field("name", page.formName, '<input id="name" name="name" autocomplete="name" required>')}
          ${field("email", page.formEmail, '<input id="email" name="email" type="email" autocomplete="email" required>')}
        </div>
        ${field("subject", page.formSubject, '<input id="subject" name="subject" required>')}
        ${field("message", page.formMessage, '<textarea id="message" name="message" rows="6" required></textarea>')}
        <div class="actions">
          <button type="submit" class="button primary">${icon("mail")}${page.formAction}</button>
          <button type="button" class="button" data-copy-message>${icon("copy")}Copier le message</button>
        </div>
        <p class="status" role="status" data-form-status></p>
      </form>
    </div>`;
  }

  function notFound() {
    return `<div class="container interior error">
      <p class="eyebrow">${page.eyebrow}</p><h1>${page.title}</h1>
      <p class="lead">${page.text}</p><a class="button primary" href="${links.home}">${page.action}</a>
    </div>`;
  }

  const renderers = { home, research, teaching, cv, contact, notFound };
  document.title = page.metaTitle;
  if (page.metaDescription) document.querySelector('meta[name="description"]').content = page.metaDescription;
  document.querySelector("[data-site-header]").innerHTML = header();
  document.querySelector("[data-page-content]").innerHTML = (renderers[current] || notFound)();
  document.querySelector("[data-site-footer]").innerHTML = footer();
})();
