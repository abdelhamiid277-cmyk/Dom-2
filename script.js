document.addEventListener("DOMContentLoaded",init)
function init(){

var color=document.getElementById("color-box");
var change=document.getElementById("change-color-btn");



    function getRandomColor() {
        let letters = [0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"];
        let color = '#';
        for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * letters.length)];
        }
        return color;
    }

    change.addEventListener("click",foo);
    function foo(){
            let newc=getRandomColor();

    color.style.backgroundColor=newc;
    }
    }