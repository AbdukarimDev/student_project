//1) Quyida keltirilgan talabalarning datalaridan foydalanib
// - Id raqamlarini sortlab chiqarsin
// - Va foydalanuvchilar ichida 21 yoshdan kattalar bo'lsa true chiqarsin

// let students = [
//     {id: 5918755, name: "Asadbek", age: 20, profesion: "Engineer"},
//     {id: 5918765, name: "Shavkat", age: 24, profesion: "Marketolog"},
//     {id: 5918734, name: "Umid", age:20, profesion: "Content Maker"},
//     {id: 5918723, name: "Abu Bakr", age: 19, profesion: "Gamer"},
//     {id: 5918776, name: "Ali", age:19, profesion: "Fitness Traner"}
// ];

// students.sort((a, b) => a.id -b.id);
// console.log(students)
// let users = students.some(usr=> usr.age>21)
// console.log(users)

//2) Kompaniya hodimlarining oylik maoshlari va datalari berilgan quyidagicha: va ularni
// yoshi 50 dan kattalarini hisoblab consoleda "Sizga bundan buyog'giga 13-oylik 2x beriladi" chiqarsin


// let workers = [
//     {Name: "Akmal", salary: 2600000, age: 55},
//     {Name: "Mixail", salary: 2500000, age: 45},
//     {Name: "Javohir", salary: 2300000, age: 55},
//     {Name: "Nodir", salary: 2000000, age: 25}
// ]

// let seniorWorkers = workers.filter(function (b) {
//     return b.age>50;
// });

// if (seniorWorkers.length > 0) {
//     console.log("Sizga bundan buyog'iga 13-oylik 2x beriladi");
// }

//3) avval concat bilan keyin esa spread opertatorlar bilan birlashtiring


// let a = [1, 2, 3];
// let b = [4, 5, 6];

// let qoshish = (a.concat(b));
// console.log(qoshish)

// let qoshish2 = [...a,...b];
// console.log(qoshish2)

//4) quyidagi foydalanuvchilar ichidan active holati true bo'lganlarini v 18 yoshdan kattalarini ajratib chiqaring: 
// let users = [
//   { name: "Ali", age: 17, active: true },
//   { name: "Vali", age: 20, active: false },
//   { name: "Hasan", age: 22, active: true },
//   { name: "Husan", age: 16, active: true }
// ];

// let usersActive = users.filter(user=> user.age>18 && user.active ===true);

// console.log(usersActive);

//5) Mahsulotlar ichidan id si 103 bo'lganini toping (find)
// let products = [
//   { id: 101, name: "Phone" },
//   { id: 102, name: "Laptop" },
//   { id: 103, name: "Tablet" }
// ];
// let searchProduct = products.find(product => product.id===103);
// console.log(searchProduct)


// 6) Talabalarni yoshiga qarab katta kichikga ajrating: 
// let students = [
//   { name: "mardon", age: 19 },
//   { name: "ahmadjon", age: 25 },
//   { name: "azizbek", age: 21 }
// ];
// let HightAge = students.sort((a, b) => a.age -b.age);
// console.log(HightAge)

//7) Mahsulotlardan narxi faqat 1000 kattasini oling, va ularning narxlarini sort qiling

// let items = [
//   { name: "Pen", price: 500 },
//   { name: "Book", price: 1500 },
//   { name: "Bag", price: 3000 },
//   { name: "Pencil", price: 300 },
//   { name: "Daftar", price: 1700 },
//   { name: "Tufli", price: 2000 },
//   { name: "Shim", price: 340 }
// ];
// let prices = items.filter(product=>product.price>1000);
// console.log(prices)
// let sorted = prices.sort((a,b) => a.price - b.price);
// console.log(sorted)


//8) Har bir foydalanuvchiga role: "user" ni qo'shib chiqing

// let people = [
//   { name: "Akmal", age: 20 },
//   { name: "Ahmad", age: 22 },
//   { name: "Nodir", age: 22 },
//   { name: "Qahramon", age: 21 },
//   { name: "Valijon", age: 23 },
//   { name: "Abdukarim", age: 25 },
//   { name: "Hamidullo", age: 27 },
//   { name: "Bekzod", age: 35 },
//   { name: "Azizbek", age: 15 },
//   { name: "Umidjon", age: 28 },
//   { name: "Ilyos", age: 10 },
//   { name: "Olloyorxon", age: 45 },
//   { name: "AbuBakr", age: 28 },
//   { name: "Ibrohim", age: 27 },
//   { name: "Sevara", age: 29 },
//   { name: "Odiljon", age: 32 }
// ];
// let updatedPeople = people.map(person => ({
//   ...person,      // original obyektni nusxalash
//   role: "user"     // yangi property qo'shish
// }));

// console.log(updatedPeople);
// console.log(people); 

// let [first, ...rest] = [1, 2, 3, 4, 5];
// console.log(first); // 1
// console.log(rest);  