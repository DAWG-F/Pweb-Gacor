<?php
include '../connection.php';
header('Content-Type: application/json');

$page   = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$search = isset($_GET['search']) ? $_GET['search'] : '';
$limit  = 5; // Batasan data per halaman
$offset = ($page - 1) * $limit;

// Filter Pencarian
$where = "WHERE nim LIKE '%$search%' OR nama LIKE '%$search%'";

// 1. Hitung Total Data (untuk tombol pagination)
$sqlCount = "SELECT COUNT(*) as total FROM mahasiswa $where";
$resultCount = $conn->query($sqlCount);
$totalData = $resultCount->fetch_assoc()['total'];
$totalPages = ceil($totalData / $limit);

// 2. Ambil Data (untuk tabel)
$sqlData = "SELECT * FROM mahasiswa $where ORDER BY id DESC LIMIT $limit OFFSET $offset";
$resultData = $conn->query($sqlData);

$data = [];
while ($row = $resultData->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode([
    'data' => $data,
    'pagination' => [
        'current_page' => $page,
        'total_pages'  => $totalPages
    ]
]);
?>