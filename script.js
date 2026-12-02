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
        description: "Уютное арт-пространство, специализирующееся на крафтовых напитках. У нас вы найдете авторские десерты, согревающие чаи, молочные коктейли и, конечно, идеальный кофе. Интерьер выполнен в теплых тонах с кирпичными стенами, а главные обитатели наших стен — забавные капибары.",
        address: "ул. Казыбек би, д. 43",
        phone: "+7 (701) 912-00-20",
        menu: [
            { category: "Крафтовый кофе", items: ["Раф капибара (с соленой карамелью) — 300 ₽", "Флэт уайт — 250 ₽", "Эспрессо-тоник — 280 ₽"] },
            { category: "Авторские десерты", items: ["Чизкейк с матчей — 350 ₽", "Тарт с лесными ягодами — 320 ₽", "Круассан с миндалем — 200 ₽"] },
            { category: "Основные блюда", items: ["Сырный суп с трюфельным маслом — 450 ₽", "Паста с томатами и базиликом — 400 ₽", "Сэндвич с индейкой и песто — 380 ₽"] }
        ],
        image: "images/capybara.jpg"
    },
    cafe2: {
        name: "Капсула времени",
        description: "Второе арт-пространство. Здесь будет ваше описание.",
        address: "ул. Ашимбаева, д. 41",
        phone: "+7 (701) 912-00-20",
        menu: [
            { 
                category: "Кофе классический", 
                items: [
                    "Эспрессо (0.2) — 900 ₸", 
                    "Американо (0.2 / 0.3) — 1200 / 2000 ₸", 
                    "Капучино (0.2 / 0.3 / 0.4 / 0.5) — 1500 / 1700 / 1900 / 2200 ₸", 
                    "Латте (0.2 / 0.3 / 0.4 / 0.5) — 1500 / 1700 / 1900 / 2200 ₸", 
                    "Флэт уайт (0.2) — 1500 ₸", 
                    "Шмель кофе (0.5) — 2500 ₸", 
                    "Раф классика (0.2 / 0.3 / 0.4) — 1700 / 1900 / 2200 ₸"
                ] 
            },
            { 
                category: "Чай в чайниках (1 литр)", 
                items: [
                    "Черный — 2000 ₸", 
                    "Зеленый — 2000 ₸", 
                    "Марокканский — 3500 ₸", 
                    "Ташкентский — 3500 ₸", 
                    "Каркаде — 3000 ₸", 
                    "Имбирный — 3500 ₸", 
                    "Облепиховый — 3500 ₸", 
                    "Молочный чай — 3500 ₸"
                ] 
            },
            { 
                category: "Чай букетный", 
                items: [
                    "Чай Tastebrew (0.4 / 1 л) — 1800 / 3600 ₸"
                ] 
            },
            { 
                category: "Чекуаты (Горячий шоколад)", 
                items: [
                    "Горячий шоколад (0.2 / 0.3 / 0.4) — 1800 / 2000 / 2200 ₸", 
                    "Горячий шоколад Pate de Gimauve (0.2 / 0.3 / 0.4) — 1800 / 2000 / 2200 ₸", 
                    "Итальянский ванильный горячий шоколад (0.2 / 0.3 / 0.4) — 2000 / 2200 / 2500 ₸", 
                    "Какао (0.2 / 0.3 / 0.4) — 1600 / 1800 / 2000 ₸", 
                    "Какао Pate de Gimauve (0.2 / 0.3 / 0.4) — 1600 / 1800 / 2000 ₸"
                ] 
            },
            { 
                category: "Маття", 
                items: [
                    "Зеленая маття (0.2 / 0.3 / 0.4) — 1800 / 2000 / 2200 ₸", 
                    "Тоубая маття (0.2 / 0.3 / 0.4) — 1800 / 2000 / 2200 ₸"
                ] 
            },
            { 
                category: "Молочные коктейли", 
                items: [
                    "Шоколадный (0.4 / 0.5) — 2300 / 2500 ₸", 
                    "Ванильный (0.4 / 0.5) — 2300 / 2500 ₸", 
                    "Клубничный (0.4 / 0.5) — 2300 / 2500 ₸", 
                    "Банановый (0.4 / 0.5) — 2300 / 2500 ₸"
                ] 
            },
            { 
                category: "Морсы", 
                items: [
                    "Клюквенный (0.5 / 1 л) — 2000 / 4000 ₸", 
                    "Облепховый(0.5 / 1 л) — 2000 / 4000 ₸", 
                    "Смородиновый (0.5 / 1 л) — 2000 / 4000 ₸", 
                    "Вишневый (0.5 / 1 л) — 2000 / 4000 ₸"
                ] 
            },
            { 
                category: "Добавки к кофе", 
                items: [
                    "Сироп — 200 ₸", 
                    "Альтернативное молоко — 300 ₸", 
                    "Декаф — 300 ₸"
                ] 
            }
        ],
        image: "" 
    }
        ],
        image: ""
    }
};

