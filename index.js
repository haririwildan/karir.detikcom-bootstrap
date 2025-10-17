// Navbar transparan
const nav = document.getElementById("mainNav");
const logoKarir = document.getElementById("logoKarir");
const logoDetik = document.getElementById("logoDetik");

function updateNavbar() {
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
        logoKarir.src = "img/detikkarir-warna.png";
        logoDetik.src = "img/detikcom-warna.png";
    } else {
        nav.classList.remove("scrolled");
        logoKarir.src = "img/detikkarir.png";
        logoDetik.src = "img/detikcom.png";
    }
}

window.addEventListener("scroll", updateNavbar);
window.addEventListener("load", updateNavbar);

// Modal video
const videoModal = document.getElementById('videoModal');
const careerVideo = document.getElementById('careerVideo');

videoModal.addEventListener('hidden.bs.modal', function () {
    careerVideo.pause();
    careerVideo.currentTime = 0;
});