// วิธีที่ 1: ใช้ literal
let person = {
    name: "John",
    age: 30,
    isStudent: false
};
console.log(person);

// วิธีที่ 2: ใช้ new Object()
let person2 = new Object();
person2.name = "Jane";
person2.age = 25;
person2.isStudent = false;
console.log(person2);

//test
let product = {
    name: "Keybord",
    price: 1500,
    size: "M",
    //การใช้ method
    displayProduct: function () {
        return "ชื่อสินค้า = " + this.name + " ราคา "+ this.price + this.size;
    },
    discount:function(){
        return this.price - 1000;
    }
};
//เรียกมาใช้งาน
console.log(product.displayProduct());
console.log(product.discount());
// alert(product.displayProduct());
document.write(product.displayProduct());


// console.log(product);
// //การเข้าถึง
// console.log("ชื่อสินค้า", product.name);

