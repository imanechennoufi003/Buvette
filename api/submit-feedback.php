<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
session_start();
require_once '../db.php';

$data = json_decode(file_get_contents('php://input'), true);
$user_id = $_SESSION['user_id'] ?? 1;

if (!$data || !isset($data['rating'])) {
    echo json_encode(['success' => false, 'message' => 'Données manquantes']);
    exit;
}

$rating = intval($data['rating']);
if ($rating < 1 || $rating > 5) {
    echo json_encode(['success' => false, 'message' => 'Note invalide']);
    exit;
}

try {
    $stmt = $pdo->prepare("
        INSERT INTO feedback (user_id, product_id, rating, comment)
        VALUES (:user_id, :product_id, :rating, :comment)
    ");
    $stmt->execute([
        ':user_id'    => $user_id,
        ':product_id' => $data['product_id'] ?? null,
        ':rating'     => $rating,
        ':comment'    => $data['comment'] ?? '',
    ]);
    echo json_encode(['success' => true, 'message' => 'Avis envoyé !']);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
