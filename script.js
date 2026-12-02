// Массивы с фотографиями для галерей
const galleryCafe1 = [
    "images/cafe1-10.jpg", "images/cafe2-1.jpg", "images/cafe2-2.jpg", "images/cafe2-3.jpg",
    "images/cafe2-4.jpg", "images/cafe2-5.jpg", "images/cafe2-6.jpg",
    "images/cafe2-7.jpg", "images/cafe2-8.jpg", "images/cafe2-9.jpg"
];

const galleryCafe2 = [
    "images/cafe1-1.jpg", "images/cafe1-2.jpg", "images/cafe1-3.jpg",
    "images/cafe1-4.jpg", "images/cafe1-5.jpg", "images/cafe1-6.jpg",
];

let currentSlide = 0;
let galleryInterval = null;
const cafes = {
    about: {
        name: "О наших арт-пространствах",
        description: "Мы — два уникальных пространства, созданных для того, чтобы вы могли отдохнуть от городской суеты, насладиться крафтовыми напитками и погрузиться в атмосферу искусства. В «КофеБаре» вас ждут уютные кирпичные стены и капибары, а в «Капсуле времени» — своя неповторимая атмосфера.",
        address: "Наши двери открыты каждый день!",
        phone: "Свяжитесь с нами для бронирования",
        menu: [],
        image: ""
    },
        cafe1: {
        name: "КофеБара",
        description: "Крафт кофейня. Арт пространство. Уютное место с кирпичными стенами и капибарами, где каждый найдет свой идеальный напиток и авторский десерт.",
        address: "Казыбек Би 43",
        phone: "+7 (999) 111-22-33", // Замени на реальный номер
        menu: [
            { 
                category: "Классический кофе", 
                items: [
                    "Эспрессо (200 мл) — 900 ₸", 
                    "Эспрессо Макиато (200 мл) — 1100 ₸", 
                    "Американо (200 / 300 / 400 / 500) — 1200 / 1500 / 1700 / 2000 ₸", 
                    "Капучино (200 / 300 / 400 / 500) — 1500 / 1700 / 1900 / 2200 ₸", 
                    "Латте (200 / 300 / 400 / 500) — 1500 / 1700 / 1900 / 2200 ₸", 
                    "Флэт уайт (200 мл) — 1500 ₸", 
                    "Мокко (200 / 300 / 400 / 500) — 2000 / 2200 / 2500 / 2800 ₸", 
                    "Эспрессо тоник (500 мл) — 2500 ₸", 
                    "Бамбл кофе (500 мл) — 2500 ₸", 
                    "Фраппучино (500 мл) — 2800 ₸", 
                    "Раф классика (300 / 400 мл) — 1700 / 1900 ₸"
                ] 
            },
            { 
                category: "Авторский кофе", 
                items: [
                    "Мексикано (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Dirty кола (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Пахучий кунжут (300 / 400) — 2500 / 2800 ₸", 
                    "Марокко (300 / 400) — 2500 / 2800 ₸", 
                    "Банано кофе (300 / 400) — 2500 / 3000 ₸", 
                    "Баунти (300 / 400) — 2500 / 3000 ₸", 
                    "Голубая лагуна (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Сочный персик (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Сгущённый кофе (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Пряная вишня (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Бичерин (по Турински) (300 / 400) — 2500 / 2800 ₸", 
                    "Куртовый кофе (300 / 400) — 2500 / 2800 ₸", 
                    "Соленая макадамия (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Чили бамбл (300 / 400) — 2500 / 2800 ₸", 
                    "Медовый шмель (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Кленовый Пекан (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Айриш (300 / 400 / 500) — 2500 / 2800 / 2900 ₸", 
                    "Денежный кофе (300 / 400) — 2500 / 2800 ₸", 
                    "Кофе с инжиром под карамельной корочкой (300 / 400) — 2500 / 2800 ₸", 
                    "Кофейный бейлис (300 / 400 / 500) — 3000 / 3200 / 3300 ₸", 
                    "Арабский золотой кофе (300 / 400) — 2900 / 3500 ₸", 
                    "Золотой квадрат (300 / 400) — 2500 / 2800 ₸", 
                    "Жульен в стакане (300 / 400) — 2500 / 2800 ₸"
                ] 
            },
            { 
                category: "Авторский Раф", 
                items: [
                    "Кино Раф (300 / 400) — 2700 / 3200 ₸", 
                    "Пряная тыква (300 / 400) — 2700 / 3200 ₸", 
                    "Лавандовый сон (300 / 400) — 2700 / 3200 ₸", 
                    "Сливочная клубника (300 / 400) — 2700 / 3200 ₸", 
                    "Банановый шейк (300 / 400) — 2700 / 3200 ₸", 
                    "Фисташка малина (300 / 400) — 2700 / 3200 ₸", 
                    "Медовый чизкейк (300 / 400) — 2700 / 3200 ₸", 
                    "Халва Роял (300 / 400) — 2700 / 3200 ₸", 
                    "Вишнёвое облако (300 / 400) — 2700 / 3200 ₸", 
                    "Малиновый пломбир (300 / 400) — 2700 / 3200 ₸"
                ] 
            },
            { 
                category: "Чай в чайниках (1 литр)", 
                items: [
                    "Классический чёрный чай — 2000 ₸", 
                    "Классический зелёный чай — 2000 ₸", 
                    "Ягодный чай — 3500 ₸", 
                    "Ташкентский чай — 3500 ₸", 
                    "Марокканский чай — 3500 ₸", 
                    "Гречишный чай с гранатом — 3500 ₸", 
                    "Каркаде — 3000 ₸", 
                    "Манго маракуйя — 3500 ₸", 
                    "Имбирный чай — 3500 ₸", 
                    "Облепиховый чай — 3500 ₸", 
                    "Мятная малина — 3500 ₸", 
                    "Церемониальный анчан чай — 3500 ₸", 
                    "Чай голубая масала — 3500 ₸", 
                    "Молочный улун — 3500 ₸"
                ] 
            },
            { 
                category: "Букетно-крафтовые чаи", 
                items: [
                    "Чай Tasteabrew (400 / 500 мл / 1 л) — 1800 / 1800 / 3600 ₸"
                ] 
            },
            { 
                category: "Авторский Айс Ти", 
                items: [
                    "Апельсиново-облепиховый айс (400 / 500) — 2500 / 2800 ₸", 
                    "Клубника-чеддер (400 / 500) — 2200 / 2500 ₸", 
                    "Манго клубника (400 / 500) — 2200 / 2500 ₸", 
                    "Киви лайм (400 / 500) — 2200 / 2500 ₸", 
                    "Лесные ягоды (400 / 500) — 2200 / 2500 ₸", 
                    "Вишня шоколад (400 / 500) — 2200 / 2500 ₸", 
                    "Яблоко клубника (400 / 500) — 2200 / 2500 ₸", 
                    "Тропический (400 / 500) — 3000 / 3300 ₸", 
                    "Ванильный апельсин (400 / 500) — 2500 / 2800 ₸", 
                    "Мятная малина (400 / 500) — 2500 / 2500 ₸", 
                    "Лаванда (400 / 500) — 2500 / 2800 ₸"
                ] 
            },
            { 
                category: "Авторские лимонады", 
                items: [
                    "Мохито (400 / 500) — 2200 / 2500 ₸", 
                    "Ягодный лимонад (400 / 500) — 2200 / 2500 ₸", 
                    "Манго-маракуйя (400 / 500) — 2200 / 2500 ₸", 
                    "Облепи мяня (400 / 500) — 2200 / 2500 ₸", 
                    "Цитрусовая долина (400 / 500) — 2200 / 2500 ₸", 
                    "Тропический (400 / 500) — 2200 / 2500 ₸", 
                    "Киви яблоко (400 / 500) — 2200 / 2500 ₸", 
                    "Малина Мята (400 / 500) — 2200 / 2500 ₸", 
                    "Клубничный мохито (400 / 500) — 2200 / 2500 ₸"
                ] 
            },
            { 
                category: "Матча", 
                items: [
                    "Зелёная матча (300 / 400 / 500) — 1800 / 2200 / 2500 ₸", 
                    "Голубая матча (300 / 400 / 500) — 1800 / 2200 / 2500 ₸", 
                    "Розовая матча питахайя (300 / 400 / 500) — 1800 / 2200 / 2500 ₸", 
                    "Манго матча (300 / 400 / 500) — 1800 / 2200 / 2500 ₸", 
                    "Зелёная матча со свежей клубникой (500 мл) — 3000 ₸", 
                    "Голубая матча с натуральной лавандой (500 мл) — 3000 ₸"
                ] 
            },
            { 
                category: "Горячий шоколад / Какао", 
                items: [
                    "Классический горячий шоколад с маршмеллоу (200 / 300 / 400) — 1800 / 2000 / 2200 ₸", 
                    "Белый шоколад с клубникой (200 / 300 / 400) — 1800 / 2000 / 2200 ₸", 
                    "Чили шоколад (200 / 300 / 400) — 1800 / 2000 / 2200 ₸", 
                    "Итальянский ванильный шоколад без сахара (200 / 300 / 400) — 2000 / 2200 / 2500 ₸", 
                    "Какао с маршмеллоу (200 / 300 / 400) — 1600 / 1800 / 2000 ₸"
                ] 
            },
            { 
                category: "Милкшейки", 
                items: [
                    "Клубничный чизкейк (400 / 500) — 2300 / 2500 ₸", 
                    "Ванильный пломбир (400 / 500) — 2300 / 2500 ₸", 
                    "Шокобум (400 / 500) — 2300 / 2500 ₸", 
                    "Банано брейн (400 / 500) — 2300 / 2500 ₸", 
                    "Арбузное мороженое (400 / 500) — 2300 / 2500 ₸", 
                    "Сливочная дынька (400 / 500) — 2300 / 2500 ₸", 
                    "Манго шейк (400 / 500) — 2300 / 2500 ₸", 
                    "Кофейный поцелуй (400 / 500) — 2300 / 2500 ₸", 
                    "Смородиновое сияние (400 / 500) — 2300 / 2500 ₸", 
                    "Клубника карамель (400 / 500) — 2300 / 2500 ₸", 
                    "Пина колада (400 / 500) — 2300 / 2500 ₸"
                ] 
            },
            { 
                category: "Добавки к кофе", 
                items: [
                    "Сиропы Barbados — 100 ₸", 
                    "Сиропы Royal Cane — 100 ₸", 
                    "Сиропы Royal Cane ZERO — 200 ₸", 
                    "Альтернативное молоко — 300 ₸", 
                    "Декаф — 300 ₸"
                ] 
            }
        ],
        image: "images/capybara.jpg" // Если у тебя есть фото интерьера, замени путь
    },
    cafe2: {
        name: "Капсула времени",
        description: "Второе арт-пространство. Здесь будет ваше описание.",
        address: "Ашимбаева 41",
        phone: "+7 (999) 444-55-66",
        menu: [
            { category: "Кофе классический", items: ["Эспрессо (0.2) — 300 ₸", "Американо (0.2 / 0.3) — 1200 / 2000 ₸", "Капучино (0.2 / 0.3 / 0.4 / 0.5) — 1500 / 1700 / 1900 / 2200 ₸", "Латте (0.2 / 0.3 / 0.4 / 0.5) — 1500 / 1700 / 1900 / 2200 ₸", "Флэт уайт (0.2) — 1500 ₸", "Шмель кофе (0.5) — 2500 ₸", "Раф классика (0.2 / 0.3 / 0.4) — 1700 / 1900 / 2200 ₸"] },
            { category: "Чай в чайниках (1 литр)", items: ["Черный — 2000 ₸", "Зеленый — 2000 ₸", "Марокканский — 3500 ₸", "Ташкентский — 3500 ₸", "Каркаде — 3000 ₸", "Имбирный — 3500 ₸", "Облепиховый — 3500 ₸", "Молочный чай — 3500 ₸"] },
            { category: "Чай букетный", items: ["Чай Tastebrew (0.4 / 1 л) — 1800 / 3600 ₸"] },
            { category: "Чекуаты (Горячий шоколад)", items: ["Горячий шоколад (0.2 / 0.3 / 0.4) — 1800 / 2000 / 2200 ₸", "Горячий шоколад Pate de Gimauve (0.2 / 0.3 / 0.4) — 1800 / 2000 / 2200 ₸", "Итальянский ванильный горячий шоколад (0.2 / 0.3 / 0.4) — 2000 / 2200 / 2500 ₸", "Какао (0.2 / 0.3 / 0.4) — 1600 / 1800 / 2000 ₸", "Какао Pate de Gimauve (0.2 / 0.3 / 0.4) — 1600 / 1800 / 2000 ₸"] },
            { category: "Маття", items: ["Зеленая маття (0.2 / 0.3 / 0.4) — 1800 / 2000 / 2200 ₸", "Тоубая маття (0.2 / 0.3 / 0.4) — 1800 / 2000 / 2200 ₸"] },
            { category: "Молочные коктейли", items: ["Шоколадный (0.4 / 0.5) — 2300 / 2500 ₸", "Ванильный (0.4 / 0.5) — 2300 / 2500 ₸", "Клубничный (0.4 / 0.5) — 2300 / 2500 ₸", "Банановый (0.4 / 0.5) — 2300 / 2500 ₸"] },
            { category: "Морсы", items: ["Шоколадный (0.5 / 1 л) — 2000 / 4000 ₸", "Ванильный (0.5 / 1 л) — 2000 / 4000 ₸", "Клубничный (0.5 / 1 л) — 2000 / 4000 ₸", "Банановый (0.5 / 1 л) — 2000 / 4000 ₸"] },
            { category: "Добавки к кофе", items: ["Сироп — 200 ₸", "Альтернативное молоко — 300 ₸", "Декаф — 300 ₸"] }
        ],
        image: ""
    }
};

