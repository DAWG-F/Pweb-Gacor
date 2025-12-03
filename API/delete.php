<?php
include '../connection.php';
$input = json_decode(file_get_contents('php://input'), true);
$id = $input['id'];

$sql = "DELETE FROM mahasiswa WHERE id=$id";
echo json_encode(['success' => $conn->query($sql)]);
?>