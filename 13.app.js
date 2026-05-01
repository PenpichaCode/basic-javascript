//Confirm dialog:
//ต้องการให้ปิดโปรแกรมไหม
// function deleteData(){
//     let result = confirm("คุณต้องการลบข้อมุลหรือไม่?");
//     if (result){
//         console.log("deleted");
//     }else{
//         console.log("Not yet deleting");
//     }
// }
function deleteData() {
    let result = confirm("คุณแน่ใจหรือไม่ว่าจะลบข้อมูลนี้?");

    if (result) {
        // ผู้ใช้กด OK
        alert("ลบข้อมูลแล้ว");
    } else {
        // ผู้ใช้กด Cancel
        alert("ยกเลิกการลบข้อมูล");
    }
}
//การเข้าถึง elecment HTML DOM//
// let a = document.getElementsByTagName('p');
// console.log(a);

let b = document.getElementById("Demo")
function deleteData(){
    b.innerText="สวัสดี";
}
console.log(b);