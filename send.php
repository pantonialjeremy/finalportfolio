<?php
header("Content-Type: application/json");

// Allow POST only
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["status" => "error", "message" => "Invalid request"]);
    exit;
}

// Get JSON data
$data = json_decode(file_get_contents("php://input"), true);

$name = htmlspecialchars($data["name"] ?? "");
$email = htmlspecialchars($data["email"] ?? "");
$message = htmlspecialchars($data["message"] ?? "");

// Validate
if (!$name || !$email || !$message) {
    echo json_encode(["status" => "error", "message" => "All fields are required"]);
    exit;
}

// Email setup
$to = "pantonialjeremy298@gmail.com"; 
$subject = "New Portfolio Message";

$body = "Name: $name\nEmail: $email\n\nMessage:\n$message";

$headers = "From: noreply@portfolio.com";

if (mail($to, $subject, $body, $headers)) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to send"]);
}