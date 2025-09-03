'use strict';

let userName = prompt("Мене звуть Вікторія. Як ваше ім'я?");
let userAge = prompt(`${userName}, Введіть Ваш рік народження`);
let year = new Date().getFullYear();
let age = confirm(`Ваш вік: ${year - userAge}?`);
let number = prompt('Введіть сторону квадрата в сантиметрах');
let result = alert(`Периметр квадрата: ${number * number} см.`);
let radius = prompt('Введіть радіус кола в сантиметрах');
let circle = alert(`Площа кола: ${Math.round(Math.PI * radius * radius)} см. (або ${Math.PI * radius * radius} см.)`);
let dictance = prompt('Введіть відстань між пунктами в кілометрах');
let time = prompt('Введіть час в годинах');
let speed = alert(`Щоб встигнути, необхідно їхати зі швидкістю: ${Math.round(dictance / time)} км/год.`);
const wellEuros = 0.843;
let sum = prompt('Введіть суму в доларах');
let money = alert(`Після конвертації Ви отримаєте: ${sum * wellEuros} евро.`);





