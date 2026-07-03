const recipesContainer = document.getElementById('recipesContainer');
const searchInput = document.getElementById('searchInput');

// Главная функция для получения рецептов
async function fetchRecipes(searchQuery = '') {
    try {
        // Если есть поисковый запрос, используем эндпоинт поиска, иначе — берем все рецепты
        let url = 'https://dummyjson.com/recipes';
        if (searchQuery) {
            url = `https://dummyjson.com/recipes/search?q=${searchQuery}`;
        }

        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Ошибка при загрузке данных');
        }

        const data = await response.json();
        displayRecipes(data.recipes);

    } catch (error) {
        console.error(error);
        recipesContainer.innerHTML = `<p class="loading" style="color: red;">Не удалось загрузить рецепты. Попробуйте позже.</p>`;
    }
}

// Функция для вывода рецептов на страницу
function displayRecipes(recipes) {
    // Если ничего не найдено
    if (recipes.length === 0) {
        recipesContainer.innerHTML = '<p class="loading">Рецепты не найдены 😢</p>';
        return;
    }

    // Генерируем HTML для каждой карточки
    recipesContainer.innerHTML = recipes.map(recipe => {
        // Ограничим вывод ингредиентов первыми пятью, чтобы карточки не были гигантскими
        const ingredientsList = recipe.ingredients
            .slice(0, 5)
            .map(ing => `<li>${ing}</li>`)
            .join('');

        return `
            <div class="recipe-card">
                <img class="recipe-image" src="${recipe.image}" alt="${recipe.name}">
                <div class="recipe-content">
                    <h3 class="recipe-title">${recipe.name}</h3>
                    
                    <div class="recipe-info">
                        <span>⏱️ ${recipe.prepTimeMinutes + recipe.cookTimeMinutes} мин</span>
                        <span>⭐ ${recipe.rating}</span>
                        <span>🔥 ${recipe.difficulty}</span>
                    </div>

                    <div class="recipe-details">
                        <h4>Ингредиенты:</h4>
                        <ul>
                            ${ingredientsList}
                            ${recipe.ingredients.length > 5 ? '<li>...and something else </li>' : ''}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Слушатель событий для поиска (сработает при вводе текста)
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    fetchRecipes(query);
});

// Запускаем первичную загрузку при старте страницы
fetchRecipes();