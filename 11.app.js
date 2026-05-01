//การเข้าถึงสมาชิกด้วย for loop
let colors = ["แดง","ขาว","ฟ้า","เหลือง","ม่วง","น้ำตาล","ส้ม","ชมพู"]

// console.log(colors[0]);
// console.log(colors[1]);
// console.log(colors[2]);
// console.log(colors[3]);
// console.log(colors[4]);
// console.log(colors[5]); // มันเยอะมาก เราไม่สามาถที่จะรู้ว่าเราถึง index ที่เท่าไร

//เอา loop มาใช้ ความหมายคือ i เริ่มต้นที่ 0 ถึงเลข index สุดท้าย 
// (อ้างอิงตาม index = colors.length อยู่แแล้วจนกว่าจะเป็นเท็จ)
colors.push("ดำ");
console.log(colors.length);
for(let i = 0; i<colors.length;i++){
    console.log(colors[i]);
    console.log("number = ", i+1,"คือ", colors[i]);
}

//การเข้าถึงสมาชิคด้วย foreach
let number = ["แดง","ขาว","ฟ้า","เหลือง","ม่วง","น้ำตาล","ส้ม","ชมพู"]
number.forEach(getnumber);
// item คือชื่อของสมาชิคที่เราตั้งขึ้นเอง, getnumber = =ชื่อ fn ที่เราตั้งเอง
function getnumber(item){
    console.log("สี", item);
}
// การแปลง array to string
let plate = ["แดง","ขาว","ฟ้า","เหลือง","ม่วง","น้ำตาล","ส้ม","ชมพู"]
console.log(typeof(plate));
// ad = plate.toString();
let ad = plate.join(" | "); //การแปลง
console.log(plate); 
  // ใส่ 2 แถว index สุดท้ายจะหายไป 2 ค่า
plate.pop();
plate.pop();
console.log(plate); // สีชมพูจะหายไป

let ac = plate.pop(); // เอาที่ pop ออกเก็บในตัวแปร ac 
console.log(ac);

//การรวม Array
let fruits = ["ส้ม", "ทุเรียน"];
let vegetables = ["เห็ด", "ผักกาด"];
let hardware = ["CPU", "Keybord"];

let cart_A = fruits.concat(vegetables, hardware);
let cart_B = fruits.concat(vegetables[1], hardware[0]); // เลือกตาม index
console.log(cart_A);
console.log(cart_B);

//การเรียงลำดับ (น้อยไปมาก)
let points_A = [0,-100,200,50,40,-10];

console.log("ก่อนเรียงลำดับ = ", points_A);
points_A.sort(function(a,b){
    return a - b;
})
console.log(points_A);

//การเรียงลำดับ (น้อยไปมาก)
let points_B = [0,-100,200,50,40,-10];
points_B.sort(function(a,b){
    return b-a;
})
console.log(points_B);