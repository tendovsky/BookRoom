const detectives = [
    {
        name:"Ричард Осман Человек, который умер дважды",
        price: 650 ,
        image:"https://static.sobaka.ru/images/image/01/56/97/58/_normal.jpg?v=1654690747"
    },

    {
        name:"Виктор Метос Жена убийцы",
        price: 650 ,
        image:"https://static.sobaka.ru/images/image/01/56/97/59/_normal.jpg?v=1654690826"
    },

    {
        name:"Роберт Гэлбрейт Дурная кровь",
        price: 650 ,
        image:"https://static.sobaka.ru/images/image/01/56/97/60/_normal.jpg?v=1654690860"
    },

    {
        name:"Пола Хокинс Тлеющий огонь",
        price: 850 ,
        image:"https://static.sobaka.ru/images/image/01/56/97/62/_normal.jpg?v=1654690993"
    }
]
const  dt_container = document.querySelector(".det-container");

for(let i = 0; i < detectives.length; i++){
    dt_container.innerHTML +=`
     <div class="det-card">
        <div class="image-container">
          <img src="${detectives[i].image}" alt="Дева" class="det-img">
        </div>

        <div class="card-content">
          <h2 class="det-title">${detectives[i].name}</h2>
          <button class="price-button">${detectives[i].price}</button>
        </div>
      </div>`;
}

const fantastics = [
    {
        name:"Джон Тенниел Алиса в стране чудес",
        price: 850 ,
        image:"https://blog.comfy.ua/wp-content/uploads/2019/06/Foto-4.jpg"
    },

     {
        name:"Жюль Верн Двадцать тысяч лье под водой",
        price: 700 ,
        image:"https://blog.comfy.ua/wp-content/uploads/2019/06/Foto-5.jpg"
    },

     {
        name:"Герберт Уэллс Война миров",
        price: 800 ,
        image:"https://blog.comfy.ua/wp-content/uploads/2019/06/Foto-7.jpg"
    },

     

]
const  fan_container = document.querySelector(".fn-container");

for(let i = 0; i < fantastics.length; i++){
    fan_container.innerHTML +=`
     <div class="fn-card">
        <div class="image-container">
          <img src="${fantastics[i].image}" alt="Дева" class="fn-img">
        </div>

        <div class="card-content">
          <h2 class="fn-title">${fantastics[i].name}</h2>
          <button class="price-button">${fantastics[i].price}</button>
        </div>
      </div>`;
}

const romans = [
    {
        name:"Сара Джио Тихие слова любви",
        price: 850 ,
        image:"https://cdn.litres.ru/pub/c/cover_415/22966275"
    },

     {
        name:"Джейн Остин Доводы рассудка",
        price: 550 ,
        image:"https://cdn.litres.ru/pub/c/cover_415/6089337"
    },

     {
        name:"Юся Нова Секрет льда",
        price: 800 ,
        image:"https://cdn.litres.ru/pub/c/cover_415/71012977"
    },

     

]
const  rom_container = document.querySelector(".rm-container");

for(let i = 0; i < romans.length; i++){
    rom_container.innerHTML +=`
     <div class="rm-card">
        <div class="image-container">
          <img src="${romans[i].image}" alt="Гипотеза любви" class="rm-img">
        </div>

        <div class="card-content">
          <h2 class="rm-title">${romans[i].name}</h2>
          <button class="price-button">${romans[i].price}</button>
        </div>
      </div>`;
}

const klassics = [
    {
        name:"Джейн Остен Гордость и предубеждение",
        price: 950 ,
        image:"https://cdn.respublica.ru/uploads/00/00/00/24/di/b70c2dc3855dc4be.jpg?1435745412"
    },

     {
        name:"Александр Пушкин Евгений Онегин",
        price: 950 ,
        image:"https://cdn.respublica.ru/uploads/00/00/00/26/80/15c81dcccb171afa.jpg?1439816621"
    },

     {
        name:"Возвращение в Эдем Джон Стейнбек",
        price: 800 ,
        image:"https://static.sobaka.ru/images/image/01/40/47/91/_normal.jpg?v=1617617639"
    },

     

]
const  kla_container = document.querySelector(".kl-container");

for(let i = 0; i < klassics.length; i++){
    kla_container.innerHTML +=`
     <div class="kl-card">
        <div class="image-container">
          <img src="${klassics[i].image}" alt="Анна Каренина" class="rm-img">
        </div>

        <div class="card-content">
          <h2 class="kl-title">${klassics[i].name}</h2>
          <button class="price-button">${klassics[i].price}</button>
        </div>
      </div>`;
}

const improvings = [
    {
        name:"Джеймс Клир Атомные привычки",
        price: 450 ,
        image:"https://monster-book.com/sites/default/files/styles/sc200x275/public/books/atomnye-privychki.png?itok=JOrta-cr"
    },

     {
        name:"Хэл Элрод Магия утра",
        price: 750 ,
        image:"https://monster-book.com/sites/default/files/styles/sc200x275/public/books/magiya-utra.png?itok=vGLsYQ1x"
    },

     {
        name:"Джен Синсеро Ни сы",
        price: 800 ,
        image:"https://monster-book.com/sites/default/files/styles/sc200x275/public/books/ni-sy.png?itok=DNGd6zL_"
    },

     

]
const  self_container = document.querySelector(".sf-container");

for(let i = 0; i < improvings.length; i++){
    self_container.innerHTML +=`
     <div class="sf-card">
        <div class="image-container">
          <img src="${improvings[i].image}" alt="" class="sf-img">
        </div>

        <div class="card-content">
          <h2 class="sf-title">${improvings[i].name}</h2>
          <button class="price-button">${improvings[i].price}</button>
        </div>
      </div>`;
}

const psihologiya = [
    {
        name:"Роберт Чалдини Психология влияния",
        price: 450 ,
        image:"https://knigli.ru/wp-content/uploads/2020/10/oblozhka-knigi-psihologiya-vliyaniya.jpg"
    },

     {
        name:"Роман Решетов Время никогда не ждет",
        price: 750 ,
        image:"https://knigli.ru/wp-content/uploads/2022/02/oblozhka-knigi-vremya-nikogda-ne-zhdyot-585x878.jpg"
    },

     {
        name:"Алексей Корнелюк Наперегонки со счастьем",
        price: 800 ,
        image:"https://knigli.ru/wp-content/uploads/2021/05/oblozhka-knigi-naperegonki-so-schastem.jpg"
    },

     

]
const  psi_container = document.querySelector(".ps-container");

for(let i = 0; i < psihologiya.length; i++){
    psi_container.innerHTML +=`
     <div class="ps-card">
        <div class="image-container">
          <img src="${psihologiya[i].image}" alt="" class="ps-img">
        </div>

        <div class="card-content">
          <h2 class="ps-title">${psihologiya[i].name}</h2>
          <button class="price-button">${psihologiya[i].price}</button>
        </div>
      </div>`;
}
