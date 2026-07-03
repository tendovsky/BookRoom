async function fetchGoldAppleData() {
  const url = 'https://6a43f5236dba791499aba9ac.mockapi.io/api/v1/GoldApple';
  const catalogContainer = document.getElementById('catalog');
  
  try {
    const response = await fetch(url);
    
    // Проверяем, успешен ли ответ (статус 200-299)
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    
    const products = await response.json();
    // Очищаем контейнер перед добавлением (на всякий случай)
        catalogContainer.innerHTML = '';
        // Тот самый цикл for...of для перебора массива товаров
        for (const product of products) {
          
          // Создаем элемент карточки
          const card = document.createElement('div');
          card.classList.add('product-card');

          // Наполняем карточку данными из текущего объекта product
          card.innerHTML = `
            <div class="image-container">
              <img class="product-image" src="${product.images[0]}" alt="${product.name}">
            </div>
            <p class="price">${product.price} сом</p>
            <h3 class="brand">${product.name}</h3>
            <p class="description" title="${product.description}">
              ${product.description}
            </p>
            <button class="add-to-cart-btn">
              В корзину
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                <path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.85-7.01L19.42 4l-3.86 7H8.53L4.27 2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z"/>
              </svg>
            </button>
          `;

          // Добавляем готовую карточку в каталог
          catalogContainer.appendChild(card);
        }
        
    console.log('Данные получены:', products);
    return products;
  } catch (error) {
    console.error('Не удалось загрузить данные:', error);
  }
}

// Вызов функции
fetchGoldAppleData();

document.querySelector('.btn-add').onclick = () => {
    window.location.href = "./add.html";
}