(function () {
  'use strict';

  var LANG_KEY = 'site-lang';
  var currentLang = localStorage.getItem(LANG_KEY) || 'bg';
  if (currentLang !== 'bg' && currentLang !== 'en') currentLang = 'bg';

  var I18N = {
    bg: {
      common: {
        pageTitle: 'Умен дом | Stenly',
        logo: 'Страницата на Stenly',
        navProjects: 'Проекти',
        navSmartHome: 'Умен дом',
        greeting: 'Лична зона',
        title: 'Умен дом',
        intro: 'Вход към страницата за домашни автоматизации.',
        menu: 'Меню'
      },
      login: {
        title: 'Вход',
        username: 'Потребителско име',
        password: 'Парола',
        submit: 'Вход',
        errCsrf: 'Невалидна сесия. Презаредете страницата и опитайте отново.',
        errLocked: 'Твърде много неуспешни опити. Опитайте отново след 15 минути.',
        errInvalid: 'Грешно потребителско име или парола.'
      },
      tabs: {
        aria: 'Умен дом секции',
        dashboard: 'Табло',
        family: 'Семейно дърво'
      },
      dashboard: {
        title: 'Добре дошли',
        welcome: 'Успешно влязохте в страницата за Умен дом.',
        lighting: 'Осветление',
        climate: 'Климат',
        scenes: 'Сцени',
        statusDone: 'Готово',
        logout: 'Изход'
      },
      family: {
        title: 'Семейно дърво',
        hint: 'Добавяйте хора като балони, влачете ги по платното и ги свързвайте със стрелки. Двоен клик върху балон или стрелка я преименува. Промените се запазват автоматично.',
        namePlaceholder: 'Име на човек',
        nameAria: 'Име на човек',
        relationPlaceholder: 'Връзка (напр. родител)',
        relationAria: 'Тип връзка',
        addPerson: 'Добави човек',
        connect: 'Свържи',
        undo: 'Отмени',
        redo: 'Повтори',
        searchPlaceholder: 'Търсене на човек',
        searchAria: 'Търсене на човек',
        export: 'Експорт',
        import: 'Импорт',
        deleteSelected: 'Изтрий избраното',
        save: 'Запази',
        empty: 'Още няма добавени хора. Въведете име горе и натиснете „Добави човек“.',
        relParent: 'родител',
        relChild: 'дете',
        relSpouse: 'съпруг/а',
        relSibling: 'брат/сестра',
        relGrandparent: 'дядо/баба',
        relGrandchild: 'внук/внучка',
        relUncle: 'чичо/леля',
        relCousin: 'братовчед',
        searchCount: '{count} съвпадения',
        promptName: 'Име:',
        promptRelation: 'Тип връзка:',
        confirmDelete: 'Да изтрия ли „{name}“ и всички негови връзки?',
        confirmImport: 'Да заменя ли текущото дърво с импортираното?',
        statusUnsaved: 'Незапазени промени…',
        statusSaving: 'Запазване…',
        statusSaved: 'Запазено ✓',
        statusChooseTarget: 'Изберете към кого да сочи стрелката.',
        statusChooseSource: 'Изберете от кого започва стрелката.',
        statusDuplicate: 'Тази връзка вече съществува.',
        statusEnterName: 'Въведете име.',
        statusMaxNodes: 'Достигнат е максимумът от 200 души.',
        statusUndone: 'Отменена промяна.',
        statusRedone: 'Повторена промяна.',
        statusExported: 'Дървото е експортирано.',
        statusImported: 'Импортирани {nodes} души и {edges} връзки.',
        statusImportError: 'Невалиден файл.',
        statusImportReadError: 'Файлът не можа да бъде прочетен.',
        saveError: 'Грешка при запис.',
        saveUnauthorized: 'Не сте влезли или сесията е изтекла.'
      }
    },
    en: {
      common: {
        pageTitle: 'Smart Home | Stenly',
        logo: "Stenly's Page",
        navProjects: 'Projects',
        navSmartHome: 'Smart Home',
        greeting: 'Private area',
        title: 'Smart Home',
        intro: 'Login to the home automation page.',
        menu: 'Menu'
      },
      login: {
        title: 'Login',
        username: 'Username',
        password: 'Password',
        submit: 'Login',
        errCsrf: 'Invalid session. Reload the page and try again.',
        errLocked: 'Too many failed attempts. Try again in 15 minutes.',
        errInvalid: 'Wrong username or password.'
      },
      tabs: {
        aria: 'Smart Home sections',
        dashboard: 'Dashboard',
        family: 'Family tree'
      },
      dashboard: {
        title: 'Welcome',
        welcome: 'You have successfully logged in to the Smart Home page.',
        lighting: 'Lighting',
        climate: 'Climate',
        scenes: 'Scenes',
        statusDone: 'Ready',
        logout: 'Log out'
      },
      family: {
        title: 'Family tree',
        hint: 'Add people as bubbles, drag them around the board and connect them with arrows. Double-click a bubble or an arrow to rename it. Changes are saved automatically.',
        namePlaceholder: 'Person name',
        nameAria: 'Person name',
        relationPlaceholder: 'Relation (e.g. parent)',
        relationAria: 'Relationship type',
        addPerson: 'Add person',
        connect: 'Connect',
        undo: 'Undo',
        redo: 'Redo',
        searchPlaceholder: 'Search person',
        searchAria: 'Search person',
        export: 'Export',
        import: 'Import',
        deleteSelected: 'Delete selected',
        save: 'Save',
        empty: 'No people added yet. Enter a name above and press "Add person".',
        relParent: 'parent',
        relChild: 'child',
        relSpouse: 'spouse',
        relSibling: 'sibling',
        relGrandparent: 'grandparent',
        relGrandchild: 'grandchild',
        relUncle: 'uncle/aunt',
        relCousin: 'cousin',
        searchCount: '{count} matches',
        promptName: 'Name:',
        promptRelation: 'Relationship:',
        confirmDelete: 'Delete "{name}" and all connections to it?',
        confirmImport: 'Replace the current tree with the imported one?',
        statusUnsaved: 'Unsaved changes…',
        statusSaving: 'Saving…',
        statusSaved: 'Saved ✓',
        statusChooseTarget: 'Choose the arrow target.',
        statusChooseSource: 'Choose where the arrow starts.',
        statusDuplicate: 'This connection already exists.',
        statusEnterName: 'Enter a name.',
        statusMaxNodes: 'The maximum of 200 people has been reached.',
        statusUndone: 'Change undone.',
        statusRedone: 'Change redone.',
        statusExported: 'Tree exported.',
        statusImported: 'Imported {nodes} people and {edges} connections.',
        statusImportError: 'Invalid file.',
        statusImportReadError: 'The file could not be read.',
        saveError: 'Error while saving.',
        saveUnauthorized: 'You are not logged in or the session has expired.'
      }
    }
  };

  function t(key, vars) {
    var parts = key.split('.');
    var val = I18N[currentLang];
    for (var i = 0; i < parts.length; i++) {
      if (val === null || val === undefined) break;
      val = val[parts[i]];
    }
    if (val === undefined || val === null) return key;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        val = val.replace(new RegExp('\\{' + name + '\\}', 'g'), String(vars[name]));
      });
    }
    return val;
  }

  var app = document.getElementById('family-app');
  var lastStatus = null;

  function setStatusKey(key, isError, vars) {
    lastStatus = key ? { key: key, vars: vars || null, isError: !!isError } : null;
    renderStatus();
  }

  function setStatusText(text, isError) {
    lastStatus = text ? { text: text, isError: !!isError } : null;
    renderStatus();
  }

  function renderStatus() {
    var statusEl = document.getElementById('family-status');
    if (!statusEl) return;
    if (!lastStatus) {
      statusEl.textContent = '';
      statusEl.classList.remove('is-error');
      return;
    }
    statusEl.textContent = lastStatus.key ? t(lastStatus.key, lastStatus.vars) : lastStatus.text;
    statusEl.classList.toggle('is-error', !!lastStatus.isError);
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;

    document.documentElement.setAttribute('lang', lang === 'bg' ? 'bg' : 'en');
    document.title = t('common.pageTitle');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-value]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-value');
      if (!key) return;
      var value = t(key);
      el.value = value;
      el.textContent = value;
    });

    var tablist = document.querySelector('.smart-home-tabs');
    if (tablist) tablist.setAttribute('aria-label', t('tabs.aria'));

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    var langGroup = document.querySelector('.lang-switcher');
    if (langGroup) langGroup.setAttribute('aria-label', lang === 'bg' ? 'Избор на език' : 'Language');

    if (app) {
      renderStatus();
      renderSearchCount();
    }
  }

  function initLanguage() {
    applyLanguage(currentLang);
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        if (lang !== 'bg' && lang !== 'en') return;
        currentLang = lang;
        localStorage.setItem(LANG_KEY, lang);
        applyLanguage(lang);
      });
    });
  }

  // --- Табове ---
  var onTabShown = function () {};

  document.querySelectorAll('.smart-home-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var targetId = tab.getAttribute('data-tab-target');
      if (!targetId) return;

      document.querySelectorAll('.smart-home-tab').forEach(function (item) {
        var isActive = item === tab;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      document.querySelectorAll('.smart-home-tab-panel').forEach(function (panel) {
        panel.hidden = panel.id !== targetId;
      });

      onTabShown(targetId);
    });
  });

  initLanguage();

  // --- Мобилно меню ---
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (!app) return;

  // --- Семейно дърво ---
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var BOARD_W = 1600;
  var BOARD_H = 1000;
  var MAX_HISTORY = 50;
  var csrf = app.getAttribute('data-csrf') || '';

  var wrap = document.getElementById('family-wrap');
  var board = document.getElementById('family-board');
  var svg = document.getElementById('family-svg');
  var nodesLayer = document.getElementById('family-nodes');
  var emptyHint = document.getElementById('family-empty');
  var nameInput = document.getElementById('family-name');
  var labelInput = document.getElementById('family-label');
  var addBtn = document.getElementById('family-add');
  var connectBtn = document.getElementById('family-connect');
  var deleteBtn = document.getElementById('family-delete');
  var saveBtn = document.getElementById('family-save');
  var undoBtn = document.getElementById('family-undo');
  var redoBtn = document.getElementById('family-redo');
  var exportBtn = document.getElementById('family-export');
  var importBtn = document.getElementById('family-import-btn');
  var importInput = document.getElementById('family-import');
  var searchInput = document.getElementById('family-search');
  var searchCountEl = document.getElementById('family-search-count');
  var statusEl = document.getElementById('family-status');

  var state = { nodes: [], edges: [] };
  try {
    var parsed = JSON.parse(app.getAttribute('data-tree') || '{}');
    if (parsed && Array.isArray(parsed.nodes)) state.nodes = parsed.nodes;
    if (parsed && Array.isArray(parsed.edges)) state.edges = parsed.edges;
  } catch (e) { /* празно дърво */ }

  var nodeEls = {};
  var selected = null;       // { type: 'node'|'edge', id: '...' }
  var connectMode = false;
  var connectFrom = null;
  var undoStack = [];
  var redoStack = [];
  var searchQuery = '';
  var searchMatches = [];

  // SVG: стрелки + група за линиите
  var defs = document.createElementNS(SVG_NS, 'defs');
  defs.appendChild(makeMarker('family-arrow', '#8b5cf6'));
  defs.appendChild(makeMarker('family-arrow-sel', '#ec4899'));
  svg.appendChild(defs);
  var edgesGroup = document.createElementNS(SVG_NS, 'g');
  svg.appendChild(edgesGroup);

  function makeMarker(id, color) {
    var marker = document.createElementNS(SVG_NS, 'marker');
    marker.setAttribute('id', id);
    marker.setAttribute('markerWidth', '12');
    marker.setAttribute('markerHeight', '12');
    marker.setAttribute('refX', '10');
    marker.setAttribute('refY', '6');
    marker.setAttribute('orient', 'auto');
    marker.setAttribute('markerUnits', 'userSpaceOnUse');
    var path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M1,1 L11,6 L1,11 z');
    path.setAttribute('fill', color);
    marker.appendChild(path);
    return marker;
  }

  function uid(prefix) {
    return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function nodeById(id) {
    for (var i = 0; i < state.nodes.length; i++) {
      if (state.nodes[i].id === id) return state.nodes[i];
    }
    return null;
  }

  // --- История (undo / redo) ---
  function snapshot() {
    return JSON.stringify({ nodes: state.nodes, edges: state.edges });
  }

  function updateUndoRedo() {
    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
  }

  function recordSnapshot(snap) {
    undoStack.push(snap);
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack = [];
    updateUndoRedo();
  }

  function pushHistory() {
    recordSnapshot(snapshot());
  }

  function restoreSnapshot(snap) {
    var restored;
    try {
      restored = JSON.parse(snap);
    } catch (e) {
      return;
    }
    state.nodes = Array.isArray(restored.nodes) ? restored.nodes : [];
    state.edges = Array.isArray(restored.edges) ? restored.edges : [];
    selected = null;
    connectMode = false;
    connectFrom = null;
    renderNodes();
    renderEdges();
    updateClasses();
    updateUndoRedo();
    scheduleSave();
  }

  function undo() {
    if (!undoStack.length) return;
    redoStack.push(snapshot());
    var prev = undoStack.pop();
    restoreSnapshot(prev);
    setStatusKey('family.statusUndone');
    updateUndoRedo();
  }

  function redo() {
    if (!redoStack.length) return;
    undoStack.push(snapshot());
    var next = redoStack.pop();
    restoreSnapshot(next);
    setStatusKey('family.statusRedone');
    updateUndoRedo();
  }

  // --- Запис ---
  var saveTimer = null;
  var dirty = false;

  function scheduleSave() {
    dirty = true;
    setStatusKey('family.statusUnsaved');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 700);
  }

  function saveNow() {
    clearTimeout(saveTimer);
    if (!dirty) return;
    dirty = false;
    setStatusKey('family.statusSaving');
    fetch('smart-home.php?action=save-tree', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf },
      body: JSON.stringify(state)
    }).then(function (response) {
      if (response.status === 401 || response.status === 403) {
        throw new Error(t('family.saveUnauthorized'));
      }
      return response.json();
    }).then(function (data) {
      if (!data.ok) throw new Error(data.error || t('family.saveError'));
      if (!dirty) setStatusKey('family.statusSaved');
    }).catch(function (err) {
      dirty = true;
      setStatusText(err && err.message ? err.message : t('family.saveError'), true);
    });
  }

  // --- Избор ---
  function updateClasses() {
    Object.keys(nodeEls).forEach(function (id) {
      var el = nodeEls[id];
      el.classList.toggle('is-selected', !!selected && selected.type === 'node' && selected.id === id);
      el.classList.toggle('is-connect-source', connectFrom === id);
    });
    board.classList.toggle('is-connect-mode', connectMode);
    connectBtn.classList.toggle('is-active', connectMode);
    connectBtn.setAttribute('aria-pressed', connectMode ? 'true' : 'false');
    deleteBtn.disabled = !selected;
    emptyHint.hidden = state.nodes.length > 0;
  }

  function select(sel) {
    selected = sel;
    updateClasses();
    renderEdges();
  }

  function cancelConnect() {
    connectMode = false;
    connectFrom = null;
    updateClasses();
  }

  // --- Търсене ---
  function renderSearchCount() {
    if (!searchCountEl) return;
    var q = searchQuery.trim();
    if (!q) {
      searchCountEl.textContent = '';
    } else {
      searchCountEl.textContent = t('family.searchCount', { count: searchMatches.length });
    }
  }

  function applySearch() {
    searchMatches = [];
    var q = searchQuery.trim().toLowerCase();
    state.nodes.forEach(function (n) {
      var el = nodeEls[n.id];
      if (!el) return;
      var isMatch = q !== '' && n.name.toLowerCase().indexOf(q) !== -1;
      el.classList.toggle('is-match', isMatch);
      if (isMatch) searchMatches.push(n);
    });
    renderSearchCount();
  }

  function centerNode(node) {
    var el = nodeEls[node.id];
    if (!el || !wrap) return;
    var targetLeft = node.x - wrap.clientWidth / 2;
    var targetTop = node.y - wrap.clientHeight / 2;
    if (typeof wrap.scrollTo === 'function') {
      wrap.scrollTo({ left: targetLeft, top: targetTop, behavior: 'smooth' });
    } else {
      wrap.scrollLeft = targetLeft;
      wrap.scrollTop = targetTop;
    }
  }

  // --- Балони ---
  function renderNodes() {
    nodesLayer.innerHTML = '';
    nodeEls = {};
    state.nodes.forEach(function (n) {
      var el = document.createElement('div');
      el.className = 'family-node';
      el.textContent = n.name;
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.style.left = n.x + 'px';
      el.style.top = n.y + 'px';
      bindNode(el, n);
      nodesLayer.appendChild(el);
      nodeEls[n.id] = el;
    });
    updateClasses();
    applySearch();
  }

  function renameNode(n) {
    var value = window.prompt(t('family.promptName'), n.name);
    if (value === null) return;
    value = value.trim().slice(0, 60);
    if (!value || value === n.name) return;
    pushHistory();
    n.name = value;
    nodeEls[n.id].textContent = value;
    applySearch();
    renderEdges();
    scheduleSave();
  }

  function handleNodeClick(id) {
    if (!connectMode) {
      select({ type: 'node', id: id });
      return;
    }
    if (!connectFrom) {
      connectFrom = id;
      setStatusKey('family.statusChooseTarget');
      updateClasses();
      return;
    }
    if (connectFrom === id) return;
    var duplicate = state.edges.some(function (e) { return e.from === connectFrom && e.to === id; });
    if (duplicate) {
      setStatusKey('family.statusDuplicate', true);
    } else {
      pushHistory();
      var edge = { id: uid('e'), from: connectFrom, to: id, label: labelInput.value.trim().slice(0, 40) };
      state.edges.push(edge);
      scheduleSave();
      selected = { type: 'edge', id: edge.id };
    }
    cancelConnect();
    renderEdges();
    updateClasses();
  }

  function bindNode(el, n) {
    var drag = null;

    el.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      el.setPointerCapture(e.pointerId);
      drag = { sx: e.clientX, sy: e.clientY, ox: n.x, oy: n.y, moved: false, before: snapshot() };
    });

    el.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.sx;
      var dy = e.clientY - drag.sy;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      drag.moved = true;
      n.x = Math.round(clamp(drag.ox + dx, 40, BOARD_W - 40));
      n.y = Math.round(clamp(drag.oy + dy, 24, BOARD_H - 24));
      el.style.left = n.x + 'px';
      el.style.top = n.y + 'px';
      renderEdges();
    });

    el.addEventListener('pointerup', function (e) {
      if (!drag) return;
      var d = drag;
      drag = null;
      if (el.hasPointerCapture && el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (d.moved) {
        recordSnapshot(d.before);
        scheduleSave();
      } else {
        handleNodeClick(n.id);
      }
    });

    el.addEventListener('pointercancel', function () { drag = null; });

    el.addEventListener('dblclick', function () { renameNode(n); });

    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNodeClick(n.id);
      }
    });
  }

  // --- Стрелки ---
  function boundaryPoint(center, w, h, dx, dy, pad) {
    var a = w / 2 + pad;
    var b = h / 2 + pad;
    var t = 1 / Math.sqrt((dx * dx) / (a * a) + (dy * dy) / (b * b));
    return { x: center.x + dx * t, y: center.y + dy * t };
  }

  function hasReverse(edge) {
    return state.edges.some(function (o) { return o.from === edge.to && o.to === edge.from; });
  }

  function renderEdges() {
    while (edgesGroup.firstChild) edgesGroup.removeChild(edgesGroup.firstChild);

    state.edges.forEach(function (edge) {
      var a = nodeById(edge.from);
      var b = nodeById(edge.to);
      var ea = a && nodeEls[a.id];
      var eb = b && nodeEls[b.id];
      if (!ea || !eb) return;

      var dx = b.x - a.x;
      var dy = b.y - a.y;
      var len = Math.sqrt(dx * dx + dy * dy);
      if (len < 1) return;

      var p1 = boundaryPoint(a, ea.offsetWidth || 110, ea.offsetHeight || 40, dx, dy, 2);
      var p2 = boundaryPoint(b, eb.offsetWidth || 110, eb.offsetHeight || 40, -dx, -dy, 4);

      if (hasReverse(edge)) {
        var ox = (-dy / len) * 7;
        var oy = (dx / len) * 7;
        p1 = { x: p1.x + ox, y: p1.y + oy };
        p2 = { x: p2.x + ox, y: p2.y + oy };
      }

      var isSel = !!selected && selected.type === 'edge' && selected.id === edge.id;
      var g = document.createElementNS(SVG_NS, 'g');

      var line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('x1', p1.x);
      line.setAttribute('y1', p1.y);
      line.setAttribute('x2', p2.x);
      line.setAttribute('y2', p2.y);
      line.setAttribute('class', 'family-edge' + (isSel ? ' is-selected' : ''));
      line.setAttribute('marker-end', 'url(#' + (isSel ? 'family-arrow-sel' : 'family-arrow') + ')');
      g.appendChild(line);

      var hit = document.createElementNS(SVG_NS, 'line');
      hit.setAttribute('x1', p1.x);
      hit.setAttribute('y1', p1.y);
      hit.setAttribute('x2', p2.x);
      hit.setAttribute('y2', p2.y);
      hit.setAttribute('class', 'family-edge-hit');
      hit.addEventListener('click', function () { select({ type: 'edge', id: edge.id }); });
      hit.addEventListener('dblclick', function () {
        var value = window.prompt(t('family.promptRelation'), edge.label || '');
        if (value === null) return;
        value = value.trim().slice(0, 40);
        if (value === (edge.label || '')) return;
        pushHistory();
        edge.label = value;
        renderEdges();
        scheduleSave();
      });
      g.appendChild(hit);

      if (edge.label) {
        var text = document.createElementNS(SVG_NS, 'text');
        text.setAttribute('x', (p1.x + p2.x) / 2);
        text.setAttribute('y', (p1.y + p2.y) / 2 - 6);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('class', 'family-edge-label' + (isSel ? ' is-selected' : ''));
        text.textContent = edge.label;
        g.appendChild(text);
      }

      edgesGroup.appendChild(g);
    });
  }

  // --- Действия ---
  function addPerson() {
    var name = nameInput.value.trim().slice(0, 60);
    if (!name) {
      setStatusKey('family.statusEnterName', true);
      nameInput.focus();
      return;
    }
    if (state.nodes.length >= 200) {
      setStatusKey('family.statusMaxNodes', true);
      return;
    }
    pushHistory();
    var jitterX = Math.round((Math.random() - 0.5) * 120);
    var jitterY = Math.round((Math.random() - 0.5) * 120);
    var node = {
      id: uid('n'),
      name: name,
      x: Math.round(clamp(wrap.scrollLeft + wrap.clientWidth / 2 + jitterX, 40, BOARD_W - 40)),
      y: Math.round(clamp(wrap.scrollTop + wrap.clientHeight / 2 + jitterY, 24, BOARD_H - 24))
    };
    state.nodes.push(node);
    nameInput.value = '';
    renderNodes();
    select({ type: 'node', id: node.id });
    scheduleSave();
  }

  function deleteSelected() {
    if (!selected) return;
    if (selected.type === 'node') {
      var n = nodeById(selected.id);
      if (!n) return;
      if (!window.confirm(t('family.confirmDelete', { name: n.name }))) return;
      pushHistory();
      state.nodes = state.nodes.filter(function (item) { return item.id !== n.id; });
      state.edges = state.edges.filter(function (e) { return e.from !== n.id && e.to !== n.id; });
      selected = null;
      renderNodes();
    } else {
      pushHistory();
      var edgeId = selected.id;
      state.edges = state.edges.filter(function (e) { return e.id !== edgeId; });
      selected = null;
    }
    updateClasses();
    renderEdges();
    scheduleSave();
  }

  // --- Експорт / Импорт ---
  function exportTree() {
    var data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      nodes: state.nodes,
      edges: state.edges
    };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var d = new Date();
    var pad = function (v) { return v < 10 ? '0' + v : String(v); };
    a.href = url;
    a.download = 'family-tree-' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    setStatusKey('family.statusExported');
  }

  function sanitizeImported(data) {
    if (!data || !Array.isArray(data.nodes)) return null;
    var nodes = [];
    var ids = {};
    data.nodes.slice(0, 200).forEach(function (n) {
      if (!n || n.id === undefined || n.name === undefined) return;
      var id = String(n.id);
      if (!/^[A-Za-z0-9_-]{1,40}$/.test(id) || ids[id]) return;
      var name = String(n.name).trim().slice(0, 60);
      if (!name) name = '?';
      nodes.push({
        id: id,
        name: name,
        x: Math.round(clamp(Number(n.x) || 0, 40, BOARD_W - 40)),
        y: Math.round(clamp(Number(n.y) || 0, 24, BOARD_H - 24))
      });
      ids[id] = true;
    });

    var edges = [];
    var edgeIds = {};
    var inEdges = Array.isArray(data.edges) ? data.edges : [];
    inEdges.slice(0, 600).forEach(function (e) {
      if (!e || e.id === undefined || e.from === undefined || e.to === undefined) return;
      var id = String(e.id);
      var from = String(e.from);
      var to = String(e.to);
      if (!/^[A-Za-z0-9_-]{1,40}$/.test(id) || edgeIds[id]) return;
      if (!ids[from] || !ids[to] || from === to) return;
      edges.push({ id: id, from: from, to: to, label: String(e.label || '').trim().slice(0, 40) });
      edgeIds[id] = true;
    });

    return { nodes: nodes, edges: edges };
  }

  function handleImportFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      if (importInput) importInput.value = '';
      var parsedData;
      try {
        parsedData = JSON.parse(String(reader.result));
      } catch (e) {
        setStatusKey('family.statusImportError', true);
        return;
      }
      var clean = sanitizeImported(parsedData);
      if (!clean) {
        setStatusKey('family.statusImportError', true);
        return;
      }
      if (state.nodes.length > 0 && !window.confirm(t('family.confirmImport'))) return;
      pushHistory();
      state.nodes = clean.nodes;
      state.edges = clean.edges;
      selected = null;
      connectMode = false;
      connectFrom = null;
      renderNodes();
      renderEdges();
      updateClasses();
      scheduleSave();
      setStatusKey('family.statusImported', false, { nodes: clean.nodes.length, edges: clean.edges.length });
      updateUndoRedo();
    };
    reader.onerror = function () {
      setStatusKey('family.statusImportReadError', true);
    };
    reader.readAsText(file);
  }

  addBtn.addEventListener('click', addPerson);
  nameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      addPerson();
    }
  });

  connectBtn.addEventListener('click', function () {
    if (connectMode) {
      cancelConnect();
      setStatusKey(null);
      return;
    }
    connectMode = true;
    connectFrom = selected && selected.type === 'node' ? selected.id : null;
    setStatusKey(connectFrom ? 'family.statusChooseTarget' : 'family.statusChooseSource');
    updateClasses();
  });

  deleteBtn.addEventListener('click', deleteSelected);

  saveBtn.addEventListener('click', function () {
    dirty = true;
    saveNow();
  });

  if (undoBtn) undoBtn.addEventListener('click', undo);
  if (redoBtn) redoBtn.addEventListener('click', redo);
  if (exportBtn) exportBtn.addEventListener('click', exportTree);
  if (importBtn && importInput) {
    importBtn.addEventListener('click', function () { importInput.click(); });
    importInput.addEventListener('change', function () {
      handleImportFile(importInput.files && importInput.files[0]);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value || '';
      applySearch();
    });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        applySearch();
        if (searchMatches.length) {
          var target = searchMatches[0];
          select({ type: 'node', id: target.id });
          centerNode(target);
        }
      } else if (e.key === 'Escape') {
        searchInput.value = '';
        searchQuery = '';
        applySearch();
      }
    });
  }

  board.addEventListener('click', function (e) {
    if (e.target === board || e.target === nodesLayer) {
      selected = null;
      cancelConnect();
      renderEdges();
      updateClasses();
    }
  });

  document.addEventListener('keydown', function (e) {
    var panel = document.getElementById('panel-family');
    if (!panel || panel.hidden) return;
    var tag = e.target && e.target.tagName;
    var isEditable = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable);

    if ((e.ctrlKey || e.metaKey) && !isEditable) {
      var key = (e.key || '').toLowerCase();
      if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
        return;
      }
      if (key === 'y' || (key === 'z' && e.shiftKey)) {
        e.preventDefault();
        redo();
        return;
      }
    }

    if (isEditable) return;
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      deleteSelected();
    } else if (e.key === 'Escape') {
      cancelConnect();
      setStatusKey(null);
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && dirty) saveNow();
  });

  window.addEventListener('beforeunload', function (e) {
    if (dirty) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  // Размерите на балоните се знаят едва когато табът е видим
  onTabShown = function (targetId) {
    if (targetId === 'panel-family') renderEdges();
  };

  renderNodes();
  renderEdges();
  updateUndoRedo();
})();
