// console.log("hi");
let num =document.getElementById("no") as HTMLInputElement
let btn = document.getElementById("btn") as  HTMLButtonElement

function my(){
    let num1:number = Number(num.value) 
    if (num1 %2===0){
        alert("even number")
    }else{
        alert("odd number")
    }
}
btn.addEventListener("click",my)