// Toggle dark mode ketika tombol dengan id "themeToggle" diklik
document.getElementById("themeToggle").addEventListener("click", function () {
    document.body.classList.toggle("dark-mode"); // Tambah/hapus kelas dark-mode pada body
    document.querySelectorAll(".card").forEach(card => card.classList.toggle("dark-mode")); // Kartu jadi gelap
    document.querySelectorAll(".navbar").forEach(nav => nav.classList.toggle("dark-mode")); // Navbar jadi gelap
    document.querySelectorAll(".footer").forEach(footer => footer.classList.toggle("dark-mode")); // Footer gelap
    document.querySelectorAll(".modal-content").forEach(modal => modal.classList.toggle("dark-mode")); // Modal gelap
    document.querySelectorAll(".list-group-item").forEach(item => item.classList.toggle("dark-mode")); // List item gelap
    document.querySelectorAll(".table").forEach(table => table.classList.toggle("dark-mode")); // Tabel gelap
});

// Fungsi pencarian konten di halaman
function searchContent() {
    let input = document.getElementById("searchInput"); // Dapatkan input pencarian
    if (!input) return; // Jika input tidak ada, hentikan
    let filter = input.value.toUpperCase(); // Uppercase untuk pencarian tidak case-sensitive
    let items = document.getElementsByClassName("search-item"); // Elemen dengan kelas search-item
    for (let i = 0; i < items.length; i++) {
        let item = items[i];
        if (item.textContent.toUpperCase().indexOf(filter) > -1) {
            item.style.display = ""; // Tampilkan item yang cocok
        } else {
            item.style.display = "none"; // Sembunyikan item yang tidak cocok
        }
    }
}
