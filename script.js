// select elements: getelementsbyid , getelementsbyclassname, queryselector, queryselectorall
 let a=document.querySelectorAll("h1")
 console.dir(a);
  let h1=document.querySelector("h1")
  h1.textContent="hello aaditya kaise ho";
  h1.innerHTML="<i>oyee</>";
//   h1.hidden=true;
//attribute manipulation=>
 let c=document.querySelector("a")   
console.dir(c);
// c.href="https://www.google.com" one method
c.setAttribute("href","https://www.google.com")
let img=document.querySelector("img");
img.setAttribute("src","https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=");
//getattribute
let b =document.querySelector("a")
console.log( b.getAttribute("href"));
//remove attribute
let d=document.querySelector("a")
d.removeAttribute("href")
