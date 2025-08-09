// -------------------------------------------------------------------
// const obj = {
//   addE: function (a, b) {
//     return a + b;
//   },

//   addD(a, b) {
//     return a + b;
//   },

//   addA: (a, b) => a + b,
// };
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// const {
//   address: {
//     title: { job },
//   },
// } = user;

// console.log(job);
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Oson darajadagi masalalar
// 1-masala

// function addToEnd(arr, value) {
//   let ar = [1, 2, 3, 4, 5, 6, 7, 8, 9];
//   ar.push(10);
//   console.log(ar);
// }

// addToEnd();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Oson darajadagi masalalar
// 2-masala

// function removeLast(arr) {
//   let ar = ["olma", "behi", "nok", "uzum"];

//   console.log("Kesib olindi |" + ar.pop("uzum"));
//   console.log(ar);
// }

// removeLast();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Oson darajadagi masalalar
// 3-masala

// function addToStart(arr, value) {
//   let ar = ["olma", "behi", "nok", "uzum"];

//   ar.unshift("yangi element");

//   console.log(ar);
// }

// addToStart();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Oson darajadagi masalalar
// 4-masala

// function removeFirst(arr) {
//   let ar = ["olma", "behi", "nok", "uzum"];

//   console.log("Bu element olib tashlandi: " + ar.shift("olma"));
//   console.log(ar);
// }

// removeFirst();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Oson darajadagi masalalar
// 5-masala

// function cleanString(str) {
//   let st = "      Abdulloh                     ";
//   console.log(st.trim());
// }

// cleanString();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Oson darajadagi masalalar
// 6-masala

// function shout(str) {
//   let st = "Abdulloh";

//   console.log(st.toUpperCase());
// }

// shout();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Oson darajadagi masalalar
// 7-masala

// function hasValue(arr, value) {
//   let n = prompt("Emailingi kiriting");

//   if (n.includes("@")) {
//     console.log("Bu email yaroqli!");
//   } else {
//     console.log("Bu email yaroqsiz!");
//   }
// }

// hasValue();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// O'rta darajadagi masalalar
// 8-masala
// function startsWithA(str) {
//   return str.toLowerCase().startsWith("a");
// }

// console.log(startsWithA("anor"));
// console.log(startsWithA("nok"));
// console.log(startsWithA("behi"));

// -------------------------------------------------------------------
// -------------------------------------------------------------------
// O'rta darajadagi masalalar
// 9-masala
// function containsApple(arr) {
//   return arr.includes("apple");
// }

// console.log(containsApple("apple"));

// -------------------------------------------------------------------
// -------------------------------------------------------------------
// O'rta darajadagi masalalar
// 10-masala

// const objct = {
//   name: "abdulloh",
//   age: 15,
// };

// console.log(Object.keys(objct));
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// O'rta darajadagi masalalar
// 11-masala
// const objctValues = {
//   name: "abdulloh",
//   age: 15,
// };

// console.log(Object.values(objctValues));
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// O'rta darajadagi masalalar
// 12-masala
// function removeSpaces(str) {
//   const helo =
//     " Lorem ipsum dolor sit  amet consecte          tur adipisicing elit. Odit,           doloribus.            ";

//   console.log(helo.replaceAll(" ", ""));
// }

// removeSpaces();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// O'rta darajadagi masalalar
// 13-masala
// function reverseArray(arr) {
//   let ar = [1, 2, 3, 4, 5];

//   console.log(ar.reverse());
// }

// reverseArray();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// O'rta darajadagi masalalar
// 14-masala
// function objectToEntries(obj) {
//   const ob = {
//     name: "Abdulloh",
//     age: 15,
//   };

//   console.log(Object.entries(ob));
// }

// objectToEntries();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Qiyin darajadagi masalalar
// 15-masala
// function hasAdmin(obj) {
//   const adm = {
//     admin: "Abdulloh",
//   };

//   console.log(adm.hasOwnProperty("admin"));
// }

// hasAdmin();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Qiyin darajadagi masalalar
// 16-masala
// function lastThree(str) {
//   let uchlik = "Men Abdulloh";
//   console.log(uchlik.slice(3));
//   console.log(uchlik);
// }

// lastThree();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Qiyin darajadagi masalalar
// 17-masala

function increaseAge(obj) {
  // Yosh yashiringan, toping va ko‘paytiring 👶➕
}
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Qiyin darajadagi masalalar
// 18-masala
// function addComma(str) {
//   let soz = "Salom dunyo";
//   console.log(
//     "Vergul qo'yilgan holati: " + soz.replaceAll("Salom dunyo", "Salom, Dunyo!")
//   );
//   console.log("Vergul qo'yilmagan holati: " + soz);
// }

// addComma();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Qiyin darajadagi masalalar
// 19-masala
// function lastBananaIndex(arr) {
//   let bana = ["olma", "nok", "behi", "banana", "uzum"];

//   console.log(bana.lastIndexOf("banana"));
// }

// lastBananaIndex();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Qiyin darajadagi masalalar
// 20-masala

// function sliceMiddle(arr) {
//   let kes = ["behi", "nok", "uzum", "kivi", "banana", "olma"];

//   console.log(kes.slice(2, 5));
// }

// sliceMiddle();
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Qiyin darajadagi masalalar
// 21-masala

// function shortenJS(str) {
//   let uzunSoz =
//     "Javascript bu interaktivlik qoshish uchun ishlatilinadi. Javascript yagoni brauzer tushuna oladigan tildir!. ";
//   console.log(uzunSoz.replaceAll("Javascript", "JS"));
// }

// shortenJS();
// -------------------------------------------------------------------
