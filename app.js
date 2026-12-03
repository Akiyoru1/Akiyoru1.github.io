// Код с картинки-капчи (поменяй на свой текст, который написан на img/capcha.jpg)
const CAPTCHA_CODE = 'DR2X2';

// --- 1. Слайдер с автопрокруткой и точками-индикаторами ---
const sliderContainer = document.querySelector('.slider-container');
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slideCounter = document.getElementById('slideCounter');
const sliderDotsContainer = document.getElementById('sliderDots');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;
let autoSlideTimer = null;

// Создаём точки навигации под количество слайдов
const dots = slides.map((_, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'slider-dot';
  dot.setAttribute('aria-label', `Слайд ${index + 1}`);
  dot.addEventListener('click', () => {
    slideIndex = index;
    updateSlider();
    resetAutoSlide();
  });
  sliderDotsContainer.appendChild(dot);
  return dot;
});

prevButton.addEventListener('click', () => {
  showPreviousSlide();
  resetAutoSlide();
});

nextButton.addEventListener('click', () => {
  showNextSlide();
  resetAutoSlide();
});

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
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === slideIndex);
  });
  if (slideCounter) {
    slideCounter.textContent = `${slideIndex + 1} / ${slideCount}`;
  }
}

function startAutoSlide() {
  autoSlideTimer = setInterval(showNextSlide, 4000);
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}

sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
sliderContainer.addEventListener('mouseleave', startAutoSlide);

updateSlider();
startAutoSlide();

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

// --- 3. Интерактивный пример перевода (EN <-> RU) ---
const demoScenes = [
  {
    speakerEn: 'Hajime Hinata',
    speakerRu: 'Хадзимэ Хината',
    hudEn: 'Prologue • Investigation',
    hudRu: 'Пролог • Расследование',
    textEn: 'Wait a second... Why did this tropical island suddenly turn into a survival game?!',
    textRu: 'Погодите-ка... Почему этот тропический остров внезапно превратился в игру на выживание?!'
  },
  {
    speakerEn: 'Chiaki Nanami',
    speakerRu: 'Тиаки Нанами',
    hudEn: 'Class Trial • Nonstop Debate',
    hudRu: 'Классный суд • Нон-стоп дебаты',
    textEn: 'Look closely at the timeline in the Truth Bullets. There is a clear contradiction in that statement.',
    textRu: 'Внимательно посмотри на хронологию в Пулях правды. В этом показании есть явное противоречие.'
  },
  {
    speakerEn: 'Monokuma',
    speakerRu: 'Монокума',
    hudEn: 'Announcement • School Trip',
    hudRu: 'Объявление • Школьная поездка',
    textEn: 'Upupupu! A body has been discovered! After a certain amount of time, the Class Trial will begin!',
    textRu: 'Упупупу! Обнаружено тело! По истечении отведённого времени начнётся Классный суд!'
  }
];

let currentScene = 0;
let isRussian = false;

const sceneButtons = document.querySelectorAll('.scene-btn');
const toggleLangBtn = document.getElementById('toggleLangBtn');
const vnSpeaker = document.getElementById('vnSpeaker');
const vnHudTag = document.getElementById('vnHudTag');
const vnLangBadge = document.getElementById('vnLangBadge');
const vnText = document.getElementById('vnText');

function renderDialogueDemo() {
  const scene = demoScenes[currentScene];
  vnSpeaker.textContent = isRussian ? scene.speakerRu : scene.speakerEn;
  vnHudTag.textContent = isRussian ? scene.hudRu : scene.hudEn;
  vnText.textContent = isRussian ? scene.textRu : scene.textEn;
  vnLangBadge.textContent = isRussian ? 'Русская локализация (RU)' : 'Оригинал (EN)';
  toggleLangBtn.textContent = isRussian
    ? 'Вернуть английский оригинал (EN)'
    : 'Переключить на русский перевод (RU)';
}

sceneButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    sceneButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentScene = Number(btn.dataset.scene);
    renderDialogueDemo();
  });
});

toggleLangBtn.addEventListener('click', () => {
  isRussian = !isRussian;
  renderDialogueDemo();
});

renderDialogueDemo();

// --- 4. Фильтрация карточек галереи ---
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryCards = document.querySelectorAll('.cards-grid .column');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const selectedFilter = button.dataset.filter;
    galleryCards.forEach((card) => {
      const matches = selectedFilter === 'all' || card.dataset.category === selectedFilter;
      card.style.display = matches ? 'flex' : 'none';
    });
  });
});

// --- 5. Живой поиск по глоссарию ---
const glossarySearch = document.getElementById('glossarySearch');
const glossaryCount = document.getElementById('glossaryCount');
const glossaryRows = Array.from(document.querySelectorAll('#glossaryTable tbody tr')).filter(
  (row) => row.id !== 'noResultsRow'
);
const noResultsRow = document.getElementById('noResultsRow');

glossarySearch.addEventListener('input', () => {
  const query = glossarySearch.value.trim().toLowerCase();
  let visibleCount = 0;

  glossaryRows.forEach((row) => {
    const text = row.textContent.toLowerCase();
    const isMatch = text.includes(query);
    row.style.display = isMatch ? '' : 'none';
    if (isMatch) visibleCount += 1;
  });

  glossaryCount.textContent = `Показано: ${visibleCount} из ${glossaryRows.length}`;
  noResultsRow.style.display = visibleCount === 0 ? '' : 'none';
});

// --- 6. Кнопка плавной прокрутки наверх ---
const scrollToTopButton = document.getElementById('scrollToTopButton');

window.onscroll = function () {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    scrollToTopButton.style.display = 'block';
  } else {
    scrollToTopButton.style.display = 'none';
  }
};

scrollToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// --- 7. Переключение тёмной и светлой темы ---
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

// --- 8. Проверка формы и капчи ---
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