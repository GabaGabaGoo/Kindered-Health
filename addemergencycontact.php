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

$patientid = $decodedData['patientID'] ?? '';
$phonenum = $decodedData['phonenum'] ?? '';
$relationship = $decodedData['relationship'] ?? '';
$fname = $decodedData['fname'] ?? '';
$lname = $decodedData['lname'] ?? '';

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

    $stmtb = $pdo->prepare("SELECT personID FROM person WHERE FName = :fn AND LName = :ln AND phoneNumber = :pn LIMIT 1");
    $success2 = $stmtb->execute(['fn' => $fname, 'ln' => $lname, 'pn' => $phonenum]);
    $ec_id = $stmtb->fetch(PDO::FETCH_ASSOC);
    
    if($ec_id['personID'] == NULL)
    {
        $stmta = $pdo->prepare("INSERT INTO person (FName, LName, phoneNumber) VALUES (:fn, :ln, :phn)");
        $success1 = $stmta->execute(['fn' => $fname, 'ln' => $lname, 'phn' => $phonenum]);

        $stmtd = $pdo->prepare("SELECT personID FROM person WHERE FName = :fn AND LName = :ln AND phoneNumber = :pn LIMIT 1");
        $success4 = $stmtd->execute(['fn' => $fname, 'ln' => $lname, 'pn' => $phonenum]);
        $ec_id = $stmtd->fetch(PDO::FETCH_ASSOC);
    }
    

    $stmt = $pdo->prepare("INSERT INTO emergencycontact (contactID, patientID, relationship) VALUES(:cid, :pid, :rel)");
    $success3 = $stmt->execute(['cid' => $ec_id['personID'], 'pid' => $patientid, 'rel' => $relationship]);
    //$found_user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // 4. Check if the user exists AND the password matches
    if ($success3) {
        // Success!
        echo json_encode(['success' => true,  'message' => 'insert Successful ']);
    } else {
        // Fail! Either user doesn't exist or password was wrong
        echo json_encode(['success' => false, 'message' => 'INVALID Person ID.']);
    }
    
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>