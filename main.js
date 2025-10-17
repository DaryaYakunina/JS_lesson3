// Уровень простой

// Задача 1. Способ 1
/* const userAge = prompt("Введите свой возраст:");
if (userAge<18) 
    alert("Доступ запрещен!");
else
    alert("Доступ разрешен!"); */

// Задача 1. Способ 2
/* const userAge = prompt("Введите свой возраст:");
if (userAge<18) alert("Доступ запрещен!");
if (userAge>=18) alert("Доступ разрешен!"); */

// Задача 1. Способ 3
/* const userAge = prompt("Введите свой возраст:");
userAge<18 ? alert("Доступ запрещен!") : alert("Доступ разрешен!"); */


// Задача 2
/* const dayWeekNumber  = prompt("Введите номер дня недели:");
switch (Number(dayWeekNumber))
{
    case 1:
        alert("Понедельник");
        break;
    case 2:
        alert("Вторник");
        break;
    case 3:
        alert("Среда");
        break;
    case 4:
        alert("Четверг");
        break;
    case 5:
        alert("Пятница");
        break;
    case 6:
        alert("Суббота");
        break;
    case 7:
        alert("Воскресенье");
        break;
    default:
        alert("Ошибка: такого дня нет!");
        break;
}
 */


// Задача 3
/* let numberValue = 1
while (numberValue<6) {
    console.log(numberValue);
    numberValue++;
} */


// Задача 4
/* for (let i=1; i<=10; i++)
{
    console.log(i + '^2 = ' + (i*i));
} */



// Уровень умеренный

// Задача 1
/* const isAdmin = true;
const hasToken = false;

if (isAdmin||hasToken) 
    console.log("Доступ разрешен");
else 
    console.log("Нет доступа"); */


// Задача 2
/* const x = 12;

if (x>=10 && x<=20 && x!=15) 
    console.log("x находится в нужном диапазоне");
else 
    console.log("x НЕ находится в нужном диапазоне"); */


// Задача 3
/* const N = prompt("Введите целое число:");
let counter = N;

while (counter>=0)
{
    console.log(counter);
    counter--;
} */


// Задача 4
/* for (let i=1; i<=10; i++)
{
    if (i===7) continue;
    if (i===9) break;
    console.log(i);
} */


// Задача 5
/* const a = 3;
const b = 7;
const c = 6;

let max = a;

if (b>max) max = b;
if (c>max) max = c;

console.log("Длина наибольшего отрезка равна " + max + ".") */



// Уровень сложный

// Задача 1
/* const temperature = 77;

if (temperature < -30) console.log("Оставайтесь дома!");
if ((temperature >= -30) && (temperature < -10)) console.log("Сегодня холодно");
if ((temperature >= -10) && (temperature < 5)) console.log("Не холодно");
if ((temperature >= 5) && (temperature < 15)) console.log("Тепло");
if ((temperature >= 15) && (temperature < 25)) console.log("Очень тепло");
if ((temperature >= 25) && (temperature < 35)) console.log("Жарко");
if (temperature >= 35) console.log("Пекло!"); */


// Задача 2
/* const role  = 'manager';

switch (role)
{
    case 'admin':
        console.log("Добро пожаловать, администратор!");
        break;
    case 'manager':
        console.log("Привет, менеджер!");
        break;
    case 'user':
        console.log("Рады видеть вас снова!");
        break;
    case 'guest':
        console.log("Пожалуйста, войдите в систему");
        break;
    default:
        console.log("Ошибка");
        break;
}*/


// Задача 3
/* const carCount = 50;
const M = 6;
let currentCarCount = carCount;
let currentDay = 1;

while (currentCarCount >= M)
{
    currentCarCount = Math.trunc(currentCarCount/2);
    currentDay++;
}

console.log('На ' + currentDay + ' день количество машин стало меньше ' + M); */


// Задача 4.1
for (let yearCounter = 0;; yearCounter++)
{
    if (yearCounter === 1961) {
        console.log('Год первого полета человека в космос - ' + yearCounter);
        break;
    }   
} 


// Задача 4.2
/* let count = 0;

for (let i=1800; i<=2020; i++)
{
    if (i%4 === 0) count++;
} 

console.log('Между 1800 годом и 2020 годом ' + count + ' високосных'); */

