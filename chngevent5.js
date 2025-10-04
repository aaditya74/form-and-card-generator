//change event
//ye tab chlta h jab apka koi input select ya text area m koi change hojaye
let slt=document.querySelector("select")
let device=document.querySelector("#device")
slt.addEventListener("change",function(dets){
    device.textContent=`${dets.target.value} device selected`;
});