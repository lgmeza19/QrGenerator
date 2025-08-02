// Variables
const imgBox = document.getElementById("imgBox");
const qrCode = document.getElementById("qrCode");
const text = document.getElementById("text");

// Functions
function generateQrCode(){

    if(text.value.length > 0){
        qrCode.src = " https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + text.value;
        imgBox.classList.add("show-img");
    }else{
        text.classList.add("error");
        setTimeout(()=>{
            text.classList.remove("error");
        },1000)
    }
}