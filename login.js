document.addEventListener('DOMContentLoaded', () => {
    // Jika sudah login, langsung lempar ke halaman Admin Dashboard
    if (localStorage.getItem('admin_logged_in') === 'true') {
        window.location.href = 'admin.html';
        return;
    }

    const loginForm = document.getElementById('login-form');
    const errorMsg = document.getElementById('error-msg');
    const btnSubmit = loginForm.querySelector('button[type="submit"]');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        // Efek loading simpel
        btnSubmit.innerHTML = `<i class='bx bx-loader-alt bx-spin'></i> Memeriksa...`;
        btnSubmit.disabled = true;

        setTimeout(() => {
            // Hardcode kredensial untuk dummy (Sebab belum ada tabel Admin di database)
            if (user === 'admin' && pass === '12345') {
                localStorage.setItem('admin_logged_in', 'true');
                window.location.href = 'admin.html';
            } else {
                errorMsg.style.display = 'block';
                btnSubmit.innerHTML = `Masuk <i class='bx bx-log-in'></i>`;
                btnSubmit.disabled = false;
                
                // Menghilangkan pesan error otomatis setelah 3 detik
                setTimeout(() => errorMsg.style.display = 'none', 3000);
            }
        }, 1000); // jeda 1 detik agar terasa nyata
    });
});
