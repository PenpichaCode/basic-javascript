let a=null; //ค่า Nall เป็น False >> booolean

if(a){
    console.log("a is nall");
}else{
    console.log("a is not nall");
}

//การเรียกใช้ Funtion ที่ไม่มีการรับค่า

function Display(){
    console.log("Hello");
}
function message(){
    alert("ดีจ้า เตือนแล้วยัง");
}
function Say(){
    document.write("GoodBye");
}

//การเรียกใช้ Funtion มีการรับค่า
console.log("function รับค่า")
function getSalary(x,y){
    let totol= x+y;
    console.log(totol)
}
getSalary(200,300); //ส่งค่า x, y เข้าไป 

//การเรียกใช้ Funtion มีการ return
console.log("Return funtion");
//แบบที่ 1 แบบธรรมดา
function add(a, b) {
  return a + b;
}

let result = add(5, 3);  // result จะเก็บค่า 8
console.log(result);     // แสดงผล 8

//แบบที่ 2
function getcomputerIP(){
    return "126.0.0.2.12"
}

let myIP = getcomputerIP(); //จะเก็บค่า getcomputerIP
console.log(myIP); //แสดงผล

console.log("funtion กำหนดค่าเริ่มต้น");
function getName(fname,lname, city="กรุงเทพ"){
    console.log("name = :", fname, "lname =" ,lname, city)
}
getName("แอม","จิรารัตน์") //ไม่ได้ระบุที่อยู่ จะได้อยู่ กทม อัตโนมัติ
getName("แอม","จิรารัตน์", "พัทลุง") //หากระบุก็จะขึ้นปกติ

console.log("ขอบเขตตัวแปร");
{
  let blockVar = "Inside block";
  const constBlock = "Constant block";
  console.log(blockVar);     // เข้าถึงได้
  console.log(constBlock);   // เข้าถึงได้
}
// console.log(blockVar);    //  Error
// console.log(constBlock);  //  Error

// อีกตัวอย่างหนึ่ง
let x = 100;
function Display(){
    let x = 50;
    console.log("x ในฟังก์ชั่น = ", x);
}
console.log("x นอกฟังชั่น = ", x);
console.log("x นอกฟังชั่น = ", x);
Display(); //มีืพีื้นที่ประกาศจากนอกเข้าในวงเล็บ

//Array propaerties & function
let number = [10,2,1,4,3,5,6,7,8,9]
let ab = number.length; //การนับจำนวนว่ามี index เท่าไร
let ac = number.sort(); //การจัดเรียงตัวอังษรเก็บไว้ที่ ac แค่ text
// let ad = number.reverse(); // << การ reverse ค่า
number.push("11"); //เพิ่มเข้าไป
console.log(ab);
console.log(ac);
// console.log(number[0]); //ดูว่ามี Index ที่เท่าไร
// console.log(ad);

