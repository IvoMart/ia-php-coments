<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Error de conexión a la base de datos']);
    exit;
}

switch ($method) {
    case 'GET':
        getComments($pdo);
        break;
    case 'POST':
        createComment($pdo);
        break;
    case 'DELETE':
        deleteComment($pdo);
        break;
    default:
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'Método no permitido']);
}

function getComments($pdo) {
    $stmt = $pdo->query("SELECT id, parent_id, author, content, created_at FROM comments ORDER BY created_at DESC, id DESC");
    $comments = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['success' => true, 'comments' => $comments]);
}

function createComment($pdo) {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!is_array($input) || !isset($input['author'], $input['content']) || !is_string($input['author']) || !is_string($input['content']) || trim($input['author']) === '' || trim($input['content']) === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Nombre y contenido son requeridos']);
        return;
    }
    
    $author = trim($input['author']);
    $content = trim($input['content']);
    
    if (strlen($author) > 100 || strlen($content) > 1000) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Datos exceden el límite permitido']);
        return;
    }
    
    $parentId = $input['parent_id'] ?? null;
    if ($parentId !== null) {
        if (filter_var($parentId, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) === false) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Comentario original inválido']);
            return;
        }
        $stmt = $pdo->prepare("SELECT id, parent_id FROM comments WHERE id = ?");
        $stmt->execute([$parentId]);
        $parent = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$parent || $parent['parent_id'] !== null) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'El comentario original no existe o es una respuesta']);
            return;
        }
    }

    $stmt = $pdo->prepare("INSERT INTO comments (author, content, parent_id, created_at) VALUES (?, ?, ?, NOW())");
    $stmt->execute([$author, $content, $parentId]);
    
    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
}

function deleteComment($pdo) {
    $id = $_GET['id'] ?? null;
    
    if (!$id || !is_numeric($id)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'ID inválido']);
        return;
    }
    
    $stmt = $pdo->prepare("DELETE FROM comments WHERE id = ?");
    $stmt->execute([$id]);
    
    echo json_encode(['success' => true]);
}