const events = [
    {
        date: "2026-12-05",
        time: "18:00",
        title: "Концерт «С черточкой всем дорогой, между Алма и Атой»",
        location: "Арт-кафе «Рыжий кот» (Казыбек Би 43)",
        description: "Большой концерт Алматинских песен."
    },
    {
        date: "2026-12-12",
        time: "18:00",
        title: "Сборный РОК квартирник «АнтиФриz»",
        location: "Крафт-кофейня «КофеБара» (Казыбек Би 43)",
        description: "Живой звук и отличная компания."
    },
    {
        date: "2026-12-13",
        time: "16:00",
        title: "Музыкально-поэтический вечер «Вместе теплее»",
        location: "КофеБара",
        description: "Зимняя любовная лирика."
    },
    {
        date: "2026-12-19",
        time: "17:00",
        title: "Костюмированная экскурсия «19 век, праздничный город Верный»",
        location: "Исторический буфет «Капсула времени» (Ашимбаева 41)",
        description: "Театрализованное погружение в историю."
    },
    {
        date: "2026-12-25",
        time: "18:00",
        title: "Праздничный концерт «Рождественская сказка»",
        location: "Кафе «КофеБара» (Казыбек Би 43)",
        description: "Создаем новогоднее настроение вместе."
    },
    {
        date: "2026-12-26",
        time: "18:00",
        title: "Зимний вечер романса с Николаем Хан",
        location: "КофеБара",
        description: "«Сердца не стало, а память жива»."
    },
    {
        date: "2026-12-27",
        time: "18:00",
        title: "Новогоднее шоу «Голубой огонёк» (Рок-программа)",
        location: "КофеБара",
        description: "Грянет рок! Прямая трансляция из КофеБары."
    },
    {
        date: "2026-12-27",
        time: "18:00",
        title: "Новогоднее шоу «Голубой огонёк» (Старая гвардия)",
        location: "Капсула времени",
        description: "Зажжёт старая гвардия! Прямая трансляция из Капсулы времени."
    },
    {
        date: "2026-12-29",
        time: "18:00",
        title: "Грандиозный новогодний бал-маскарад",
        location: "КофеБара",
        description: "Театр «Альмадера» приглашает на главное событие зимы."
    }
];

let currentCafe = 'about'; // По умолчанию открываем О нас
let currentTab = 'main';
let isArchiveView = false;

function formatDate(dateString) {
    const months = ["Января", "Февраля", "Марта", "Апреля", "Мая", "Июня", "Июля", "Августа", "Сентября", "Октября", "Ноября", "Декабря"];
    const dateObj = new Date(dateString);
    const day = dateObj.getDate();
    const month = months[dateObj.getMonth()];
    return `${day} ${month}`;
}

function renderAfisha() {
    // ... (твой массив events и переменные остаются без изменений)

// Новая функция для определения текущего месяца
function updateAfishaTitle() {
    const months = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
    const today = new Date();
    const currentMonth = months[today.getMonth()];
    const currentYear = today.getFullYear();
    
    const titleElement = document.getElementById("afisha-title");
    if (titleElement) {
        titleElement.textContent = `Афиша на ${currentMonth} ${currentYear}`;
    }
}

function renderAfisha() {
    // Вызываем функцию обновления заголовка при каждой отрисовке
    updateAfishaTitle();

    const currentList = document.getElementById("afisha-current");
    const archiveList = document.getElementById("afisha-archive");
    // ... (остальной код функции renderAfisha остается без изменений)
    currentList.innerHTML = "";
    archiveList.innerHTML = "";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    events.forEach(event => {
        const eventDate = new Date(event.date);
        const isPast = eventDate < today;

        const card = document.createElement("div");
        card.classList.add("afisha-card");
        
        card.innerHTML = `
            <div class="event-date">${formatDate(event.date)} в ${event.time}</div>
            <h3>${event.title}</h3>
            <p class="event-location">📍 ${event.location}</p>
            <p>${event.description}</p>
        `;

        if (isPast) {
            archiveList.appendChild(card);
        } else {
            currentList.appendChild(card);
        }
    });

    if (isArchiveView) {
        currentList.classList.add("hidden");
        archiveList.classList.remove("hidden");
    } else {
        currentList.classList.remove("hidden");
        archiveList.classList.add("hidden");
    }
}

function toggleArchive() {
    isArchiveView = !isArchiveView;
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
    const contentDiv = document.getElementById("content");

    if (currentTab === 'main') {
        contentDiv.innerHTML = `
            <h2>${cafe.name}</h2>
            <p style="margin: 20px 0; font-size: 1.1rem; line-height: 1.6; color: #555;">${cafe.description}</p>
            <div class="image-placeholder">
                ${cafe.image ? `<img src="${cafe.image}" alt="${cafe.name}" style="width: 100%; height: 100%; object-fit: cover;">` : '[Здесь будет фото интерьера]'}
            </div>
            ${cafe.menu.length > 0 ? `<div style="margin-bottom: 30px;"><button class="action-btn" onclick="switchTab('menu')">Посмотреть меню</button></div>` : ''}
            <p><strong>📍 Адрес:</strong> ${cafe.address}</p>
            <p><strong>📞 Телефон:</strong> ${cafe.phone}</p>
        `;
    } else if (currentTab === 'menu') {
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
        contentDiv.innerHTML = menuHtml;
    }
}

window.onload = () => {
    renderAfisha();
    renderContent();
};
