/* Dijalankan saat semua konten HTML selesai dimuat */
document.addEventListener('DOMContentLoaded', () => {

    /* ======== 1. FUNGSI MENU MOBILE (BURGER) ======== */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close'); // Jika Anda punya tombol close
    const navLinks = document.querySelectorAll('.nav-link');

    // Fungsi untuk menampilkan menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
            // Ganti ikon burger menjadi 'X' saat menu terbuka
            navToggle.querySelector('i').classList.toggle('fa-bars');
            navToggle.querySelector('i').classList.toggle('fa-times');
        });
    }

    // Fungsi untuk menutup menu saat link diklik (di mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('show-menu')) {
                navMenu.classList.remove('show-menu');
                navToggle.querySelector('i').classList.add('fa-bars');
                navToggle.querySelector('i').classList.remove('fa-times');
            }
        });
    });

    /* ======== 2. FUNGSI HEADER SHADOW SAAT SCROLL ======== */
    const header = document.querySelector('.header');
    
    function scrollHeader() {
        // Jika scroll lebih besar dari 50px, tambahkan shadow
        if (window.scrollY >= 50) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'var(--shadow)'; // Kembali ke shadow awal
        }
    }
    window.addEventListener('scroll', scrollHeader);

    /* ======== 3. FUNGSI SCROLL SPY (ACTIVE LINK NAVIGASI) ======== */
    const sections = document.querySelectorAll('section[id]');

    // Helper to read header height from CSS variable or fallback to actual header height
    function getHeaderHeight() {
        const cssVal = getComputedStyle(document.documentElement).getPropertyValue('--header-height');
        const parsed = parseInt(cssVal, 10);
        return isNaN(parsed) ? (header ? header.offsetHeight : 0) : parsed;
    }

    function scrollActive() {
        const scrollY = window.pageYOffset || window.scrollY;
        const headerHeight = getHeaderHeight();

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            // Use computed headerHeight instead of invalid JS/CSS token
            const sectionTop = current.offsetTop - (headerHeight + 50); // Offset 50px
            const sectionId = current.getAttribute('id');

            // Ensure the attribute value is quoted in the selector and includes the '#'
            const link = document.querySelector('.nav-menu a[href*="#' + sectionId + '"]');
            
            if (link) { // Pastikan link ada
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    link.classList.add('active-link');
                } else {
                    link.classList.remove('active-link');
                }
            }
        });
    }
    window.addEventListener('scroll', scrollActive);
    
    /* ======== 4. FUNGSI OTOMATIS UPDATE TAHUN DI FOOTER ======== */
    const yearSpan = document.getElementById('year');
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* ... (Kode Anda sebelumnya untuk Menu, Shadow, ScrollSpy, dan Tahun) ... */


    /* ======== 5. FUNGSI SCROLL PROYEK (VERSI PERBAIKAN) ======== */
    const scrollLeftBtn = document.getElementById('scroll-left');
    const scrollRightBtn = document.getElementById('scroll-right');
    const projectContainer = document.getElementById('project-grid-container');

    // Kita cek apakah semua elemennya ada sebelum menambahkan event
    if (scrollLeftBtn && scrollRightBtn && projectContainer) {
        
        // PERBAIKAN: Kita ambil 'parentElement' karena dialah yang bisa di-scroll
        const sliderWrapper = projectContainer.parentElement;

        scrollRightBtn.addEventListener('click', () => {
            const firstCard = projectContainer.querySelector('.project-card');
            if (!firstCard) return; 

            const cardWidth = firstCard.offsetWidth;
            const gridGap = parseInt(window.getComputedStyle(projectContainer).gap, 10) || 0;
            
            // PERBAIKAN: Ganti 'projectContainer' menjadi 'sliderWrapper'
            sliderWrapper.scrollBy({
                left: cardWidth + gridGap,
                behavior: 'smooth'
            });
        });

        scrollLeftBtn.addEventListener('click', () => {
            const firstCard = projectContainer.querySelector('.project-card');
            if (!firstCard) return;

            const cardWidth = firstCard.offsetWidth;
            const gridGap = parseInt(window.getComputedStyle(projectContainer).gap, 10) || 0;

            // PERBAIKAN: Ganti 'projectContainer' menjadi 'sliderWrapper'
            sliderWrapper.scrollBy({
                left: -(cardWidth + gridGap),
                behavior: 'smooth'
            });
        });
    }

}); // <-- Pastikan ini adalah penutup dari DOMContentLoaded
