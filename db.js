// db.js - Modul Database Lokal (LocalStorage)
// Berfungsi untuk menyimpan dan mengambil data lapangan & booking tanpa perlu server/internet.

const DB = {
    FIELDS_KEY: 'sportv_fields',
    BOOKINGS_KEY: 'sportv_bookings',

    // Inisialisasi data awal jika LocalStorage di browser masih kosong
    init() {
        if (!localStorage.getItem(this.FIELDS_KEY)) {
            const fields = [
                { id: 'Futsal', name: 'Futsal', price: 150000 },
                { id: 'Badminton', name: 'Badminton', price: 75000 },
                { id: 'Basket', name: 'Basket', price: 200000 }
            ];
            localStorage.setItem(this.FIELDS_KEY, JSON.stringify(fields));
        }

        if (!localStorage.getItem(this.BOOKINGS_KEY)) {
            const today = new Date().toLocaleDateString('en-CA');
            // Menyiapkan beberapa dummy data booking di hari ini, agar fitur "Cek Bentrok" bisa langsung di-test
            const dummyBookings = [
                { id: 'BKG-1', field: 'Futsal', date: today, time: '10:00', name: 'Ahmad Rafli', wa: '081234' },
                { id: 'BKG-2', field: 'Futsal', date: today, time: '16:00', name: 'Bimo', wa: '081235' },
                { id: 'BKG-3', field: 'Badminton', date: today, time: '08:00', name: 'Citra', wa: '081236' }
            ];
            localStorage.setItem(this.BOOKINGS_KEY, JSON.stringify(dummyBookings));
        }
    },

    // Get All Fields (Tabel Lapangan)
    getFields() {
        return JSON.parse(localStorage.getItem(this.FIELDS_KEY)) || [];
    },

    // Get Bookings specifically to check clashes (Logika Cek Bentrok)
    // Return: Array of jam yang sudah di-booking (contoh: ['10:00', '16:00'])
    getBookedTimes(field, date) {
        const bookings = JSON.parse(localStorage.getItem(this.BOOKINGS_KEY)) || [];
        return bookings
            .filter(b => b.field === field && b.date === date)
            .map(b => b.time);
    },

    // Menyimpan data pesanan baru dari Form
    addBooking(bookingData) {
        const bookings = JSON.parse(localStorage.getItem(this.BOOKINGS_KEY)) || [];
        
        // Karena user bisa memilih lebih dari 1 jam sekaligus (misal 18:00 dan 19:00), 
        // kita pecah menjadi beberapa baris pesanan mandiri agar database fleksibel.
        const newBookings = bookingData.times.map(t => ({
            id: 'BKG-' + Math.floor(Math.random() * 900000 + 100000), // Random 6 digit ID
            field: bookingData.field,
            date: bookingData.date,
            time: t,
            name: bookingData.name,
            wa: bookingData.wa
        }));
        
        bookings.push(...newBookings);
        localStorage.setItem(this.BOOKINGS_KEY, JSON.stringify(bookings));
    },

    // [FASE 4] Mengambil SELURUH data pesanan untuk halaman Admin
    // Disortir berdasarkan tanggal
    getAllBookings() {
        const bookings = JSON.parse(localStorage.getItem(this.BOOKINGS_KEY)) || [];
        return bookings.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
};

// Eksekusi init() secara otomatis saat file ini di-load di HTML
DB.init();
