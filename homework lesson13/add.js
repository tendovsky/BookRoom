const url = 'https://6a43f5236dba791499aba9ac.mockapi.io/api/v1/GoldApple';

const form = document.getElementById('productForm');
const tableBody = document.getElementById('menu-table-body'); 
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

let editModeId = null;

// 1. ПОЛУЧЕНИЕ И ОТРИСОВКА ТОВАРОВ В ТАБЛИЦУ
async function fetchGoldAppleData() {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Ошибка сети при получении данных');
    
    const products = await response.json();
    tableBody.innerHTML = ''; 

    if (!products || products.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#999; padding: 20px;">Каталог пуст. Добавьте первый товар!</td></tr>`;
      return;
    }

    products.forEach(product => {
      let imgUrl = 'https://via.placeholder.com/50';
      if (product.images && product.images[0]) imgUrl = product.images[0];
      else if (product.image) imgUrl = product.image;

      const row = document.createElement('tr');
      row.innerHTML = `
        <td><img src="${imgUrl}" class="table-img" alt="" style="width:50px; height:50px; object-fit:contain;"></td>
        <td style="font-weight: 600;">${product.name || 'Без названия'}</td>
        <td style="color: #1a4329; font-weight: 700;">${product.price || 0} сом</td>
        <td style="max-width: 250px; color: #666; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${product.description || ''}">
          ${product.description || ''}
        </td>
        <td>
          <button class="btn-action-edit" title="Редактировать" onclick="startEdit('${product.id}', '${escapeHtml(product.name)}', ${product.price}, '${escapeHtml(imgUrl)}', '${escapeHtml(product.description)}')">✏️</button>
          <button class="btn-action-delete" title="Удалить" onclick="deleteProduct('${product.id}')">❌</button>
        </td>
      `;
      tableBody.appendChild(row);
    });

  } catch (error) {
    console.error('Ошибка рендера таблицы:', error);
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:red; padding: 20px;">Не удалось загрузить данные</td></tr>`;
  }
}

// 2. ОТПРАВКА ФОРМЫ (СОЗДАНИЕ / ОБНОВЛЕНИЕ)
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const productData = {
    name: document.getElementById('prodName').value,
    price: Number(document.getElementById('prodPrice').value),
    description: document.getElementById('prodDesc').value,
    images: [document.getElementById('prodImg').value],
    image: document.getElementById('prodImg').value 
  };

  try {
    submitBtn.innerText = 'Сохранение...';
    submitBtn.disabled = true;

    let response;
    
    if (editModeId) {
      response = await fetch(`${url}/${editModeId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
    } else {
      response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
    }

    if (response.ok) {
      resetFormState();
      fetchGoldAppleData(); 
    } else {
      alert('Ошибка при сохранении данных на сервере.');
    }
  } catch (error) {
    console.error(error);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerText = editModeId ? 'Сохранить изменения' : 'Создать товар';
  }
});

// 3. ПОДСТАНОВКА В ФОРМУ ПРИ РЕДАКТИРОВАНИИ
window.startEdit = function(id, name, price, img, desc) {
  editModeId = id;
  
  document.getElementById('prodName').value = name;
  document.getElementById('prodPrice').value = price;
  document.getElementById('prodImg').value = img;
  document.getElementById('prodDesc').value = desc;

  if (formTitle) formTitle.innerText = 'Редактирование товара';
  submitBtn.innerText = 'Сохранить изменения';
  if (cancelBtn) cancelBtn.style.display = 'inline-block';
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 4. УДАЛЕНИЕ
window.deleteProduct = async function(id) {
  if (!confirm('Вы действительно хотите удалить этот товар?')) return;

  try {
    const response = await fetch(`${url}/${id}`, { method: 'DELETE' });
    if (response.ok) {
      if (editModeId === id) resetFormState();
      fetchGoldAppleData();
    } else {
      alert('Не удалось удалить товар.');
    }
  } catch (error) {
    console.error(error);
  }
};

if (cancelBtn) {
  cancelBtn.addEventListener('click', resetFormState);
}

function resetFormState() {
  editModeId = null;
  form.reset();
  if (formTitle) formTitle.innerText = 'Новый товар';
  submitBtn.innerText = 'Создать товар';
  if (cancelBtn) cancelBtn.style.display = 'none';
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// Запуск при загрузке страницы
fetchGoldAppleData();