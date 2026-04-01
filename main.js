 let colorInput = prompt ("Введите цвет (например: red, blue, green")

let h1 = document.querySelector('h1');

if (colorInput === "red" ||colorInput === "blue"  ||colorInput === "green" || colorInput === "yellow") {
    document.body.style.backgroundColor = colorInput;
    h1.innerText = "Фон изменён на " + colorInput;
} else {
    alert("Ошибка! Введите корректный цвет");
}

let trafficSignal = prompt("Введите 'Красный' или 'Зеленый'");

let redCircle = document.getElementById("red-circle");
let greenCircle = document.getElementById("green-circle");
let statusMessage = document.getElementById("status-text");

if (trafficSignal === "Красный") {
    redCircle.style.backgroundColor = "red";
    statusMessage.innerText = "STOP";
} else if (trafficSignal === "Зеленый") {
    greenCircle.style.backgroundColor = "green";
    statusMessage.innerText = "GO";
} else {
    alert("Нужно ввести именно 'Красный' или 'Зеленый'");
}