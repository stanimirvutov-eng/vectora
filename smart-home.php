<?php
// --- Защитни настройки на сесията и заглавия ---
ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
ini_set('session.cookie_httponly', '1');
ini_set('session.use_trans_sid', '0');

$isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || (isset($_SERVER['SERVER_PORT']) && (int) $_SERVER['SERVER_PORT'] === 443)
    || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower((string) $_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https');

if (PHP_VERSION_ID >= 70300) {
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'domain' => '',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
} else {
    session_set_cookie_params(0, '/', '', $isHttps, true);
    ini_set('session.cookie_samesite', 'Lax');
}

header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header("Content-Security-Policy: default-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");

session_start();

// Конфигурацията се търси първо извън публичната папка, после до скрипта.
$configPath = file_exists(__DIR__ . '/../smart-home.config.php')
    ? __DIR__ . '/../smart-home.config.php'
    : __DIR__ . '/smart-home.config.php';
$config = require $configPath;

if (!is_array($config)
    || empty($config['username'])
    || empty($config['password_hash'])
    || empty($config['password_salt'])
    || empty($config['password_iterations'])) {
    http_response_code(500);
    exit('Грешка в конфигурацията на сайта.');
}

$error = '';
$errorKey = '';

// --- CSRF токен ---
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

function check_csrf($token) {
    return is_string($token) && !empty($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}

// --- Ограничение на опитите за вход (по IP) ---
define('LOGIN_MAX_ATTEMPTS', 5);
define('LOGIN_LOCK_SECONDS', 900);

function login_attempts_file() {
    $ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'unknown';
    return sys_get_temp_dir() . '/smart_home_login_' . hash('sha256', $ip) . '.json';
}

function login_attempts_read() {
    $file = login_attempts_file();
    if (!is_file($file)) return ['count' => 0, 'first' => time()];
    $data = json_decode((string) @file_get_contents($file), true);
    if (!is_array($data) || !isset($data['count'], $data['first'])) return ['count' => 0, 'first' => time()];
    if (time() - (int) $data['first'] > LOGIN_LOCK_SECONDS) return ['count' => 0, 'first' => time()];
    return $data;
}

function login_attempts_write($data) {
    @file_put_contents(login_attempts_file(), json_encode($data), LOCK_EX);
}

function login_attempts_clear() {
    $file = login_attempts_file();
    if (is_file($file)) @unlink($file);
}

function login_is_locked() {
    $data = login_attempts_read();
    return (int) $data['count'] >= LOGIN_MAX_ATTEMPTS;
}

function verify_smart_home_password($password, $config) {
    if (!function_exists('hash_pbkdf2') || !function_exists('hash_equals')) {
        return false;
    }

    $salt = base64_decode($config['password_salt'], true);
    if ($salt === false) {
        return false;
    }

    $candidate = hash_pbkdf2('sha256', (string) $password, $salt, (int) $config['password_iterations'], 64, false);
    return hash_equals((string) $config['password_hash'], $candidate);
}

// --- Семейно дърво: съхранение ---
function json_response($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function family_tree_path() {
    $parent = dirname(__DIR__);
    $dir = is_writable($parent) ? $parent : __DIR__;
    return $dir . '/smart-home-family.json';
}

function cut_text($value, $max) {
    $value = trim(strip_tags((string) $value));
    return function_exists('mb_substr') ? mb_substr($value, 0, $max, 'UTF-8') : substr($value, 0, $max);
}

function sanitize_family_tree($data) {
    if (!is_array($data) || !isset($data['nodes']) || !is_array($data['nodes'])) return null;

    $nodes = [];
    $ids = [];
    foreach (array_slice($data['nodes'], 0, 200) as $n) {
        if (!is_array($n) || !isset($n['id'], $n['name'])) continue;
        $id = (string) $n['id'];
        if (!preg_match('/^[A-Za-z0-9_-]{1,40}$/', $id) || isset($ids[$id])) continue;
        $name = cut_text($n['name'], 60);
        if ($name === '') $name = '?';
        $nodes[] = [
            'id' => $id,
            'name' => $name,
            'x' => max(0, min(5000, (int) round(isset($n['x']) ? (float) $n['x'] : 0))),
            'y' => max(0, min(5000, (int) round(isset($n['y']) ? (float) $n['y'] : 0))),
        ];
        $ids[$id] = true;
    }

    $edges = [];
    $edgeIds = [];
    $edgesIn = isset($data['edges']) && is_array($data['edges']) ? $data['edges'] : [];
    foreach (array_slice($edgesIn, 0, 600) as $e) {
        if (!is_array($e) || !isset($e['id'], $e['from'], $e['to'])) continue;
        $id = (string) $e['id'];
        $from = (string) $e['from'];
        $to = (string) $e['to'];
        if (!preg_match('/^[A-Za-z0-9_-]{1,40}$/', $id) || isset($edgeIds[$id])) continue;
        if (!isset($ids[$from]) || !isset($ids[$to]) || $from === $to) continue;
        $edges[] = [
            'id' => $id,
            'from' => $from,
            'to' => $to,
            'label' => cut_text(isset($e['label']) ? $e['label'] : '', 40),
        ];
        $edgeIds[$id] = true;
    }

    return ['nodes' => $nodes, 'edges' => $edges];
}

function load_family_tree() {
    $empty = ['nodes' => [], 'edges' => []];
    $file = family_tree_path();
    if (!is_file($file)) return $empty;
    $tree = sanitize_family_tree(json_decode((string) @file_get_contents($file), true));
    return $tree === null ? $empty : $tree;
}

$isAuthenticated = !empty($_SESSION['smart_home_authenticated']);

if (isset($_GET['action']) && $_GET['action'] === 'save-tree') {
    if (!$isAuthenticated) {
        json_response(['ok' => false, 'error' => 'Не сте влезли.'], 401);
    }
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        json_response(['ok' => false, 'error' => 'Невалиден метод.'], 405);
    }
    $headerToken = isset($_SERVER['HTTP_X_CSRF_TOKEN']) ? $_SERVER['HTTP_X_CSRF_TOKEN'] : '';
    if (!check_csrf($headerToken)) {
        json_response(['ok' => false, 'error' => 'Невалидна сесия. Презаредете страницата.'], 403);
    }
    $raw = (string) file_get_contents('php://input', false, null, 0, 300001);
    if (strlen($raw) > 300000) {
        json_response(['ok' => false, 'error' => 'Данните са твърде големи.'], 413);
    }
    $clean = sanitize_family_tree(json_decode($raw, true));
    if ($clean === null) {
        json_response(['ok' => false, 'error' => 'Невалидни данни.'], 400);
    }
    $written = @file_put_contents(family_tree_path(), json_encode($clean, JSON_UNESCAPED_UNICODE), LOCK_EX);
    if ($written === false) {
        json_response(['ok' => false, 'error' => 'Неуспешен запис на сървъра (проверете правата на папката).'], 500);
    }
    json_response(['ok' => true, 'nodes' => count($clean['nodes']), 'edges' => count($clean['edges'])]);
}

$familyTree = $isAuthenticated ? load_family_tree() : ['nodes' => [], 'edges' => []];

// Изход – само чрез POST и валиден CSRF токен
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['logout'])) {
    if (check_csrf(isset($_POST['csrf_token']) ? $_POST['csrf_token'] : '')) {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
        }
        session_destroy();
    }
    header('Location: smart-home.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login'])) {
    $username = isset($_POST['username']) ? trim((string) $_POST['username']) : '';
    $password = isset($_POST['password']) ? (string) $_POST['password'] : '';

    if (!check_csrf(isset($_POST['csrf_token']) ? $_POST['csrf_token'] : '')) {
        $error = 'Невалидна сесия. Презаредете страницата и опитайте отново.';
        $errorKey = 'login.errCsrf';
    } elseif (login_is_locked()) {
        $error = 'Твърде много неуспешни опити. Опитайте отново след 15 минути.';
        $errorKey = 'login.errLocked';
    } elseif (hash_equals((string) $config['username'], $username) && verify_smart_home_password($password, $config)) {
        login_attempts_clear();
        session_regenerate_id(true);
        $_SESSION['smart_home_authenticated'] = true;
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        header('Location: smart-home.php');
        exit;
    } else {
        $attempts = login_attempts_read();
        $attempts['count'] = (int) $attempts['count'] + 1;
        login_attempts_write($attempts);
        sleep(1);
        $error = 'Грешно потребителско име или парола.';
        $errorKey = 'login.errInvalid';
    }
}

