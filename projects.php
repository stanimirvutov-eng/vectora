<?php
// Автоматичен списък с проекти: всяка папка в images/ (освен служебните) става проект.
// По избор в папката може да има info.json:
// { "title": "...", "titleEn": "...", "desc": "...", "descEn": "..." }
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=300');
header('X-Content-Type-Options: nosniff');

$baseDir = __DIR__ . '/images';
$skipDirs = array('thumbs', 'large', 'software', 'home-clock', 'ha-clock');
$imageExts = array('jpg', 'jpeg', 'png', 'webp', 'gif', 'avif');

function projects_slug($name) {
    $slug = function_exists('mb_strtolower') ? mb_strtolower($name, 'UTF-8') : strtolower($name);
    $slug = preg_replace('/[^\p{L}\p{N}_-]+/u', '-', $slug);
    if ($slug === null) $slug = preg_replace('/[^a-z0-9_-]+/', '-', strtolower($name));
    $slug = preg_replace('/-{2,}/', '-', $slug);
    return trim($slug, '-');
}

function projects_pretty($name) {
    $text = preg_replace('/[-_]+/', ' ', $name);
    return ucwords(trim($text));
}

$projects = array();

if (is_dir($baseDir)) {
    $entries = scandir($baseDir);
    sort($entries);
    foreach ($entries as $dir) {
        if ($dir === '.' || $dir === '..' || $dir === '' || $dir[0] === '.') continue;
        if (in_array(strtolower($dir), $skipDirs, true)) continue;
        $path = $baseDir . '/' . $dir;
        if (!is_dir($path)) continue;

        $images = array();
        $files = scandir($path);
        sort($files);
        foreach ($files as $file) {
            if ($file === '.' || $file === '..' || $file[0] === '.') continue;
            $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
            if (in_array($ext, $imageExts, true) && is_file($path . '/' . $file)) {
                $images[] = 'images/' . rawurlencode($dir) . '/' . rawurlencode($file);
            }
        }
        if (empty($images)) continue;

        $id = projects_slug($dir);
        if ($id === '') continue;

        $info = array();
        $infoFile = $path . '/info.json';
        if (is_file($infoFile)) {
            $raw = @file_get_contents($infoFile);
            if ($raw !== false) {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) $info = $decoded;
            }
        }

        $title = isset($info['title']) && is_string($info['title']) && trim($info['title']) !== ''
            ? trim($info['title']) : projects_pretty($dir);
        $titleEn = isset($info['titleEn']) && is_string($info['titleEn']) && trim($info['titleEn']) !== ''
            ? trim($info['titleEn']) : $title;

        $count = count($images);
        $defaultDescBg = 'Проект „' . $title . '“ – ' . $count . ' снимки.';
        $defaultDescEn = 'Project “' . $titleEn . '” – ' . $count . ' photos.';

        $desc = isset($info['desc']) && is_string($info['desc']) && trim($info['desc']) !== ''
            ? trim($info['desc']) : $defaultDescBg;
        $descEn = isset($info['descEn']) && is_string($info['descEn']) && trim($info['descEn']) !== ''
            ? trim($info['descEn']) : (isset($info['desc']) && is_string($info['desc']) && trim($info['desc']) !== '' ? $desc : $defaultDescEn);

        $projects[] = array(
            'id' => $id,
            'title' => $title,
            'titleEn' => $titleEn,
            'desc' => $desc,
            'descEn' => $descEn,
            'images' => $images
        );
    }
}

echo json_encode(array('projects' => $projects), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
