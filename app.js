// Код с картинки-капчи (поменяй на свой текст, который написан на img/capcha.jpg)
const CAPTCHA_CODE = '11037';

// --- 1. Слайдер изображений ---
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slideCounter = document.getElementById('slideCounter');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

prevButton.addEventListener('click', showPreviousSlide);
nextButton.addEventListener('click', showNextSlide);

function showPreviousSlide() {
  slideIndex = (slideIndex - 1 + slideCount) % slideCount;
  updateSlider();
}

function showNextSlide() {
  slideIndex = (slideIndex + 1) % slideCount;
  updateSlider();
}

function updateSlider() {
  slides.forEach((slide, index) => {
    slide.style.display = index === slideIndex ? 'block' : 'none';
  });
  if (slideCounter) {
    slideCounter.textContent = `${slideIndex + 1} / ${slideCount}`;
  }
}

updateSlider();

// --- 2. Полноэкранный просмотр изображений ---
function openFullscreenImage(element) {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  const fullscreenImage = document.getElementById('fullscreen-image');
  fullscreenImage.src = element.src;
  fullscreenContainer.style.display = 'flex';
}

function closeFullscreenImage() {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  fullscreenContainer.style.display = 'none';
}

function closeFullscreenOnBackdrop(event) {
  if (event.target.id === 'fullscreen-container') {
    closeFullscreenImage();
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeFullscreenImage();
  }
});

// --- 3. Кнопка плавной прокрутки наверх ---
const scrollToTopButton = document.getElementById('scrollToTopButton');

window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    scrollToTopButton.style.display = 'block';
  } else {
    scrollToTopButton.style.display = 'none';
  }
}

scrollToTopButton.addEventListener('click', scrollToTop);

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// --- 4. Переключение тёмной и светлой темы ---
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('site-theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = document.body.getAttribute('data-theme');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem('site-theme', nextTheme);
});

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
}

// --- 5. Проверка формы и капчи ---
const feedbackForm = document.getElementById('feedbackForm');
const formStatus = document.getElementById('formStatus');

feedbackForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('userName').value.trim();
  const captchaInput = document.getElementById('userCaptcha').value.trim();

  if (captchaInput.toUpperCase() !== CAPTCHA_CODE.toUpperCase()) {
    formStatus.style.color = '#ff4d4f';
    formStatus.textContent = `Неверный код с картинки. Подсказка для проверки: ${CAPTCHA_CODE}`;
    return;
  }

  formStatus.style.color = '#22c55e';
  formStatus.textContent = `Спасибо, ${name}! Заявка принята, я свяжусь с вами ближе к старту перевода.`;
  feedbackForm.reset();
});