const events = [
    { date: "2026-12-05", time: "18:00", title: "Концерт «С черточкой всем дорогой»", location: "Арт-кафе «Рыжий кот»", description: "Большой концерт Алматинских песен." },
    { date: "2026-12-12", time: "18:00", title: "Сборный РОК квартирник «АнтиФриz»", location: "КофеБара", description: "Живой звук и отличная компания." },
    { date: "2026-12-13", time: "16:00", title: "Вечер «Вместе теплее»", location: "КофеБара", description: "Зимняя любовная лирика." },
    { date: "2026-12-19", time: "17:00", title: "Экскурсия «19 век, город Верный»", location: "Капсула времени", description: "Театрализованное погружение в историю." },
    { date: "2026-12-25", time: "18:00", title: "Концерт «Рождественская сказка»", location: "КофеБара", description: "Создаем новогоднее настроение." },
    { date: "2026-12-26", time: "18:00", title: "Вечер романса с Николаем Хан", location: "КофеБара", description: "«Сердца не стало, а память жива»." },
    { date: "2026-12-27", time: "18:00", title: "Шоу «Голубой огонёк» (Рок)", location: "КофеБара", description: "Прямая трансляция." },
    { date: "2026-12-27", time: "18:00", title: "Шоу «Голубой огонёк» (Гвардия)", location: "Капсула времени", description: "Прямая трансляция." },
    { date: "2026-12-29", time: "18:00", title: "Новогодний бал-маскарад", location: "КофеБара", description: "Театр «Альмадера»." }
];

