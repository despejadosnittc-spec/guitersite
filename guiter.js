let ipt=document.getElementById("iptJS");
let spn=document.getElementById("valueJS");
let rangeValue=function(ipt,spn){
    return function(){
        spn.innerHTML=ipt.value;
    }
}
ipt.addEventListener("input",rangeValue(ipt,spn));