const inp = document.querySelector("input");

const span = document.querySelector("span");

inp.addEventListener("input",function(){
    let charLeft = 20 - inp.value.length;
    span.textContent = charLeft;
    if(charLeft < 0){
        span.style.color = "red";
    }else{
        span.style.color = "white";
    }
})