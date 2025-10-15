// Захватываем фон для слайдера
let sliderBg = document.getElementById("slider-bg");

// Тута находятся наши картинки
let images = [
    "img/subnautica.jpeg",
    "img/Cyberpunk2077.jpeg",
    "img/ANANTA.jpeg",
    // Должен быть  и майн но его не будет 9 он есть  в папке но  качество ужасное )
];

let index = 0;

function changeBackground() {
    sliderBg.style.backgroundImage = `url(${images[index]})`;
    index++;

    if (index >= images.length) {
        index = 0;
    }
}

// ето у нас..... аэээээ.... Ну вроде как стартовая функция
changeBackground(); // сам не понел 
setInterval(changeBackground, 5000); // тута меняем картиночку ( кд 5 сек )
