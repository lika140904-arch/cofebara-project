const cafes = {
    about: {
        name: "О наших арт-пространствах",
        description: "Мы — два уникальных пространства, созданных для того, чтобы вы могли отдохнуть от городской суеты, насладиться крафтовыми напитками и погрузиться в атмосферу искусства. В «КофеБаре» вас ждет уют и неповторимые крафтовые напитки, которые вы не попоробуете нигде в мире, а в «Капсуле времени» — своя неповторимая атмосфера исторического дома прямиком из 1886 года.",
        address: "Наши двери открыты каждый день!",
        phone: "Свяжитесь с нами для бронирования по номеру +7 701 912 00 20",
        menu: [], // У раздела О нас нет меню
        image: "" // Сюда потом можно добавить общее фото
    },
    cafe1: {
        // ... (код КофеБары остается без изменений)
    cafe1: {
        name: "КофеБара",
        description: "Уютное арт-пространство, специализирующееся на крафтовых напитках. У нас вы найдете авторские десерты, согревающие чаи, молочные коктейли и, конечно, идеальный кофе. Интерьер выполнен в теплых тонах с кирпичными стенами, а главные обитатели наших стен — забавные капибары.",
        address: "ул. Казыбек би, д. 43",
        phone: "+7 (701) 912-00-20",
        menu: [
            { category: "Крафтовый кофе", items: ["что-то", "что-то", "что-то"] },
            { category: "Авторские десерты", items: ["что-то", "что-то", "что-то"] },
            { category: "Основные блюда", items: ["что-то", "что-то", "что-то"] }
        ],
        image: "images/capybara.jpg"
    },
    cafe2: {
        name: "Капсуа времени",
        description: "Второе арт-пространство (описание скоро появится).",
        address: "ул. Ашимбаева, д. 41",
        phone: "+7 (999) 444-55-66",
        menu: [],
        image: ""
    }
};

// ВАЖНО: Даты теперь пишем в формате "ГГГГ-ММ-ДД" (Год-Месяц-День)
const events = [
    {
        date: "2026-11-15", // 15 ноября 2026 года
        time: "19:00",
        title: "Арт-лекция: Французская новая волна в кино",
        location: "КофеБара",
        description: "Обсуждаем Годара и Трюффо за чашкой капучино."
    },
    {
        date: "2026-11-18",
        time: "20:00",
        title: "Акустический концерт",
        location: "Кафе №2",
        description: "Живая музыка в теплой атмосфере."
    },
    {
        date: "2026-10-20", // Это мероприятие уже прошло (для примера)
        time: "18:00",
        title: "Выставка картин с капибарами",
        location: "КофеБара",
        description: "Открытие выставки местных художников."
    }
];

let currentCafe = 'cafe1';
let currentTab = 'main';
let isArchiveView = false;

// Функция для красивого отображения даты (из "2026-11-15" делает "15 Ноября")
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

    // Получаем сегодняшнюю дату (без учета времени, только год-месяц-день)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    events.forEach(event => {
        // Превращаем строку даты мероприятия в объект Date
        const eventDate = new Date(event.date);
        
        // Если дата мероприятия меньше сегодняшней — оно в архиве
        const isPast = eventDate < today;

        const card = document.createElement("div");
        card.classList.add("afisha-card");
        
        // Выводим красивую дату через нашу функцию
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

    // Показываем/скрываем архив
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
            <div style="margin-bottom: 30px;">
                <button class="action-btn" onclick="switchTab('menu')">Посмотреть меню</button>
            </div>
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
    // Меняем 'cafe1' на 'about', чтобы при загрузке открывался раздел О нас
    currentCafe = 'about'; 
    renderContent();
};
