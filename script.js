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
        address: "Казыбек Би 43",
        phone: "+7 (999) 111-22-33",
        menu: [
            { category: "Крафтовый кофе", items: ["Раф капибара (с соленой карамелью) — 3000 ₸", "Флэт уайт — 2500 ₸", "Эспрессо-тоник — 2800 ₸"] },
            { category: "Авторские десерты", items: ["Чизкейк с матчей — 3500 ₸", "Тарт с лесными ягодами — 3200 ₸", "Круассан с миндалем — 2000 ₸"] },
            { category: "Основные блюда", items: ["Сырный суп с трюфельным маслом — 4500 ₸", "Паста с томатами и базиликом — 4000 ₸", "Сэндвич с индейкой и песто — 3800 ₸"] }
        ],
        image: "images/capybara.jpg"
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
let isArchiveView = false;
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
    const currentList = document.getElementById("afisha-current");
    const archiveList = document.getElementById("afisha-archive");
    const futureBtn = document.getElementById("btn-future");
    
    currentList.innerHTML = "";
    archiveList.innerHTML = "";

    const today = new Date();
    today.setHours(0, 0, 0, 0); 
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    events.forEach(event => {
        const eventDate = new Date(event.date);
        const isPast = eventDate < today;
        const isThisWeek = eventDate >= today && eventDate <= nextWeek;

        let shouldDisplay = false;
        if (isArchiveView) {
            shouldDisplay = isPast;
        } else if (isFutureView) {
            shouldDisplay = !isPast;
        } else {
            shouldDisplay = isThisWeek;
        }

        if (shouldDisplay) {
            const card = document.createElement("div");
            card.classList.add("afisha-card");
            card.innerHTML = `
                <div class="event-date">${formatDate(event.date)} в ${event.time}</div>
                <h3>${event.title}</h3>
                <p class="event-location">📍 ${event.location}</p>
                <p>${event.description}</p>
            `;
            if (isArchiveView) {
                archiveList.appendChild(card);
            } else {
                currentList.appendChild(card);
            }
        }
    });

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
