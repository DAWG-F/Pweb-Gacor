<?php
include '../connection.php';
$input = json_decode(file_get_contents('php://input'), true);

$nim     = $input['nim'];
$nama    = $input['nama'];
$jurusan = $input['jurusan'];
$email   = $input['email'];

$sql = "INSERT INTO mahasiswa (nim, nama, jurusan, email) VALUES ('$nim', '$nama', '$jurusan', '$email')";
echo json_encode(['success' => $conn->query($sql)]);
?>