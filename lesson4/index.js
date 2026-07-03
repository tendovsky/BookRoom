const btnRed = document.querySelector('.red-btn')

btnRed.onclick = function() {
    document.querySelector('.red-circle').style.backgroundColor = 'red';
    document.querySelector('.green-circle').style.backgroundColor = 'white';
    document.querySelector('.yellow-circle').style.backgroundColor = 'white';
}

const btnGreen = document.querySelector('.green-btn');

btnGreen.onclick = function() {
    document.querySelector('.red-circle').style.backgroundColor = 'white';
    document.querySelector('.green-circle').style.backgroundColor = 'green';
    document.querySelector('.yellow-circle').style.backgroundColor = 'white';
}

const btnYellow = document.querySelector('.yellow-btn');

btnYellow.onclick = function() {
    document.querySelector('.yellow-circle').style.backgroundColor = 'yellow';
    document.querySelector('.red-circle').style.backgroundColor = 'white';
    document.querySelector('.green-circle').style.backgroundColor = 'white';
}


//DOM(querySelector), Function