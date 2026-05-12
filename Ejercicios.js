//EJERCICIO 1
let myFavoriteHero = "Hulk";

let x = 50;

let h = 5;

let y = 10;

let z = h + y;

/* console.log(myFavoriteHero);
console.log(x);
console.log(h);
console.log(y);
console.log(z); */

//EJERCICIO 2
const character = {name: 'Jack Sparrow', age: 10};
character.age = 25;

let firstName = 'Jon';
let lastName = 'Snow';
let age = 24;

const toy1 = {name: 'Buss myYear', price: 19};
const toy2 = {name: 'Rallo mcKing', price: 29};
let sumaToys = toy1.price + toy2.price;

let globalBasePrice = 10000;
const car1 = {name: 'BMW m&m', basePrice: 50000, finalPrice: 60000};
const car2 = {name: 'Chevrolet Corbina', basePrice: 70000, finalPrice: 80000};
globalBasePrice = 25000;
car1.finalPrice = car1.basePrice + globalBasePrice;
car2.finalPrice = car2.basePrice + globalBasePrice;

/* console.log(character.age);
console.log(sumaToys);
console.log(`Soy ${firstName} ${lastName}, tengo ${age} años y me gustan los lobos.`);
console.log(car1);
console.log(car2); */

//EJERCICIO 3
let multiplicacion = 10*5;

let division = 10/2

let restoDivision = 15%9;

let p = 10;
let j = 5;
let o = p + j;

let c = 10;
let m = 5;
let i = c*m;

/* console.log(multiplicacion);
console.log(division);
console.log(restoDivision);
console.log(o);
console.log(i); */

//EJERCICIO 4
const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
/* console.log(avengers[0]); */

avengers.splice(0, 1, "IRONMAN");
/* console.log(avengers);

console.log(avengers.length); */

const rickAndMortyCharacters = ["Rick", "Beth", "Jerry"];
rickAndMortyCharacters.push("Morty");
rickAndMortyCharacters.push("Summer");
/* console.log(rickAndMortyCharacters);
console.log(rickAndMortyCharacters[4]); */

rickAndMortyCharacters.push("Lapiz Lopez");
rickAndMortyCharacters.pop();
/* console.log(rickAndMortyCharacters[0]);
console.log(rickAndMortyCharacters[4]); */

rickAndMortyCharacters.splice(1, 1);
/* console.log(rickAndMortyCharacters); */

//EJERCICIO 5
const number1 = 10;
const number2 = 20;
const number3 = 2;

// ejemplo
if(number1 === 10){
    /* console.log('number1 es estrictamente igual a 10') */
}

if (number2/number1 === 2) {
  /* console.log("number2 dividido entre number1 es igual a 2"); */
}

if (number1 !== number2) {
  /* console.log("number1 es estrictamente distinto a number2"); */
}

if (number3 != number1) {
  /* console.log("number3 es distinto number1"); */
}

if (number3 * 5 === number1) {
  /* console.log("number3 por 5 es igual a number1"); */
}

if ((number3 * 5 === number1) && (number1 * 2 === number2)) {
  /* console.log("number3 por 5 es igual a number1 Y number1 por 2 es igual a number2"); */
}

if ((number2 / 2 === number1) || (number1 / 5 === number3)) {
  /* console.log("number2 entre 2 es igual a number1 O number1 entre 5 es igual a number3"); */
}

//EJERCICIO 6
for (let i = 0; i <= 9; i++) {
    /* console.log(i); */
}

for (let i = 0; i <= 9; i++) {
    /* if (i % 2 === 0) {
        console.log(i);
    } */
}

for (let i = 1; i <= 10; i++) {
    /* if (i < 10) {
        console.log('Intentando dormir 🐑');
    } else {
        console.log('Dormido!');
    } */
}

//EJERCICIO 7
function getMaxNumber (numberOne, numberTwo) {
  console.log(Math.max (numberOne, numberTwo));
}