let currentCafe = 'about';
let currentTab = 'main';
let currentFilter = 'week'; // 'week' - неделя, 'upcoming' - все будущие, 'archive' - архив
let isFutureView = false;

function formatDate(dateString) {
    const months = ["Января", "Февраля", "Марта", "Апреля", "Мая", "Июня", "Июля", "Августа", "Сентября", "Октября", "Ноября", "Декабря"];
    const dateObj = new Date(dateString);
    return `${dateObj.getDate()} ${months[dateObj.getMonth()]}`;
}

function updateAfishaTitle() {
    const months = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
    const today = new Date();
    const titleElement = document.getElementById("afisha-title");
    if (titleElement) {
        titleElement.textContent = `Афиша на ${months[today.getMonth()]} ${today.getFullYear()}`;
    }
}

function renderAfisha() {
    updateAfishaTitle();

    const grid = document.getElementById("afisha-grid");
    grid.innerHTML = "";

    // Получаем сегодняшнюю дату и дату через 7 дней
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    // Фильтруем мероприятия в зависимости от выбранной кнопки
    let filteredEvents = events.filter(event => {
        const eventDate = new Date(event.date);
        
        if (currentFilter === 'archive') {
            return eventDate < today; // Прошедшие
        } else if (currentFilter === 'week') {
            return eventDate >= today && eventDate <= nextWeek; // Ближайшая неделя
        } else {
            return eventDate >= today; // Все грядущие
        }
    });

    // Сортируем по дате (чтобы ближайшие были сверху)
    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Если мероприятий нет, показываем заглушку
    if (filteredEvents.length === 0) {
        grid.innerHTML = `<p style="text-align: center; grid-column: 1 / -1; font-size: 1.2rem; color: #555;">На этот период мероприятий пока нет. Загляните позже!</p>`;
        return;
    }

    // Отрисовываем карточки
    filteredEvents.forEach(event => {
        const card = document.createElement("div");
        card.classList.add("afisha-card");
        
        card.innerHTML = `
            <div class="event-date">${formatDate(event.date)} в ${event.time}</div>
            <h3>${event.title}</h3>
            <p class="event-location">📍 ${event.location}</p>
            <p>${event.description}</p>
        `;
        grid.appendChild(card);
    });
}

