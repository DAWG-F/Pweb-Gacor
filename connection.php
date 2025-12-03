<?php
// File: connection.php
$host = 'localhost';
$user = 'root';
$pass = '';           // Laragon default kosong
$db   = 'db_mahasiswa'; // Sesuai nama database Anda

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Koneksi Error: " . $conn->connect_error);
}
?>