// fetch
// http methods GET, POST, PUT, DELETE
// http status codes 200 300 400 500
const api_url = "https://dummyjson.com/products";
// DOM - Document object model
const div = document.querySelector('.products');

// sync vs async
fetch(api_url)
.then((response) => {
    return response.json();
})
.then((data) => {
    console.log(data.products);
    for (const element of data.products) {
        div.innerHTML += `
        <div class="product-card">
            <div class="img-container">
                <img class="product-img" src="${element.images[0]}" alt="${element.title}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${element.title}</h3>
                <h5 class="product-price">$${element.price}</h5>
            </div>
        </div>
        `;
    }
});

const phone = {
    name: "Iphone 14 pro",
    price: 50000,
    color: "black"
}
const{name, price, color} = phone1;

console.log(name,price,color);