// function 
// global scope local scope
// console.log(44+44);


// function add() {
//     console.log(44+44);
// }

// add();
// add();


function shortName(lastName, firstName){
    console.log(lastName[0] + firstName[0]);    //конкатенация
}
shortName("Kurbanbekova", "Ayana")

// shortName("Kurbanbekova", "Ayana") KA

function countName(name){
    console.log(name +" " + name.length + " tamga");
}
countName("Ayana")

// countName("Ayana"){}  //5 tamga


// NaN (error) Not a Number=mistake
console.log("b" + "a" + + "a" + "a");
console.log(44 + undefined);


console.log(33 + parseInt("33"));
console.log(33 + Number("33"));
console.log(33 + parseFloat("33"));
console.log(33 + +"33");




