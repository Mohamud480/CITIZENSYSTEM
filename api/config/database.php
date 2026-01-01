<?php
/**
 * Database Configuration File
 * 
 * This file contains database connection settings and utility functions
 * for the Citizen Registration System.
 * 
 * @author Web Application Development Course
 * @version 1.0
 */

// Database configuration constants
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'citizen_registration');

// Session configuration
define('SESSION_TIMEOUT', 300); // 5 minutes in seconds
define('COOKIE_EXPIRY', 2592000); // 30 days in seconds

/**
 * Create and return database connection
 * 
 * Establishes a connection to MySQL database using mysqli
 * Sets UTF-8 character encoding for proper data handling
 * 
 * @return mysqli Database connection object
 */
function getDBConnection() {
    // Create new mysqli connection
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    // Check if connection failed
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    
    // Set character encoding to UTF-8
    $conn->set_charset("utf8mb4");
    return $conn;
}

/**
 * Start or resume PHP session with timeout
 * 
 * Initializes session with proper configuration
 * Checks for session expiration based on inactivity
 */
function startSession() {
    // Configure session parameters
    ini_set('session.cookie_httponly', 1);
    ini_set('session.use_only_cookies', 1);
    ini_set('session.cookie_secure', 0); // Set to 1 for HTTPS
    
    // Start session if not already started
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    
    // Check for session expiration
    if (isset($_SESSION['last_activity'])) {
        // Calculate time difference
        $timeDifference = time() - $_SESSION['last_activity'];
        
        // If session expired (5 minutes of inactivity)
        if ($timeDifference > SESSION_TIMEOUT) {
            // Destroy expired session
            session_unset();
            session_destroy();
            
            // Return expiration status
            return false;
        }
    }
    
    // Update last activity timestamp
    $_SESSION['last_activity'] = time();
    return true;
}

/**
 * Set remember me cookie
 * 
 * Creates a secure cookie to remember user login
 * Cookie expires after 30 days
 * 
 * @param string $username Username to store in cookie
 * @param string $token Security token for validation
 */
function setRememberMeCookie($username, $token) {
    // Set cookie with 30-day expiration
    setcookie(
        'remember_me',
        base64_encode($username . ':' . $token),
        time() + COOKIE_EXPIRY,
        '/',
        '',
        false, // Set to true for HTTPS
        true   // HttpOnly flag for security
    );
}

/**
 * Get remember me cookie data
 * 
 * Retrieves and validates remember me cookie
 * 
 * @return array|false Returns username and token or false if invalid
 */
function getRememberMeCookie() {
    if (isset($_COOKIE['remember_me'])) {
        $data = base64_decode($_COOKIE['remember_me']);
        $parts = explode(':', $data);
        if (count($parts) === 2) {
            return [
                'username' => $parts[0],
                'token' => $parts[1]
            ];
        }
    }
    return false;
}

/**
 * Clear remember me cookie
 * 
 * Removes the remember me cookie by setting expiration to past
 */
function clearRememberMeCookie() {
    setcookie('remember_me', '', time() - 3600, '/');
}

/**
 * Enable CORS for frontend
 * 
 * Sets Cross-Origin Resource Sharing headers to allow
 * requests from the React frontend
 * 
 * NOTE: This function should be called AFTER headers are already set
 * For login.php, CORS headers are set directly in the file
 */
function enableCORS() {
    // Allow requests from React dev server
    $allowedOrigin = 'http://localhost:5173';
    
    // Set CORS headers (only if not already set)
    if (!headers_sent()) {
        header("Access-Control-Allow-Origin: " . $allowedOrigin);
        header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
        header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
        header("Access-Control-Allow-Credentials: true");
        header("Access-Control-Max-Age: 3600");
    }
    
    // Handle preflight OPTIONS requests
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        // Set response code and exit
        http_response_code(200);
        exit(0);
    }
    
    // Set content type for other requests (only if not already set)
    if (!headers_sent()) {
        header("Content-Type: application/json");
    }
}

// Send JSON response
function sendJSONResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit();
}

// Send error response
function sendErrorResponse($message, $statusCode = 400) {
    sendJSONResponse(['success' => false, 'error' => $message], $statusCode);
}

// Send success response
function sendSuccessResponse($data = null, $message = 'Success') {
    $response = ['success' => true, 'message' => $message];
    if ($data !== null) {
        $response['data'] = $data;
    }
    sendJSONResponse($response);
}

