<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
require_once '../db.php';

try {
    $stmt = $pdo->query("
        SELECT f.id, f.rating, f.comment, f.created_at,
               u.username, p.name AS product_name
        FROM feedback f
        LEFT JOIN users u ON f.user_id = u.id
        LEFT JOIN products p ON f.product_id = p.id
        ORDER BY f.created_at DESC
        LIMIT 50
    ");
    $feedback = $stmt->fetchAll();
    echo json_encode(['success' => true, 'feedback' => $feedback]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
