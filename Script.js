/* ================= HERO CAROUSEL ================= */
let slides = document.querySelectorAll('.carousel .slide');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if(i === index) slide.classList.add('active');
  });
}

function nextSlide() {
  currentSlide++;
  if(currentSlide >= slides.length) currentSlide = 0;
  showSlide(currentSlide);
}

setInterval(nextSlide, 5000); // Change slide every 5 seconds

/* ================= VIDEO MODAL ================= */
const videoModal = document.getElementById('videoModal');
const videoPlayer = document.getElementById('videoPlayer');
const closeModal = document.getElementById('closeModal');
const trailerButtons = document.querySelectorAll('.info-popup button');

trailerButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    const movieCard = e.target.closest('.movie-card');
    const videoSrc = movieCard.getAttribute('data-video');
    videoPlayer.src = videoSrc;
    videoModal.style.display = 'flex';
    videoPlayer.play();
  });
});

closeModal.addEventListener('click', () => {
  videoModal.style.display = 'none';
  videoPlayer.pause();
  videoPlayer.src = '';
});

window.addEventListener('click', (e) => {
  if(e.target === videoModal) {
    videoModal.style.display = 'none';
    videoPlayer.pause();
    videoPlayer.src = '';
  }
});

/* ================= SEARCH BAR ================= */
const searchInput = document.getElementById('searchInput');
const movieCards = document.querySelectorAll('.movie-card');

searchInput.addEventListener('input', () => {
  const searchTerm = searchInput.value.toLowerCase();
  movieCards.forEach(card => {
    const title = card.querySelector('.movie-title').textContent.toLowerCase();
    if(title.includes(searchTerm)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});

/* ================= GENRE FILTER ================= */
const genreButtons = document.querySelectorAll('.genre-filters button');

genreButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    genreButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const genre = btn.getAttribute('data-genre');

    movieCards.forEach(card => {
      if(genre === 'all' || card.getAttribute('data-genre') === genre) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ================= FOOTER YEAR ================= */
document.getElementById('year').textContent = new Date().getFullYear();