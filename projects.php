<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');
header('X-Content-Type-Options: nosniff');

$baseDir = __DIR__ . '/Proekts';
$imageExtensions = array('jpg', 'jpeg', 'png', 'webp', 'gif', 'avif');
$videoExtensions = array('mp4', 'webm', 'ogv', 'mov');
$audioExtensions = array('mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac');

function project_slug($name) {
    $slug = function_exists('mb_strtolower') ? mb_strtolower($name, 'UTF-8') : strtolower($name);
    $slug = preg_replace('/[^\p{L}\p{N}_-]+/u', '-', $slug);
    if ($slug === null) $slug = preg_replace('/[^a-z0-9_-]+/', '-', strtolower($name));
    $slug = preg_replace('/-{2,}/', '-', $slug);
    return trim($slug, '-');
}

function project_pretty_name($name) {
    return ucwords(trim(preg_replace('/[-_]+/', ' ', $name)));
}

function project_find_json($projectDir) {
    $preferred = $projectDir . '/project.json';
    if (is_file($preferred)) return $preferred;

    $files = scandir($projectDir);
    foreach ($files as $file) {
        if (strtolower(pathinfo($file, PATHINFO_EXTENSION)) === 'json') {
            $path = $projectDir . '/' . $file;
            if (is_file($path)) return $path;
        }
    }
    return null;
}

function project_find_media_folder($projectDir) {
    $names = array('Images', 'Snimki', 'images', 'snimki', 'Media', 'Files', 'media', 'files');
    foreach ($names as $name) {
        $path = $projectDir . '/' . $name;
        if (is_dir($path)) return $path;
    }
    return null;
}

function project_find_extra_folder($projectDir, $names) {
    foreach ($names as $name) {
        $path = $projectDir . '/' . $name;
        if (is_dir($path)) return $path;
    }
    return null;
}

function project_collect_files($folder, $extensions) {
    $files = array();
    if (!is_dir($folder)) return $files;

    $entries = scandir($folder);
    sort($entries);
    foreach ($entries as $entry) {
        if ($entry === '.' || $entry === '..' || $entry === '' || $entry[0] === '.') continue;
        $path = $folder . '/' . $entry;
        if (is_dir($path)) {
            $nested = project_collect_files($path, $extensions);
            foreach ($nested as $nestedFile) $files[] = $nestedFile;
        } elseif (is_file($path)) {
            $ext = strtolower(pathinfo($entry, PATHINFO_EXTENSION));
            if (in_array($ext, $extensions, true)) $files[] = $path;
        }
    }
    return $files;
}

function project_web_path($absolutePath) {
    $root = str_replace('\\', '/', __DIR__);
    $path = str_replace('\\', '/', $absolutePath);
    $rootWithSlash = rtrim($root, '/') . '/';
    if (strpos($path, $rootWithSlash) === 0) {
        $path = substr($path, strlen($rootWithSlash));
    }
    return $path;
}

$projects = array();

if (is_dir($baseDir)) {
    $entries = scandir($baseDir);
    sort($entries);

    foreach ($entries as $folderName) {
        if ($folderName === '.' || $folderName === '..' || $folderName === '' || $folderName[0] === '.') continue;

        $projectDir = $baseDir . '/' . $folderName;
        if (!is_dir($projectDir)) continue;

        $jsonPath = project_find_json($projectDir);
        $info = array();
        if ($jsonPath && is_file($jsonPath)) {
            $raw = @file_get_contents($jsonPath);
            if ($raw !== false) {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) $info = $decoded;
            }
        }

        $title = isset($info['title']) && is_string($info['title']) ? trim($info['title']) : project_pretty_name($folderName);
        $titleEn = isset($info['titleEn']) && is_string($info['titleEn']) ? trim($info['titleEn']) : $title;
        $description = isset($info['description']) && is_string($info['description']) ? trim($info['description']) : '';
        $descriptionEn = isset($info['descriptionEn']) && is_string($info['descriptionEn']) ? trim($info['descriptionEn']) : $description;

        $imagesFolder = project_find_media_folder($projectDir);
        $mediaFolder = project_find_extra_folder($projectDir, array('Media', 'media', 'Audio', 'Zvutsi', 'audio', 'zvutsi', 'Videos', 'Filmi', 'video', 'videos', 'filmi'));
        $soundsFolder = project_find_extra_folder($projectDir, array('Audio', 'Zvutsi', 'audio', 'zvutsi', 'Sounds', 'sounds'));
        $videosFolder = project_find_extra_folder($projectDir, array('Videos', 'Filmi', 'video', 'videos', 'filmi'));

        $images = array();
        foreach (project_collect_files($imagesFolder, $imageExtensions) as $file) {
            $images[] = project_web_path($file);
        }

        $audio = array();
        foreach (project_collect_files($soundsFolder, $audioExtensions) as $file) {
            $audio[] = project_web_path($file);
        }

        $videos = array();
        foreach (project_collect_files($videosFolder, $videoExtensions) as $file) {
            $videos[] = project_web_path($file);
        }

        if (empty($soundsFolder) && !empty($mediaFolder)) {
            foreach (project_collect_files($mediaFolder, $audioExtensions) as $file) $audio[] = project_web_path($file);
        }
        if (empty($videosFolder) && !empty($mediaFolder)) {
            foreach (project_collect_files($mediaFolder, $videoExtensions) as $file) $videos[] = project_web_path($file);
        }

        $projects[] = array(
            'id' => project_slug($folderName),
            'folder' => $folderName,
            'title' => $title,
            'titleEn' => $titleEn,
            'description' => $description,
            'descriptionEn' => $descriptionEn,
            'author' => isset($info['author']) ? (string) $info['author'] : 'Stanimir Vutov',
            'email' => isset($info['email']) ? (string) $info['email'] : 'Stenly_W@abv.bg',
            'website' => isset($info['website']) ? (string) $info['website'] : 'VECTORA — https://stanimirvutov-eng.github.io/vectora/index.html',
            'version' => isset($info['version']) ? (string) $info['version'] : 'v1.0.0',
            'date' => isset($info['date']) ? (string) $info['date'] : '',
            'tags' => isset($info['tags']) && is_array($info['tags']) ? $info['tags'] : array(),
            'tagsEn' => isset($info['tagsEn']) && is_array($info['tagsEn']) ? $info['tagsEn'] : array(),
            'links' => isset($info['links']) && is_array($info['links']) ? $info['links'] : array(),
            'images' => $images,
            'audio' => $audio,
            'videos' => $videos
        );
    }
}

echo json_encode(array('projects' => $projects), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