// Функция переключения фильтров
function setFilter(filterType) {
    currentFilter = filterType;
    
    // Меняем активную кнопку
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active'); // Подсвечиваем нажатую кнопку
    
    renderAfisha();
}

    if (!isArchiveView && !isFutureView && currentList.innerHTML === "") {
        currentList.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #666; font-size: 1.2rem; padding: 20px;">На ближайшую неделю мероприятий пока нет. Нажмите «Грядущие мероприятия», чтобы увидеть все.</p>`;
    }

    if (isArchiveView) {
        currentList.classList.add("hidden");
        archiveList.classList.remove("hidden");
        futureBtn.textContent = "Грядущие мероприятия";
    } else {
        currentList.classList.remove("hidden");
        archiveList.classList.add("hidden");
        futureBtn.textContent = isFutureView ? "Только на эту неделю" : "Грядущие мероприятия";
    }
}

function toggleArchive() {
    isArchiveView = !isArchiveView;
    if (isArchiveView) isFutureView = false;
    renderAfisha();
}

function toggleFuture() {
    isFutureView = !isFutureView;
    if (isFutureView) isArchiveView = false;
    renderAfisha();
}

function switchCafe(cafeId) {
    currentCafe = cafeId;
    currentTab = 'main';
    renderContent();
}

