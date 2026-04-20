let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');
let carouselDom = document.querySelector('.carousel');
let listItemDom = document.querySelector('.carousel .list');
let thumbnailDom = document.querySelector('.carousel .thumbnail');

nextDom.onclick = function () {
    showSlider('next');
    this.blur();
}
prevDom.onclick = function () {
    showSlider('prev');
    this.blur();
}
let timeRunning = 1500;
let timeAutoNext = 10000;
let runTimeOut;
let runAutoRun = setTimeout(() => {
        nextDom.click();
    }, timeAutoNext);
function showSlider(type) {
    let itemSlider = document.querySelectorAll('.carousel .list .item');
    let itemThumbnail = document.querySelectorAll('.carousel .thumbnail .item');

    if(type === 'next') {
        listItemDom.appendChild(itemSlider[0]);
        thumbnailDom.appendChild(itemThumbnail[0]);
        carouselDom.classList.add('next');
    }else{
        let positionLastItem = itemSlider.length - 1;
        listItemDom.prepend(itemSlider[positionLastItem]);
        thumbnailDom.prepend(itemThumbnail[positionLastItem]);
        carouselDom.classList.add('prev');
    }

    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() =>{
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runAutoRun);
    runAutoRun = setTimeout(() => {
        nextDom.click();
    }, timeAutoNext);
}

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

// Musik Play
document.addEventListener("DOMContentLoaded", function() {
    const audio = document.getElementById("myAudio");
    const musicBtn = document.getElementById("music-control");
    const musicIcon = document.getElementById("music-icon");
    const musicText = document.getElementById("music-text");

    let isPlaying = false;

    if (musicBtn) { 
        musicBtn.addEventListener("click", function() {
            if (isPlaying) {
                audio.pause();
                musicIcon.innerHTML = "🔈";
                musicText.innerHTML = "Play Music";
            } else {
                audio.play().catch(error => {
                    console.log("Musik gagal putar: ", error);
                });
                musicIcon.innerHTML = "🔊";
                musicText.innerHTML = "Now Playing";
            }
            isPlaying = !isPlaying;
        });
    }
});