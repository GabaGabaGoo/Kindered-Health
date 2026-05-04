<?php
// 1. Allow any origin to connect (or you can specify 'http://localhost:63342')
header("Access-Control-Allow-Origin: *");
// 2. Allow the specific methods your fetch is using
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
// 3. Allow the specific headers your fetch is sending (Content-Type)
header("Access-Control-Allow-Headers: Content-Type");

// 4. Handle the browser's "preflight" check
// If the browser is just asking for permission (OPTIONS), say yes and exit immediately.
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ... (The rest of your database connection and login logic goes below here)
$jsonInput = file_get_contents('php://input');
header('Content-Type: application/json');

// 1. Read the JSON data sent from the JavaScript fetch
$jsonInput = file_get_contents('php://input');
$decodedData = json_decode($jsonInput, true);

$user_attempt = $decodedData['email'] ?? '';
$pass_attempt = $decodedData['password'] ?? '';

// XAMPP default database credentials
$host = '127.0.0.1';
$db   = 'healthcaredb'; 
$user = 'root'; 
$pass = '';     

try {
    // 2. Connect to MySQL
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8", $user, $pass);
    
    // 3. Search the database for this specific username
    // (Assuming you have a 'users' table with 'username' and 'password' columns)
    $stmt = $pdo->prepare("SELECT * FROM provider WHERE email = :email LIMIT 1");
    $stmt->execute(['email' => $user_attempt]);
    $found_user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // 4. Check if the user exists AND the password matches
    if ($found_user && $found_user['pass'] === $pass_attempt) {
        // Success!
        echo json_encode(['success' => true, 'message' => 'Credentials verified.', 'personID' => $found_user['personID'], 'providerID' => $found_user['providerID']]);
    } else {
        // Fail! Either user doesn't exist or password was wrong
        echo json_encode(['success' => false, 'message' => 'Invalid username or password.']);
    }
    
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>