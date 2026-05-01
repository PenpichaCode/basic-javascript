/*console.log("ผลบวก",10+10);
console.log("ผลลบ",100-10);
console.log("ผลหาร",100/33);
console.log("ผลคูณ",100*2);
console.log("ผลเศษ",101%2);

let a=2, b=30

console.log(a+b)
//การยกกำลัง 5 ยกกำลัง 2
console.log(5**2);

//ตัวดำเนินการเปรียบเทียบทางตรรกศาสตร์
console.log("เท่ากันไหม",a==b);
console.log("ไม่เท่ากันไหม",a!=b);
console.log("a มากกว่าไหม",a>b);
console.log("a น้อยกว่าไหม",a<b);
console.log("a มากกว่าเท่ากับ b ไหม",a>=b);
console.log("a น้อยกว่าเท่ากับ b ไหม",a<=b);

let check= false;
// ! เป็นตรงกันข้ามทางตรรกศาสตร์
console.log(check)
console.log(!check)

// && = และ, || หรือ
console.log(a!=b&&a<b) // a ไม่เท่ากับ b และ a น้อยกว่า b (true and true)
console.log(a>b||a<b) // a มากกว่ากับ b หรือ a น้อยกว่า b (false or true)

let score = 60;
console.log(score>=70 && score<=80);
console.log(score>=70 || score<=80);  */

//การเพิ่มค่า - ลดค่า
let x = 5, y = 10;

//Prefix เพิ่มค่า x ก่อน 1 ค่า
console.log("ค่าเริ่มต้น =", x)
console.log("ค่าแบบ prefix =",++x)
console.log("ค่าปัจจุบัน = ",x);

//Postfix ลดค่า x ก่อน 1 ค่า
console.log("ค่าเริ่มต้น=", x);
console.log("ค่าแบบ postfix (ลดค่าก่อน)=",--x);
console.log("ค่าปัจจุบัน = ",x);

//prefix ใช่ก่อน แล้ค่อยเพิ่ม 1 หลัง
console.log("ค่าเริ่มต้น =", y)
console.log("ค่าแบบ postfix (เพิ่มค่าหลัง) =", y++)
console.log("ค่าปัจจุบัน = ", y)

//postfix ใช่ก่อน แล้ค่อยลด 1 หลัง
console.log("ค่าเริ่มต้น =", y)
console.log("ค่าแบบ postfix (ลดค่าก่อน)=",y--);
console.log("ค่าปัจจุบัน = ",y)

//จำง่ายๆ ลดเลย ก่อนค่อยลด pre-post บวก ลบ