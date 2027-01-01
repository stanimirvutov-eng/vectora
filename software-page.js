(function () {
  'use strict';

  var lang = localStorage.getItem('site-lang') || 'bg';
  if (lang !== 'bg' && lang !== 'en') lang = 'bg';

  var T = {
    bg: {
      eyebrow: 'Собствен софтуер',
      title: 'Софтуер',
      intro: '',
      empty: 'Все още няма програми в папка Software.',
      author: 'Автор', email: 'Имейл', website: 'Сайт', version: 'Версия', platform: 'Платформа', license: 'Лиценз', features: 'Възможности', download: 'Изтегли', close: 'Затвори', noMedia: 'Няма визуализация'
    },
    en: {
      eyebrow: 'Own software', title: 'Software', intro: 'Standalone Windows programs — local work, no installation and no data sent to the internet.',
      empty: 'There are no programs in the Software folder yet.', author: 'Author', email: 'Email', website: 'Website', version: 'Version', platform: 'Platform', license: 'License', features: 'Features', download: 'Download', close: 'Close', noMedia: 'No preview'
    }
  };

  var list = document.getElementById('software-list');
  var empty = document.getElementById('software-empty');
  var software = [];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function applyLanguage(next) {
    lang = next === 'en' ? 'en' : 'bg';
    localStorage.setItem('site-lang', lang);
    document.documentElement.lang = lang;
    var t = T[lang];
    var keys = { 'software.greeting': t.eyebrow, 'software.title': t.title, 'software.intro': t.intro };
    Object.keys(keys).forEach(function (key) {
      document.querySelectorAll('[data-i18n="' + key + '"]').forEach(function (node) { node.textContent = keys[key]; });
    });
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.title = lang === 'bg' ? 'Софтуер | VECTORA' : 'Software | VECTORA';
    renderSoftware();
  }

  function fileName(path) {
    var clean = (path || '').split('?')[0].split('#')[0];
    return decodeURIComponent(clean.split('/').pop() || clean);
  }

  function renderSoftware() {
    if (!list) return;
    list.innerHTML = '';
    var t = T[lang];

    if (!software.length) {
      if (empty) {
        empty.textContent = t.empty;
        empty.hidden = false;
      }
      return;
    }
    if (empty) empty.hidden = true;

    software.forEach(function (app) {
      var title = lang === 'bg' ? (app.title || app.folder) : (app.titleEn || app.title || app.folder);
      var tag = lang === 'bg' ? (app.tag || '') : (app.tagEn || app.tag || '');
      var subtitle = lang === 'bg' ? (app.subtitle || '') : (app.subtitleEn || app.subtitle || '');
      var description = lang === 'bg' ? (app.description || '') : (app.descriptionEn || app.description || '');
      var features = lang === 'bg' ? (app.features || []) : (app.featuresEn && app.featuresEn.length ? app.featuresEn : (app.features || []));
      var license = lang === 'bg' ? (app.license || '') : (app.licenseEn || app.license || '');

      var card = el('article', 'software-detail');
      card.id = 'software-' + (app.id || '');

      var cover = el('div', 'software-detail-cover');
      if (app.preview) {
        var preview = el('img', 'software-detail-preview');
        preview.src = app.preview;
        preview.alt = title;
        preview.loading = 'lazy';
        preview.decoding = 'async';
        cover.appendChild(preview);
      } else {
        cover.appendChild(el('div', 'software-detail-icon', title.charAt(0).toUpperCase()));
      }

      var body = el('div', 'software-detail-body');
      if (tag) body.appendChild(el('p', 'software-detail-tag', tag));
      body.appendChild(el('h2', 'software-detail-title', title));
      if (subtitle) body.appendChild(el('p', 'software-detail-subtitle', subtitle));
      if (description) body.appendChild(el('p', 'software-detail-description', description));

      var meta = el('ul', 'software-detail-meta');
      if (app.author) meta.appendChild(el('li', '', t.author + ': ' + app.author));
      if (app.version) meta.appendChild(el('li', '', t.version + ': ' + app.version));
      if (app.platform) meta.appendChild(el('li', '', t.platform + ': ' + app.platform));
      if (license) meta.appendChild(el('li', '', t.license + ': ' + license));
      body.appendChild(meta);

      if (features.length) {
        body.appendChild(el('h3', 'software-detail-media-title', t.features));
        var featureList = el('ul', 'software-detail-features');
        features.forEach(function (feature) { featureList.appendChild(el('li', '', String(feature))); });
        body.appendChild(featureList);
      }

      var actions = el('div', 'software-detail-actions');
      var exeName = app.exe || (app.downloads && app.downloads.length ? fileName(app.downloads[0]) : '');
      var downloadFiles = app.downloads || [];

      if (!downloadFiles.length && exeName) {
        downloadFiles = ['Software/' + encodeURI(app.folder) + '/' + encodeURI(exeName)];
      }

      downloadFiles.forEach(function (filePath) {
        var fileLabel = fileName(filePath);
        var download = el('a', 'btn btn-primary software-detail-download', '↓ ' + t.download + ' ' + fileLabel);
        download.href = filePath;
        download.download = fileLabel;
        actions.appendChild(download);
      });

      body.appendChild(actions);

      card.appendChild(cover);
      card.appendChild(body);
      list.appendChild(card);
    });
  }

  function loadSoftware() {
    if (Array.isArray(window.VECTORA_SOFTWARE) && window.VECTORA_SOFTWARE.length) {
      software = window.VECTORA_SOFTWARE;
      renderSoftware();
    }
    if (location.protocol === 'file:' || typeof fetch !== 'function') return;

    fetch('software.php', { headers: { 'Accept': 'application/json' }, cache: 'no-store' })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.software) && data.software.length) {
          software = data.software;
          renderSoftware();
          return;
        }
        throw new Error('PHP software manifest unavailable');
      })
      .catch(function () {
        fetch('software.json', { headers: { 'Accept': 'application/json' }, cache: 'no-store' })
          .then(function (response) { return response.ok ? response.json() : null; })
          .then(function (data) {
            if (data && Array.isArray(data.software) && data.software.length) {
              software = data.software;
              renderSoftware();
            }
          })
          .catch(function () { renderSoftware(); });
      });
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { applyLanguage(btn.getAttribute('data-lang')); });
  });

  applyLanguage(lang);
  loadSoftware();
})();
