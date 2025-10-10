console.log("thisis waleed")
let equal=document.querySelector(".equal")
let display=document.querySelector(".first-inp input")
equal.addEventListener("click",()=>{
  display.value=eval(display.value)
})