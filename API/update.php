<?php
include '../connection.php';
$input = json_decode(file_get_contents('php://input'), true);

$id      = $input['id'];
$nim     = $input['nim'];
$nama    = $input['nama'];
$jurusan = $input['jurusan'];
$email   = $input['email'];

$sql = "UPDATE mahasiswa SET nim='$nim', nama='$nama', jurusan='$jurusan', email='$email' WHERE id=$id";
echo json_encode(['success' => $conn->query($sql)]);
?>