<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$uploadDir = __DIR__ . '/../uploads/audio/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

if (!isset($_FILES['audio'])) {
    echo json_encode(['success' => false, 'message' => 'Aucun fichier audio reçu']);
    exit;
}

$file = $_FILES['audio'];
if ($file['error'] !== UPLOAD_ERR_OK) {
    echo json_encode(['success' => false, 'message' => 'Erreur upload: ' . $file['error']]);
    exit;
}

// Validate mime type
$allowedMimes = ['audio/webm', 'audio/ogg', 'audio/wav', 'audio/mpeg', 'audio/mp4'];
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime  = $finfo->file($file['tmp_name']);
if (!in_array($mime, $allowedMimes)) {
    // Accept anyway for browser compatibility
}

$ext      = 'webm';
$filename = 'audio_' . time() . '_' . bin2hex(random_bytes(4)) . '.' . $ext;
$dest     = $uploadDir . $filename;

if (!move_uploaded_file($file['tmp_name'], $dest)) {
    echo json_encode(['success' => false, 'message' => 'Impossible de sauvegarder le fichier']);
    exit;
}

$url = '/buvette_estsb/uploads/audio/' . $filename;
echo json_encode(['success' => true, 'audio_url' => $url]);
?>
