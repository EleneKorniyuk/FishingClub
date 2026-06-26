// preloader.js

var pusk = true;
var number = 11;
var nomer = 0;
var k;
var cImg;
var backgroundPosition = 0;
var animationSpeed = 40; // меньше = быстрее
var runnerWidth = 253; // Ширина изображения человечка

// Функция для получения текущего масштаба бегуна
function getRunnerScale() {
    if (window.innerWidth <= 320) return 1.2;
    if (window.innerWidth <= 480) return 1.8;
    if (window.innerWidth <= 768) return 2.5;
    return 3.8;
}

// Функция для получения адаптивной скорости анимации
function getAdaptiveSpeed() {
    if (window.innerWidth <= 320) return 30;
    if (window.innerWidth <= 480) return 35;
    if (window.innerWidth <= 768) return 38;
    return 40;
}

// Функция для получения адаптивного шага движения
function getAdaptiveStep() {
    if (window.innerWidth <= 320) return 30;
    if (window.innerWidth <= 480) return 40;
    if (window.innerWidth <= 768) return 45;
    return 50;
}

// Функция для получения адаптивного шага фона
function getBackgroundStep() {
    if (window.innerWidth <= 320) return 20;
    if (window.innerWidth <= 480) return 25;
    if (window.innerWidth <= 768) return 28;
    return 32;
}

// Загрузка изображений для анимации
window.onload = function() {
    cImg = new Array(number);
    for (var i = 0; i < number; i++) {
        cImg[i] = new Image();
        cImg[i].src = './preloader/img_preloader/run-slide-' + (i + 1) + '.png';
    }

    // Устанавливаем начальную позицию за левым краем экрана
    var runner = document.getElementById('runner');
    runner.style.left = '-' + runnerWidth + 'px';
    
    // Запуск анимации
    animate();
    
    // Автоматический редирект через 10 секунд
    setTimeout(function() {
        window.location.href = './pages/main/main.html';
    }, 10000);
};

function animate() {    
    var runner = document.getElementById('runner');
    var scale = getRunnerScale();
    var scaledWidth = runnerWidth * scale;
    var currentLeft = parseInt(runner.style.left) || -scaledWidth;
    
    // Обновляем позицию фона с адаптивным шагом
    backgroundPosition -= getBackgroundStep();
    document.body.style.backgroundPosition = backgroundPosition + 'px 0';
    
    // Двигаем человечка с адаптивным шагом
    currentLeft += getAdaptiveStep();
    runner.style.left = currentLeft + 'px';

    // Если человечек полностью вышел за правый край
    if (currentLeft > window.innerWidth) {
        // Возвращаем его в начальную позицию за левый край
        runner.style.left = '-' + scaledWidth + 'px';
    }
    
    // Меняем кадр анимации
    runner.src = cImg[nomer].src;
    nomer = (nomer + 1) % number;
    
    // Продолжаем анимацию с адаптивной скоростью
    if (pusk) {
        k = setTimeout(animate, getAdaptiveSpeed());
    }
}

// Обработчик изменения размера окна
window.addEventListener('resize', function() {
    var runner = document.getElementById('runner');
    var scale = getRunnerScale();
    var scaledWidth = runnerWidth * scale;
    
    // Обновляем масштаб и позицию при изменении размера окна
    runner.style.transform = 'scale(' + scale + ')';
    runner.style.transformOrigin = 'bottom left';
    
    // Корректируем позицию если бегун за пределами экрана
    var currentLeft = parseInt(runner.style.left);
    if (currentLeft > window.innerWidth) {
        runner.style.left = '-' + scaledWidth + 'px';
    }
});