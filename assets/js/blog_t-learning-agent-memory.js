
(function(){
    var n=document.getElementById("navIcon"),s=document.getElementById("slideNav"),c=document.getElementById("slideClose"),b=document.getElementById("backdrop");
    function o(){n.classList.add("open");c.classList.add("open");s.classList.add("open");b.classList.add("open");document.body.style.overflow="hidden";}
    function x(){n.classList.remove("open");c.classList.remove("open");s.classList.remove("open");b.classList.remove("open");document.body.style.overflow="";}
    n.addEventListener("click",o);c.addEventListener("click",x);b.addEventListener("click",x);
})();
