// Слайдер
let currentIndex = 0;
const slides = document.querySelectorAll('.slides img');

const popup = document.getElementById('popup')
const popupText = document.getElementById('popup-message')

window.changeSlide = function(direction) {
    if (!slides.length) return;
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + direction + slides.length) % slides.length;
    slides[currentIndex].classList.add('active');
};

// Cмена слайдов каждые 5 секунд
let slideInterval = setInterval(() => {
    if (slides.length) changeSlide(1);
}, 5000);

// Json
async function loadProducts() {
    try {
        const response = await fetch('products.json');
        if (!response.ok) throw new Error('Ошибка загрузки JSON');
        const productsData = await response.json();
        renderCatalog(productsData);
    } catch (error) {
        console.error('Ошибка:', error);
    }
}

// Функция каталога
function renderCatalog(productsData) {
    const container = document.getElementById('products-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (const [productName, details] of Object.entries(productsData)) {
        const price = details.price;
        const dateObj = details.date;
        const imgSrc = details.image;
        const formattedDate = `${dateObj.day}.${dateObj.month}.${dateObj.year}`;
        
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = productName;
        img.className = 'product-image';
        img.onerror = function() {
            this.src = 'https://via.placeholder.com/300x200?text=Фото+не+доступно';
        };
        
        const infoDiv = document.createElement('div');
        infoDiv.className = 'product-info';
        
        const title = document.createElement('h3');
        title.className = 'product-title';
        title.innerText = productName;
        
        const priceSpan = document.createElement('div');
        priceSpan.className = 'product-price';
        priceSpan.innerHTML = `${price} <span>€</span>`;
        
        const dateSpan = document.createElement('div');
        dateSpan.className = 'product-date';
        dateSpan.innerText = ` Поступление: ${formattedDate}`;
        
        const buyButton = document.createElement('button');
        buyButton.innerText = 'Заказать сейчас';
        buyButton.className = 'buy-btn';
        buyButton.addEventListener('click', (e) => {
            e.stopPropagation();
            showMessage(` Товар "${productName}" добавлен в корзину!\n Цена: ${price} €\n Оформите заказ в форме регистрации ниже.`);
            document.getElementById('div5')?.scrollIntoView({ behavior: 'smooth' });
        });
        
        infoDiv.appendChild(title);
        infoDiv.appendChild(priceSpan);
        infoDiv.appendChild(dateSpan);
        infoDiv.appendChild(buyButton);
        
        card.appendChild(img);
        card.appendChild(infoDiv);
        container.appendChild(card);
    }
}

// Регистрация
function initForm() {
    const submitBtn = document.getElementById('butOt');
    if (!submitBtn) return;
    
    submitBtn.onclick = function() {
        const nameInput = document.getElementById('nameId');
        const phoneInput = document.getElementById('phoneId');
        
        const valName = nameInput ? nameInput.value.trim() : '';
        const valPhone = phoneInput ? phoneInput.value.trim() : '';
        
        if (!valName && !valPhone) {
            showMessage("❌ Пожалуйста, заполните все поля!");
            return;
        }
        if (!valName) {
            showMessage("❌ Пожалуйста, введите ваше имя!");
            nameInput.focus();
            return;
        }
        if (!valPhone) {
            showMessage("❌ Пожалуйста, введите номер телефона!");
            phoneInput.focus();
            return;
        }
        
        if (valName.length < 2) {
            showMessage("❌ Имя должно содержать не менее 2-х символов!");
            nameInput.focus();
            return;
        }
        
        if (!valPhone.startsWith('+')) {
            showMessage("❌ Номер телефона должен начинаться с '+'!");
            phoneInput.focus();
            return;
        }
        
        if (valPhone.length < 7) {
            showMessage("❌ Пожалуйста, введите полный номер телефона (минимум 7 символов после +)");
            phoneInput.focus();
            return;
        }
        
        showMessage(` 👍 Спасибо, ${valName}!\n Ваш номер ${valPhone} принят.\n Менеджер свяжется с вами в ближайшее время для подтверждения заказа.`);
        console.log("Данные клиента:", { name: valName, phone: valPhone });
        
        nameInput.value = '';
        phoneInput.value = '';
    };
}

// Кнопка вверх
function initGoToTop() {
    const topBtn = document.getElementById('goToTopBtn');
    if (topBtn) {
        topBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Таймер
let timerInterval;

const timeEnd = new Date();
timeEnd.setDate(timeEnd.getDate() + 2);
timeEnd.setHours(23, 59, 59, 999);

function updateTimer() {
    const now = new Date();
    const diff = timeEnd - now;
    
    if (diff <= 0) {
        clearInterval(timerInterval);
        const timerDiv = document.getElementById('timer');
        if (timerDiv) timerDiv.innerHTML = "⏰ Акция завершена!";
        return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    
    const daysSpan = document.getElementById('days');
    const hoursSpan = document.getElementById('hours');
    const minutesSpan = document.getElementById('minutes');
    const secondsSpan = document.getElementById('seconds');
    
    if (daysSpan) daysSpan.innerText = days;
    if (hoursSpan) hoursSpan.innerText = hours < 10 ? '0' + hours : hours;
    if (minutesSpan) minutesSpan.innerText = minutes < 10 ? '0' + minutes : minutes;
    if (secondsSpan) secondsSpan.innerText = seconds < 10 ? '0' + seconds : seconds;
}

// Старт
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    initForm();
    initGoToTop();
    
    // Запуск таймера
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
});

function showMessage(text) {
    popup.style.display = 'flex'
    popupText.innerText = text
    popup.onclick = () => popup.style.display = 'none'
}