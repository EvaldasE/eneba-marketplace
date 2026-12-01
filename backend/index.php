
<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');

require __DIR__ . '/database.php';

$games = $db->query('SELECT * FROM games')
            ->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($games);
