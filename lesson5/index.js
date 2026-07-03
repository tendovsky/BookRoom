//tema 1 data type (тип данных) 8 languages JS
//number, string, boolean (true, false), null, undefined, object, symbol, bigint.

const   text = "Mackbook Pro"

const a = 3200;
const b = 2000;
const c = a+b;
console.log(`Стоимость: ${c} KGS`);

const phone = {
    // key: value
    name: "Iphone 13 Pro",
    price: 30000,
    colors: ["black", "white"],
    inStock: true
}
console.log("Смартфоны:" + phone.name +"color:" + phone.colors[0]);
console.log("Смартфоны:" + phone.name +"color:" + phone.colors[1]);

// conditions 3 (условия) if-else, switch-case, ?:
// const personName = prompt("Enter your name");
// if (personName === "Ayana") {
//     // true
//     alert(`${personName} Вы авторизованы `);
// }else{
//     // false
//     alert(`${personName} вы не авторизованы `);
// }

switch (personName) {
    case "Ayana": {
        alert(`${personName} вы авторизованы`);
    }
    break;
    default: {
        alert(`$(personName) вы не авторизованы`)
    }
}
// function 3