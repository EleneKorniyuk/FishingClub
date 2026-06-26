// main.js - redirection

function scrollToMap() {
    const mapElement = document.getElementById('map');
    mapElement.scrollIntoView({ behavior: 'smooth' });
};

function scrollToContact() {
    const contactElement = document.getElementById('contact');
    contactElement.scrollIntoView({ behavior: 'smooth' });
};

function scrollToServices() {
    const contactElement = document.getElementById('services');
    const offset = 100; // значение остановки скрола на необходимой высоте (в пикселях)
    
    const elementPosition = contactElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
};

function scrollToActivities() {
    const contactElement = document.getElementById('activities');
    const offset = 100; // значение остановки скрола на необходимой высоте (в пикселях)
    
    const elementPosition = contactElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
};


// класс для навигации при скролле
window.addEventListener('scroll', () => {
  document.body.classList.toggle('scrolled', window.scrollY > 10);
});


// для работы мобильного меню
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    // Переключение меню
    mobileMenuBtn.addEventListener('click', function() {
        const isOpen = nav.classList.contains('active');
        
        if (isOpen) {
            // Закрываем меню
            nav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            // Открываем меню
            nav.classList.add('active');
            mobileMenuBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
    
    // Закрытие по клику на ссылку
    const navButtons = nav.querySelectorAll('button');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            nav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
});



