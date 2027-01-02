/* Повишена версия след поправката на WAV възпроизвеждането */

Личната страница на Станимир Вутов – музика, програмиране и хардуер.

## Структура

- `index.html` – начална страница (Начало, Проекти, Блог, Контакти)
- `projects.html` и `projects.js` – отделна страница с проектите
- `projects.php` – автоматично сканира папка `Proekts/`
- `software.html` – собствен софтуер за Windows (MySecret, MyMIDI, DrumWave)
- `smart-home.php` – лична зона „Умен дом“ (изисква PHP)
- `styles.css`, `script.js` – общи стилове и логика
- `smart-home.js`, `smart-home.config.php` – логика и конфигурация на „Умен дом“

## Добавяне на нов проект

Проектите се зареждат автоматично от папка `Proekts/`. На PHP-сървър сканират живо; на GitHub Pages има статична копия `projects.json`, която workflow-ът генерира автоматично при push.

1. Създай нова папка, например `Proekts/Nov-Proekt/`.
2. В нея постави:
   - `project.json` — информацията за проекта;
   - `Images/` — снимки;
   - `Audio/` или `Zvutsi/` — звукови файлове;
   - `Videos/` или `Filmi/` — видео файлове.
3. Поддръжките на папките `Media/` и `media/` са също налични.

Пример за `project.json`:

```json
{
  "title": "Нов проект",
  "titleEn": "New project",
  "description": "Кратко описание на български.",
  "descriptionEn": "Short description in English.",
  "author": "Stanimir Vutov",
  "email": "Stenly_W@abv.bg",
  "website": "VECTORA — https://stanimirvutov-eng.github.io/vectora/index.html",
  "version": "v1.3.0",
  "date": "2026",
  "tags": ["Хардуер", "Електроника"],
  "tagsEn": ["Hardware", "Electronics"],
  "links": [
    { "label": "GitHub", "url": "https://github.com/" }
  ]
}
```

Поддържани изображения: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`.
Поддържани аудио: `.mp3`, `.wav`, `.ogg`, `.m4a`, `.aac`, `.flac`.
Поддържани видео: `.mp4`, `.webm`, `.ogv`, `.mov`.

Вътрешната структура е рекурсивна — папките могат да съдържат вложени папки.

### Презареждане на локална папка

След добавяне или изтриване на папка/снимки стартирай два пъти `refresh-projects.bat` — той обновява `projects.json` и `projects-manifest.js`, след което отваря `projects.html`. Ако браузърът е имал отворена версия, натисни `Ctrl+F5` за твърдо презареждане.

## YouTube лента

Отдясно на десктоп (≥1200px) има фиксирана лента с последните клипове от канала
[@StenlyTest](https://www.youtube.com/@StenlyTest). На по-малки екрани същата лента е падащо меню.

На PHP хостинг лентата се обновява автоматично през `youtube-feed.php` (кеш 15 минути). GitHub Pages не изпълнява PHP, затова там се използват статичните `youtube.json` и `youtube-manifest.js`. След качване на нов клип в YouTube стартирай `refresh-youtube.bat` — той изтегля последните клипове, обновява двата файла и отваря `index.html`. След това качи промените в GitHub.

## Лицензи

Общият офлайн лицензен механизъм (VEC1, RSA-2048 + SHA-256) за всички приложения на VECTORA се намира в съседната папка `..\VectoraLicensing\`. Там са C# библиотеката `VectoraLicensing`, CLI инструментът за издаване на кодове и Python модулът за MySecret. Частният ключ е извън Git — в `%LOCALAPPDATA%\VectoraLicensing\private-key.pem`; публичният ключ е вграден в библиотеката. MySongs v1.5.0 вече използва механизма: безплатно до 3 песни и 3 таблатури, а лицензът отключва неограничен достъп.
