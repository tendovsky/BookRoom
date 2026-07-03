const URL = 'https://6a41e5667602860e652082b6.mockapi.io/api/v1/menu';
// Элементы формы
const foodForm = document.getElementById('food-form');
const dishIdInput = document.getElementById('dish-id');
const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');
const gramInput = document.getElementById('gram');
const descInput = document.getElementById('description');
const imageInput = document.getElementById('image');

const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const tableBody = document.getElementById('menu-table-body');

// 1. Функция получения и отрисовки таблицы блюд через for...of
async function fetchAndRenderMenu() {
  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error('Ошибка загрузки данных');
    const menuItems = await response.json();

    tableBody.innerHTML = '';

    // Используем цикл for...of для генерации строк таблицы
    for (const item of menuItems) {
      const tr = document.createElement('tr');
      const imgUrl = item.images && item.images[0] ? item.images[0] : 'https://placehold.co/50x50?text=Нет+фото';

      tr.innerHTML = `
        <td><img src="${imgUrl}" alt="${item.name}" class="table-img"></td>
        <td><strong>${item.name}</strong></td>
        <td>${item.price} c</td>
        <td>${item.gram} г</td>
        <td class="table-desc">${item.description}</td>
        <td>
          <div class="actions-btns">
            <button class="edit-btn" onclick="prepareEdit('${item.id}', '${encodeURIComponent(JSON.stringify(item))}')">✏️</button>
            <button class="delete-btn" onclick="deleteDish('${item.id}')">❌</button>
          </div>
        </td>
      `;
      tableBody.appendChild(tr);
    }
  } catch (error) {
    console.error(error);
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:red;">Ошибка загрузки данных</td></tr>`;
  }
}
// 2. Обработчик отправки формы (Добавление ИЛИ Редактирование)
foodForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const id = dishIdInput.value;
  const foodData = {
    createdAt: new Date().toISOString(),
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    gram: Number(gramInput.value),
    description: descInput.value.trim(),
    images: [imageInput.value.trim()]
  };

  try {
    let response;

    if (id) {
      // Если ID есть — это РЕДАКТИРОВАНИЕ (PUT)
      response = await fetch(`${URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(foodData)
      });
    } else {
      // Если ID нет — это СОЗДАНИЕ (POST)
      response = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(foodData)
      });
    }

    if (response.ok) {
      alert(id ? 'Блюдо успешно обновлено!' : 'Блюдо успешно добавлено!');
      resetFormState();
      fetchAndRenderMenu();
    } else {
      alert('Что-то пошло не так на сервере.');
    }
  } catch (error) {
    console.error(error);
  }
});
// 3. Функция подтягивания данных в форму для редактирования
window.prepareEdit = (id, encodedData) => {
  const item = JSON.parse(decodeURIComponent(encodedData));

  // Заполняем поля формы данными выбранного товара
  dishIdInput.value = item.id;
  nameInput.value = item.name;
  priceInput.value = item.price;
  gramInput.value = item.gram;
  descInput.value = item.description;
  imageInput.value = item.images && item.images[0] ? item.images[0] : '';

  // Меняем интерфейс формы на "Редактирование"
  formTitle.textContent = 'Редактировать блюдо';
  submitBtn.textContent = 'Сохранить изменения';
  cancelBtn.style.display = 'block';

  // Плавный скролл к форме, чтобы пользователь заметил изменения
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
// 4. Функция удаления блюда (DELETE)
window.deleteDish = async (id) => {
  if (!confirm('Вы уверены, что хотите удалить это блюдо?')) return;

  try {
    const response = await fetch(`${URL}/${id}`, { method: 'DELETE' });
    if (response.ok) {
      fetchAndRenderMenu();
    } else {
      alert('Не удалось удалить товар.');
    }
  } catch (error) {
    console.error(error);
  }
};
// 5. Отмена редактирования (Сброс формы)
cancelBtn.addEventListener('click', resetFormState);
function resetFormState() {
  foodForm.reset();
  dishIdInput.value = '';
  formTitle.textContent = 'Добавить новое блюдо';
  submitBtn.textContent = 'Добавить блюдо';
  cancelBtn.style.display = 'none';
}

// Запуск при старте страницы
fetchAndRenderMenu();
