// events and its handling
//kuch screen pr ho or apko reaction dena ho for this we use event handling
let p=document.querySelector("p");
// p.addEventListener("click",function(){
//     p.style.color="red";
//     p.style.backgroundColor="blue";
// })
// document.querySelector("p")
// p.addEventListener("dblclick",function(){
//     p.style.color="yellow";
// })
function click(){
    p.style.color="blue";

}
p.addEventListener("dblclick",click);
// p.removeEventListener("click",click);
// function click() {
//     p.style.color = "blue";
//     p.removeEventListener("click", click); 
// }

// p.addEventListener("click", click);
let input=document.querySelector("input")
input.addEventListener("input",function(dets){
    // input.style.color="blue";
    if(dets.data != null){
    console.log(dets.data);
    };
})
 