$csrfToken = $_SESSION['csrf_token'];
?>
<!DOCTYPE html>
<html lang="bg">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#0a0a0f">
  <title>Умен дом | VECTORA</title>
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:wght@600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="family-tree.css">
</head>
<body class="smart-home-page">
  <header class="header">
    <nav class="nav">
      <a href="index.html" class="logo" data-i18n="common.logo">VECTORA</a>
      <div class="nav-right">
        <div class="lang-switcher" role="group" aria-label="Избор на език">
          <button type="button" class="lang-btn active" data-lang="bg" aria-pressed="true">БГ</button>
          <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>
        </div>
        <button class="nav-toggle" aria-label="Меню" aria-expanded="false" type="button" data-i18n-aria="common.menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <ul class="nav-links smart-home-nav">
        <li><a href="index.html#проекти" data-i18n="common.navProjects">Проекти</a></li>
        <li><a href="smart-home.php" aria-current="page" data-i18n="common.navSmartHome">Умен дом</a></li>
      </ul>
    </nav>
  </header>

  <main class="smart-home-main">
    <section class="section smart-home-login-section">
      <div class="container smart-home-container<?php echo $isAuthenticated ? ' smart-home-container-wide' : ''; ?>">
        <div class="smart-home-copy">
          <p class="hero-greeting" data-i18n="common.greeting">Лична зона</p>
          <h1 class="section-title" data-i18n="common.title">Умен дом</h1>
          <p class="section-intro" data-i18n="common.intro">Вход към страницата за домашни автоматизации.</p>
        </div>

        <?php if (!$isAuthenticated): ?>
          <div class="card smart-home-card" id="login-panel">
            <h2 class="smart-home-card-title" data-i18n="login.title">Вход</h2>
            <form class="contact-form smart-home-form" method="post" action="smart-home.php" autocomplete="on">
              <input type="hidden" name="login" value="1">
              <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8'); ?>">
              <label for="username" data-i18n="login.username">Потребителско име</label>
              <input type="text" id="username" name="username" autocomplete="username" required>
              <label for="password" data-i18n="login.password">Парола</label>
              <input type="password" id="password" name="password" autocomplete="current-password" required>
              <p class="smart-home-message<?php echo $error ? ' is-error' : ''; ?>" role="status" aria-live="polite"<?php echo $errorKey ? ' data-i18n="' . htmlspecialchars($errorKey, ENT_QUOTES, 'UTF-8') . '"' : ''; ?>><?php echo htmlspecialchars($error, ENT_QUOTES, 'UTF-8'); ?></p>
              <button type="submit" class="btn btn-primary" data-i18n="login.submit">Вход</button>
            </form>
          </div>
        <?php else: ?>
          <div class="smart-home-tools">
            <div class="smart-home-tabs" role="tablist" aria-label="Умен дом секции">
              <button type="button" class="smart-home-tab is-active" id="tab-dashboard" role="tab" aria-selected="true" aria-controls="panel-dashboard" data-tab-target="panel-dashboard" data-i18n="tabs.dashboard">Табло</button>
              <button type="button" class="smart-home-tab" id="tab-family" role="tab" aria-selected="false" aria-controls="panel-family" data-tab-target="panel-family" data-i18n="tabs.family">Семейно дърво</button>
            </div>

            <div class="smart-home-tab-panel" id="panel-dashboard" role="tabpanel" aria-labelledby="tab-dashboard">
              <div class="card smart-home-card smart-home-dashboard" id="dashboard-panel">
                <h2 class="smart-home-card-title" data-i18n="dashboard.title">Добре дошли</h2>
                <p data-i18n="dashboard.welcome">Успешно влязохте в страницата за Умен дом.</p>
                <div class="smart-home-status-grid">
                  <div class="smart-home-status"><span data-i18n="dashboard.lighting">Осветление</span><strong data-i18n="dashboard.statusDone">Готово</strong></div>
                  <div class="smart-home-status"><span data-i18n="dashboard.climate">Климат</span><strong data-i18n="dashboard.statusDone">Готово</strong></div>
                  <div class="smart-home-status"><span data-i18n="dashboard.scenes">Сцени</span><strong data-i18n="dashboard.statusDone">Готово</strong></div>
                </div>
                <form method="post" action="smart-home.php" class="smart-home-logout-form">
                  <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8'); ?>">
                  <button type="submit" name="logout" value="1" class="btn btn-primary" data-i18n="dashboard.logout">Изход</button>
                </form>
              </div>
            </div>

            <div class="smart-home-tab-panel" id="panel-family" role="tabpanel" aria-labelledby="tab-family" hidden>
              <div class="card smart-home-card family-card" id="family-app"
                   data-csrf="<?php echo htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8'); ?>"
                   data-tree="<?php echo htmlspecialchars(json_encode($familyTree, JSON_UNESCAPED_UNICODE), ENT_QUOTES, 'UTF-8'); ?>">
                <h2 class="smart-home-card-title" data-i18n="family.title">Семейно дърво</h2>
                <p class="family-hint" data-i18n="family.hint">Добавяйте хора като балони, влачете ги по платното и ги свързвайте със стрелки. Двоен клик върху балон или стрелка я преименува. Промените се запазват автоматично.</p>

                <div class="family-toolbar">
                  <div class="family-toolbar-group">
                    <input type="text" id="family-name" maxlength="60" placeholder="Име на човек" aria-label="Име на човек" data-i18n-placeholder="family.namePlaceholder" data-i18n-aria="family.nameAria">
                    <button type="button" class="btn btn-primary" id="family-add" data-i18n="family.addPerson">Добави човек</button>
                  </div>
                  <div class="family-toolbar-group">
                    <input type="text" id="family-label" maxlength="40" list="family-labels" placeholder="Връзка (напр. родител)" aria-label="Тип връзка" data-i18n-placeholder="family.relationPlaceholder" data-i18n-aria="family.relationAria">
                    <datalist id="family-labels">
                      <option value="родител" data-i18n-value="family.relParent"></option>
                      <option value="дете" data-i18n-value="family.relChild"></option>
                      <option value="съпруг/а" data-i18n-value="family.relSpouse"></option>
                      <option value="брат/сестра" data-i18n-value="family.relSibling"></option>
                      <option value="дядо/баба" data-i18n-value="family.relGrandparent"></option>
                      <option value="внук/внучка" data-i18n-value="family.relGrandchild"></option>
                      <option value="чичо/леля" data-i18n-value="family.relUncle"></option>
                      <option value="братовчед" data-i18n-value="family.relCousin"></option>
                    </datalist>
                    <button type="button" class="btn family-btn" id="family-connect" aria-pressed="false" data-i18n="family.connect">Свържи</button>
                  </div>
                  <div class="family-toolbar-group">
                    <button type="button" class="btn family-btn" id="family-undo" disabled title="Ctrl+Z" data-i18n="family.undo">Отмени</button>
                    <button type="button" class="btn family-btn" id="family-redo" disabled title="Ctrl+Y" data-i18n="family.redo">Повтори</button>
                  </div>
                  <div class="family-toolbar-group">
                    <input type="search" id="family-search" class="family-search" maxlength="60" placeholder="Търсене на човек" aria-label="Търсене на човек" data-i18n-placeholder="family.searchPlaceholder" data-i18n-aria="family.searchAria">
                    <span class="family-search-count" id="family-search-count" aria-live="polite"></span>
                  </div>
                  <div class="family-toolbar-group">
                    <button type="button" class="btn family-btn" id="family-export" data-i18n="family.export">Експорт</button>
                    <button type="button" class="btn family-btn" id="family-import-btn" data-i18n="family.import">Импорт</button>
                    <input type="file" id="family-import" accept=".json,application/json" hidden>
                    <button type="button" class="btn family-btn family-btn-danger" id="family-delete" disabled data-i18n="family.deleteSelected">Изтрий избраното</button>
                    <button type="button" class="btn family-btn" id="family-save" data-i18n="family.save">Запази</button>
                  </div>
                </div>
                <p class="family-status" id="family-status" role="status" aria-live="polite"></p>

                <div class="family-wrap" id="family-wrap">
                  <div class="family-board" id="family-board">
                    <svg class="family-svg" id="family-svg" width="1600" height="1000" aria-hidden="true"></svg>
                    <div class="family-nodes" id="family-nodes"></div>
                    <p class="family-empty" id="family-empty" data-i18n="family.empty">Още няма добавени хора. Въведете име горе и натиснете „Добави човек“.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        <?php endif; ?>
      </div>
    </section>
  </main>
  <script src="smart-home.js"></script>
</body>
</html>
