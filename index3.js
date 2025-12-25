// quyida keltirilgan ma'lumotlarni unli harf bilan boshlanganlarini katta harfga (faqat birinchi harfini) o'zgartirib. undosh harfdagilarini
// Barchasini katta harfda chiqarsin

// quyidagi ma'lumotlarni ichidan faqatgina juf songa bolinadiganlarini ajratib bir biriga ko'paytiring

// let numbers = [3,4,5,6,6,7,8,9];
// let result = numbers.filter((n) => n % 2 === 0);
// console.log(result)

// 2) Berilgan  talabalar raqamlari orqali juft sonlilarini bir guruhga ajrating:

// let student = [234, 235, 236, 237, 238];
// let result = student.filter((n) => n %2 ===0)
// console.log("Ushbu "+result+" talabalar A guruhda")
// function



// maxsus bir maxsulot uchun aksiya o'tkazilmoqda, har bir foydalanuvchining id raqami oxiri juft bilan tugasa 15% chegirma , agar toq bo'lsa 3 ta maxsulotga 5 % dan chegirma bersin.
// foydalanuvchi id raqamlarini esa random chiqarsin ( 4xonalik)  



// // 1. Maxsulot narxi
// function calculateDiscount(price) {
//   let id = Math.floor(Math.random() * 9000) + 1000;
//   console.log("ID:", id);

//   if (id % 2 === 0) {
//     console.log("15% chegirma");
//     console.log("To'lanadi:", price * 0.85);
//   } else {
//     console.log("3 ta mahsulotga 5% dan chegirma");
//     console.log("To'lanadi:", price * 0.85);
//   }
// }

// // functionni chaqiramiz
// calculateDiscount(100000);
let numbers = [1,2,3,4,5,6,7,8,9,10];

let result = numbers.find((st) => st.age)