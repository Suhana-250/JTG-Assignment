// Video Play/Pause 
const video = document.getElementById('promoVideo');
const playBtn = document.getElementById('videoPlay');

playBtn.addEventListener('click', () => {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});

video.addEventListener('play', () => {
  playBtn.style.display = 'none';
});
video.addEventListener('pause', () => {
  playBtn.style.display = 'block';
});


// Popular Items Carousel 
const track = document.querySelector('.popular .track');
const prev = document.querySelector('.popular .prev');
const next = document.querySelector('.popular .next');

function scrollCarousel(dir) {
  const card = track.querySelector('.card');
  const step = card.offsetWidth + 20; 
  track.scrollBy({ left: dir * step, behavior: 'smooth' });
}

prev.addEventListener('click', () => scrollCarousel(-1));
next.addEventListener('click', () => scrollCarousel(1));


// Request Dish Modal 
const requestBtn = document.getElementById('requestDish');
const dishModal = document.createElement('div');
dishModal.className = 'modal';
dishModal.innerHTML = `
  <div class="modal-content">
    <span class="closeDish">&times;</span>
    <h3>Request a Dish</h3>
    <form id="dishForm">
      <input type="text" placeholder="Your Name" required>
      <input type="email" placeholder="Your Email" required>
      <input type="text" placeholder="Dish Name" required>
      <textarea placeholder="Notes"></textarea>
      <div class="actions">
        <button type="button" class="cancel">Cancel</button>
        <button type="submit" class="submit">Submit Request</button>
      </div>
    </form>
  </div>
`;
document.body.appendChild(dishModal);

const closeDish = dishModal.querySelector('.closeDish');
const cancelDish = dishModal.querySelector('.cancel');
const dishForm = dishModal.querySelector('#dishForm');

requestBtn.addEventListener('click', () => {
  dishModal.style.display = 'block';
  document.body.classList.add('modal-open');
});

[closeDish, cancelDish].forEach(el =>
  el.addEventListener('click', () => {
    dishModal.style.display = 'none';
    document.body.classList.remove('modal-open');
  })
);

dishForm.addEventListener('submit', e => {
  e.preventDefault();
  dishModal.style.display = 'none';
  document.body.classList.remove('modal-open');
});


//  Contact Form Confirmation Modal 
const contactForm = document.getElementById('contactForm');
const confirmModal = document.getElementById('confirmationModal');
const closeConfirm = document.getElementById('closeModal');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  confirmModal.style.display = 'block';
  document.body.classList.add('modal-open');
});

closeConfirm.addEventListener('click', () => {
  confirmModal.style.display = 'none';
  document.body.classList.remove('modal-open');
});

window.addEventListener('click', e => {
  if (e.target === confirmModal) {
    confirmModal.style.display = 'none';
    document.body.classList.remove('modal-open');
  }
});
