(function () {
  'use strict';

  var lang = localStorage.getItem('site-lang') || 'bg';
  if (lang !== 'bg' && lang !== 'en') lang = 'bg';

  var T = {
    bg: {
      eyebrow: 'Лични разработки',
      title: 'Проекти',
      intro: 'Снимки, описание и материали от реализирани и активни проекти.',
      empty: 'Все още няма проекти в папка Proekts.',
      photos: 'Снимки',
      audio: 'Звуци',
      videos: 'Филми',
      noCover: 'Няма налична снимка',
      noMedia: 'Няма допълнителни медии',
      author: 'Автор',
      email: 'Имейл',
      website: 'Сайт',
      version: 'Версия',
      close: 'Затвори'
    },
    en: {
      eyebrow: 'Personal work',
      title: 'Projects',
      intro: 'Photos, descriptions and materials from completed and active projects.',
      empty: 'There are no projects in the Proekts folder yet.',
      photos: 'Photos',
      audio: 'Audio',
      videos: 'Videos',
      noCover: 'No cover image',
      noMedia: 'No additional media',
      author: 'Author',
      email: 'Email',
      website: 'Website',
      version: 'Version',
      close: 'Close'
    }
  };

  var list = document.getElementById('projects-list');
  var empty = document.getElementById('projects-empty');
  var projects = [];

  function applyPageLanguage(nextLang) {
    lang = nextLang === 'en' ? 'en' : 'bg';
    localStorage.setItem('site-lang', lang);
    document.documentElement.lang = lang;
    var t = T[lang];

    var keyMap = {
      'projectsPage.eyebrow': t.eyebrow,
      'projectsPage.title': t.title,
      'projectsPage.intro': t.intro,
      'projectsPage.empty': t.empty
    };
    Object.keys(keyMap).forEach(function (key) {
      document.querySelectorAll('[data-i18n="' + key + '"]').forEach(function (el) {
        el.textContent = keyMap[key];
      });
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.title = lang === 'bg' ? 'Проекти | VECTORA' : 'Projects | VECTORA';
    renderProjects();
  }

  function fileName(filePath) {
    var clean = (filePath || '').split('?')[0].split('#')[0];
    return decodeURIComponent(clean.split('/').pop() || clean);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createLightbox() {
    var lightbox = el('div', 'project-lightbox');
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-hidden', 'true');
    var close = el('button', 'project-lightbox-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', T[lang].close);
    var img = el('img');
    img.alt = '';
    lightbox.appendChild(close);
    lightbox.appendChild(img);

    close.addEventListener('click', function () { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); });
    lightbox.addEventListener('click', function (event) { if (event.target === lightbox) close.click(); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') close.click(); });
    document.body.appendChild(lightbox);
    return lightbox;
  }

  var lightbox = createLightbox();

  function openImage(src, alt) {
    var img = lightbox.querySelector('img');
    img.src = src;
    img.alt = alt || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    lightbox.querySelector('button').focus();
  }

  function renderProjects() {
    if (!list) return;
    list.innerHTML = '';
    var t = T[lang];

    if (!projects.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    projects.forEach(function (project) {
      var title = lang === 'bg' ? (project.title || project.folder) : (project.titleEn || project.title || project.folder);
      var description = lang === 'bg' ? (project.description || '') : (project.descriptionEn || project.description || '');
      var tags = lang === 'bg' ? (project.tags || []) : (project.tagsEn && project.tagsEn.length ? project.tagsEn : (project.tags || []));

      var card = el('article', 'project-detail');
      card.id = 'project-' + (project.id || '');

      var cover = el('div', 'project-detail-cover');
      if (project.videos && project.videos.length) {
        var video = el('video');
        video.src = project.videos[0];
        video.controls = true;
        video.preload = 'metadata';
        cover.appendChild(video);
      } else if (project.images && project.images.length) {
        var coverImg = el('img');
        coverImg.src = project.images[0];
        coverImg.alt = title;
        coverImg.loading = 'lazy';
        coverImg.decoding = 'async';
        cover.appendChild(coverImg);
      } else {
        cover.appendChild(el('div', 'project-detail-no-cover', t.noCover));
      }

      var body = el('div', 'project-detail-body');
      body.appendChild(el('h2', 'project-detail-title', title));
      if (description) body.appendChild(el('p', 'project-detail-description', description));

      var meta = el('ul', 'project-meta-list');
      if (project.author) {
        var author = el('li', 'project-author', t.author + ': ' + project.author);
        meta.appendChild(author);
      }
      if (project.version) meta.appendChild(el('li', '', t.version + ': ' + project.version));
      if (project.date) meta.appendChild(el('li', '', project.date));
      if (project.email) {
        var email = el('li');
        var mail = el('a', 'project-contact', project.email);
        mail.href = 'mailto:' + project.email;
        email.appendChild(mail);
        meta.appendChild(email);
      }
      if (project.website) {
        var website = el('li');
        var site = el('a', 'project-contact', t.website);
        var parts = String(project.website).split(' — ');
        site.href = parts.length > 1 ? parts[1] : project.website;
        site.target = '_blank';
        site.rel = 'noopener noreferrer';
        website.appendChild(site);
        meta.appendChild(website);
      }
      body.appendChild(meta);

      if (tags.length) {
        var tagList = el('ul', 'project-tags');
        tags.forEach(function (tag) { tagList.appendChild(el('li', '', String(tag))); });
        body.appendChild(tagList);
      }

      if (project.links && project.links.length) {
        var links = el('ul', 'project-links');
        project.links.forEach(function (link) {
          if (!link || !link.url) return;
          var li = el('li');
          var a = el('a', 'project-link', link.label || link.url);
          a.href = link.url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          li.appendChild(a);
          links.appendChild(li);
        });
        if (links.children.length) body.appendChild(links);
      }

      if (project.images && project.images.length) {
        body.appendChild(el('h3', 'project-media-title', t.photos));
        var gallery = el('div', 'project-gallery');
        project.images.forEach(function (src) {
          var button = el('button', 'project-photo');
          button.type = 'button';
          button.setAttribute('aria-label', title);
          var img = el('img');
          img.src = src;
          img.alt = title;
          img.loading = 'lazy';
          img.decoding = 'async';
          button.appendChild(img);
          button.addEventListener('click', function () { openImage(src, title); });
          gallery.appendChild(button);
        });
        body.appendChild(gallery);
      }

      if (project.audio && project.audio.length) {
        body.appendChild(el('h3', 'project-media-title', t.audio));
        var audioList = el('div', 'project-audio');
        project.audio.forEach(function (src) {
          var wrap = el('div');
          var audio = el('audio');
          audio.controls = true;
          audio.preload = 'metadata';
          audio.setAttribute('playsinline', '');
          var source = document.createElement('source');
          source.src = src;
          source.type = src.toLowerCase().endsWith('.wav') ? 'audio/wav' : 'application/octet-stream';
          audio.appendChild(source);
          wrap.appendChild(audio);
          var nameRow = el('div', 'project-media-name');
          nameRow.textContent = fileName(src);
          var error = el('span', 'project-media-error');
          error.textContent = lang === 'bg' ? ' — браузърът не успя да зареди WAV файла.' : ' — the browser could not load this WAV file.';
          error.hidden = true;
          var link = el('a', 'project-audio-download', lang === 'bg' ? 'Изтегли WAV' : 'Download WAV');
          link.href = src;
          link.download = fileName(src);
          link.hidden = true;
          nameRow.appendChild(error);
          nameRow.appendChild(link);
          wrap.appendChild(nameRow);
          audio.addEventListener('error', function () {
            error.hidden = false;
            link.hidden = false;
          });
          audioList.appendChild(wrap);
        });
        body.appendChild(audioList);
      }

      if (project.videos && project.videos.length) {
        body.appendChild(el('h3', 'project-media-title', t.videos));
        var videoList = el('div', 'project-videos');
        project.videos.forEach(function (src) {
          var wrap = el('div');
          var video = el('video');
          video.src = src;
          video.controls = true;
          video.preload = 'metadata';
          wrap.appendChild(video);
          wrap.appendChild(el('div', 'project-media-name', fileName(src)));
          videoList.appendChild(wrap);
        });
        body.appendChild(videoList);
      }

      card.appendChild(cover);
      card.appendChild(body);
      list.appendChild(card);
    });
  }

  function loadProjects() {
    if (Array.isArray(window.VECTORA_PROJECTS) && window.VECTORA_PROJECTS.length) {
      projects = window.VECTORA_PROJECTS;
      renderProjects();
    }

    if (location.protocol === 'file:' || typeof fetch !== 'function') {
      return;
    }

    fetch('projects.php', { headers: { 'Accept': 'application/json' }, cache: 'no-store' })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.projects) && data.projects.length) {
          projects = data.projects;
          renderProjects();
          return;
        }
        throw new Error('PHP project manifest unavailable');
      })
      .catch(function () {
        fetch('projects.json', { headers: { 'Accept': 'application/json' }, cache: 'no-store' })
          .then(function (response) { return response.ok ? response.json() : null; })
          .then(function (data) {
            if (data && Array.isArray(data.projects) && data.projects.length) {
              projects = data.projects;
              renderProjects();
            }
          })
          .catch(function () {
            renderProjects();
          });
      });
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { applyPageLanguage(btn.getAttribute('data-lang')); });
  });

  applyPageLanguage(lang);
  loadProjects();
})();
