<?php
/*
================================================================================
Viora contact form endpoint
--------------------------------------------------------------------------------
Uses Hostinger SMTP (smtp.hostinger.com) via PHPMailer to send form submissions
into your team@viora-tech.com inbox.

ONE-TIME SETUP ON HOSTINGER
--------------------------------------------------------------------------------
1. Download PHPMailer from https://github.com/PHPMailer/PHPMailer/releases
   (grab the latest "Source code (zip)"). Unzip it locally.

2. From the unzipped folder, you only need three files inside `src/`:
      Exception.php
      PHPMailer.php
      SMTP.php

3. In Hostinger hPanel → File Manager → open `public_html/`. Create a folder
   called `PHPMailer/` and upload those three files into it. Final path:
      public_html/PHPMailer/Exception.php
      public_html/PHPMailer/PHPMailer.php
      public_html/PHPMailer/SMTP.php

4. Upload this file (send-mail.php) directly into `public_html/` alongside
   your Vite `index.html`.

5. Edit this file on the server (File Manager → right-click → Edit) and
   replace SMTP_PASSWORD below with your team@viora-tech.com mailbox password.
   Do NOT commit that password into git.

6. Test: visit https://viora-tech.com/ and submit the form. First delivery
   often lands in Spam — mark as Not Spam once. If it never arrives, check
   hPanel → Emails → team@viora-tech.com → SMTP is enabled, and DNS Zone
   Editor shows SPF (v=spf1) + DKIM (default._domainkey) records.
================================================================================
*/

// --- CONFIG ------------------------------------------------------------------
$SMTP_HOST     = 'smtp.hostinger.com';
$SMTP_PORT     = 465;                    // 465 = SSL, 587 = TLS
$SMTP_USER     = 'team@viora-tech.com';
$SMTP_PASSWORD = 'REPLACE_WITH_YOUR_MAILBOX_PASSWORD';
$MAIL_TO       = 'team@viora-tech.com';
$MAIL_FROM     = 'team@viora-tech.com';
$ALLOWED_ORIGIN = 'https://viora-tech.com'; // adjust if you also want www.
// -----------------------------------------------------------------------------

header('Content-Type: application/json; charset=utf-8');

// Only POST, only from your own domain (basic CSRF-ish guard).
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin && strpos($origin, parse_url($ALLOWED_ORIGIN, PHP_URL_HOST)) === false) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Forbidden origin']);
    exit;
}

// Honeypot: real users leave this empty; bots fill everything.
if (!empty($_POST['website'] ?? '')) {
    echo json_encode(['ok' => true]); // pretend success, silently drop
    exit;
}

// Read + sanitise fields.
$name    = trim($_POST['name']    ?? '');
$email   = trim($_POST['email']   ?? '');
$company = trim($_POST['company'] ?? '');
$budget  = trim($_POST['budget']  ?? '');
$message = trim($_POST['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Missing required fields']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid email']);
    exit;
}

// Load PHPMailer.
require __DIR__ . '/PHPMailer/Exception.php';
require __DIR__ . '/PHPMailer/PHPMailer.php';
require __DIR__ . '/PHPMailer/SMTP.php';

$mail = new PHPMailer\PHPMailer\PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host       = $SMTP_HOST;
    $mail->Port       = $SMTP_PORT;
    $mail->SMTPAuth   = true;
    $mail->Username   = $SMTP_USER;
    $mail->Password   = $SMTP_PASSWORD;
    $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS; // SSL
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom($MAIL_FROM, 'Viora website');
    $mail->addAddress($MAIL_TO);
    $mail->addReplyTo($email, $name);

    $mail->Subject = 'New enquiry from ' . $name . ' (' . ($company !== '' ? $company : 'no company') . ')';
    $body  = "New contact form submission\n";
    $body .= "-----------------------------\n";
    $body .= "Name:    $name\n";
    $body .= "Email:   $email\n";
    $body .= "Company: " . ($company !== '' ? $company : '(not provided)') . "\n";
    $body .= "Budget:  " . ($budget !== ''  ? $budget  : '(not provided)') . "\n\n";
    $body .= "Message:\n$message\n";
    $mail->Body = $body;

    $mail->send();
    echo json_encode(['ok' => true]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail failed: ' . $mail->ErrorInfo]);
}
