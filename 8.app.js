// let status = 0;         // Declare a variable 'status' with value 0
// let light;              // Declare a variable 'light' without assigning a value

// if(status == 0 ){       // If status is 0...
//     light = "turn off light";   // ...set light to "turn off light"
// }
// else if (status == 1){          // If status is 1...
//     light = "turn on light";    // ...set light to "turn on light"
// }
// else{                   // If status is anything else...
//     light = "no true";  // ...set light to "no true"
// }

// console.log(light)      // Print the value of light

// short styl
// let status = 0;
// let light = (status === 0) ? "turn off light" : 
//             (status === 1) ? "turn on light" : "no true";
// console.log(light);

// switch cass
let status = 1;
let light;

switch (status) {
    case 0:
        light = "turn off light";
        break;
    case 1:
        light = "turn on light";
        break;
    default:
        light = "no true"; //
}
console.log(light);

//โปรแกรมคำนวณเลขคู่เลขคี่//

let x = 50;
let result;

if(x%2 === 0){
    result = "เลขคู่";
}
else if (x%2 != 0){
    result = "เลขคี่";
}
else{
    result = "ไม่พบ";
}
console.log(result);



