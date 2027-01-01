<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');
header('X-Content-Type-Options: nosniff');

$baseDir = __DIR__ . '/Software';
$software = array();

if (is_dir($baseDir)) {
    $entries = scandir($baseDir);
    sort($entries);
    foreach ($entries as $folderName) {
        if ($folderName === '.' || $folderName === '..' || $folderName === '' || $folderName[0] === '.') continue;
        $folder = $baseDir . '/' . $folderName;
        if (!is_dir($folder)) continue;

        $info = array();
        $jsonPath = $folder . '/software.json';
        if (!is_file($jsonPath)) {
            $jsonFiles = glob($folder . '/*.json');
            if (!empty($jsonFiles)) $jsonPath = $jsonFiles[0];
        }
        if (is_file($jsonPath)) {
            $raw = @file_get_contents($jsonPath);
            if ($raw !== false) {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) $info = $decoded;
            }
        }

        $downloads = array();
        $files = scandir($folder);
        sort($files);
        foreach ($files as $file) {
            $lowerName = strtolower($file);
            $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
            $isSplit7z = (strpos($lowerName, '.7z.') !== false && ctype_digit((string) pathinfo($lowerName, PATHINFO_EXTENSION)));
            if ((in_array($ext, array('exe', 'zip', '7z', 'rar', 'msi', 'msix'), true) || $isSplit7z) && is_file($folder . '/' . $file)) {
                $downloads[] = 'Software/' . rawurlencode($folderName) . '/' . rawurlencode($file);
            }
        }

        $software[] = array(
            'id' => preg_replace('/[^a-z0-9_-]+/i', '-', strtolower($folderName)),
            'folder' => $folderName,
            'title' => isset($info['title']) ? (string) $info['title'] : $folderName,
            'titleEn' => isset($info['titleEn']) ? (string) $info['titleEn'] : (isset($info['title']) ? (string) $info['title'] : $folderName),
            'tag' => isset($info['tag']) ? (string) $info['tag'] : 'Софтуер',
            'tagEn' => isset($info['tagEn']) ? (string) $info['tagEn'] : 'Software',
            'subtitle' => isset($info['subtitle']) ? (string) $info['subtitle'] : '',
            'subtitleEn' => isset($info['subtitleEn']) ? (string) $info['subtitleEn'] : '',
            'description' => isset($info['description']) ? (string) $info['description'] : '',
            'descriptionEn' => isset($info['descriptionEn']) ? (string) $info['descriptionEn'] : '',
            'author' => isset($info['author']) ? (string) $info['author'] : 'Stanimir Vutov',
            'email' => isset($info['email']) ? (string) $info['email'] : 'Stenly_W@abv.bg',
            'website' => isset($info['website']) ? (string) $info['website'] : 'VECTORA — https://stanimirvutov-eng.github.io/vectora/index.html',
            'version' => isset($info['version']) ? (string) $info['version'] : 'v1.0.0',
            'platform' => isset($info['platform']) ? (string) $info['platform'] : 'Windows',
            'license' => isset($info['license']) ? (string) $info['license'] : 'Безплатно',
            'licenseEn' => isset($info['licenseEn']) ? (string) $info['licenseEn'] : 'Free',
            'exe' => isset($info['exe']) ? (string) $info['exe'] : (!empty($downloads) ? basename($downloads[0]) : ''),
            'preview' => isset($info['preview'])
                ? ((strpos((string) $info['preview'], 'images/') === 0)
                    ? (string) $info['preview']
                    : (is_file($folder . '/' . str_replace('/', DIRECTORY_SEPARATOR, (string) $info['preview']))
                        ? 'Software/' . rawurlencode($folderName) . '/' . str_replace('\\', '/', (string) $info['preview'])
                        : null))
                : null,
            'downloads' => $downloads,
            'features' => isset($info['features']) && is_array($info['features']) ? $info['features'] : array(),
            'featuresEn' => isset($info['featuresEn']) && is_array($info['featuresEn']) ? $info['featuresEn'] : array()
        );
    }
}

echo json_encode(array('software' => $software), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
