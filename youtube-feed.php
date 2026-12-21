<?php
// Връща последните клипове от YouTube канала като JSON (с кеш), за да се показват в лентата вдясно.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=600');
header('X-Content-Type-Options: nosniff');

$channelId = 'UCp8s3KAOBXAMq-Gvs3La3BQ'; // @StenlyTest
$cacheFile = rtrim(sys_get_temp_dir(), '/\\') . DIRECTORY_SEPARATOR . 'vectora-youtube-feed.json';
$maxAge = 900; // 15 минути

if (is_file($cacheFile) && (time() - filemtime($cacheFile)) < $maxAge) {
    readfile($cacheFile);
    exit;
}

$url = 'https://www.youtube.com/feeds/videos.xml?channel_id=' . rawurlencode($channelId);
$xml = false;

if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, array(
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_USERAGENT => 'Mozilla/5.0 (compatible; VECTORA/1.0)',
        CURLOPT_SSL_VERIFYPEER => true,
    ));
    $response = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($response !== false && $code >= 200 && $code < 300) $xml = $response;
} else {
    $context = stream_context_create(array(
        'http' => array(
            'timeout' => 8,
            'user_agent' => 'Mozilla/5.0 (compatible; VECTORA/1.0)'
        )
    ));
    $response = @file_get_contents($url, false, $context);
    if ($response !== false) $xml = $response;
}

$videos = array();
if ($xml !== false && $xml !== '') {
    $prev = libxml_use_internal_errors(true);
    $feed = simplexml_load_string($xml);
    libxml_clear_errors();
    libxml_use_internal_errors($prev);

    if ($feed !== false) {
        $feed->registerXPathNamespace('a', 'http://www.w3.org/2005/Atom');
        $feed->registerXPathNamespace('yt', 'http://www.youtube.com/xml/schemas/2015');
        $feed->registerXPathNamespace('media', 'http://search.yahoo.com/mrss/');

        $entries = $feed->xpath('//a:entry');
        if (is_array($entries)) {
            foreach ($entries as $entry) {
                $entry->registerXPathNamespace('a', 'http://www.w3.org/2005/Atom');
                $entry->registerXPathNamespace('yt', 'http://www.youtube.com/xml/schemas/2015');
                $entry->registerXPathNamespace('media', 'http://search.yahoo.com/mrss/');

                $idNode = $entry->xpath('yt:videoId');
                $id = (is_array($idNode) && isset($idNode[0])) ? trim((string) $idNode[0]) : '';
                if ($id === '') continue;

                $titleNode = $entry->xpath('a:title');
                $title = (is_array($titleNode) && isset($titleNode[0])) ? trim((string) $titleNode[0]) : $id;

                $publishedNode = $entry->xpath('a:published');
                $published = (is_array($publishedNode) && isset($publishedNode[0])) ? trim((string) $publishedNode[0]) : '';

                $linkNode = $entry->xpath('a:link');
                $link = (is_array($linkNode) && isset($linkNode[0])) ? (string) $linkNode[0]['href'] : '';
                if ($link === '') $link = 'https://www.youtube.com/watch?v=' . rawurlencode($id);

                $thumbNode = $entry->xpath('media:group/media:thumbnail');
                $thumb = (is_array($thumbNode) && isset($thumbNode[0])) ? (string) $thumbNode[0]['url'] : '';
                if ($thumb === '') $thumb = 'https://i.ytimg.com/vi/' . rawurlencode($id) . '/hqdefault.jpg';

                $videos[] = array(
                    'id' => $id,
                    'title' => $title,
                    'url' => $link,
                    'thumb' => $thumb,
                    'published' => $published
                );
            }
        }
    }
}

if (empty($videos)) {
    if (is_file($cacheFile)) {
        readfile($cacheFile);
        exit;
    }
    echo json_encode(array('channelId' => $channelId, 'videos' => array(), 'error' => true), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$json = json_encode(array('channelId' => $channelId, 'videos' => $videos), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
@file_put_contents($cacheFile, $json, LOCK_EX);
echo $json;
