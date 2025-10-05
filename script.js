
const increaseBtn= document.getElementById("increaseBtn");
const decreaseBtn= document.getElementById("decreaseBtn");
const resetBtn= document.getElementById("resetBtn");
const display= document.getElementById("display");

let count= 0;

increaseBtn.onclick= function (){
    count++;
    display.textContent= count;
}

decreaseBtn.onclick= function(){
    count--;
    display.textContent= count;

}

resetBtn.onclick= function(){
    count= 0;
    display.textContent= count;
    
}
