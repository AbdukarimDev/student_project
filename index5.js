// 1) Filter - BU semestrda 5 ta fan olingan va ularning natijalari chiqgan, baholarning GPA larini o'zini hisoblab
// necha foiz grant yutganini consolega chiqarsin. (2 ~ 3 GPA gacha = 30% grant/ 3~ 4.2 gacha = 50%/ 4.2< bo'lsa = 100%; 
//Arraydagi ma'lumotlar quyidagicha:
//
// let subjects = [
//     { fan: "C++", baho: "A+", GPA: 3.5},
//     { fan: "Java", baho: "A+", GPA: 4},
//     { fan: "Writing", baho: "A+", GPA: 4.5},
//     { fan: "Elementary russian", baho: "A+", GPA: 4.5},
//     { fan: "Intermediate russian", baho: "A", GPA: 3}
// ];

// let totalGPA = subjects.reduce((sum, item) => sum + item.GPA, 0);
// let AverageGPA = totalGPA/subjects.length;

// if(AverageGPA>4.2) {
//     console.log("100% grant");
// } else if(AverageGPA>=3 && AverageGPA <=4.2) {
//     console.log("50% grant");
// } else if (AverageGPA >=2 && AverageGPA <3) {
//     console.log("30% grant")
// } else {
//     console.log("Grant yo'q")
// }
// console.log("Ortacah Gpa: ", AverageGPA);


//2) Mijoz do'kondan olgan mahsulotlar quyida keltirilgan, barcha narxlarni hisoblab Agar narx 50 000 wondan
//baland bo'lsa 5 % chegirma , agar 70000< bo'lsa 10%, agar 100 000 < bo'lsa = 15% chegirma deb chiqarsin. va
// chegirma narxini hisoblab bersin. 

// let product = [
//     {name: "Pomirod", price: 12000},
//     {name: "Banan", price: 15000},
//     {name: "go'sht", price: 17000},
//     {name: "ichimlik", price: 5000},
//     {name: "Non", price: 6000}
// ];

// let totalPice = product.reduce((sum, item) => sum+item.price,0);
// if (totalPice > 100000) {
//     console.log("15% chegirma bilan sizdan: " + (totalPice- totalPice* 0.15))
// } else if ( totalPice <= 100000 && totalPice >= 70000  ) {
//     console.log("10% chegirma bilan sizdan: " + ( totalPice-totalPice*0.10))
// } else if (totalPice < 70000 && totalPice >= 50000) {
//     console.log("5% chegirma bilan sizdan: " + (totalPice-totalPice*0.5))
// } else {
//     console.log("Sizga chegirma yo'q")
// }


// 3) Foydalanuvchilarning emaillari orqali ayni bir (vali@gmail.com) ni ma'lumotlarini chiqarsin

// let users = [
//   { id: 1, name: "Ali", email: "ali@mail.com" },
//   { id: 2, name: "Vali", email: "vali@mail.com" },
//   { id: 3, name: "Hasan", email: "hasan@mail.com" }
// ];

// let searchEmail = "vali@mail.com";
// let result = users.find((st) => st.email==="vali@mail.com")
// console.log(result)

//4) Faol bo'lgan foydalanuvchilarni ajratish:

// let users = [
//   { name: "Yohankim", active: true },
//   { name: "Lee Ing kyu", active: false },
//   { name: "Gustavo Edward", active: true },
//   { name: "Ruiz Sanchez", active: false }
// ];

// let activeUsers = users.filter(user => user.active === true);
// console.log(activeUsers)

//5) Mahsulotlar ichida narxi 1000 dan arzon mahsulot bormi yo‘qmi tekshirib consolega chiqaring

// let products = [
//   { name: "Phone", price: 5000 },
//   { name: "Mouse", price: 800 },
//   { name: "Keyboard", price: 1500 },
//   { name: "Mackbook", price: 2000}
// ];
// let result = products.some(product => product.price<1000);
// console.log(result)

// 6) Savatdagi mahsulotlarni narxini hisoblang

// let savat = [
//   { name: "Book", price: 120 },
//   { name: "Pen", price: 30 },
//   { name: "Notebook", price: 50 }
// ];
// let totalPrice = savat.reduce((total, item) => total + item.price, 0);
// console.log(totalPrice)

//7) Quyida berilgan mahsulotlar ichida apple bormi yoki yoqmi tekshiring:

// const fruits = ["banana", "orange", "apple", "grape"];
// let checkHave = fruits.includes("apple")
// console.log(checkHave)

//8) Quyida berilgan foydalanuvchilardan faqat online holatdagilarini oling, 
// keyin esa olingan foydalanuvchilarning yoshlari yig'indisini hisoblang
// kamida bittasi 18 yoshdan kichikmi tekshiring 

// const users = [
//   { name: "Ali", age: 20, online: true },
//   { name: "Vali", age: 17, online: true },
//   { name: "Hasan", age: 25, online: false },
//   { name: "Husan", age: 30, online: true }
// ];

// let onlineUsers = users.filter(user=> user.online===true);
// console.log(onlineUsers)
// let totalAge = onlineUsers.reduce((total, item)=> total +item.age, 0)
// console.log("Total age= " + totalAge)
// let littleAge = onlineUsers.some(usr => usr.age<18)
// console.log(littleAge)