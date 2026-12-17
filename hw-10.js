// ИГРА 6: ГЕНЕРАТОР СЛУЧАЙНЫХ ЦВЕТОВ 

const colorButtons = document.querySelectorAll('.color-start-btn');
const colorModal = document.getElementById('color-modal');
const colorModalContent = document.querySelector('.color-modal-content');
const colorGenerateBtn = document.querySelector('.color-generate-btn');
const colorHexLabel = document.querySelector('.color-hex');
const colorCloseBtn = document.querySelector('.color-close-btn');

// Открытие модального окна по кнопке «Играть!»
colorButtons.forEach(btn => {
    btn.addEventListener('click', (event) => {
        event.preventDefault();
        openColorModal();
    });
});

// Кнопка генерации цвета внутри окна
colorGenerateBtn.addEventListener('click', () => {
    changeRandomColor();
});

// Закрытие 
colorCloseBtn.addEventListener('click', closeColorModal);

// Закрытие по клику на затемнённую подложку
colorModal.addEventListener('click', (event) => {
    if (event.target === colorModal || event.target.classList.contains('quiz-modal-overlay')) {
        closeColorModal();
    }
});

function openColorModal() {
    // Сбрасываем окно к исходному виду при каждом открытии
    colorModalContent.style.backgroundColor = '';
    colorModalContent.style.color = '';
    colorModalContent.classList.remove('color-dark-bg');
    colorHexLabel.textContent = 'Текущий цвет: —';
    colorModal.classList.remove('hidden');
}

function closeColorModal() {
    colorModal.classList.add('hidden');
}

function changeRandomColor() {
    // Случайный цвет в формате HEX: #000000 – #FFFFFF
    const randomColor = '#' +
        Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, '0')
            .toUpperCase();

    // Меняем фон ТОЛЬКО модального окна
    colorModalContent.style.backgroundColor = randomColor;
    colorHexLabel.textContent = `Текущий цвет: ${randomColor}`;

    // Меняем цвет текста в окне, чтобы он оставался читаемым
    const brightness = getBrightness(randomColor);
    if (brightness <= 128) {
        colorModalContent.style.color = '#FFFFFF';
        colorModalContent.classList.add('color-dark-bg');
    } else {
        colorModalContent.style.color = '#202027';
        colorModalContent.classList.remove('color-dark-bg');
    }
}

// Оценка яркости цвета (формула относительной яркости W3C)
function getBrightness(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b;
}