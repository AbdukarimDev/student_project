// 1) Spread opperatorlari arraylarni ichidagi ma'lumotlarni stringdan chiqarib birlashtiradi. 
// let students = ["abdukarim", "Nodirbek"]
// let teachers = ["Anvarjon", "Muhammadjon"]
// console.log(...students, ...teachers)

// 2) rest operatorlari esa bir obyektning davomidan ma'lumot qo'shmoqchi bo'lganimizda ishlatamiz
// let teachers = {name: "sardor", age: 19}
// let result = {...teachers, lang: "Uzbek"}
// console.log(result)


// 3) let students = ["Abdukarim", "Nodirbek", "Akmaljon"]
// students.push("Salom")    //Oxiridan qo'shadi
// students.unshift("Ilyoskhon") //Boshidan qo'shadi

// 4) students.pop()            //Ma'lumotni oxiridan bitta olib tashlaydi
// students.shift()          // Boshidan bitta ma'lumot olib tashlaydi
// console.log(students)


//5) Object.keys() - Objectni ichida qanday keylari borligini chiqarib beradi. 
// let user = { name: "Jahongir", age:20 };
// console.log(Object.keys(user));            //Arrayni ichida qanday keylari borligini chiqarib beradi.
// console.log(Object.entries(user)); 

// 6) 


// Masalalar

// 1) Spread opperatorlaridan foydalanib quyidagi ma'lumotlarni jamlang:

// let fanlar = ["Ona tili", "rus tili", "Matematika"]
// let ustozlar = ["Anvar ustoz", "Sohiba Rahimova", "Nigora Talibjanova"]
// console.log(...fanlar,...ustozlar)

// 2) Quyidagi ma'umotga rest operatorlaridan foydalanib oxiriga Country: "Uzbek" ni qo'shing

// let users = [
//     {name: "Abdukarim", age: 20, },
//     {name: "Anvarjon", age: 24, },
//     {name: "Holmurod", age: 25, },  
//     {name: "Sardor", age: 19, } 
// ]
// let result = {...users, Country: "Uzbek"}
// console.log(result)

// 3) Quyida berilgan ma'lumotlarning oxiriga "Ona tili", "Rus tili" ni qo'shing va boshidan bitta o'chirib yuboring
// let fanlar = ["Matematika", "Geografiya", "Fizika"]
// fanlar.push("Ona tili", "Rus tili")
// fanlar.shift()
// console.log(fanlar)

// 4) Quyida berilgan ma'lumotlarning oxiridan o'chirib boshiga "Ona tili", "Rus tili" ni qo'shing 
// let fanlar = ["Matematika", "Geografiya", "Fizika"]
// fanlar.pop()
// fanlar.unshift("Ona tili", "Rus tili")
// console.log(fanlar)

// 5) Quyidagi objectning ichidagi qanday keylari borligini consolega chiqaring

// let user = {name: "Abdukarim", age: 20, Contry: "Uzbekistdan"}
// console.log(Object.keys(user))


// 6) For loop - jarayonni ber necha marta yurgizish uchun qisqagina foydalanish usuli (repetition)
// for (let i=0; i<=5; i++) {
//     console.log("Number: ", 1)
// }

// let i = 4;

// while (i <= 5) {
//     console.log(i);
//     i++;
// }

// 7) people ichidan yoshi 30 dan katta birinchi odamni toping.

// let people = [
//   { name: "Ali", age: 22 },
//   { name: "Qudrat", age: 28 },
//   { name: "Nozim", age: 35 },
//   { name: "Hasan", age: 40 }
// ];

// let found;

// for (let i = 0; i < people.length; i++) {
//     if (people[i].age > 30) {
//         found = people[i];
//         break
//     }
// }
// console.log(found)

// 8) 
// let fruits = ["Apple", "Banna", "Nok"]
//  for (let meva of fruits) {
//     console.log(meva)
//  }

// 8) Quyida nomi 4 ta harfdan uzun bo'lgan mevalarni consolega chiqarsin

// let fruits = ["Apple", "Banna", "Nok", "Anor"];

// for(let meva of fruits) {
//     if (meva.length>4) {
//         console.log(meva)
//     }
// }


// 9) Barcha meva nomlarini katta harf bilan chiqarsin
// let fruits = ["Apple", "Banna", "Nok"];

// for (let meva of fruits) {
//   console.log(meva.toUpperCase());
// }


//10)  Berilgan ma'lumotning har birining oxiriga = role: "user" ni qo'shib, va 18 yoshdan kattalar va active 
//      bo'lganlarni chiqaring, va chiqgan natijadan esa faqatina namelarini chiqaring (for...of) bilan

// let users = [
//   { name: "Ahmad", age: 17, active: true },
//   { name: "Qudratillo", age: 22, active: false },
//   { name: "Nodirbek", age: 25, active: true },
//   { name: "Abdukarim", age: 19, active: true },
//   { name: "Aziz", age: 15, active: true },
//   { name: "Shohjaxon", age: 35, active: false }
// ];
// let role = users.map(user => ({
//     ...user,
//     role: "user"
// }));
// console.log(role)


// let filter = role.filter(user => user.age>18 && user.active === true

// );
// console.log(filter)

// for (let user of filter) {
//     console.log(user.name)
// }

let apiData = [
  { id: 1, title: "Post 1" },
  { id: 2, title: "Post 2" }
];

let titles = apiData.map(post => post.title);
console.log(titles)