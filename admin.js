document.addEventListener('DOMContentLoaded', () => {
    // [Proteksi Halaman: Wajib Login]
    // Jika tidak ada data login admin, kembalikan ke form login
    if (localStorage.getItem('admin_logged_in') !== 'true') {
        alert('Anda belum login sebagai Admin! Akses ditolak.');
        window.location.href = 'login.html';
        return; // Hentikan script
    }

    // Fitur Navigasi Logout
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            // Menghapus data sesi saat keluar
            localStorage.removeItem('admin_logged_in');
            window.location.href = 'login.html';
        });
    }

    const tableBody = document.getElementById('table-body');

    const renderTable = () => {
        // [FASE 4] Mengambil semua data dari LocalStorage menggunakan script db.js
        const bookings = DB.getAllBookings();

        tableBody.innerHTML = '';

        if (bookings.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 3rem; color: #94a3b8;">Belum ada antrian pemesanan yang masuk.</td></tr>`;
            return;
        }

        bookings.forEach(b => {
            const tr = document.createElement('tr');
            
            // Format format tanggal default jadi "14 Nov 2026" agar indah dilihat
            const dateObj = new Date(b.date);
            const dateStr = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

            tr.innerHTML = `
                <td style="font-family: monospace; color: var(--text-muted);">${b.id}</td>
                <td style="font-weight: 500;">${dateStr}</td>
                <td><span style="background: rgba(0,0,0,0.5); padding:4px 8px; border-radius:4px; font-weight:600;">${b.time}</span></td>
                <td style="color: var(--text-main); font-weight: 600;">${b.field}</td>
                <td>${b.name}</td>
                <td>
                    <a href="https://wa.me/${b.wa}" target="_blank" style="color:var(--primary-color); text-decoration:none; display:flex; align-items:center; gap:4px;">
                        <i class='bx bxl-whatsapp' style="font-size:1.2rem;"></i> ${b.wa}
                    </a>
                </td>
                <td><span class="status-badge">Sukses</span></td>
            `;

            tableBody.appendChild(tr);
        });
    };

    // Jalankan langsung fungsi saat file di-load
    renderTable();
});
