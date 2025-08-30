// 30.08.25
function changeContent1(){
    document.getElementsByClassName("c1")[0].innerHTML = "Hello Bangladesh";
}

function changeContent2(){
    document.getElementsByClassName("c1")[1].innerHTML = "Hello India";
}


function changeContent3(){
    document.getElementsByClassName("c1")[2].innerHTML = "Hello Java";
}


function mOver(obj) {
  obj.innerHTML = "Jahin"
}

function mOut(obj) {
  obj.innerHTML = "Abrar"
}

function UpperCase() {
    const x = document.getElementById("fname");
    x.value = x.value.toUpperCase();
} 

function LowerCase() {
    const y = document.getElementById("fname1");
    y.value = y.value.toLowerCase();
}

function changeimage(){
    const image = document.getElementById("myimage")
    image.src = "image/cat.jpg";
}

function mDown(obj) {
  obj.style.backgroundColor = "#1ec5e5";
  obj.innerHTML = "Bye";
}

function mUp(obj) {
  obj.style.backgroundColor="#D94A38";
  obj.innerHTML="Hi!";
}

