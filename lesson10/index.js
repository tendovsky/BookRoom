// fetch
// http methods GET, POST, PUT, DELETE
// https://6a278a09a84f9d39e908b082.mockapi.io/api/v1/cars

const api_url = "https://6a278a09a84f9d39e908b082.mockapi.io/api/v1/cars";

const div = document.querySelector(".cars");

// ()=> {}
   fetch(api_url)
   .then(( request) => {
    return request.json(); //json => js object
   }) 
   .then(( response ) => {
    console.log(response);
    for (const car of response) {
        div.innerHTML += `<div>
        <img src="${car.images[1]}" alt="">
        <h3>${car.name}</h3>
        <p>${car.description}</p>
        <p>${car.price_kg}</p>
        <p>${car.price_usd}</p>
    

        </div>`
        
    }
   }) 
