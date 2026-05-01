//วิธีที่ 1
let number = Array(1,2,3,4,5,6);
// let fruit = Array(1,2,3,4,5,6).toString();

console.log(number);
//การเข้าถึงหมายเลข index เริ่มต้นที่เลข 0 // 
console.log(number[0]);
// console.log(typeof(fruit));

//วิธีที่ 2
let colors = ["แดง","ชมพู","เขียว"]
colors[0] = "เหลือง" //การเปลี่ยนแปลงใน array
console.log(colors[0])

//การลบตามตำแหน่ง index
// let colors = ["แดง", "ชมพู", "เขียว"];
// colors.splice(0, 1); // ลบจาก index 0 จำนวน 1 ตัว
// console.log(colors); // ["ชมพู", "เขียว"]

//การลบตัวสุดท้าย
// let colors = ["แดง", "ชมพู", "เขียว"];
// colors.pop(); // ลบ "เขียว"
// console.log(colors); // ["แดง", "ชมพู"]

//การลบตัวแรก
// let colors = ["แดง", "ชมพู", "เขียว"];
// colors.shift(); // ลบ "แดง"
// console.log(colors); // ["ชมพู", "เขียว"]

//การลบโดยไม่รู้ตำแหน่ง 
// let colors = ["แดง", "ชมพู", "เขียว"];
// let index = colors.indexOf("ชมพู");
// if (index !== -1) {
//   colors.splice(index, 1);
// }
// console.log(colors); // ["แดง", "เขียว"]