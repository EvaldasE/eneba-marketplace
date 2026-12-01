<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

session_set_cookie_params([
    'httponly' => true,
    'secure' => getenv('APP_ENV') === 'production',
    'samesite' => 'Lax',
    'path' => '/'
]);

session_start();

require __DIR__ . '/database.php';

function respond($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

$user = $_SESSION['user'] ?? null;

if (!$user) {
    respond(['error' => 'Please log in first'], 401);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $db->prepare("
        SELECT orders.id AS order_id,
               orders.created_at,
               games.name,
               order_items.price,
               order_items.game_key
        FROM orders
        JOIN order_items ON order_items.order_id = orders.id
        JOIN offers ON offers.id = order_items.offer_id
        JOIN games ON games.id = offers.game_id
        WHERE orders.user_id = ?
        ORDER BY orders.id DESC
    ");

    $stmt->execute([$user['id']]);

    respond($stmt->fetchAll(PDO::FETCH_ASSOC));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'Method not allowed'], 405);
}

$data = json_decode(
    file_get_contents('php://input'), true
);

$ids = $data['offerIds'] ?? [];

if (!is_array($ids) || count($ids) === 0 || count($ids) > 50) {
    respond(['error' => 'Invalid cart'], 400);
}

try {
    $db->beginTransaction();

    $items = [];
    $total = 0;

    $stmt = $db->prepare(
        'SELECT * FROM offers WHERE id = ?'
    );

    foreach ($ids as $id) {
        if (!is_int($id) || $id < 1) {
            throw new Exception('Invalid offer');
        }

        $stmt->execute([$id]);
        $offer = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$offer) {
            throw new Exception('Offer not found');
        }

        $items[] = $offer;
        $total += (int) round($offer['price'] * 100);
    }

    $stmt = $db->prepare(
        'INSERT INTO orders (user_id, total) VALUES (?, ?)'
    );

    $stmt->execute([$user['id'], $total / 100]);

    $orderId = $db->lastInsertId();

    $stmt = $db->prepare("
        INSERT INTO order_items
        (order_id, offer_id, price, game_key)
        VALUES (?, ?, ?, ?)
    ");

    foreach ($items as $item) {
        $key = 'DEMO-' . strtoupper(bin2hex(random_bytes(8)));

        $stmt->execute([
            $orderId,
            $item['id'],
            $item['price'],
            $key
        ]);
    }

    $db->commit();

    respond([
        'success' => true,
        'orderId' => $orderId
    ], 201);

} catch (Throwable $e) {
    if ($db->inTransaction()) {
        $db->rollBack();
    }

    respond(['error' => 'Could not complete order'], 400);
}
