// База данных наших кафе
const cafes = {
    cafe1: {
        name: "КофеБара",
        description: "Здесь будет описание первого арт-пространства. Расскажи, какой там стиль, какая атмосфера и что там можно делать.",
        address: "г.Алматы, ул. Казыбек би 43",
        phone: "+7 (701) 912-00-20 ",
        image: "images/cafe1.jpg" // Сюда мы потом загрузим фото
    },
    cafe2: {
        name: "Капсула Времени",
        description: "Здесь будет описание второго арт-пространства. Оно может быть совсем другим по стилю — например, более тихим или наоборот, для мероприятий.",
        address: "г.Алматы, ул. Ашимбаева 41",
        phone: "+7 (999) 444-55-66",
        image: "images/cafe2.jpg"
    }
};

// Функция переключения
function switchCafe(cafeId) {
    const cafe = cafes[cafeId];
    const contentDiv = document.getElementById("content");

    // Меняем содержимое блока на странице
    contentDiv.innerHTML = `
        <h2>${cafe.name}</h2>
        <p style="margin: 20px 0; font-size: 1.1rem; line-height: 1.6;">${cafe.description}</p>
        <div style="background: #eee; height: 300px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px;">
            [Здесь будет фото интерьера]
        </div>
        <p><strong>📍 Адрес:</strong> ${cafe.address}</p>
        <p><strong>📞 Телефон:</strong> ${cafe.phone}</p>
    `;
}

// Показываем первое кафе по умолчанию при загрузке
window.onload = () => switchCafe('cafe1');
