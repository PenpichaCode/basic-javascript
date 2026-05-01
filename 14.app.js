const box = document.getElementById('box');
let status;

function addDarkMode(){
    box.classList.add("darkMode");
}

function removeDarkMode(){
    box.classList.remove("darkMode");
}
// สลับสไตล์
function swithchMode(){
    box.classList.toggle("darkMode");
    //เช็คคลาส
    status = box.classList.contains("darkMode");
    // console.log(status);
    if(status){
        box.style.color="yellow";
    }else{
        box.style.color="Green";
    }
}