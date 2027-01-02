(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var TRANSLATIONS = {
    bg: {
      meta: {
        title: 'VECTORA | Станимир Вутов',
        description: 'VECTORA – личната страница на Станимир Вутов: музика, програмиране и хардуер.',
        softwareTitle: 'Софтуер | VECTORA',
        softwareDescription: 'Безплатен собствен софтуер за Windows – MySecret, MyMIDI и MyMusic (DrumWave).'
      },
      nav: { logo: 'VECTORA', home: 'Начало', services: 'Услуги', projects: 'Проекти', software: 'Софтуер', gallery: 'Галерия', blog: 'Блог', contact: 'Контакти' },
      hero: { greeting: '', title: '', subtitle: 'Музика за вдъхновение, програмиране за творчество и хардуер за експерименти. Три свята, които съчетават логика, технологии и креативност.', cta: 'Свържете се с мен', projectsCta: 'Вижте проектите', softwareCta: 'Вижте софтуера', visitors: 'Посетители:' },
      services: { title: 'Услуги / Продукти', intro: 'Какво предлагам и как мога да ви помогна.', service1Title: 'Услуга 1', service1Desc: 'Кратко описание на първата услуга или продукт. Какво включва и каква е ползата за клиента.', service2Title: 'Услуга 2', service2Desc: 'Описание на втората услуга. Можете да добавяте още карти или да промените иконите.', service3Title: 'Услуга 3', service3Desc: 'Трета услуга или продукт. Всичко е лесно за редактиране директно в HTML.' },
      projects: { title: 'Проекти', intro: 'Наличните проекти с кратко описание и снимки.', project1Title: 'JBC T245', project1Desc: 'Проект около дръжката JBC T245 – сглобка, свързване и тестове.', haAutomationTitle: 'Home Assistant Automation', haAutomationDesc: 'Автоматизации с Home Assistant – подпроекти за часовници, сценарии, интеграции и др.', back: 'Назад' },
      gallery: { title: 'Галерия', intro: 'Снимки от реализирани проекти – JBC T245 и Home Clock.', filtersAria: 'Филтър на галерията', filterAll: 'Всички', filterJbc: 'JBC T245', filterClock: 'Home Clock', projectName: 'JBC T245', projectClock: 'Home Clock', project: 'Проект', prev: 'Предишна снимка', next: 'Следваща снимка', noPhotos: 'Няма снимки в тази категория.' },
      blog: { title: 'Блог', intro: 'Последни публикации и мисли.', readMore: 'Прочети повече', date: 'Дата', category: 'Категория', noPosts: 'Все още няма публикации.' },
      contact: { title: 'Контакти', intro: 'Свържете се с мен по удобен за вас начин.', nameLabelInfo: 'Име:', nameValue: 'Станимир Вутов', emailLabel: 'Имейл:', phoneLabel: 'Телефон:', addressLabel: 'Адрес:', address: 'София, България', nameLabel: 'Име', emailFieldLabel: 'Имейл', messageLabel: 'Съобщение', submit: 'Изпрати' },
      footer: { copyright: '© 2026 Станимир Вутов. Всички права запазени. · VECTORA v1.7.0' },
      aria: { menu: 'Меню', close: 'Затвори', backToTop: 'Към началото' },
      youtube: { title: 'YouTube', channelTitle: 'Каналът ми', subscribe: 'Абонирай се', openChannel: 'Всички клипове →', empty: 'Няма заредени клипове.', toggleAria: 'Покажи или скрий клиповете от YouTube', watchAria: 'Гледай в YouTube' },
      formAlert: 'Формата е пример. За реално изпращане добавете backend или услуга като Formspree.',
      software: {
        greeting: 'Собствен софтуер',
        title: 'Софтуер',
        intro: '',
        badgeCount: '5 програми',
        badgeLocal: '100% локално',
        badgeFree: 'Безплатно',
        downloadLabel: 'Изтегли',
        versionLabel: 'Версия',
        sizeLabel: 'Размер',
        platformWin: 'Windows 10/11 (x64)',
        footnote: 'Всички програми са самостоятелни файлове – без инсталация. Свалените файлове се стартират директно на вашия компютър.',

        secretTag: 'Личен трезор',
        secretTitle: 'MySecret',
        secretSubtitle: 'Мениджър за пароли и защитени бележки',
        secretDesc: 'Локално приложение за организиране и защита на лични данни, потребителски имена, връзки и бележки. Данните се обработват само на компютъра и са защитени с главна парола.',
        secretF1: 'Таблица с акаунти: име, връзка, потребител, парола и бележки',
        secretF2: 'Отделен раздел „Защитени бележки“',
        secretF3: 'Добавяне, редакция, изтриване и подреждане на записите',
        secretF4: 'Показване и копиране на паролите в клипборда',
        secretF5: 'Смяна на главната парола и автоматичен резервен файл',
        secretF6: 'Тъмен интерфейс, работи изцяло офлайн',
        secretVersion: 'v3.0',
        secretSize: '17,1 MB',
        secretFile: 'MySecret.exe',

        midiTag: 'MIDI инструмент',
        midiTitle: 'MyMIDI Terminal',
        midiSubtitle: 'MIDI монитор и изпращач за USB MIDI устройства',
        midiDesc: 'Самостоятелно приложение за Windows, което показва входящите и изходящите MIDI съобщения в реално време и позволява изпращане на собствени команди. Включва и готови команди за китарните процесори Valeton GP.',
        midiF1: 'Избор на MIDI вход и изход и автоматично свързване',
        midiF2: 'Журнал с hex байтове и разчетени съобщения (Note, CC, Program Change, Pitch Bend, SysEx)',
        midiF3: 'Филтър на входящите съобщения и пауза на журнала',
        midiF4: 'Изпращане на базови съобщения, SysEx и сурови hex байтове',
        midiF5: 'Бързи заявки: Device Inquiry, GM Reset, All Notes Off и др.',
        midiF6: 'Пълен набор команди за Valeton GP, включително Tempo by BPM',
        midiF7: 'Интерфейс на български и английски език',
        midiVersion: 'v1.3.0',
        midiSize: '45,7 MB',
        midiFile: 'MyMIDI.exe',

        musicTag: 'Аудио към MIDI',
        musicTitle: 'MyMusic · DrumWave',
        musicSubtitle: 'Превръща песен в MIDI файл с барабани',
        musicDesc: 'DrumWave (проект MyMusic) превръща аудио файл (WAV или MP3) в MIDI файл с барабани. Програмата открива кик, снеър и хай-хет, показва вълната, темпото и ударите върху времева линия и експортира MIDI файл, готов за всеки DAW или барабанен модул.',
        musicF1: 'Зарежда WAV и MP3 файлове (моно и стерео)',
        musicF2: 'Открива кик, снеър и затворен хай-хет',
        musicF3: 'Вълнова форма, времева линия, тактова решетка и възпроизвеждане',
        musicF4: 'Автоматично темпо и фаза, настройки за чувствителност и интервал',
        musicF5: 'Квантизиране към 1/16 нота (по избор)',
        musicF6: 'Експорт на стандартен MIDI файл (General MIDI, канал 10)',
        musicF7: 'Всичко се обработва локално – без интернет',
        musicVersion: 'v1.1.0',
        musicSize: '65,6 MB',
        musicFile: 'DrumWave.exe',
        musicShotAria: 'Отвори екранната снимка на DrumWave в нов раздел',
        songsTag: 'Акорди и таблатури',
        songsTitle: 'MySongs',
        songsSubtitle: 'Песенник, акорди и китарни таблатури',
        songsDesc: 'Самостоятелно приложение за Windows за писане и редактиране на песни с акорди, китарни таблатури, предпечатен преглед и печат. Данните се съхраняват локално на компютъра.',
        songsF1: 'Акорди над текстови редове и диаграми на китарни акорди',
        songsF2: 'Табулатури с ритъм, техники, темпо и MIDI възпроизвеждане',
        songsF3: 'Импорт от TXT, PDF и Guitar Pro GP3/GP4/GP5',
        songsF4: 'Предпечатен преглед, печат и автоматично подреждане на страници',
        songsF5: 'Автоматично локално записване и резервно копие',
        songsF6: 'Интерфейс на български и английски език',
        songsVersion: 'v1.4.0',
        songsSize: '61,8 MB',
        songsFile: 'MySongs.exe',
        playerTag: 'MIDI плеър и клавиатура',
        playerTitle: 'MyMIDIPlayer',
        playerSubtitle: 'Виртуален MIDI инструмент за Windows и Android',
        playerDesc: 'Приложение за свирене и възпроизвеждане чрез USB MIDI устройства и виртуална пиано клавиатура. Поддържа MIDI инструменти, гласност, тонална настройка, затихване и фаза.',
        playerF1: 'Виртуална пиано клавиатура с мажорни и хроматични тонове',
        playerF2: 'Избор и свързване с USB MIDI устройства',
        playerF3: 'Избор на инструмент и настройка на силата на звука',
        playerF4: 'Контрол на тон, затихване и фаза',
        playerF5: 'WAV библиотека за реални MIDI изрази',
        playerF6: 'Интерфейс на български и английски език',
        playerVersion: 'v1.7.1',
        playerSize: '283,4 MB',
        playerFile: 'MyMIDIPlayer.exe'
      }
    },
    en: {
      meta: {
        title: 'VECTORA | Stanimir Vutov',
        description: "VECTORA – Stanimir Vutov's personal site: music, programming and hardware.",
        softwareTitle: 'Software | VECTORA',
        softwareDescription: 'Free custom software for Windows – MySecret, MyMIDI and MyMusic (DrumWave).'
      },
      nav: { logo: 'VECTORA', home: 'Home', services: 'Services', projects: 'Projects', software: 'Software', gallery: 'Gallery', blog: 'Blog', contact: 'Contact' },
      hero: { greeting: '', title: '', subtitle: 'Music for inspiration, programming for creativity and hardware for experiments. Three worlds that combine logic, technology and creativity.', cta: 'Get in touch', projectsCta: 'View projects', softwareCta: 'View software', visitors: 'Visitors:' },
      services: { title: 'Services / Products', intro: 'What I offer and how I can help you.', service1Title: 'Service 1', service1Desc: 'Brief description of the first service or product. What it includes and the benefit for the client.', service2Title: 'Service 2', service2Desc: 'Description of the second service. You can add more cards or change the icons.', service3Title: 'Service 3', service3Desc: 'Third service or product. Everything is easy to edit directly in the HTML.' },
      projects: { title: 'Projects', intro: 'The available projects with a short description and photos.', project1Title: 'JBC T245', project1Desc: 'A project built around the JBC T245 handle – assembly, wiring and testing.', haAutomationTitle: 'Home Assistant Automation', haAutomationDesc: 'Home Assistant automations – sub-projects for clocks, scenarios, integrations and more.', back: 'Back' },
      gallery: { title: 'Gallery', intro: 'Photos from completed projects – JBC T245 and Home Clock.', filtersAria: 'Gallery filter', filterAll: 'All', filterJbc: 'JBC T245', filterClock: 'Home Clock', projectName: 'JBC T245', projectClock: 'Home Clock', project: 'Project', prev: 'Previous photo', next: 'Next photo', noPhotos: 'No photos in this category.' },
      blog: { title: 'Blog', intro: 'Latest posts and thoughts.', readMore: 'Read more', date: 'Date', category: 'Category', noPosts: 'No posts yet.' },
      contact: { title: 'Contact', intro: 'Get in touch in any way that suits you.', nameLabelInfo: 'Name:', nameValue: 'Stanimir Vutov', emailLabel: 'Email:', phoneLabel: 'Phone:', addressLabel: 'Address:', address: 'Sofia, Bulgaria', nameLabel: 'Name', emailFieldLabel: 'Email', messageLabel: 'Message', submit: 'Send' },
      footer: { copyright: '© 2026 Stanimir Vutov. All rights reserved. · VECTORA v1.7.0' },
      aria: { menu: 'Menu', close: 'Close', backToTop: 'Back to top' },
      youtube: { title: 'YouTube', channelTitle: 'My channel', subscribe: 'Subscribe', openChannel: 'All videos →', empty: 'No videos loaded.', toggleAria: 'Show or hide YouTube videos', watchAria: 'Watch on YouTube' },
      formAlert: 'This form is a demo. For real submission add a backend or a service like Formspree.',
      software: {
        greeting: 'Own software',
        title: 'Software',
        intro: '',
        badgeCount: '5 programs',
        badgeLocal: '100% local',
        badgeFree: 'Free',
        downloadLabel: 'Download',
        versionLabel: 'Version',
        sizeLabel: 'Size',
        platformWin: 'Windows 10/11 (x64)',
        footnote: 'All programs are standalone files – no installation needed. Downloaded files run directly on your computer.',

        secretTag: 'Personal vault',
        secretTitle: 'MySecret',
        secretSubtitle: 'Password manager & secure notes',
        secretDesc: 'A local app for organizing and protecting personal data, usernames, links and notes. Data is handled only on the computer and protected by a master password.',
        secretF1: 'Accounts table: name, link, username, password and notes',
        secretF2: 'Dedicated “Secure Notes” tab',
        secretF3: 'Add, edit, delete and reorder entries',
        secretF4: 'Show passwords and copy them to the clipboard',
        secretF5: 'Change master password and automatic backup file',
        secretF6: 'Dark interface, works completely offline',
        secretVersion: 'v3.0',
        secretSize: '17.1 MB',
        secretFile: 'MySecret.exe',

        midiTag: 'MIDI tool',
        midiTitle: 'MyMIDI Terminal',
        midiSubtitle: 'MIDI monitor & sender for USB MIDI devices',
        midiDesc: 'A standalone Windows app that shows incoming and outgoing MIDI messages in real time and lets you send custom commands. It also includes ready-made commands for Valeton GP guitar processors.',
        midiF1: 'Choose MIDI input and output, with automatic connection',
        midiF2: 'Log with hex bytes and decoded messages (Note, CC, Program Change, Pitch Bend, SysEx)',
        midiF3: 'Incoming message filter and log pause',
        midiF4: 'Send basic messages, SysEx and raw hex bytes',
        midiF5: 'Quick requests: Device Inquiry, GM Reset, All Notes Off and more',
        midiF6: 'Full set of Valeton GP commands, including Tempo by BPM',
        midiF7: 'Bulgarian and English interface',
        midiVersion: 'v1.3.0',
        midiSize: '45.7 MB',
        midiFile: 'MyMIDI.exe',

        musicTag: 'Audio to MIDI',
        musicTitle: 'MyMusic · DrumWave',
        musicSubtitle: 'Turns a song into a drum MIDI file',
        musicDesc: 'DrumWave (the MyMusic project) converts an audio file (WAV or MP3) into a drum MIDI file. It detects kick, snare and hi-hat, shows the waveform, tempo and hits on a timeline, and exports a MIDI file ready for any DAW or drum module.',
        musicF1: 'Loads WAV and MP3 files (mono and stereo)',
        musicF2: 'Detects kick, snare and closed hi-hat',
        musicF3: 'Waveform, timeline, beat grid and playback',
        musicF4: 'Automatic tempo and phase, sensitivity and interval settings',
        musicF5: 'Optional quantization to 1/16 notes',
        musicF6: 'Export to a standard MIDI file (General MIDI, channel 10)',
        musicF7: 'Everything is processed locally – no internet needed',
        musicVersion: 'v1.1.0',
        musicSize: '65.6 MB',
        musicFile: 'DrumWave.exe',
        musicShotAria: 'Open the DrumWave screenshot in a new tab',
        songsTag: 'Chords and tablatures',
        songsTitle: 'MySongs',
        songsSubtitle: 'Songbook, chords and guitar tablatures',
        songsDesc: 'A standalone Windows app for writing and editing songs with chords, guitar tablatures, print preview and printing. Data is stored locally on the computer.',
        songsF1: 'Chords above text lines and guitar chord diagrams',
        songsF2: 'Tablatures with rhythm, techniques, tempo and MIDI playback',
        songsF3: 'Import from TXT, PDF and Guitar Pro GP3/GP4/GP5',
        songsF4: 'Print preview, printing and automatic page layout',
        songsF5: 'Automatic local saving and backup copy',
        songsF6: 'Bulgarian and English interface',
        songsVersion: 'v1.4.0',
        songsSize: '61.8 MB',
        songsFile: 'MySongs.exe',
        playerTag: 'MIDI player and keyboard',
        playerTitle: 'MyMIDIPlayer',
        playerSubtitle: 'Virtual MIDI instrument for Windows and Android',
        playerDesc: 'An app for playing and producing sound through USB MIDI devices and a virtual piano keyboard. It supports MIDI instruments, volume, tuning, release and phase.',
        playerF1: 'Virtual piano keyboard with major and chromatic tones',
        playerF2: 'Choose and connect USB MIDI devices',
        playerF3: 'Choose an instrument and adjust volume',
        playerF4: 'Control tuning, release and phase',
        playerF5: 'WAV library for realistic MIDI expressions',
        playerF6: 'Bulgarian and English interface',
        playerVersion: 'v1.7.1',
        playerSize: '283.4 MB',
        playerFile: 'MyMIDIPlayer.exe'
      }
    }
  };

  var STORAGE_KEY = 'site-lang';
  var currentLang = localStorage.getItem(STORAGE_KEY) || 'bg';
  if (currentLang !== 'bg' && currentLang !== 'en') currentLang = 'bg';

  var BLOG_POSTS = {
    bg: [
      {
        id: 1,
        title: 'Първият ми блог пост',
        excerpt: 'Това е примерен блог пост. Тук можете да споделяте мисли, опит или новини. Текстът може да е по-дълъг и да включва различни елементи.',
        content: '<p>Това е пълното съдържание на първия блог пост. Тук може да напишете по-подробна информация, да споделите опит или да разкажете история.</p><p>Можете да добавяте параграфи, списъци, изображения и други елементи.</p>',
        date: '2025-02-05',
        category: 'Общо'
      },
      {
        id: 2,
        title: 'Втори примерен пост',
        excerpt: 'Друг примерен пост за демонстрация на функционалността на блога. Можете лесно да добавяте нови постове.',
        content: '<p>Съдържание на втория пост.</p>',
        date: '2025-02-04',
        category: 'Технологии'
      }
    ],
    en: [
      {
        id: 1,
        title: 'My First Blog Post',
        excerpt: 'This is a sample blog post. Here you can share thoughts, experiences or news. The text can be longer and include various elements.',
        content: '<p>This is the full content of the first blog post. Here you can write more detailed information, share experience or tell a story.</p><p>You can add paragraphs, lists, images and other elements.</p>',
        date: '2025-02-05',
        category: 'General'
      },
      {
        id: 2,
        title: 'Second Sample Post',
        excerpt: 'Another sample post to demonstrate the blog functionality. You can easily add new posts.',
        content: '<p>Content of the second post.</p>',
        date: '2025-02-04',
        category: 'Technology'
      }
    ]
  };

  var PROJECTS_DATA = {
    'jbc-t245': {
      titleBg: 'JBC T245',
      titleEn: 'JBC T245',
      descBg: 'Проект около дръжката JBC T245 – сглобка, свързване и тестове.',
      descEn: 'A project built around the JBC T245 handle – assembly, wiring and testing.',
      images: [
        'images/jbc-t245/20180311_112811.jpg',
        'images/jbc-t245/20180311_113250.jpg',
        'images/jbc-t245/20180410_131822.jpg',
        'images/jbc-t245/20180414_113146.jpg',
        'images/jbc-t245/20180420_130546.jpg',
        'images/jbc-t245/20180429_124656.jpg',
        'images/jbc-t245/20180429_124702.jpg',
        'images/jbc-t245/20180429_124710.jpg',
        'images/jbc-t245/20180429_125108.jpg',
        'images/jbc-t245/20180429_125118.jpg',
        'images/jbc-t245/20180429_125230.jpg'
      ]
    },
    'home-assistant-automation': {
      titleBg: 'Home Assistant Automation',
      titleEn: 'Home Assistant Automation',
      descBg: 'Автоматизации с Home Assistant – подпроекти за часовници, сценарии, интеграции и др.',
      descEn: 'Home Assistant automations – sub-projects for clocks, scenarios, integrations and more.',
      images: [],
      subProjects: [
        {
          id: 'ha-clock',
          titleBg: 'Home Assistant Clock',
          titleEn: 'Home Assistant Clock',
          descBg: 'Часовник за Home Assistant – показва време, дата и допълнителна информация на дисплей.',
          descEn: 'Clock for Home Assistant – displays time, date and additional information on a display.',
          images: [
            'images/home-clock/20200522_133721.jpg',
            'images/home-clock/20200522_133727.jpg',
            'images/home-clock/20200522_133741.jpg',
            'images/home-clock/20200527_125552.jpg',
            'images/home-clock/20200527_125600.jpg',
            'images/home-clock/20200527_152058.jpg',
            'images/home-clock/20200527_152104.jpg',
            'images/home-clock/20200625_110911.jpg'
          ]
        }
      ]
    }
  };

  // Проектите се зареждат и от projects.php (всяка папка в images/ с картинки).
  var DYNAMIC_PROJECTS = [];

  function getNested(obj, key) {
    var parts = key.split('.');
    var o = obj;
    for (var i = 0; i < parts.length; i++) {
      if (o === null || o === undefined) return '';
      o = o[parts[i]];
      if (o === undefined) return '';
    }
    return o;
  }

  // Запомня началните текстове, за да може да се възстановяват при липсващ превод.
  var defaultTexts = [];
  var defaultAria = [];
  function captureDefaults() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      defaultTexts.push({ el: el, key: el.getAttribute('data-i18n'), text: el.textContent });
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      defaultAria.push({ el: el, key: el.getAttribute('data-i18n-aria'), label: el.getAttribute('aria-label') || '' });
    });
  }

  function applyLanguage(lang) {
    var t = TRANSLATIONS[lang];
    if (!t) return;

    defaultTexts.forEach(function (item) {
      var val = getNested(t, item.key);
      item.el.textContent = (val !== undefined && val !== '') ? val : item.text;
    });

    defaultAria.forEach(function (item) {
      var val = getNested(t, item.key);
      item.el.setAttribute('aria-label', (val !== undefined && val !== '') ? val : item.label);
    });

    if (t.meta) {
      var isSoftwarePage = document.body && document.body.getAttribute('data-page') === 'software';
      var pageTitle = (isSoftwarePage && t.meta.softwareTitle) ? t.meta.softwareTitle : t.meta.title;
      var pageDescription = (isSoftwarePage && t.meta.softwareDescription) ? t.meta.softwareDescription : t.meta.description;
      if (pageTitle) document.title = pageTitle;
      if (pageDescription) {
        var desc = document.querySelector('meta[name="description"]');
        if (desc) desc.setAttribute('content', pageDescription);
        var ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', pageDescription);
        var twDesc = document.querySelector('meta[name="twitter:description"]');
        if (twDesc) twDesc.setAttribute('content', pageDescription);
      }
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle && pageTitle) ogTitle.setAttribute('content', pageTitle);
    }

    document.documentElement.setAttribute('lang', lang === 'bg' ? 'bg' : 'en');

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    var langGroup = document.querySelector('.lang-switcher');
    if (langGroup) langGroup.setAttribute('aria-label', lang === 'bg' ? 'Избор на език' : 'Language');

    renderDynamicProjects();
    renderYouTubeList();
  }

  function initLangSwitcher() {
    captureDefaults();
    applyLanguage(currentLang);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = this.getAttribute('data-lang');
        if (lang !== 'bg' && lang !== 'en') return;
        currentLang = lang;
        localStorage.setItem(STORAGE_KEY, lang);
        applyLanguage(lang);
        renderBlogPosts();
        refreshVisibleLightboxCaption();
      });
    });
  }

  // --- Lightbox (галерия + снимки към проекти) ---
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var lightboxClose = document.querySelector('.lightbox-close');
  var lightboxItems = [];
  var lightboxIndex = 0;
  var lastFocused = null;

  function showLightboxSlide() {
    var item = lightboxItems[lightboxIndex];
    if (!item || !lightboxImg) return;
    lightboxImg.onerror = null;
    lightboxImg.src = item.src;
    if (item.fallback && item.fallback !== item.src) {
      lightboxImg.onerror = function () {
        this.onerror = null;
        this.src = item.fallback;
      };
    }
    lightboxImg.alt = item.alt || item.caption || '';
    if (lightboxCaption) lightboxCaption.textContent = item.caption || '';
    if (lightboxCounter) {
      lightboxCounter.textContent = lightboxItems.length > 1 ? (lightboxIndex + 1) + ' / ' + lightboxItems.length : '';
    }
    if (lightboxPrev) lightboxPrev.disabled = lightboxItems.length < 2;
    if (lightboxNext) lightboxNext.disabled = lightboxItems.length < 2;
  }

  function openLightbox(items, index) {
    if (!items || !items.length || !lightbox) return;
    lastFocused = document.activeElement;
    lightboxItems = items;
    lightboxIndex = Math.max(0, Math.min(index || 0, items.length - 1));
    showLightboxSlide();
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function stepLightbox(delta) {
    if (lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    showLightboxSlide();
  }

  function refreshVisibleLightboxCaption() {
    // При смяна на езика обновява надписа на отворен lightbox от галерията.
    if (!lightbox || lightbox.getAttribute('aria-hidden') !== 'false') return;
    if (!lightboxItems.length) return;
    var item = lightboxItems[lightboxIndex];
    if (item && item.category) {
      var captions = { 'jbc-t245': 'gallery.projectName', 'home-clock': 'gallery.projectClock' };
      var key = captions[item.category] || 'gallery.project';
      var val = getNested(TRANSLATIONS[currentLang], key);
      if (val) {
        item.caption = val;
        if (lightboxCaption) lightboxCaption.textContent = val;
      }
    }
  }

  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { stepLightbox(-1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { stepLightbox(1); });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Мобилно меню
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    var navBackdrop = document.createElement('div');
    navBackdrop.className = 'nav-backdrop';
    navBackdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(navBackdrop);

    var setNavOpen = function (open) {
      navLinks.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    navToggle.addEventListener('click', function () {
      setNavOpen(!navLinks.classList.contains('is-open'));
    });

    navBackdrop.addEventListener('click', function () {
      setNavOpen(false);
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setNavOpen(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1100 && navLinks.classList.contains('is-open')) {
        setNavOpen(false);
      }
    });
  }

  // Модал за проект – при клик на карта отваря детайли (снимки + информация); подпроекти
  var projectModal = document.getElementById('project-modal');
  var projectModalTitle = projectModal && projectModal.querySelector('.project-modal-title');
  var projectModalDesc = projectModal && projectModal.querySelector('#project-modal-desc');
  var projectModalGallery = document.getElementById('project-modal-gallery');
  var projectModalSubprojects = document.getElementById('project-modal-subprojects');
  var projectModalBack = document.getElementById('project-modal-back');
  var projectModalClose = projectModal && projectModal.querySelector('.project-modal-close');
  var projectModalBackdrop = projectModal && projectModal.querySelector('.project-modal-backdrop');

  var currentParentProjectId = null;

  function thumbSrc(src) {
    return src.replace(/^images\//, 'images/thumbs/');
  }

  function largeSrc(src) {
    return src.replace(/^images\//, 'images/large/');
  }

  function showProjectContent(projectId, data, isSubProject) {
    if (!projectModal) return;
    var title = currentLang === 'bg' ? data.titleBg : data.titleEn;
    var desc = currentLang === 'bg' ? data.descBg : data.descEn;
    if (projectModalTitle) projectModalTitle.textContent = title;
    if (projectModalDesc) {
      projectModalDesc.textContent = desc;
      projectModalDesc.style.display = desc ? 'block' : 'none';
    }
    if (projectModalSubprojects) {
      projectModalSubprojects.innerHTML = '';
      projectModalSubprojects.style.display = 'none';
    }
    if (projectModalGallery) {
      projectModalGallery.innerHTML = '';
      projectModalGallery.style.display = 'grid';
      if (data.images && data.images.length > 0) {
        var lightboxItems = data.images.map(function (src) {
          return { src: data.rawImages ? src : largeSrc(src), fallback: src, caption: title, alt: title };
        });
        data.images.forEach(function (src) {
          var wrap = document.createElement('button');
          wrap.type = 'button';
          wrap.className = 'project-modal-photo';
          wrap.setAttribute('aria-label', title);
          var img = document.createElement('img');
          img.src = data.rawImages ? src : thumbSrc(src);
          img.alt = title;
          img.loading = 'lazy';
          img.decoding = 'async';
          img.addEventListener('error', function () {
            if (img.getAttribute('data-fallback-used')) return;
            img.setAttribute('data-fallback-used', '1');
            img.src = src;
          });
          wrap.appendChild(img);
          wrap.addEventListener('click', function () {
            closeProjectModal();
            var idx = data.images.indexOf(src);
            openLightbox(lightboxItems, idx);
          });
          projectModalGallery.appendChild(wrap);
        });
      } else {
        var empty = document.createElement('p');
        empty.className = 'project-modal-no-photos';
        empty.textContent = currentLang === 'bg' ? 'Няма снимки за този проект.' : 'No photos for this project.';
        projectModalGallery.appendChild(empty);
      }
    }
    if (projectModalBack) {
      projectModalBack.style.display = isSubProject && currentParentProjectId ? 'inline-flex' : 'none';
    }
  }

  function showProjectSubprojectsList(projectId) {
    var data = PROJECTS_DATA[projectId];
    if (!data || !data.subProjects || !projectModal) return;
    currentParentProjectId = projectId;
    var title = currentLang === 'bg' ? data.titleBg : data.titleEn;
    var desc = currentLang === 'bg' ? data.descBg : data.descEn;
    if (projectModalTitle) projectModalTitle.textContent = title;
    if (projectModalDesc) {
      projectModalDesc.textContent = desc;
      projectModalDesc.style.display = 'block';
    }
    if (projectModalGallery) {
      projectModalGallery.innerHTML = '';
      projectModalGallery.style.display = 'none';
    }
    if (projectModalSubprojects) {
      projectModalSubprojects.style.display = 'grid';
      projectModalSubprojects.innerHTML = '';
      data.subProjects.forEach(function (sub) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'project-subproject-card';
        var subTitle = currentLang === 'bg' ? sub.titleBg : sub.titleEn;
        var subDesc = currentLang === 'bg' ? sub.descBg : sub.descEn;
        var h4 = document.createElement('h4');
        h4.className = 'project-subproject-title';
        h4.textContent = subTitle;
        var p = document.createElement('p');
        p.className = 'project-subproject-desc';
        p.textContent = subDesc;
        card.appendChild(h4);
        card.appendChild(p);
        card.addEventListener('click', function () {
          showProjectContent(sub.id, sub, true);
        });
        projectModalSubprojects.appendChild(card);
      });
    }
    if (projectModalBack) projectModalBack.style.display = 'none';
  }

  function openProjectModal(projectId) {
    var data = PROJECTS_DATA[projectId];
    if (!data || !projectModal) return;
    lastFocused = document.activeElement;
    currentParentProjectId = null;
    if (data.subProjects && data.subProjects.length > 0) {
      showProjectSubprojectsList(projectId);
    } else {
      showProjectContent(projectId, data, false);
    }
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (projectModalClose) projectModalClose.focus();
  }

  if (projectModalBack) {
    projectModalBack.addEventListener('click', function () {
      if (currentParentProjectId) {
        showProjectSubprojectsList(currentParentProjectId);
      }
    });
  }

  function closeProjectModal() {
    if (projectModal) {
      projectModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }
  }

  function bindProjectCard(card) {
    var id = card.getAttribute('data-project');
    if (!id) return;
    card.addEventListener('click', function () { openProjectModal(id); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(id);
      }
    });
  }

  // --- Динамични проекти: всяка папка в images/ с картинки идва от projects.php ---
  var projectsGrid = document.getElementById('projects-grid');

  function renderDynamicProjects() {
    if (!projectsGrid) return;
    Array.prototype.slice.call(projectsGrid.querySelectorAll('.project-card.is-dynamic')).forEach(function (card) {
      card.parentNode.removeChild(card);
    });
    DYNAMIC_PROJECTS.forEach(function (project) {
      var card = document.createElement('article');
      card.className = 'card project-card reveal is-dynamic';
      card.setAttribute('data-project', project.id);
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      var icon = document.createElement('div');
      icon.className = 'card-icon';
      icon.textContent = '▣';
      var h3 = document.createElement('h3');
      h3.textContent = currentLang === 'bg' ? project.titleBg : project.titleEn;
      var p = document.createElement('p');
      p.textContent = currentLang === 'bg' ? project.descBg : project.descEn;
      card.appendChild(icon);
      card.appendChild(h3);
      card.appendChild(p);
      projectsGrid.appendChild(card);
      bindProjectCard(card);
      if (revealObserver) revealObserver.observe(card);
      else card.classList.add('is-visible');
    });
  }

  function loadDynamicProjects() {
    if (!projectsGrid || typeof fetch !== 'function') return;
    fetch('projects.php', { headers: { 'Accept': 'application/json' } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.projects)) return;
        DYNAMIC_PROJECTS = [];
        data.projects.forEach(function (item) {
          if (!item || typeof item.id !== 'string' || !item.id) return;
          if (!Array.isArray(item.images) || !item.images.length) return;
          if (PROJECTS_DATA[item.id]) return;
          var entry = {
            id: item.id,
            titleBg: (typeof item.title === 'string' && item.title) ? item.title : item.id,
            titleEn: (typeof item.titleEn === 'string' && item.titleEn) ? item.titleEn : ((typeof item.title === 'string' && item.title) ? item.title : item.id),
            descBg: typeof item.desc === 'string' ? item.desc : '',
            descEn: typeof item.descEn === 'string' ? item.descEn : (typeof item.desc === 'string' ? item.desc : ''),
            images: item.images,
            rawImages: true
          };
          PROJECTS_DATA[item.id] = entry;
          DYNAMIC_PROJECTS.push(entry);
        });
        renderDynamicProjects();
      })
      .catch(function () { /* без PHP сървър няма динамични проекти */ });
  }

  document.querySelectorAll('.project-card').forEach(bindProjectCard);
  loadDynamicProjects();

  if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);
  if (projectModalBackdrop) projectModalBackdrop.addEventListener('click', closeProjectModal);

  // Затваряне с Escape, навигация със стрелки в lightbox и focus trap в модалите
  function trapFocus(container, e) {
    if (!container) return;
    var focusable = container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    var list = Array.prototype.filter.call(focusable, function (el) {
      return !el.disabled && el.offsetParent !== null;
    });
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function activeDialog() {
    if (journalOpen()) return blogModal && blogModal.querySelector('.blog-modal-box');
    if (projectModal && projectModal.getAttribute('aria-hidden') === 'false') return projectModal.querySelector('.project-modal-box');
    if (lightbox && lightbox.getAttribute('aria-hidden') === 'false') return lightbox;
    return null;
  }

  function journalOpen() {
    return !!(blogModal && blogModal.getAttribute('aria-hidden') === 'false');
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (journalOpen()) {
        closeBlogPost();
        return;
      }
      if (lightbox && lightbox.getAttribute('aria-hidden') === 'false') {
        closeLightbox();
        return;
      }
      if (projectModal && projectModal.getAttribute('aria-hidden') === 'false') {
        closeProjectModal();
        return;
      }
      if (navLinks && navLinks.classList.contains('is-open') && navToggle) {
        navLinks.classList.remove('is-open');
        document.body.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
      return;
    }
    if (e.key === 'ArrowLeft' && lightbox && lightbox.getAttribute('aria-hidden') === 'false') {
      e.preventDefault();
      stepLightbox(-1);
      return;
    }
    if (e.key === 'ArrowRight' && lightbox && lightbox.getAttribute('aria-hidden') === 'false') {
      e.preventDefault();
      stepLightbox(1);
      return;
    }
    if (e.key === 'Tab') {
      var dialog = activeDialog();
      if (dialog) trapFocus(dialog, e);
    }
  });

  // Плавно скролване при клик на навигационни линкове
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

  // Галерия – филтри и lightbox
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var galleryEmpty = document.getElementById('gallery-empty');
  var galleryFilters = document.querySelectorAll('.gallery-filter');

  function visibleGalleryItems() {
    return galleryItems.filter(function (item) {
      return !item.classList.contains('is-hidden');
    });
  }

  function galleryLightboxItems() {
    return visibleGalleryItems().map(function (item) {
      var img = item.querySelector('img');
      var captionEl = item.querySelector('.gallery-caption');
      var full = img ? (img.getAttribute('data-full') || img.src) : '';
      return {
        src: full,
        fallback: img ? img.src : '',
        caption: captionEl ? captionEl.textContent : '',
        alt: img ? img.alt : '',
        category: item.getAttribute('data-category') || ''
      };
    });
  }

  function openGalleryItem(item) {
    var visible = visibleGalleryItems();
    var idx = visible.indexOf(item);
    if (idx < 0) return;
    openLightbox(galleryLightboxItems(), idx);
  }

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      openGalleryItem(item);
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openGalleryItem(item);
      }
    });
  });

  function applyGalleryFilter(filter) {
    var shown = 0;
    galleryItems.forEach(function (item) {
      var match = filter === 'all' || item.getAttribute('data-category') === filter;
      item.classList.toggle('is-hidden', !match);
      if (match) shown++;
    });
    galleryFilters.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (galleryEmpty) galleryEmpty.hidden = shown > 0;
  }

  galleryFilters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyGalleryFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  // Брояч на посетители
  var visitorCountEl = document.getElementById('visitor-count');
  var VISITOR_COUNT_KEY = 'site-visitor-count';
  var VISITOR_SESSION_KEY = 'site-visitor-session';

  function initVisitorCounter() {
    if (!visitorCountEl) return;

    var count = parseInt(localStorage.getItem(VISITOR_COUNT_KEY) || '0', 10);
    if (isNaN(count) || count < 0) count = 0;
    var sessionId = sessionStorage.getItem(VISITOR_SESSION_KEY);

    if (!sessionId) {
      count += 1;
      localStorage.setItem(VISITOR_COUNT_KEY, count.toString());
      sessionStorage.setItem(VISITOR_SESSION_KEY, Date.now().toString());
    }

    animateCounter(visitorCountEl, 0, count, 1500);
  }

  function animateCounter(element, start, end, duration) {
    var startTime = null;
    var step = function (timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var easeOutQuart = 1 - Math.pow(1 - progress, 4);
      var current = Math.floor(start + (end - start) * easeOutQuart);
      element.textContent = formatNumber(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = formatNumber(end);
      }
    };
    requestAnimationFrame(step);
  }

  function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  // Блог – показване на постове
  var blogGrid = document.getElementById('blog-grid');
  var blogModal = null;

  function formatDate(dateString, lang) {
    var date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    if (lang === 'bg') {
      return date.toLocaleDateString('bg-BG', { year: 'numeric', month: 'long', day: 'numeric' });
    } else {
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
  }

  function renderBlogPosts() {
    if (!blogGrid) return;
    var posts = BLOG_POSTS[currentLang] || [];
    blogGrid.innerHTML = '';
    if (posts.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'blog-empty';
      empty.textContent = TRANSLATIONS[currentLang].blog.noPosts;
      blogGrid.appendChild(empty);
      return;
    }
    posts.forEach(function (post) {
      var article = document.createElement('article');
      article.className = 'blog-post-card reveal';
      var meta = document.createElement('div');
      meta.className = 'blog-post-meta';
      var dateSpan = document.createElement('span');
      dateSpan.className = 'blog-post-date';
      dateSpan.textContent = formatDate(post.date, currentLang);
      var catSpan = document.createElement('span');
      catSpan.className = 'blog-post-category';
      catSpan.textContent = post.category;
      meta.appendChild(dateSpan);
      meta.appendChild(catSpan);
      var h3 = document.createElement('h3');
      h3.className = 'blog-post-title';
      h3.textContent = post.title;
      var excerpt = document.createElement('p');
      excerpt.className = 'blog-post-excerpt';
      excerpt.textContent = post.excerpt;
      var btn = document.createElement('button');
      btn.className = 'btn btn-primary blog-read-more';
      btn.type = 'button';
      btn.setAttribute('data-post-id', post.id);
      btn.textContent = TRANSLATIONS[currentLang].blog.readMore;
      btn.addEventListener('click', function () {
        openBlogPost(post.id);
      });
      article.appendChild(meta);
      article.appendChild(h3);
      article.appendChild(excerpt);
      article.appendChild(btn);
      blogGrid.appendChild(article);
      if (revealObserver) revealObserver.observe(article);
      else article.classList.add('is-visible');
    });
  }

  function openBlogPost(postId) {
    var posts = BLOG_POSTS[currentLang] || [];
    var post = posts.find(function (p) { return p.id === postId; });
    if (!post) return;
    lastFocused = document.activeElement;
    if (!blogModal) {
      blogModal = document.createElement('div');
      blogModal.className = 'blog-modal';
      blogModal.setAttribute('aria-hidden', 'true');
      blogModal.setAttribute('role', 'dialog');
      blogModal.setAttribute('aria-modal', 'true');
      blogModal.innerHTML = '<div class="blog-modal-backdrop"></div><div class="blog-modal-box"><button type="button" class="blog-modal-close" aria-label="Затвори">&times;</button><div class="blog-modal-content"></div></div>';
      document.body.appendChild(blogModal);
      var closeBtn = blogModal.querySelector('.blog-modal-close');
      var backdrop = blogModal.querySelector('.blog-modal-backdrop');
      if (closeBtn) closeBtn.addEventListener('click', closeBlogPost);
      if (backdrop) backdrop.addEventListener('click', closeBlogPost);
    }
    var closeBtnNow = blogModal.querySelector('.blog-modal-close');
    if (closeBtnNow) closeBtnNow.setAttribute('aria-label', TRANSLATIONS[currentLang].aria.close);
    var content = blogModal.querySelector('.blog-modal-content');
    if (content) {
      var meta = document.createElement('div');
      meta.className = 'blog-post-meta';
      var dateSpan = document.createElement('span');
      dateSpan.className = 'blog-post-date';
      dateSpan.textContent = formatDate(post.date, currentLang);
      var catSpan = document.createElement('span');
      catSpan.className = 'blog-post-category';
      catSpan.textContent = post.category;
      meta.appendChild(dateSpan);
      meta.appendChild(catSpan);
      var h2 = document.createElement('h2');
      h2.className = 'blog-post-title';
      h2.textContent = post.title;
      var body = document.createElement('div');
      body.className = 'blog-post-content';
      body.innerHTML = post.content;
      content.innerHTML = '';
      content.appendChild(meta);
      content.appendChild(h2);
      content.appendChild(body);
    }
    blogModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtnNow) closeBtnNow.focus();
  }

  function closeBlogPost() {
    if (blogModal) {
      blogModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }
  }

  // Форма – само предотвратява изпращане (няма сървър)
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang].formAlert) ? TRANSLATIONS[currentLang].formAlert : 'Формата е пример.';
      alert(msg);
    });
  }

  // --- YouTube лента вдясно (десктоп) / падащо меню (мобилни) ---
  var YOUTUBE_FALLBACK = [
    { id: 'iphpJdCuN4A', title: 'LES PAUL guitar BUILDING', url: 'https://www.youtube.com/watch?v=iphpJdCuN4A', thumb: 'https://i.ytimg.com/vi/iphpJdCuN4A/hqdefault.jpg' },
    { id: 'cRrR2oaJlw0', title: 'SCULPFUN S9 Setup', url: 'https://www.youtube.com/watch?v=cRrR2oaJlw0', thumb: 'https://i.ytimg.com/vi/cRrR2oaJlw0/hqdefault.jpg' }
  ];
  var YOUTUBE_STATIC_FEED = (window.VECTORA_YOUTUBE_FEED && Array.isArray(window.VECTORA_YOUTUBE_FEED.videos) && window.VECTORA_YOUTUBE_FEED.videos.length)
    ? window.VECTORA_YOUTUBE_FEED.videos
    : null;
  var YOUTUBE_VIDEOS = YOUTUBE_STATIC_FEED || YOUTUBE_FALLBACK;
  var ytRail = document.getElementById('yt-rail');
  var ytRailList = document.getElementById('yt-rail-list');
  var ytRailEmpty = document.getElementById('yt-rail-empty');
  var ytRailToggle = document.getElementById('yt-rail-toggle');
  var YT_DESKTOP_QUERY = window.matchMedia ? window.matchMedia('(min-width: 1200px)') : null;

  function isYtDesktop() {
    return !!(YT_DESKTOP_QUERY && YT_DESKTOP_QUERY.matches);
  }

  function renderYouTubeList() {
    if (!ytRailList) return;
    ytRailList.innerHTML = '';
    var videos = Array.isArray(YOUTUBE_VIDEOS) ? YOUTUBE_VIDEOS : [];
    var ytText = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang].youtube) ? TRANSLATIONS[currentLang].youtube : null;
    var watchLabel = ytText ? ytText.watchAria : '';

    videos.forEach(function (video) {
      if (!video || !video.id) return;
      var li = document.createElement('li');
      li.className = 'yt-rail-item';
      var a = document.createElement('a');
      a.className = 'yt-video';
      a.href = video.url || ('https://www.youtube.com/watch?v=' + encodeURIComponent(video.id));
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      if (watchLabel) a.setAttribute('aria-label', watchLabel + ': ' + (video.title || ''));
      var thumbWrap = document.createElement('span');
      thumbWrap.className = 'yt-video-thumb';
      var img = document.createElement('img');
      img.src = video.thumb || ('https://i.ytimg.com/vi/' + encodeURIComponent(video.id) + '/hqdefault.jpg');
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 320;
      img.height = 180;
      img.addEventListener('error', function () {
        if (this.getAttribute('data-fb')) return;
        this.setAttribute('data-fb', '1');
        this.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(video.id) + '/hqdefault.jpg';
      });
      var play = document.createElement('span');
      play.className = 'yt-video-play';
      play.setAttribute('aria-hidden', 'true');
      play.textContent = '▶';
      thumbWrap.appendChild(img);
      thumbWrap.appendChild(play);
      var title = document.createElement('span');
      title.className = 'yt-video-title';
      title.textContent = video.title || video.id;
      a.appendChild(thumbWrap);
      a.appendChild(title);
      li.appendChild(a);
      ytRailList.appendChild(li);
    });

    if (ytRailEmpty) ytRailEmpty.hidden = videos.length > 0;
  }

  function setYtRailOpen(open) {
    if (!ytRail || !ytRailToggle) return;
    ytRail.classList.toggle('is-open', open);
    ytRailToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function syncYtRailMode() {
    if (!ytRail || !ytRailToggle) return;
    if (isYtDesktop()) {
      ytRail.classList.add('is-open');
      ytRailToggle.setAttribute('aria-expanded', 'true');
      ytRailToggle.setAttribute('tabindex', '-1');
    } else {
      ytRailToggle.setAttribute('tabindex', '0');
      setYtRailOpen(false);
    }
  }

  if (ytRailToggle && ytRail) {
    ytRailToggle.addEventListener('click', function () {
      if (isYtDesktop()) return;
      setYtRailOpen(!ytRail.classList.contains('is-open'));
    });
    if (YT_DESKTOP_QUERY) {
      if (typeof YT_DESKTOP_QUERY.addEventListener === 'function') {
        YT_DESKTOP_QUERY.addEventListener('change', syncYtRailMode);
      } else if (typeof YT_DESKTOP_QUERY.addListener === 'function') {
        YT_DESKTOP_QUERY.addListener(syncYtRailMode);
      }
    }
    syncYtRailMode();
  }

  function loadYouTubeFeed() {
    if (!ytRailList || typeof fetch !== 'function') return;
    if (!/^https?:$/.test(window.location.protocol) || /\.github\.io$/i.test(window.location.hostname)) return;
    fetch('youtube-feed.php', { headers: { 'Accept': 'application/json' } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.videos) || !data.videos.length) return;
        YOUTUBE_VIDEOS = data.videos;
        renderYouTubeList();
      })
      .catch(function () { /* остава вграденият списък */ });
  }

  // --- Скрол ефекти: прогрес, активна навигация, header, back-to-top ---
  var scrollProgressEl = document.getElementById('scroll-progress');
  var headerEl = document.getElementById('site-header');
  var backToTop = document.getElementById('back-to-top');
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var navSections = navAnchors.map(function (a) {
    var id = a.getAttribute('href').slice(1);
    return { anchor: a, section: document.getElementById(id) };
  }).filter(function (item) { return !!item.section; });

  var scrollTicking = false;
  function onScroll() {
    scrollTicking = false;
    var docEl = document.documentElement;
    var scrollTop = window.pageYOffset || docEl.scrollTop || 0;
    var scrollHeight = (docEl.scrollHeight || document.body.scrollHeight) - window.innerHeight;
    if (scrollProgressEl) {
      var ratio = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;
      scrollProgressEl.style.transform = 'scaleX(' + ratio + ')';
    }
    if (headerEl) headerEl.classList.toggle('is-scrolled', scrollTop > 24);
    if (backToTop) backToTop.classList.toggle('is-visible', scrollTop > 600);

    var currentId = null;
    navSections.forEach(function (item) {
      var top = item.section.getBoundingClientRect().top + scrollTop;
      if (scrollTop >= top - 140) currentId = item.section.id;
    });
    navAnchors.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + currentId);
    });
  }

  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  // Reveal анимации при скрол
  var revealObserver = null;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  function initBlog() {
    renderBlogPosts();
  }

  function init() {
    initLangSwitcher();
    initVisitorCounter();
    initBlog();
    loadYouTubeFeed();
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
