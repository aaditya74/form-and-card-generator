//dom manipulation
let h1=document.createElement("h1")
h1.textContent="hello ji"
console.dir(h1);
document.body.appendChild(h1)
// prepend m script se pehle aygea hello ji
//append m script ke bad ayega
let h2=document.querySelector("h1")
h2.remove()
let h3=document.createElement("h1")
h3.textContent="hey mai bahar se aya hu"
document.querySelector("div").prepend(h3)
let h4=document.querySelector("h1")
h4.style.color="red"
console.dir(h4)
h4.style.backgroundColor="black"
h4.style.fontFamily="cursive"
