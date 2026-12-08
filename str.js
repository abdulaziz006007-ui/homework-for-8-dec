// let ism = "Abdulloh Buxoriy";
// let unli = "aeiou";
// let count = 0;

// for (let i = 0; i < ism.length; i++) {
//   if (unli.includes(ism[i].toLowerCase())) {
//     count++;
//   }
// }

// console.log("Unli harflar soni:", count);
// =======================================================================================

// let matn = "Dasturlash kelajak kasbi";
// let unli = "aeiou";
// let count = 0;

// for (let i = 0; i < matn.length; i++) {
//   if (matn[i] !== " " && !unli.includes(matn[i].toLowerCase())) {
//     count++;
//   }
// }

// console.log("Undosh harflar soni:", count);
// ========================================================================================

// let matn = "  salom dunyo   ";
// console.log(matn.trim().toUpperCase());
// =======================================================================================

// let text = "JavaScript dasturlash tili";
// let raqam = 0;
// for (let i = 0; i < text.length; i++) {
//   if (text.charAt(i) == "a") {
//     raqam++;
//   }
// }
// console.log(raqam);
// =-======================================================================================

// let url = "https://najottalim.uz";
// if (url.startsWith("https://") && url.endsWith(".uz")) {
//   console.log("Xavfsiz uz sayt");
// } else {
//   console.log("Boshqa manzil");
// }
// ========================================================================================

// let learn = "Men Python organaman";
// let xabar=learn.replace("Python", "JavaScript");

// console.log(xabar.slice(4,14));
// ========================================================================================

// let ism = "JavaScript";
// for (let i = 0; i < ism.length; i++) {
//   console.log(i, ":", ism[i]);
// }
// ========================================================================================

// let salom = "assalom alaykum ustoz";

// console.log(salom.indexOf("a") + salom.lastIndexOf("a"));
// ========================================================================================

// let ovoz = " ha";
// let natija = ovoz.repeat(3);
// console.log(natija.concat(" Ketdik"));
// =-====================================================================================

// const matn = "Salom bolalar";
// let yangi = "";
// for (let i = 0; i < matn.length; i++) {
//   const count = matn.charAt(i);
//   if (count === " ") {
//   } else {
//     yangi += count;
//   }
// }
// console.log(yangi);
// ========================================================================================

// let kirishRuxsati = false;

// const texts = kirishRuxsati.toString();
// console.log(texts);
// console.log(texts.length);
// if (texts.length > 5) {
//   console.log("Uzunligi 5 dan katta");
// } else if (texts.length < 5) {
//   console.log("Uzunligi 5 dan kichik");
// } else {
//   console.log("Uzunligi 5 ga teng");
// }
// ========================================================================================

// let soz = "JavaScript";
// let teskari = "";

// for (let i = soz.length - 1; i >= 0; i--) {
//   teskari += soz[i];
// }

// console.log(teskari);
// ================================================================================================

// let tel = "+998901234567";

// if (tel.startsWith("+998") && tel.length === 13) {
//   console.log("O'zbekiston raqami");
// } else {
//   console.log("Noto'g'ri format");
// }
//================================================================================================
// let email = " AliValiyev@Gmail.Com ";
// email = email.trim().toLowerCase();
// if (email.includes("@")) {
//   console.log("Email manzili togri");
// } else {
//   console.log("Email manzilida @ belgisi yoq");
// }
// ===============================================================================================
// let soz = "Bu juda yomon kun boldi";
// if (soz.includes("yomon")) {
//   soz = soz.replace("yomon", "*****");
// }
// console.log(soz);

// ===============================================================================================

// let soz = "Kompyuter";
// let yiguvchi = "";
// for (let i = 0; i < soz.length; i++) {
//   if (i % 2 == 0) {
//     yiguvchi += soz[i];
//   }
// }
// console.log(yiguvchi);
// ================================================================================================

// let matn = "Mening yoshim 18 da, 2008-yilda tugilganman";
// let sanoq = 0;
// let raqamlar = "0123456789";
// for (let i = 0; i < matn.length; i++) {
//   if (raqamlar.includes(matn[i])) {
//     sanoq++;
//   }
// }
// console.log(sanoq);
//=================================================================================================
// let karta = "8600123456789012";
// let natija = "*".repeat(12) + karta.slice(-4);
// console.log(natija);
// ================================================================================================

// let gap = " Bugun havo juda ham chiroyli ";
// gap = gap.trim();
// let sanoq = 1;
// for (let i = 0; i < gap.length; i++) {
//   if (gap[i] == " ") {
//     sanoq++;
//   }
// }
// console.log(sanoq);
// =================================================================================================
// let toliqIsm = "Alisher Navoiy";
// let ism = toliqIsm.charAt(0);
// let familiya = toliqIsm.charAt(toliqIsm.indexOf(" ") + 1);
// console.log(ism + "." + familiya + ".");
