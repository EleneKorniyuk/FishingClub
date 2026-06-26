// fishingGameModal.js

// Функция для показа модального окна рыбалки
function showFishingGameModal() {
  const modal = document.getElementById('fishingGameModal');
  if (!modal) {
    console.error('Modal element not found');
    return;
  }
  modal.style.display = 'flex';

  // Обработчики для кнопок
  document.querySelector('#fishingGameModal .fishingGameModal-buttons .play-btn').onclick = function() {
    window.location.href = '../../game/fishingGame.html'; // Перенаправление на игру
  };
  
  document.querySelector('#fishingGameModal .fishingGameModal-buttons .cancel-btn').onclick = function() {
    modal.style.display = 'none';
  };
  
  // Закрытие по клику на крестик
  document.querySelector('#fishingGameModal .fishingGameModal-content .close-btn').onclick = function() {
    modal.style.display = 'none';
  };
  
  // Закрытие по клику вне окна
  window.onclick = function(event) {
    if (event.target == modal) {
      modal.style.display = 'none';
    }
  };
}