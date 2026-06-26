// fishingGame.js

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const messageElement = document.getElementById('message');
const soundButton = document.getElementById('soundButton');
const bgMusic = document.getElementById('bgMusic');
const catchSound = document.getElementById('catchSound');
const catSound = document.getElementById('catSound');
const volumeControl = document.getElementById('volumeControl');
const volumeSlider = document.getElementById('volumeSlider');
const winSound = document.getElementById('winSound');
const URLMainPage = '../pages/main/main.html'

// Кнопка выхода из игры (внутри игры)
document.getElementById('exitGameButton').addEventListener('click', function() {
    if(confirm("Вы точно хотите выйти из игры?")) {
        showMessage("Спасибо за игру! Возвращайтесь ещё!");

        // Через 3 секунды перенаправляем на основной сайт
        setTimeout(() => {
            window.location.href = URLMainPage;
        }, 3000);
    }
});

// Устанавливаем размер холста
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Игровые переменные
let score = 0;
let gameState = 'playing'; // 'playing', 'win', 'lose'
let fishCaught = false;
let bucketFull = false;
let catApproaching = false;
let soundEnabled = true;
let volumeLevel = 0.5; // Начальный уровень громкости

// Позиции объектов
const fish = {
    x: Math.random() * (canvas.width - 100),
    y: Math.random() * (canvas.height - 100),
    width: 100,
    height: 70,
    speed: 0.7, // значение определяет скорость рыбы
    dx: Math.random() > 0.5 ? 1 : -1,
    dy: Math.random() > 0.5 ? 1 : -1
};

const bucket = {
    x: canvas.width - 150,
    y: canvas.height - 140,
    width: 100,
    height: 80,
    fishInside: 0
};

const cat = {
    x: -200,
    y: canvas.height - 150,
    width: 150,
    height: 100,
    speed: 1,
    approaching: false
};

// Изображения
const fishImg = new Image();
fishImg.src = 'img_fishing_game/fish_1.png';

const bucketImg = new Image();
bucketImg.src = 'img_fishing_game/vedro.png';

const catImg = new Image();
catImg.src = 'img_fishing_game/cat.png';

let imagesLoaded = 0;
const totalImages = 3;

function checkAllImagesLoaded() {
    imagesLoaded++;
    if (imagesLoaded === totalImages) {
        // Показываем правила после загрузки всех изображений
        document.getElementById('rulesModal').style.display = 'flex';
    }
}

fishImg.onload = checkAllImagesLoaded;
bucketImg.onload = checkAllImagesLoaded;
catImg.onload = checkAllImagesLoaded;

// Обработчик клика
canvas.addEventListener('click', handleClick);
soundButton.addEventListener('click', toggleSound); // для звука

// обработчик громкости звука
volumeSlider.addEventListener('input', function() {
    volumeLevel = parseFloat(this.value);
    if (soundEnabled) {
        bgMusic.volume = volumeLevel;
        catchSound.volume = volumeLevel;
        catSound.volume = volumeLevel;
    }
});

function toggleSound() {
    soundEnabled = !soundEnabled;
    
    if (soundEnabled) {
        soundButton.textContent = '🔊';
        bgMusic.volume = volumeLevel;
        bgMusic.play().catch(e => console.log("Автовоспроизведение заблокировано")); // обрабатывает случай, когда автовоспроизведение заблокировано браузером
        volumeControl.style.display = 'flex'; // Показываем регулятор громкости
    } else {
        soundButton.textContent = '🔇';
        bgMusic.pause();
        volumeControl.style.display = 'none'; // Скрываем регулятор громкости
    }
}

function handleClick(e) {
    if (gameState !== 'playing') {
        resetGame();
        return;
    }

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Проверка клика по рыбке
    if (!fishCaught && isPointInFish(mouseX, mouseY)) {
        fishCaught = true;
        // добавляем звук
        if (soundEnabled) {
            catchSound.currentTime = 0;
            catchSound.volume = volumeLevel;
            catchSound.play();
        }
    }
    // Проверка клика по ведру с пойманной рыбкой
    else if (fishCaught && isPointInBucket(mouseX, mouseY)) {
        score++;
        scoreElement.textContent = `Рыбок: ${score}`;
        fishCaught = false;
        resetFish();

        // Увеличиваем скорость кота на 0.7 с каждой пойманной рыбкой
        cat.speed = 1 + (score * 0.7);
        
        // Проверка победы
        if (score >= 5) {
            gameState = 'win';
            endGame('Победа! Вы поймали 5 рыбок!');
        }
    }
}

function isPointInFish(x, y) {
    return x > fish.x && x < fish.x + fish.width &&
            y > fish.y && y < fish.y + fish.height;
}

function isPointInBucket(x, y) {
    return x > bucket.x && x < bucket.x + bucket.width &&
            y > bucket.y && y < bucket.y + bucket.height;
}

function resetFish() {
    fish.x = Math.random() * (canvas.width - fish.width);
    fish.y = Math.random() * (canvas.height - fish.height);
    fish.dx = Math.random() > 0.5 ? 1 : -1;
    fish.dy = Math.random() > 0.5 ? 1 : -1;
}

function resetGame() {
    score = 0;
    scoreElement.textContent = `Рыбок: ${score}`;
    gameState = 'playing';
    fishCaught = false;
    catApproaching = false;
    cat.approaching = false;
    cat.x = -200;
    resetFish();
    messageElement.style.display = 'none';
    volumeControl.style.display = soundEnabled ? 'block' : 'none';
    bgMusic.volume = volumeLevel;
    catchSound.volume = volumeLevel;
    catSound.volume = volumeLevel;

    if (soundEnabled) {
        bgMusic.currentTime = 0;
        bgMusic.play().catch(e => console.log("Автовоспроизведение заблокировано")); // обрабатывает случай, когда автовоспроизведение заблокировано браузером
    }
}

