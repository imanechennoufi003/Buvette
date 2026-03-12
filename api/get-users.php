<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
session_start();
require_once '../db.php';

$me = $_SESSION['user_id'] ?? 1;

try {
    $stmt = $pdo->prepare("
        SELECT id, username FROM users WHERE id != :me ORDER BY username ASC
    ");
    $stmt->execute([':me' => $me]);
    $users = $stmt->fetchAll();
    echo json_encode(['success' => true, 'users' => $users]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
