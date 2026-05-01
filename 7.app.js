/*let x=101, y =20;

console.log(x+y);
// x=x+y; เขียนปกติ >> ลดรูปได้
// x+=y;
// x-=y;
// x*=y;
// x/=y;
x%=y;
console.log("หลัง = ", x);*/

// age = 40;
// if (age>=15 || age<=25){
//     console.log("คำนำหน้าเป็นนางสาว/นาย");
// }
//ถ้าเงื่อนไขเป็นจริงจะทำงานข้างใน statment
// ลองทำ program ตัดเกรด
score = 54;
if (score >= 80){
    console.log("A")
}
else if (score >= 75){
    console.log("B")
}
else if (score >= 70 || score >=60){
    console.log("C")
}
else{
    console.log("F")
}
// ตัวแปร = (เงื่อนไข) ? คำสั่งเมื่อเงื่อนไขเป็นจริง : คำสั่งเมื่อเงื่อนไขเป็นเท็จ
let item = 70;
let pass;
// เขียนแบบทั่วไป
// if(item>50){
//     pass = "sending";
// }
// else{
//     pass = "Not yet";
// }
// console.log(pass)

// การลดรูป
pass = item>50? "sending":"not yet";
console.log(pass)

let age =20;
if (age<=15){
    if(age==15){
        console.log("ม สาม")    
    }
    else if(age==14){
        console.log("ม สอง")    
    }
    else if(age==13){
        console.log("ม หนึ่ง")    
    }
    else{
        console.log("ประถม")
    }
}
else{
    console.log("ม ปลาย")
}
    