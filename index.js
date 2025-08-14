let likes1 = 0;
let counter1 = document.querySelector("#like-count1");
let button1 = document.querySelector("#like-btn1"); 
function darLike1() {
    likes1++;
    counter1.textContent = likes1 + "Like(s)";
}
button1.addEventListener("click", darLike1);


let likes2 = 0;
let counter2 = document.querySelector("#like-count2");
let button2 = document.querySelector("#like-btn2");
function darLike2() {
    likes2++;
    counter2.textContent = likes2 + "Like(s)";
}
button2.addEventListener("click", darLike2);


let likes3 = 0;
let counter3 = document.querySelector("#like-count3");
let button3 = document.querySelector("#like-btn3");
function darLike3() {
    likes3++;
    counter3.textContent = likes3 + "Like(s)";
}
button3.addEventListener("click", darLike3);