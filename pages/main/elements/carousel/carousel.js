document.addEventListener("DOMContentLoaded", function () {
  const photos = document.querySelectorAll(".photos img");
  const photosContainer = document.querySelector(".photos");
  const leftArrow = document.querySelector(".left-arrow");
  const rightArrow = document.querySelector(".right-arrow");
  const indicatorsContainer = document.querySelector(".carousel-indicators");

  let currentIndex = 1;
  const visibleCount = 3;
  let autoScrollInterval = null;
  const autoScrollDelay = 3000;
  let isMobile = window.innerWidth <= 450;

  // Определяем количество видимых фото
  function getVisibleCount() {
    return isMobile ? 1 : 3;
  }

  // Создаем индикаторы
  function createIndicators() {
    indicatorsContainer.innerHTML = "";

    // Определяем количество индикаторов (одинаково для мобильной и десктопной версии)
    let indicatorsCount;
    if (photos.length <= 4) {
      indicatorsCount = photos.length;
    } else {
      indicatorsCount = 5;
    }

    for (let i = 0; i < indicatorsCount; i++) {
      const indicator = document.createElement("div");
      indicator.className = "carousel-indicator";
      indicator.tabIndex = -1;

      let photoIndex;
      if (photos.length <= 4) {
        photoIndex = i;
      } else {
        photoIndex = (currentIndex - 2 + i + photos.length) % photos.length;
      }

      indicator.setAttribute("data-index", photoIndex);

      // Активный индикатор
      if (photos.length <= 4) {
        indicator.classList.toggle("active", i === currentIndex);
      } else {
        indicator.classList.toggle("active", i === 2);
      }

      indicator.addEventListener("click", () => {
        if (photos.length <= 4) {
          goToPhoto(i);
        } else {
          const targetIndex =
            (currentIndex - 2 + i + photos.length) % photos.length;
          goToPhoto(targetIndex);
        }
      });

      indicatorsContainer.appendChild(indicator);
    }
  }

  // Обновляем отображение
  function updateCarousel() {
    photos.forEach((img) => {
      img.classList.remove("center");
      img.style.opacity = "0";
      img.style.display = "none";
    });

    const visible = getVisibleCount();
    const offset = Math.floor(visible / 2);

    // Показываем текущую группу фото
    for (let i = -offset; i <= offset; i++) {
      const index = (currentIndex + i + photos.length) % photos.length;
      if (index >= 0 && index < photos.length) {
        photos[index].style.display = "block";
        photos[index].style.opacity = "1";

        // Центральное фото
        if (i === 0) {
          photos[index].classList.add("center");
        }
      }
    }

    updateIndicators();
    updateArrows();
  }

  // Переход к конкретному фото
  function goToPhoto(index) {
    currentIndex = index;
    updateCarousel();
    resetAutoScroll();
  }

  // Перелистывание
  function moveCarousel(step) {
    currentIndex = (currentIndex + step + photos.length) % photos.length;
    updateCarousel();
    resetAutoScroll();
  }

  // Обновление индикаторов
  function updateIndicators() {
    const indicators = document.querySelectorAll(".carousel-indicator");

    if (photos.length <= 4) {
      // Для 1-4 фото: активен соответствующий индикатор
      indicators.forEach((indicator, i) => {
        indicator.classList.toggle("active", i === currentIndex);
      });
    } else {
      // Для 5+ фото пересоздаем индикаторы с новыми индексами
      indicatorsContainer.innerHTML = "";
      for (let i = 0; i < 5; i++) {
        const indicator = document.createElement("div");
        indicator.className = "carousel-indicator";
        indicator.tabIndex = -1;

        const photoIndex =
          (currentIndex - 2 + i + photos.length) % photos.length;
        indicator.setAttribute("data-index", photoIndex);

        if (i === 2) {
          indicator.classList.add("active");
        }

        indicator.addEventListener("click", () => {
          const targetIndex =
            (currentIndex - 2 + i + photos.length) % photos.length;
          goToPhoto(targetIndex);
        });

        indicatorsContainer.appendChild(indicator);
      }
    }
  }

  // Обновление стрелок
  function updateArrows() {
    leftArrow.disabled = false;
    rightArrow.disabled = false;
  }

  // Запуск автоматической прокрутки
  function startAutoScroll() {
    if (autoScrollInterval) {
      clearInterval(autoScrollInterval);
    }
    autoScrollInterval = setInterval(() => {
      moveCarousel(1);
    }, autoScrollDelay);
  }

  // Остановка автоматической прокрутки
  function stopAutoScroll() {
    if (autoScrollInterval) {
      clearInterval(autoScrollInterval);
      autoScrollInterval = null;
    }
  }

  // Сброс и перезапуск автоматической прокрутки
  function resetAutoScroll() {
    stopAutoScroll();
    startAutoScroll();
  }

  // Обработчик клика по изображению
  function setupImageClickHandlers() {
    photos.forEach((img, index) => {
      img.addEventListener("click", () => {
        goToPhoto(index);
      });
      img.style.cursor = "pointer";
    });
  }

  // Обработчик изменения размера окна
  function handleResize() {
    const wasMobile = isMobile;
    isMobile = window.innerWidth <= 450;

    if (wasMobile !== isMobile) {
      // Переинициализируем карусель при изменении типа устройства
      updateCarousel();
    }
  }

  // Инициализация
  function initCarousel() {
    createIndicators();
    setupImageClickHandlers();
    updateCarousel();
    startAutoScroll();

    // Обработчики событий для стрелок
    leftArrow.addEventListener("click", () => moveCarousel(-1));
    rightArrow.addEventListener("click", () => moveCarousel(1));

    // Останавливаем автопрокрутку при наведении
    photosContainer.addEventListener("mouseenter", stopAutoScroll);
    photosContainer.addEventListener("mouseleave", startAutoScroll);

    leftArrow.addEventListener("mouseenter", stopAutoScroll);
    rightArrow.addEventListener("mouseenter", stopAutoScroll);
    leftArrow.addEventListener("mouseleave", startAutoScroll);
    rightArrow.addEventListener("mouseleave", startAutoScroll);

    indicatorsContainer.addEventListener("mouseenter", stopAutoScroll);
    indicatorsContainer.addEventListener("mouseleave", startAutoScroll);

    // Слушаем изменение размера окна
    window.addEventListener("resize", handleResize);
  }

  // Запускаем карусель
  initCarousel();

  window.moveCarousel = moveCarousel;
  window.addEventListener("beforeunload", stopAutoScroll);
});
