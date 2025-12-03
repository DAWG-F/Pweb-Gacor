<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CRUD Mahasiswa Modern</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/style.css">
</head>
<body>
    
    <div class="bg-animation"></div>

    <div class="container">
        <header>
            <h1>🎓 Data Mahasiswa</h1>
            <p>Kelola data akademik dengan mudah dan cepat.</p>
        </header>

        <div class="main-content">
            <div class="card form-section">
                <div class="card-header">
                    <h3 id="form-title">✨ Tambah Data</h3>
                </div>
                <form id="form-mahasiswa">
                    <input type="hidden" id="id" name="id">
                    
                    <div class="input-group">
                        <label>NIM</label>
                        <input type="text" id="nim" required placeholder="Contoh: 12345678">
                    </div>
                    
                    <div class="input-group">
                        <label>Nama Lengkap</label>
                        <input type="text" id="nama" required placeholder="Siapa nama mahasiswa?">
                    </div>

                    <div class="input-group">
                        <label>Jurusan</label>
                        <input type="text" id="jurusan" required placeholder="Contoh: Teknik Informatika">
                    </div>

                    <div class="input-group">
                        <label>Email</label>
                        <input type="email" id="email" placeholder="email@kampus.ac.id">
                    </div>

                    <div class="btn-group">
                        <button type="submit" id="btn-save" class="btn btn-primary">💾 Simpan</button>
                        <button type="button" id="btn-cancel" class="btn btn-secondary" style="display:none;">❌ Batal</button>
                    </div>
                </form>
            </div>

            <div class="card table-section">
                <div class="search-box">
                    <input type="text" id="search" placeholder="🔍 Cari mahasiswa...">
                </div>

                <div class="table-responsive">
                    <table class="modern-table">
                        <thead>
                            <tr>
                                <th>NIM</th>
                                <th>Nama</th>
                                <th>Jurusan</th>
                                <th>Email</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="table-body">
                            </tbody>
                    </table>
                    
                    <div id="loading" style="display:none; text-align:center; padding:20px;">
                        <div class="spinner"></div> Memuat data...
                    </div>
                </div>

                <div id="pagination" class="pagination"></div>
            </div>
        </div>
    </div>

    <script src="assets/script.js"></script>
</body>
</html>