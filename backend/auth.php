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

$action = $_GET['action'] ?? '';

if ($action === 'me') {
    respond([
        'user' => $_SESSION['user'] ?? null
    ]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'Method not allowed'], 405);
}

if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    respond(['success' => true]);
}

$data = json_decode(
    file_get_contents('php://input'), true
) ?? [];

$email = strtolower(trim($data['email'] ?? ''));
$password = $data['password'] ?? '';

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(['error' => 'Invalid email'], 400);
}

if ($action === 'register') {
    if (strlen($password) < 8) {
        respond(['error' => 'Minimum 8 characters'], 400);
    }

    $stmt = $db->prepare(
        'SELECT id FROM users WHERE email = ?'
    );
    $stmt->execute([$email]);

    if ($stmt->fetch()) {
        respond(['error' => 'Email already registered'], 409);
    }

    $stmt = $db->prepare(
        'INSERT INTO users (email, password) VALUES (?, ?)'
    );

    $stmt->execute([
        $email,
        password_hash($password, PASSWORD_DEFAULT)
    ]);

    session_regenerate_id(true);

    $_SESSION['user'] = [
        'id' => (int) $db->lastInsertId(),
        'email' => $email
    ];

    respond(['user' => $_SESSION['user']], 201);
}

if ($action === 'login') {
    $stmt = $db->prepare(
        'SELECT * FROM users WHERE email = ?'
    );

    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user || !password_verify($password, $user['password'])) {
        respond(['error' => 'Invalid email or password'], 401);
    }

    session_regenerate_id(true);

    $_SESSION['user'] = [
        'id' => (int) $user['id'],
        'email' => $user['email']
    ];

    respond(['user' => $_SESSION['user']]);
}

respond(['error' => 'Unknown action'], 404);
