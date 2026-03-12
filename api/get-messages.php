<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
session_start();
require_once '../db.php';

$user_id     = $_SESSION['user_id'] ?? 1;
$receiver_id = intval($_GET['receiver_id'] ?? 0);

if (!$receiver_id) {
    echo json_encode(['success' => false, 'message' => 'receiver_id manquant']);
    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT m.id, m.sender_id, m.receiver_id, m.content, m.type, m.audio_url, m.created_at,
               u.username AS sender_name
        FROM messages m
        LEFT JOIN users u ON m.sender_id = u.id
        WHERE (m.sender_id = :me AND m.receiver_id = :them)
           OR (m.sender_id = :them2 AND m.receiver_id = :me2)
        ORDER BY m.created_at ASC
        LIMIT 100
    ");
    $stmt->execute([
        ':me'    => $user_id,
        ':them'  => $receiver_id,
        ':them2' => $receiver_id,
        ':me2'   => $user_id,
    ]);
    $messages = $stmt->fetchAll();
    echo json_encode(['success' => true, 'messages' => $messages, 'me' => $user_id]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
