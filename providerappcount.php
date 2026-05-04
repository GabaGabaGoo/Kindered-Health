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

$providerid = $decodedData['id'] ?? '';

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
    $stmta = $pdo->prepare("SELECT COUNT(*) as apps FROM appointment WHERE providerID = :pid AND appDateTime > NOW() LIMIT 1");
    $stmta->execute(['pid' => $providerid]);
    $total_days = $stmta->fetch(PDO::FETCH_ASSOC);

    $stmtb = $pdo->prepare("SELECT COUNT(*) as apps FROM appointment WHERE providerID = :pid AND (appDateTime BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 7 DAY)) LIMIT 1");
    $stmtb->execute(['pid' => $providerid]);
    $soon_days = $stmtb->fetch(PDO::FETCH_ASSOC);
    
    $stmtc = $pdo->prepare("SELECT PN.FName, PN.LName, A.appDateTime, A.location FROM appointment A, patient P, person PN WHERE providerID = :pid AND A.patientID = P.patientID AND P.personID = PN.personID AND appDateTime > NOW()");
    $stmtc->execute(['pid' => $providerid]);
    $appointments_list = $stmtc->fetchAll(PDO::FETCH_ASSOC);

    // 4. Check if the user exists AND the password matches
    if ($total_days && $soon_days) {
        // Success!
        echo json_encode(['success' => true,  'message' => 'Name Found', 'totalApp' => $total_days['apps'], 'soonApp' => $soon_days['apps'], 'appointments' => $appointments_list]);
    } else {
        // Fail! Either user doesn't exist or password was wrong
        echo json_encode(['success' => false, 'message' => 'INVALID Person ID.']);
    }
    
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>