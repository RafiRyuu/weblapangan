document.addEventListener('DOMContentLoaded', () => {
    // State Aplikasi (Penyimpanan Sementara Data Pilihan)
    const state = {
        field: 'Futsal',
        price: 150000,
        date: '',
        times: [], // array pilihan waktu main
        name: '',
        wa: ''
    };

    const prices = {
        'Futsal': 150000,
        'Badminton': 75000,
        'Basket': 200000
    };

    // Menangkap elemen dari DOM (HTML)
    const fieldCards = document.querySelectorAll('.field-card');
    const dateInput = document.getElementById('booking-date');
    const timeGrid = document.getElementById('time-grid');
    const summaryField = document.getElementById('summary-field');
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');
    const summaryTotal = document.getElementById('summary-total');
    const inputName = document.getElementById('user-name');
    const inputWA = document.getElementById('user-wa');
    const btnSubmit = document.getElementById('btn-submit');

    // Mencegah pemilihan tanggal di masa lalu (Set min date to today)
    const today = new Date().toLocaleDateString('en-CA'); // format: YYYY-MM-DD
    dateInput.value = today;
    dateInput.min = today;
    state.date = today;

    // Fungsi Format Rupiah
    const formatRp = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    // Fungsi "Simulasi API & Pembuatan Tombol Jam"
    const generateTimeSlots = () => {
        timeGrid.innerHTML = ''; // Bersihkan div terlebih dahulu
        const startHour = 8; // Buka jam 08:00 pagi
        const endHour = 23; // Tutup jam 23:00 malam

        // [FASE 3 CEK BENTROK]
        // Mengambil array jam yang sudah dipesan berdasarkan tgl dan lapangan dari Database LocalStorage
        const currentBooked = DB.getBookedTimes(state.field, state.date);

        // Buat Tombol Waktu
        for (let i = startHour; i < endHour; i++) {
            const timeStr = `${i.toString().padStart(2, '0')}:00`;
            const isActuallyBooked = currentBooked.includes(timeStr);
            
            const btn = document.createElement('button');
            btn.className = 'time-btn';
            btn.textContent = timeStr;
            
            // Logika Fase 3: CEK BENTROK UI
            if (isActuallyBooked) {
                btn.disabled = true;
                btn.title = 'Sudah Di-Booking';
            } else {
                // Beri event listener supaya bisa diklik (Pilih Jadwal)
                btn.onclick = () => toggleTimeSlot(timeStr, btn);
            }

            // Jika tombol tersebut sudah ada di state user
            if (state.times.includes(timeStr)) {
                btn.classList.add('active');
            }

            timeGrid.appendChild(btn);
        }
    };

    // Fungsi untuk menambah/menghapus waktu terpilih
    const toggleTimeSlot = (time, btn) => {
        if (state.times.includes(time)) {
            // Hapus jika sudah ada
            state.times = state.times.filter(t => t !== time);
            btn.classList.remove('active');
        } else {
            // Tambahkan jika belum ada
            state.times.push(time);
            state.times.sort(); // Urutkan jam
            btn.classList.add('active');
        }
        updateSummary(); // Segarkan panel kanan
    };

    // Interaksi Pilihan Lapangan
    fieldCards.forEach(card => {
        card.addEventListener('click', () => {
            // Hapus efek aktif pada semua card
            document.querySelector('.field-card.active').classList.remove('active');
            
            // Berikan ke card ini
            card.classList.add('active');
            
            // Update state kita
            state.field = card.dataset.field;
            state.price = prices[state.field];
            
            // Reset jam setiap ganti lapangan (Karna tiap lapangan jadwal beda)
            state.times = [];
            
            generateTimeSlots();
            updateSummary();
        });
    });

    // Interaksi Pemilihan Tanggal
    dateInput.addEventListener('change', (e) => {
        state.date = e.target.value;
        // Reset waktu main kalau ganti hari
        state.times = [];
        generateTimeSlots();
        updateSummary();
    });

    // Fungsi Verifikasi Form Data (Boleh klik Pesan kalau Data Lengkap)
    const checkForm = () => {
        state.name = inputName.value;
        state.wa = inputWA.value;
        
        const isValid = state.times.length > 0 && 
                        state.name.trim().length > 2 && 
                        state.wa.trim().length > 8;
        
        btnSubmit.disabled = !isValid;
    };

    // Monitor Input Nama dan WA
    inputName.addEventListener('input', checkForm);
    inputWA.addEventListener('input', checkForm);

    // Fungsi Segarkan UI Ringkasan (Kanan)
    const updateSummary = () => {
        summaryField.textContent = state.field;
        
        // Format Tanggal jadi teks indah ke Bahasa Indo
        const dateObj = new Date(state.date);
        summaryDate.textContent = dateObj.toLocaleDateString('id-ID', {
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric'
        });

        // Waktu main
        if (state.times.length > 0) {
            summaryTime.textContent = state.times.join(', ');
        } else {
            summaryTime.textContent = '-';
        }

        // Kalkulasi Total Harga (Harga dasar * Jumlah jam)
        const total = state.price * state.times.length;
        summaryTotal.textContent = formatRp(total);

        // Periksa apakah tombol Pesan boleh menyala atau tidak
        checkForm();
    };

    // [FASE 5 Modal Setup]
    const paymentModal = document.getElementById('payment-modal');
    const btnCancelPay = document.getElementById('btn-cancel-pay');
    const btnConfirmPay = document.getElementById('btn-confirm-pay');
    const modalTotalPrice = document.getElementById('modal-total-price');

    // Interaksi Submit Data / Pesan -> Munculkan Modal Dulu
    btnSubmit.addEventListener('click', () => {
        paymentModal.style.display = 'flex';
        modalTotalPrice.textContent = formatRp(state.price * state.times.length);
    });

    btnCancelPay.addEventListener('click', () => {
        paymentModal.style.display = 'none';
    });

    // Simulasi Pembayaran QRIS Selesai -> Redirect WA
    btnConfirmPay.addEventListener('click', () => {
        btnConfirmPay.innerHTML = `<i class='bx bx-loader-alt bx-spin'></i> Memverifikasi...`;
        btnConfirmPay.disabled = true;

        setTimeout(() => {
            // [FASE 4: SIMPAN KE DATABASE LOKAL]
            DB.addBooking({
                field: state.field,
                date: state.date,
                times: state.times,
                name: state.name,
                wa: state.wa
            });

            paymentModal.style.display = 'none';
            btnConfirmPay.innerHTML = `Saya Sudah Bayar <i class='bx bx-check-circle'></i>`;
            btnConfirmPay.disabled = false;

            // [FASE 5: Notifikasi WhatsApp API Otomatis]
            const adminPhone = "6289512341234"; // Ganti no WA ini sesuai aslimu saat produksi
            const waText = `Halo Admin SportV!%0A%0ASaya telah melakukan pembayaran QRIS untuk:%0A- Nama: *${state.name}*%0A- Lapangan: *${state.field}*%0A- Tanggal: *${new Date(state.date).toLocaleDateString('id-ID')}*%0A- Jam: *${state.times.join(', ')}*%0A- Total Bayar: *${formatRp(state.price * state.times.length)}*%0A%0ABerikut saya lampirkan bukti transfernya. Terima kasih!`;
            
            const konfirmasi = confirm(`✅ Pembayaran Diverifikasi & Booking Diterima!\n\nLanjutkan mengirim bukti pembayaran otomatis ke WhatsApp Admin?`);
            
            if(konfirmasi) {
                // Membuka tab window baru langsung ke link wa.me khusus
                window.open(`https://wa.me/${adminPhone}?text=${waText}`, '_blank');
            }
            
            // Reset state input kembali kosong agar rapi
            state.times = [];
            inputName.value = '';
            inputWA.value = '';
            checkForm(); // Validasi tombol dipanggil ulang agar mati
            
            generateTimeSlots();
            updateSummary();
        }, 2000); // 2 Detik Loading Simulasi
    });

    // --- INISIALISASI PERTAMA KALI HALAMAN DIBUKA --- //
    generateTimeSlots();
    updateSummary();
});
