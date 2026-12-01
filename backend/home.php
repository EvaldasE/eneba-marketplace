
<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');

require __DIR__ . '/database.php';

$banner = $db->query("
    SELECT * FROM banners LIMIT 1
")->fetch(PDO::FETCH_ASSOC);

$bestSellers = $db->query("
    SELECT games.*
    FROM games
    LEFT JOIN offers ON offers.game_id = games.id
    LEFT JOIN order_items ON order_items.offer_id = offers.id
    GROUP BY games.id
    ORDER BY COUNT(order_items.id) DESC, games.id ASC
    LIMIT 4
")->fetchAll(PDO::FETCH_ASSOC);

$deals = $db->query("
    SELECT * FROM games
    ORDER BY price ASC
    LIMIT 4
")->fetchAll(PDO::FETCH_ASSOC);

echo json_encode([
    'banner' => $banner,
    'bestSellers' => $bestSellers,
    'deals' => $deals
]);
