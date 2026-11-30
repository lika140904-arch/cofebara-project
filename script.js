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
        address: "ул. Примерная, д. 1",
        phone: "+7 (999) 111-22-33",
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
        address: "ул. Примерная, д. 2",
        phone: "+7 (999) 444-55-66",
        menu: [],
        image: ""
    }
};

const events = [
    {
        date: "2026-11-15",
        time: "19:00",
        title: "Арт-лекция: Французская новая волна в кино",
        location: "КофеБара",
        description: "Обсуждаем Годара и Трюффо за чашкой капучино."
    },
    {
        date: "2026-11-18",
        time: "20:00",
        title: "Акустический концерт",
        location: "Капсула времени",
        description: "Живая музыка в теплой атмосфере."
    },
    {
        date: "2026-10-20",
        time: "18:00",
        title: "Выставка картин с капибарами",
        location: "КофеБара",
        description: "Открытие выставки местных художников."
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
    const currentList = document.getElementById("afisha-current");
    const archiveList = document.getElementById("afisha-archive");
    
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
