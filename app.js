// Код с картинки-капчи (поменяй на свой текст, который написан на img/capcha.jpg)
const CAPTCHA_CODE = '11037';

// --- 1. Слайдер изображений (ручное переключение) ---
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slideCounter = document.getElementById('slideCounter');
const sliderDotsContainer = document.getElementById('sliderDots');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

// Создаём точки навигации под количество слайдов
const dots = slides.map((_, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'slider-dot';
  dot.setAttribute('aria-label', `Слайд ${index + 1}`);
  dot.addEventListener('click', () => {
    slideIndex = index;
    updateSlider();
  });
  sliderDotsContainer.appendChild(dot);
  return dot;
});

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
  slider.style.transform = `translateX(-${slideIndex * 100}%)`;
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === slideIndex);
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
    speakerRu: 'Чиаки Нанами',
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

// --- Переключение официальных трейлеров ---
const trailersData = {
  intro: {
    id: 'kaYwJ6wq5cs',
    badge: 'Spike Chunsoft • Анонс даты',
    title: 'Danganronpa 2x2 — Introduction Trailer',
    caption: 'Официальный трейлер анонса даты релиза (14 января 2027) и двух сюжетных режимов — Original и Slayhem Mode.'
  },
  system: {
    id: 'ReJkYcgSneE',
    badge: 'Spike Chunsoft • Геймплей и суд',
    title: 'Danganronpa 2x2 — System Trailer',
    caption: 'Обзор игровых механик, интерфейса расследований и обновлённых элементов Классного суда, по которым составляется глоссарий HUD.'
  },
  teaser: {
    id: 'M8LGot_GCEE',
    badge: 'Spike Chunsoft • Первый тизер',
    title: 'Danganronpa 2x2 — Teaser Trailer',
    caption: 'Первый тизер-анонс переиздания с демонстрацией обновлённого визуального стиля острова Бармаглот.'
  }
};

const trailerTabButtons = document.querySelectorAll('.trailer-tab-btn');
const trailerFrame = document.getElementById('trailerFrame');
const trailerCaption = document.getElementById('trailerCaption');
const trailerDirectLink = document.getElementById('trailerDirectLink');
const trailerMetaBadge = document.getElementById('trailerMetaBadge');
const localFileNotice = document.getElementById('localFileNotice');

if (window.location.protocol === 'file:' && localFileNotice) {
  localFileNotice.style.display = 'block';
}

trailerTabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selected = trailersData[btn.dataset.trailer];
    if (!selected) return;

    trailerTabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    if (trailerFrame) {
      trailerFrame.src = `https://www.youtube.com/embed/${selected.id}`;
      trailerFrame.title = selected.title;
    }
    if (trailerCaption) {
      trailerCaption.textContent = selected.caption;
    }
    if (trailerDirectLink) {
      trailerDirectLink.href = `https://www.youtube.com/watch?v=${selected.id}`;
    }
    if (trailerMetaBadge) {
      trailerMetaBadge.textContent = selected.badge;
    }
  });
});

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

// --- 5. Вкладки и живой поиск по глоссарию ---
const glossaryTabs = document.querySelectorAll('.glossary-tab-btn');
const glossarySearch = document.getElementById('glossarySearch');
const glossaryCount = document.getElementById('glossaryCount');
const glossaryRows = Array.from(document.querySelectorAll('#glossaryTable tbody tr')).filter(
  (row) => row.id !== 'noResultsRow'
);
const noResultsRow = document.getElementById('noResultsRow');
let activeGlossaryTab = 'terms';

function updateGlossaryView() {
  const query = glossarySearch.value.trim().toLowerCase();
  const groupRows = glossaryRows.filter((row) => row.dataset.group === activeGlossaryTab);
  let visibleCount = 0;

  glossaryRows.forEach((row) => {
    const inActiveTab = row.dataset.group === activeGlossaryTab;
    const matchesQuery = row.textContent.toLowerCase().includes(query);
    const shouldShow = inActiveTab && matchesQuery;
    row.style.display = shouldShow ? '' : 'none';
    if (shouldShow) visibleCount += 1;
  });

  glossaryCount.textContent = `Показано: ${visibleCount} из ${groupRows.length}`;
  noResultsRow.style.display = visibleCount === 0 ? '' : 'none';
}

glossaryTabs.forEach((tabBtn) => {
  tabBtn.addEventListener('click', () => {
    glossaryTabs.forEach((btn) => btn.classList.remove('active'));
    tabBtn.classList.add('active');
    activeGlossaryTab = tabBtn.dataset.glossaryTab;

    glossarySearch.placeholder =
      activeGlossaryTab === 'terms'
        ? 'Поиск по терминам (например: суд, пуля, монокума)...'
        : 'Поиск по имени или таланту (например: Хигаши, Геймерша, Везунчик)...';

    updateGlossaryView();
  });
});

glossarySearch.addEventListener('input', updateGlossaryView);
updateGlossaryView();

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

// --- 7. Переключение темы и 3 вариантов фона ---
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

const bgToggle = document.getElementById('bgToggle');
const bgModes = [
  { id: 'pattern', label: 'Фон: Паттерн' },
  { id: 'art', label: 'Фон: Арт острова' },
  { id: 'solid', label: 'Фон: Однотонный' }
];
const savedBg = localStorage.getItem('site-bg') || 'pattern';
applyBackground(savedBg);

bgToggle.addEventListener('click', () => {
  const currentBg = document.body.getAttribute('data-bg') || 'pattern';
  const currentIndex = bgModes.findIndex((mode) => mode.id === currentBg);
  const nextMode = bgModes[(currentIndex + 1) % bgModes.length];
  applyBackground(nextMode.id);
  localStorage.setItem('site-bg', nextMode.id);
});

function applyBackground(bgId) {
  const mode = bgModes.find((m) => m.id === bgId) || bgModes[0];
  document.body.setAttribute('data-bg', mode.id);
  if (bgToggle) {
    bgToggle.textContent = mode.label;
  }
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
