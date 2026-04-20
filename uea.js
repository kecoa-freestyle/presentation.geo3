/* SCRIPT UNTUK EFEK SCROLL REVEAL */
const observerOptions = {
    threshold: 0.5 
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            entry.target.classList.remove('show'); 
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.materi-section, .table-container, .text-box');

hiddenElements.forEach((el) => observer.observe(el));

const menuToggle = document.getElementById('mobile-menu');
const sidebar = document.getElementById('sidebar');
const homeSub = document.getElementById('home-sub');
const submenu = document.getElementById('submenu');

// Fungsi Klik Hamburger
menuToggle.addEventListener('click', function() {
    this.classList.toggle('is-active');
    sidebar.classList.toggle('active');
});

// Fungsi Klik Home di Sidebar untuk Dropdown Materi
homeSub.addEventListener('click', function(e) {
    e.preventDefault();
    submenu.classList.toggle('open');
    
    // Animasi panah berputar
    const arrow = this.querySelector('.arrow-icon');
    if (submenu.classList.contains('open')) {
        arrow.style.transform = 'rotate(180deg)';
    } else {
        arrow.style.transform = 'rotate(0deg)';
    }
});