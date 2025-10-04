//js se css change krna
let h1=document.querySelector("h1")
console.dir(h1);
h1.classList.add("hulu")
// and by default class lagi hui h to hatane ke liye 
// let h1=document.querySelector("h1")
// h1.classList.remove("hulu")
//toogle=> agr class lagi hui h to data deta h or vice-versa
let lis=document.querySelectorAll("li")
lis.forEach(function(val){
    console.log(val.textContent);
})
// another method is using for loop
// let lis=document.querySelectorAll("li")
// for( let i=0;i<lis.length;i++){
//     console.log(lis[i].textcontent);
// }
{/* <div id="demo">
  Hello <span style="display: none">World</span>
</div> */}
// document.getElementById("demo").innerText;
// // Output: "Hello"
{/* <div id="demo">
  Hello <span style="display: none">World</span>
</div> */}
// document.getElementById("demo").textContent;
// // Output: "Hello World"
{/* <div id="demo">
  Hello <strong>World</strong>
</div> */}
// document.getElementById("demo").innerHTML;
// // Output: "Hello <strong>World</strong>"
