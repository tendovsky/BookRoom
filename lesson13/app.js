async function getMenu() {
  const url = 'https://6a41e5667602860e652082b6.mockapi.io/api/v1/menu';
  const container = document.getElementById('menu-container');

  try {
    const response = await fetch(url);
    // Проверяем, успешен ли запрос (статус 200-299)
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    const menuItems = await response.json();
    // Очищаем контейнер перед рендером
    container.innerHTML = '';
    // Перебираем элементы через цикл for...of
    for (const item of [...menuItems]) {
      // Создаем обертку для карточки
      const card = document.createElement('div');
      card.className = 'product-card';

      // Наполняем карточку данными текущего элемента (item)
      card.innerHTML = `
        <div class="image-container">
          <img src="${item.images[0]}" alt="${item.name}" class="product-image">
        </div>

        <div class="product-info">
          <h2 class="product-title">
            <span class="emoji">🌶️🔥</span> ${item.name}
          </h2>
          <p class="product-description">
            ${item.description}
          </p>
        </div>

        <div class="divider"></div>

        <div class="product-footer">
          <div class="weight">
            <span class="scooter-icon">🛵</span> Вес: ${item.gram} г
          </div>
          <div class="price-favorites">
            <span class="price">${item.price} c</span>
            <button class="favorite-btn" aria-label="Добавить в избранное">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </button>
          </div>
        </div>
      `;

      // Добавляем готовую карточку в контейнер на странице
      container.appendChild(card);
    }
  } catch (error) {
    console.error('Не удалось загрузить меню:', error);
  }
}

// Вызов функции
getMenu();

document.querySelector(".add-btn").onclick = () => {
  window.location.href = "/lesson13/add.html";
}