//EJERCICIO 8
const avengersNew = ['Hulk', 'Thor', 'IronMan', 'Captain A.', 'Spiderman', 'Captain M.'];
let stringLength = [];
let string = '';
function findLongestWord (param) {
    for (let j = 0; j < param.length; j++) {

  if (param[j].length > string.length) {
    string = param[j];
  }
}
  /* console.log(string); */
}

findLongestWord(avengersNew);

/* En un array de strings con varios strings que tienen la misma longitud, devolver el primero. */

//EJERCICIO 9
const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumAll(param) {
  let sumaTotal = 0;
  for (let i = 0; i < param.length; i++) {
    sumaTotal = param[i] + sumaTotal;
  } 
  return sumaTotal;
}

/* console.log(sumAll(numbers)); */

//EJERCICIO 10
const numbers1 = [12, 21, 38, 5, 45, 37, 6];
function average(param) {
  let media = 0;
  for (let i = 0; i < param.length; i++) {
    media = param[i] + media;
  }
  return media / param.length;
}

/* let result = average(numbers1);
console.log(result); */
/* console.log(average(numbers1)); */

//EJERCICIO 11
const mixedElements = [6, 1, 'Rayo', 1, 'vallecano', '10', 'upgrade', 8, 'hub'];

function averageWord(param) {
  let sumaTotal = 0;
  for (let i = 0; i < param.length; i++) {  
    if (typeof param[i] === "number") {
      sumaTotal = param[i] + sumaTotal;
    } else if (typeof param[i] === "string") {
      sumaTotal = sumaTotal + param[i].length;
    } else {
      return;
    }
  }
  return sumaTotal;
}

/* let result = averageWord(mixedElements);
console.log(result); */

//EJERCICIO 12
const duplicates = ['sushi', 'pizza', 'burger', 'potatoe', 'pasta', 'ice-cream', 'pizza', 'chicken', 'onion rings', 'pasta', 'soda'];

function removeDuplicates(param) {
  for (let i = 0; i < param.length; i++) {
    let palabra = param[i];

    for (let j = i + 1; j < param.length; j++) {
      if (param[j] == palabra) {
        param.splice(j, 1);
      }
    }
  }
  return duplicates;
}

/* let arrayModificado = removeDuplicates(duplicates);
console.log(arrayModificado); */

/* removeDuplicates(duplicates);
console.log(duplicates); */

//EJERCICIO 13
const nameFinder = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function finderName(param) {
let existenciaNombre = false;
let posicionNombre = 0;
  for (let i = 0; i < param.length; i++) {
    if (nombreBuscado == param[i]) {
      existenciaNombre = true;
      posicionNombre = param.indexOf(nombreBuscado);
    }
  }
  return console.log(existenciaNombre, posicionNombre);
}

let nombreBuscado = "Steve";

/* finderName(nameFinder); */

//EJERCICIO 14
const counterWords = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'upgrade',
  'code'
];

function repeatCounter(param) {
  const result = {};

  for (let i = 0; i < param.length; i++) {
    const word = param[i];

    if (result[word] >= 1) {
      result[word]++;
    } else {
      result[word] = 1;
    }
  }

  return result;
}

/* console.log(repeatCounter(counterWords)); */

//EJERCICIO 15
const products = ['Camiseta de Pokemon', 'Pantalón coquinero', 'Gorra de gansta', 'Camiseta de Basket', 'Cinrurón de Orión', 'AC/DC Camiseta'];

for (let i = 0; i < products.length; i++) {
  if (products[i].includes("Camiseta")) {
    /* console.log(products[i]); */
  }
}

//EJERCICIO 16
/* const placesToTravel = ['Japon', 'Venecia', 'Murcia', 'Santander', 'Filipinas', 'Madagascar']; */

/* for (const place of placesToTravel) {
  console.log(place);
} */

