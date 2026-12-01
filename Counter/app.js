const decreas = document.querySelector(".btn");
const increas = document.querySelector(".btn1");
const reset = document.querySelector(".btn2");
const lable = document.querySelector(".count");

let count = 0;

increas.onclick = function() {
    count++;
    lable.textContent = count;
};

decreas.onclick = function(){
    count--;
    lable.textContent = count;
};

reset.onclick = function(){
    count = 0;
    lable.textContent = count;
};