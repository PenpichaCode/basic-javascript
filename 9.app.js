/*โครงสร้างควบคุมแบบทำซ้ำ -- loop
ประกอบด้วย while, for, do..while*/

let count =1; //นับจำนวนรอบ ต้องการนับทั้งหมด 2 รอบ
while(count<=3){
    console.log("Hello world");
    count++; //เพิ่มตัวแปรขึ้นทีละ 1
}

let product = 1;
while(product <=10){
    console.log("ผลิตสินค้าชิ้นที่ = ", product)
    if(product ===2){
        break;
    }
    product++; //ถ้าเงือนไขยังไม่เป็นจริงให้ไปบวกเพิ่มทีละ 1
}

//for loop check blog ตรงกลางว่าเท่ากับ 5 ไหม
for(let i = 1;i<=5;i++){
    console.log("hello")
}
// มีจำนวนรอบที่ชัดเจน
for(let o = 10;o>=2;o--){
    console.log(o)
}

// //do while

let a=1;
do{
    console.log(a)
    a++; //ประกาศให้มันเพิ่มเขึ้นเรื่อยๆ จนกว่าจะเท็จ
}while(a<=5);