//EJERCICIO 17
const alien = {
    name: 'Wormuck',
    race: 'Cucusumusu',
    planet: 'Eden',
    weight: '259kg'
};

for (const clave in alien) {
  /* console.log(`${clave}: ${alien[clave]}`); */
}

//EJERCICIO 18
const placesToTravel = [{id: 5, name: 'Japan'}, {id: 11, name: 'Venecia'}, {id: 23, name: 'Murcia'}, {id: 40, name: 'Santander'}, {id: 44, name: 'Filipinas'}, {id: 59, name: 'Madagascar'}];

for (let i = 0; i < placesToTravel.length; i++) {
  if (placesToTravel[i]["id"] === 11 || placesToTravel[i]["id"] === 40) {
    placesToTravel.splice(i, 1);
    i = 0;
  }
}

/* console.log(placesToTravel); */

//EJERCICIO 19
/* const toys = [
{id: 5, name: 'Buzz MyYear'}, 
{id: 11, name: 'Action Woman'}, 
{id: 23, name: 'Barbie Man'}, 
{id: 40, name: 'El gato con Guantes'},
{id: 40, name: 'El gato felix'}
]; */

/* for (let i = 0; i < toys.length; i++) {
  if (toys[i].name.includes('gato')) {
    toys.splice(i, 1);
    i--;
  }
} */

/* console.log(toys); */

//EJERCICIO 20
const popularToys = [];
const toys = [
	{id: 5, name: 'Buzz MyYear', sellCount: 10}, 
	{id: 11, name: 'Action Woman', sellCount: 24}, 
	{id: 23, name: 'Barbie Man', sellCount: 15}, 
	{id: 40, name: 'El gato con Guantes', sellCount: 8},
	{id: 40, name: 'El gato felix', sellCount: 35}
];

for (const toy of toys) {
  if (toy.sellCount > 15) {
    popularToys.push(toy);
  }
}

/* console.log(popularToys); */

//EJERCICIO 21
const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];

/* for (const user of users) {
  if (user['years'] < 18) {
    console.log(`${user.name} Usuarios menores de edad`);
  } else {
    console.log(`${user.name} Usuarios mayores de edad`);
  }
} */

//EJERCICIO 22
const fruits = ["Strawberry", "Banana", "Orange", "Apple"];
const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

for (let i = 0; i < foodSchedule.length; i++) {
  if (foodSchedule[i].isVegan === false) {
    foodSchedule[i].name = fruits.splice(0, 1)[0];
    foodSchedule[i].isVegan = true;
  }
}

/* console.log(foodSchedule);
console.log(fruits); */

//EJERCICIO 23
const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
];

const películaPequeña = [];
const películaMediana = [];
const películaGrande = [];

for (const movie of movies) {
  if (movie.durationInMinutes < 100) {
    películaPequeña.push(movie);
  } else if (movie.durationInMinutes > 100 && movie.durationInMinutes < 200) {
    películaMediana.push(movie);
  } else if (movie.durationInMinutes > 200) {
    películaGrande.push(movie);
  }
}

/* console.log(películaPequeña);
console.log(películaMediana);
console.log(películaGrande); */

//EJERCICIO 24
const newProducts = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

let totalSellCount = 0;

for (let i = 0; i < newProducts.length; i++) {
  totalSellCount = newProducts[i].sellCount + totalSellCount; 
}

/* console.log(totalSellCount); */

//EJERCICIO 25
const oldProducts = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

let mediaVentas = 0;

for (let i = 0; i < oldProducts.length; i++) {
  mediaVentas = oldProducts[i].sellCount + mediaVentas; 
}

/* console.log(mediaVentas/oldProducts.length); */

//EJERCICIO 26
const goodProducts = [];
const badProducts = [];
const goodbaddProducts = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

for (const product of goodbaddProducts) {
  if (product.sellCount > 20) {
    goodProducts.push(product);
  } else {
    badProducts.push(product);
  }
}

/* console.log(goodProducts, badProducts); */