function endGame(message) {
    gameState = 'ended';

    // Воспроизводим звук победы, если это победа
    if (message.includes('Победа') && soundEnabled) {
        winSound.volume = volumeLevel;
        winSound.currentTime = 0; // Перематываем на начало
        winSound.play().catch(e => console.error("Win sound error:", e));
    }

    messageElement.innerHTML = `
        ${message}
        <div style="margin-top: 20px;">
            <button id="restartButton" style="margin-right: 10px;">Играть снова</button>
            <button id="exitButton">Выйти</button>
        </div>
    `;
    messageElement.style.display = 'block';
    
    // Добавляем обработчик для кнопки рестарта
    document.getElementById('restartButton').addEventListener('click', () => {
        resetGame();
    });

    // Обработчик для кнопки выхода
    document.getElementById('exitButton').addEventListener('click', () => {
        if(confirm("Вы точно хотите выйти из игры?")) {
            // Если пользователь подтвердил
            showMessage("Спасибо за игру! Возвращайтесь ещё!");
            
            // Через 4 секунды перенаправляем на основной сайт
            setTimeout(() => {
                window.location.href = URLMainPage;
            }, 4000);
        }
    });
}

function showMessage(text) {
    messageElement.innerHTML = text; // Без добавления кнопки
    messageElement.style.display = 'block';
}

function update() {
    if (gameState !== 'playing') return;

    // Движение рыбки, если она не поймана
    if (!fishCaught) {
        fish.x += fish.dx * fish.speed;
        fish.y += fish.dy * fish.speed;

        // Отражение от стен
        if (fish.x <= 0 || fish.x + fish.width >= canvas.width) {
            fish.dx *= -1;
        }
        if (fish.y <= 0 || fish.y + fish.height >= canvas.height) {
            fish.dy *= -1;
        }
    }

    // ЛОГИКА: Кот решает подкрасться случайно, независимо от ведра
    if (!cat.approaching && Math.random() < 0.01) {  // ~ 1% шанс каждый кадр
        cat.approaching = true;
        cat.x = -200;  // Начинает движение с левого края
    }

    // Движение кота, если он подкрадывается
    if (cat.approaching) {
        cat.x += cat.speed;
        
        // Проверка, достиг ли кот ведра
        if (cat.x + cat.width > bucket.x) {
            // Кот крадёт рыбу с вероятностью 80%
            if (Math.random() < 0.8 && score > 0) {
                score--;
                scoreElement.textContent = `Рыбок: ${score}`;
                showMessage('Кот украл рыбку!');
                // звук кот украл рыбку
                if (soundEnabled) {
                    catSound.currentTime = 0;
                    catSound.volume = volumeLevel;
                    catSound.play();
                }
                setTimeout(() => {
                    messageElement.style.display = 'none';
                }, 1000);
            }
            cat.approaching = false;
        }
        
        // Если кот прошёл ведро, убираем его
        if (cat.x > canvas.width) {
            cat.approaching = false;
            cat.x = -200;
        }
    } else if (catApproaching) {
        // Случайное время перед появлением кота
        if (Math.random() < 0.09) {
            cat.approaching = true;
        }
    }
}

function draw() {
    // Очистка холста
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Рисуем дно
    ctx.fillStyle = '#9ab75d';
    ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
    
    // Рисуем ведро
    ctx.drawImage(bucketImg, bucket.x, bucket.y, bucket.width, bucket.height);
    
    // Рисуем рыбку (если не поймана или не в ведре)
    if (!fishCaught) {
        ctx.drawImage(fishImg, fish.x, fish.y, fish.width, fish.height);
    } else {
        // Рисуем рыбку у курсора
        ctx.drawImage(fishImg, fish.x, fish.y, fish.width, fish.height);
    }
    
    // Рисуем кота, если он подкрадывается
    if (cat.approaching) {
        ctx.drawImage(catImg, cat.x, cat.y, cat.width, cat.height);
    }
    
    // Рисуем количество рыбок в ведре
    ctx.fillStyle = 'white';
    ctx.font = 'bold 25px Arial';  // Используем 'bold' вместо 600 для лучшей совместимости
    ctx.textAlign = 'center';      // Выравнивание по горизонтали
    ctx.textBaseline = 'middle';   // Выравнивание по вертикали
    ctx.fillText(score.toString(), 
        bucket.x + bucket.width/2, // X без смещения (выравнивание через textAlign)
        bucket.y + bucket.height/2 + 5 // Y без смещения (выравнивание через textBaseline)
    );
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Обработчик изменения размера окна
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    bucket.x = canvas.width - 150;
    bucket.y = canvas.height - 150;
    cat.y = canvas.height - 150;
});

// Обработчик кнопки начала игры
document.getElementById('startGameBtn').addEventListener('click', function() {
    document.getElementById('rulesModal').style.display = 'none';
    
    // Запускаем игру
    if (soundEnabled) {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(e => console.log("Автовоспроизведение заблокировано")); // обрабатывает случай, когда автовоспроизведение заблокировано браузером
    }
    gameLoop();
});

// Обработчик кнопки выхода в модальном окне
document.getElementById('exitGameBtn').addEventListener('click', function() {
    if(confirm("Вы точно хотите выйти из игры?")) {
        // Показываем сообщение
        document.querySelector('.rules-modal-content').innerHTML = `
            <h2>Спасибо за интерес к игре!</h2>
            <p>Возвращайтесь ещё!</p>
        `;
        
        // Перенаправляем на основной сайт через 2 секунды
        setTimeout(() => {
            window.location.href = URLMainPage;
        }, 2000);
    }
});