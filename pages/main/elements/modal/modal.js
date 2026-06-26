// modal.js
document.addEventListener("DOMContentLoaded", function () {

  // Получаем элементы DOM
  const openBtns = document.querySelectorAll(".booking_button .reserve");
  const modal = document.getElementById("feedbackModal");
  const closeBtn = document.querySelector(".close-btn");
  const form = document.getElementById("feedbackForm");
  const clearFormBtn = document.getElementById("clearFormBtn");
  const submitBtn = document.getElementById("submitBtn");
  const successMessage = document.getElementById("successMessage");
  const resetFormBtn = document.getElementById("resetFormBtn");
  const submittedData = document.getElementById("submittedData");

  // Обработчик кнопки очистки формы
  clearFormBtn.addEventListener("click", function () {
    if (confirm("Вы уверены, что хотите очистить все поля формы?")) {
      form.reset();
      document.querySelectorAll(".error-message").forEach((el) => {
        el.textContent = "";
      });

      submitBtn.disabled = true;
      
      if (form.style.display === "none") {
        form.style.display = "flex";
        successMessage.style.display = "none";
      }
    }
  });

  // Регулярные выражения для валидации
  const nameRegex = /^[a-zA-Zа-яА-ЯёЁ\s]{2,30}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,7}$/;
  const phoneRegex = /^\+?\d{1,3}?[- .]?\(?\d{2,3}\)?[- .]?\d{3}[- .]?\d{2}[- .]?\d{2}$/;

  // Открытие модального окна
  openBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      modal.style.display = "block";
      document.body.style.overflow = "hidden";  // Блокировка прокрутки

      // Для мобильных устройств
      if (window.innerWidth <= 768) {
        document.body.style.position = "fixed";
      }
    });
  });

  // Закрытие модального окна
  function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";  // Восстановление прокрутки

    // Для мобильных устройств
    if (window.innerWidth <= 768) {
      document.body.style.position = "";
    }
  }

  closeBtn.addEventListener("click", closeModal);

  // Закрытие при клике вне формы
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Обработчик изменения размера окна
  window.addEventListener("resize", function () {
    if (modal.style.display === "block") {
      if (window.innerWidth <= 768) {
        document.body.style.position = "fixed";
      } else {
        document.body.style.position = "";
      }
    }
  });

  // Валидация формы в реальном времени
  form.addEventListener("input", function () {
    validateForm();
  });

  // Функция валидации формы
  function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    const isNameValid = validateField(
      "name",
      name,
      nameRegex,
      "Минимум 2 символа, максимум 30, только буквы и пробелы"
    );
    const isEmailValid = validateField(
      "email",
      email,
      emailRegex,
      "Введите корректный email (например, user@example.com)"
    );
    const isPhoneValid = validateField(
      "phone",
      phone,
      phoneRegex,
      "Введите корректный номер телефона (например, +375 25 456-78-90)"
    );
    const isMessageValid = validateMessage();

    submitBtn.disabled = !(
      isNameValid &&
      isEmailValid &&
      isPhoneValid &&
      isMessageValid
    );
  }

  // Валидация текстового поля
  function validateField(fieldId, value, regex, errorMessage) {
    const errorElement = document.getElementById(`${fieldId}-error`);

    if (!value.trim()) {
      errorElement.textContent = "Поле обязательно для заполнения";
      return false;
    }

    if (!regex.test(value)) {
      errorElement.textContent = errorMessage;
      return false;
    }

    errorElement.textContent = "";
    return true;
  }

  // Валидация сообщения
  function validateMessage() {
    const message = document.getElementById("message").value;
    const errorElement = document.getElementById("message-error");

    if (!message.trim()) {
      errorElement.textContent = "Поле обязательно для заполнения";
      return false;
    }

    if (message.length < 10) {
      errorElement.textContent =
        "Сообщение должно содержать минимум 10 символов";
      return false;
    }

    if (message.length > 500) {
      errorElement.textContent =
        "Сообщение должно содержать максимум 500 символов";
      return false;
    }

    errorElement.textContent = "";
    return true;
  }

  // Обработка отправки формы
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    validateForm();

    if (!submitBtn.disabled) {
      form.style.display = "none";
      successMessage.style.display = "block";

      // Вывод отправленных данных
      const formData = new FormData(form);
      submittedData.innerHTML = `
        <p><strong>Имя:</strong> ${formData.get("name")}</p>
        <p><strong>Email:</strong> ${formData.get("email")}</p>
        <p><strong>Телефон:</strong> ${formData.get("phone")}</p>
        <p><strong>Сообщение:</strong> ${formData.get("message")}</p>
      `;
    }
  });

  // Обработка кнопки "Заполнить еще раз"
  resetFormBtn.addEventListener("click", function () {
    form.reset();
    form.style.display = "flex";
    successMessage.style.display = "none";

    document.querySelectorAll(".error-message").forEach((el) => {
      el.textContent = "";
    });

    submitBtn.disabled = true;
  });
});