function switchTab(tab) {
    currentTab = tab;
    renderContent();
}

function renderContent() {
    const cafe = cafes[currentCafe];
    const galleryContainer = document.getElementById("gallery-container");
    const infoContainer = document.getElementById("info-container");

    // Останавливаем предыдущий таймер галереи, если он был
    if (galleryInterval) {
        clearInterval(galleryInterval);
    }

    // Очищаем контейнеры
    galleryContainer.innerHTML = "";
    infoContainer.innerHTML = "";

    // Если выбрано "О нас" или "Меню", скрываем галерею
    if (currentCafe === 'about' || currentTab === 'menu') {
        galleryContainer.style.display = "none";
    } else {
        galleryContainer.style.display = "block";
        
        // Выбираем нужный массив картинок
        const currentGallery = currentCafe === 'cafe1' ? galleryCafe1 : galleryCafe2;
        
        // Запускаем карусель
        startGallery(currentGallery, galleryContainer);
    }

    // Отрисовка текстового контента
    if (currentTab === 'main') {
        infoContainer.innerHTML = `
            <h2>${cafe.name}</h2>
            <p style="margin: 20px 0; font-size: 1.1rem; line-height: 1.6; color: #555;">${cafe.description}</p>
            ${cafe.menu.length > 0 ? `<div style="margin-bottom: 30px;"><button class="action-btn" onclick="switchTab('menu')">Посмотреть меню</button></div>` : ''}
            <p><strong>📍 Адрес:</strong> ${cafe.address}</p>
            <p><strong>📞 Телефон:</strong> ${cafe.phone}</p>
        `;
    } else if (currentTab === 'menu') {
        // ... (код меню остается без изменений)
        let menuHtml = `<h2>Меню: ${cafe.name}</h2>`;
        if (cafe.menu.length === 0) {
            menuHtml += `<p style="margin-top: 20px;">Меню находится в разработке.</p>`;
        } else {
            cafe.menu.forEach(section => {
                menuHtml += `<div class="menu-section"><h3>${section.category}</h3><ul>`;
                section.items.forEach(item => {
                    menuHtml += `<li>${item}</li>`;
                });
                menuHtml += `</ul></div>`;
            });
        }
        menuHtml += `<button class="action-btn" onclick="switchTab('main')">← Назад к кафе</button>`;
        infoContainer.innerHTML = menuHtml;
    }
}
// Функция для автоматической карусели
function startGallery(imagesArray, container) {
    // Очищаем контейнер от старых элементов
    container.innerHTML = "";
    
    // Если массив пустой, выходим
    if (!imagesArray || imagesArray.length === 0) return;

    let slideIndex = 0;

    // Создаем элемент картинки
    const img = document.createElement("img");
    img.classList.add("gallery-img");
    
    // Функция для смены картинки
    const changeImage = (index) => {
        img.style.opacity = 0; // Плавно скрываем
        
        setTimeout(() => {
            img.src = imagesArray[index];
            img.style.opacity = 1; // Плавно показываем
        }, 500); // 0.5 сек на затухание
    };

    // Устанавливаем первую картинку
    img.src = imagesArray[0];
    img.style.opacity = 1;
    
    // Обработка ошибки, если картинки нет
    img.onerror = function() {
        this.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22800%22%20height%3D%22400%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20400%22%20preserveAspectRatio%3D%22none%22%3E%3Crect%20width%3D%22800%22%20height%3D%22400%22%20fill%3D%22%23eeeeee%22%2F%3E%3Ctext%20x%3D%22400%22%20y%3D%22200%22%20text-anchor%3D%22middle%22%20fill%3D%22%23999999%22%20font-family%3D%22Arial%22%20font-size%3D%2224%22%3E%D0%A4%D0%BE%D1%82%D0%BE%20%D1%81%D0%BA%D0%BE%D1%80%D0%BE%20%D0%BF%D0%BE%D1%8F%D0%B2%D0%B8%D1%82%D1%81%D1%8F%3C%2Ftext%3E%3C%2Fsvg%3E';
    };

    container.appendChild(img);

    // Запускаем интервал (15 секунд)
    // Сохраняем его в глобальную переменную galleryInterval, чтобы можно было остановить
    galleryInterval = setInterval(() => {
        slideIndex = (slideIndex + 1) % imagesArray.length; // Идем по кругу
        changeImage(slideIndex);
    }, 10000); // 15000 миллисекунд = 15 секунд
}
