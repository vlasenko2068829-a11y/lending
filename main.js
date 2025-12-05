const slider = document.querySelector('.css-slider input[type="range"]');
const before = document.querySelector('.css-slider .before');
const line = document.querySelector('.css-slider .slider-line');

slider.addEventListener('input', function () {
    const value = this.value + '%';
    before.style.width = value;
    line.style.left = value;
});


const burger = document.querySelector('.burger');
const headerMenu = document.querySelector('.header__nav');
burger.addEventListener('click', function () {
    burger.classList.toggle('active');
    headerMenu.classList.toggle('active');
});
