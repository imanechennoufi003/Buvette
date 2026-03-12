<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
session_start();
require_once '../db.php';

$data    = json_decode(file_get_contents('php://input'), true);
$user_id = $_SESSION['user_id'] ?? 1;

if (!$data || !isset($data['receiver_id'])) {
    echo json_encode(['success' => false, 'message' => 'Données manquantes']);
    exit;
}

$type      = $data['type'] ?? 'text';
$content   = $data['content'] ?? '';
$audio_url = $data['audio_url'] ?? null;

if ($type === 'text' && empty($content)) {
    echo json_encode(['success' => false, 'message' => 'Message vide']);
    exit;
}

try {
    $stmt = $pdo->prepare("
        INSERT INTO messages (sender_id, receiver_id, content, type, audio_url)
        VALUES (:sender, :receiver, :content, :type, :audio_url)
    ");
    $stmt->execute([
        ':sender'    => $user_id,
        ':receiver'  => $data['receiver_id'],
        ':content'   => $content,
        ':type'      => $type,
        ':audio_url' => $audio_url,
    ]);
    echo json_encode([
        'success'    => true,
        'message_id' => $pdo->lastInsertId(),
        'sender_id'  => $user_id,
        'created_at' => date('Y-m-d H:i:s'),
    ]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
