const pizzas = [
    {
        name:"Пицца с сыром",
        price: 480 ,
        image:"https://media.dodostatic.net/image/r:584x584/11ee7d600bc7b9f1b6888af021e5c198.webp"
    },

    {
        name:"Пепперони фреш",
        price: 520 ,
        image:"https://media.dodostatic.net/image/r:584x584/11eee203876d817b90fb82ea8158bf5d.webp"
    }
]
const  pz_container = document.querySelector(".pizza-container");

for(let i = 0; i < pizzas.length; i++){
    pz_container.innerHTML +=`
     <div class="pizza-card">
        <div class="image-container">
          <span class="badge">новинка</span>
          <img src="${pizzas[i].image}" alt="Пицца с Тунцом" class="pizza-img">
        </div>

        <div class="card-content">
          <h2 class="pizza-title">${pizzas[i].name}</h2>
          <button class="price-button">${pizzas[i].price}</button>
        </div>
      </div>`;
}
