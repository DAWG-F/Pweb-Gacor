document.addEventListener("DOMContentLoaded", () => {
    // Variabel State
    let currentPage = 1;
    let currentSearch = "";

    // Load data pertama kali saat halaman dibuka
    loadData();

    // --- EVENT LISTENERS ---

    // 1. Event Live Search (Saat mengetik)
    const searchInput = document.getElementById("search");
    searchInput.addEventListener("keyup", (e) => {
        currentSearch = e.target.value;
        currentPage = 1; // Reset ke halaman 1 setiap kali mencari
        loadData();
    });

    // 2. Event Submit Form (Tambah / Edit)
    const form = document.getElementById("form-mahasiswa");
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Mencegah reload halaman
        saveData();
    });

    // 3. Event Tombol Batal
    const btnCancel = document.getElementById("btn-cancel");
    btnCancel.addEventListener("click", resetForm);

    // --- FUNGSI UTAMA (LOGIKA) ---

    // A. Fungsi Mengambil Data dari API (READ)
    function loadData() {
        const tableBody = document.getElementById("table-body");
        const loading = document.getElementById("loading");

        // Tampilkan spinner loading, kosongkan tabel
        loading.style.display = "block";
        tableBody.innerHTML = "";

        // Request AJAX ke server
        fetch(`api/read.php?page=${currentPage}&search=${currentSearch}`)
            .then(response => response.json())
            .then(res => {
                loading.style.display = "none"; // Sembunyikan loading
                
                let rows = "";
                
                // Jika data kosong
                if (res.data.length === 0) {
                    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 20px;">Tidak ada data ditemukan 😞</td></tr>`;
                    document.getElementById("pagination").innerHTML = "";
                    return;
                }

                // Loop data dan buat baris tabel
                res.data.forEach((mhs, index) => {
                    // Hitung delay animasi (0.1 detik per baris)
                    const delay = index * 0.1; 

                    rows += `
                        <tr class="animate-row" style="animation-delay: ${delay}s">
                            <td><b>${mhs.nim}</b></td>
                            <td>${mhs.nama}</td>
                            <td>${mhs.jurusan}</td>
                            <td>${mhs.email}</td>
                            <td>
                                <button onclick="editData(${mhs.id}, '${mhs.nim}', '${mhs.nama}', '${mhs.jurusan}', '${mhs.email}')" class="btn-action btn-edit" title="Edit">✏️</button>
                                <button onclick="deleteData(${mhs.id})" class="btn-action btn-hapus" title="Hapus">🗑️</button>
                            </td>
                        </tr>`;
                });

                tableBody.innerHTML = rows;
                renderPagination(res.pagination);
            })
            .catch(err => {
                console.error("Gagal mengambil data:", err);
                loading.style.display = "none";
            });
    }

    // B. Fungsi Render Tombol Pagination
    function renderPagination(paging) {
        const paginationDiv = document.getElementById("pagination");
        let buttons = "";

        // Tombol Previous (opsional, bisa ditambahkan logika jika mau)
        
        // Loop tombol angka halaman
        for (let i = 1; i <= paging.total_pages; i++) {
            let activeClass = i === paging.current_page ? "active" : "";
            buttons += `<button class="${activeClass}" onclick="gantiHalaman(${i})">${i}</button>`;
        }

        paginationDiv.innerHTML = buttons;
    }

    // C. Fungsi Simpan Data (CREATE & UPDATE)
    function saveData() {
        const id = document.getElementById("id").value;
        const btnSave = document.getElementById("btn-save");

        // Ambil data dari input form
        const data = {
            id: id,
            nim: document.getElementById("nim").value,
            nama: document.getElementById("nama").value,
            jurusan: document.getElementById("jurusan").value,
            email: document.getElementById("email").value
        };

        // Ubah teks tombol jadi "Menyimpan..."
        const originalText = btnSave.innerText;
        btnSave.innerText = "⏳ Menyimpan...";
        btnSave.disabled = true;

        // Tentukan URL: Jika ada ID berarti UPDATE, jika tidak berarti CREATE
        const url = id ? "api/update.php" : "api/create.php";

        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                // Refresh data tabel dan reset form
                loadData();
                resetForm();
            } else {
                alert("Gagal menyimpan data!");
            }
        })
        .catch(err => console.error(err))
        .finally(() => {
            // Kembalikan tombol seperti semula
            btnSave.innerText = originalText;
            btnSave.disabled = false;
        });
    }

    // D. Fungsi Reset Form (Kembali ke Mode Tambah)
    function resetForm() {
        document.getElementById("form-mahasiswa").reset(); // Kosongkan input
        document.getElementById("id").value = ""; // Kosongkan ID hidden
        
        // Kembalikan tampilan ke "Tambah Data"
        document.getElementById("form-title").innerHTML = "✨ Tambah Data";
        document.getElementById("btn-save").innerHTML = "💾 Simpan";
        document.getElementById("btn-save").classList.remove("btn-warning");
        document.getElementById("btn-save").classList.add("btn-primary");
        
        // Sembunyikan tombol batal
        document.getElementById("btn-cancel").style.display = "none";
    }

    // --- FUNGSI GLOBAL (WINDOW) ---
    // Fungsi ini harus ditempel ke 'window' agar bisa dipanggil dari atribut onclick="..." di HTML

    // 1. Fungsi Edit (Dipanggil saat tombol pensil diklik)
    window.editData = (id, nim, nama, jurusan, email) => {
        // Isi form dengan data yang dipilih
        document.getElementById("id").value = id;
        document.getElementById("nim").value = nim;
        document.getElementById("nama").value = nama;
        document.getElementById("jurusan").value = jurusan;
        document.getElementById("email").value = email;

        // Ubah tampilan form jadi "Edit Mode"
        document.getElementById("form-title").innerText = "✏️ Edit Data";
        const btnSave = document.getElementById("btn-save");
        btnSave.innerText = "🔄 Update";
        
        // Tampilkan tombol batal
        document.getElementById("btn-cancel").style.display = "inline-block";
        
        // Scroll ke atas (ke form) agar user sadar form sudah terisi
        document.querySelector(".form-section").scrollIntoView({ behavior: 'smooth' });
    };

    // 2. Fungsi Hapus (Dipanggil saat tombol sampah diklik)
    window.deleteData = (id) => {
        if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {
            fetch("api/delete.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: id })
            })
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    loadData(); // Refresh tabel
                } else {
                    alert("Gagal menghapus data.");
                }
            });
        }
    };

    // 3. Fungsi Ganti Halaman (Pagination)
    window.gantiHalaman = (page) => {
        currentPage = page;
        loadData();
    };
});