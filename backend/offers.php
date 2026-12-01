
<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');

require __DIR__ . '/database.php';

$offers = $db->query("
    SELECT id, game_id AS gameId, seller, price
    FROM offers
    ORDER BY price ASC
")->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($offers);
