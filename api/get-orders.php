<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
session_start();
require_once '../db.php';

$status = $_GET['status'] ?? null;
$user_id = $_SESSION['user_id'] ?? 1;

try {
    $where = "WHERE o.user_id = :user_id";
    $params = [':user_id' => $user_id];
    if ($status) {
        $where .= " AND o.status = :status";
        $params[':status'] = $status;
    }

    $stmt = $pdo->prepare("
        SELECT o.id, o.total_price, o.status, o.promo_code, o.promo_discount,
               o.created_at, o.payment_date
        FROM orders o
        $where
        ORDER BY o.created_at DESC
        LIMIT 50
    ");
    $stmt->execute($params);
    $orders = $stmt->fetchAll();

    foreach ($orders as &$order) {
        $itemStmt = $pdo->prepare("
            SELECT oi.quantity, oi.price, p.name, p.image_url
            FROM order_items oi
            LEFT JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = :oid
        ");
        $itemStmt->execute([':oid' => $order['id']]);
        $order['items'] = $itemStmt->fetchAll();
    }

    echo json_encode(['success' => true, 'orders' => $orders]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
