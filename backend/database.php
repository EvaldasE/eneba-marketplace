<?php

$dbPath = getenv('DB_PATH')
    ?: dirname(__DIR__) . '/marketplace.sqlite';

$db = new PDO('sqlite:' . $dbPath);

$db->setAttribute(
    PDO::ATTR_ERRMODE,
    PDO::ERRMODE_EXCEPTION
);

$db->exec("
    CREATE TABLE IF NOT EXISTS games (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        platform TEXT NOT NULL,
        region TEXT NOT NULL,
        price REAL NOT NULL
    )
");

$db->exec("
    INSERT OR IGNORE INTO games
    (id, name, platform, region, price)
    VALUES
    (1, 'Minecraft', 'PC', 'Global', 19.99),
    (2, 'Stardew Valley', 'PC', 'Global', 12.99),
    (3, 'Terraria', 'PC', 'Global', 9.99),
    (4, 'Cyberpunk 2077', 'PC', 'Europe', 29.99),
    (5, 'Elden Ring', 'Xbox', 'Global', 39.99),
    (6, 'Hogwarts Legacy', 'PlayStation', 'Europe', 24.99)
");

$db->exec("
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
    )
");

$db->exec("
    CREATE TABLE IF NOT EXISTS offers (
        id INTEGER PRIMARY KEY,
        game_id INTEGER NOT NULL,
        seller TEXT NOT NULL,
        price REAL NOT NULL
    )
");

$db->exec("
    INSERT OR IGNORE INTO offers
    (id, game_id, seller, price)
    VALUES
    (1, 1, 'Demo Store A', 19.99),
    (2, 1, 'Demo Store B', 21.49),
    (3, 2, 'Demo Store A', 12.99),
    (4, 3, 'Demo Store B', 9.99),
    (5, 4, 'Demo Store A', 29.99),
    (6, 5, 'Demo Store B', 39.99),
    (7, 6, 'Demo Store A', 24.99)
");

$db->exec("
    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        total REAL NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
");

$db->exec("
    CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        offer_id INTEGER NOT NULL,
        price REAL NOT NULL,
        game_key TEXT NOT NULL
    )
");

$db->exec("
    CREATE TABLE IF NOT EXISTS banners (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        subtitle TEXT NOT NULL,
        button_text TEXT NOT NULL
    )
");

$db->exec("
    INSERT OR IGNORE INTO banners
    (id, title, subtitle, button_text)
    VALUES (
        1,
        'Discover your next adventure',
        'Find amazing games at great prices',
        'Explore games'
    )
");

$columns = $db->query("PRAGMA table_info(games)")
    ->fetchAll(PDO::FETCH_ASSOC);

if (!in_array('image', array_column($columns, 'name'))) {
    $db->exec("ALTER TABLE games ADD COLUMN image TEXT");
}

$images = [
    1 => 'minecraft.jpg',
    2 => 'stardew.jpg',
    3 => 'terraria.jpg',
    4 => 'cyberpunk.jpg',
    5 => 'eldenring.jpg',
    6 => 'hogwarts.jpg'
];

$stmt = $db->prepare(
    "UPDATE games SET image = ? WHERE id = ?"
);

foreach ($images as $id => $image) {
    $stmt->execute(['/images/' . $image, $id]);
}