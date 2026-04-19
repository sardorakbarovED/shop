document.addEventListener('DOMContentLoaded', function () {
    const hamMenu = document.querySelector('.ham__menu');
    const headerNavList = document.querySelector('.header__nav__list');

    if (hamMenu) {
        hamMenu.addEventListener('click', function () {
            hamMenu.classList.toggle('active');
            headerNavList.classList.toggle('active');
        });

        const navLinks = headerNavList.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                hamMenu.classList.remove('active');
                headerNavList.classList.remove('active');
            });
        });

        document.addEventListener('click', function (event) {
            const isClickInsideMenu = headerNavList.contains(event.target);
            const isClickOnHamburger = hamMenu.contains(event.target);

            if (!isClickInsideMenu && !isClickOnHamburger && hamMenu.classList.contains('active')) {
                hamMenu.classList.remove('active');
                headerNavList.classList.remove('active');
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const allSections = document.querySelectorAll('main section');
    allSections.forEach(section => {
        section.dataset.aos = 'fade-up';
        section.dataset.aosDuration = '1000';
    });

    if (window.AOS) {
        AOS.init({
            once: true,
            duration: 1000,
            offset: 120,
            easing: 'ease-in-out',
            mirror: false
        });
    }

    const swipeDots = Array.from(document.querySelectorAll('.product__content__swipe i.fa-circle'));
    const leftBtn = document.querySelector('.product__content__swipe .left-btn');
    const rightBtn = document.querySelector('.product__content__swipe .right-btn');
    let currentDot = 0;

    function updateSwipeDots() {
        swipeDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentDot);
        });
    }

    if (swipeDots.length) {
        updateSwipeDots();
    }

    if (leftBtn) {
        leftBtn.addEventListener('click', function () {
            if (!swipeDots.length) return;
            currentDot = currentDot > 0 ? currentDot - 1 : swipeDots.length - 1;
            updateSwipeDots();
        });
    }

    if (rightBtn) {
        rightBtn.addEventListener('click', function () {
            if (!swipeDots.length) return;
            currentDot = currentDot < swipeDots.length - 1 ? currentDot + 1 : 0;
            updateSwipeDots();
        });
    }
});
