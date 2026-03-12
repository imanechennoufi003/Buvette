<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
session_start();
require_once '../db.php';

$data    = json_decode(file_get_contents('php://input'), true);
$user_id = $_SESSION['user_id'] ?? 1;
$ord_id  = intval($data['order_id'] ?? 0);

if (!$ord_id) {
    echo json_encode(['success' => false, 'message' => 'order_id manquant']);
    exit;
}

try {
    $stmt = $pdo->prepare("
        UPDATE orders SET status = 'cancelled'
        WHERE id = :id AND user_id = :uid AND status = 'pending'
    ");
    $stmt->execute([':id' => $ord_id, ':uid' => $user_id]);
    if ($stmt->rowCount()) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Commande introuvable ou déjà traitée']);
    }
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
