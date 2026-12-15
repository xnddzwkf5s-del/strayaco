
(function(){
    var n=document.getElementById('navIcon'),s=document.getElementById('slideNav'),b=document.getElementById('backdrop');
    function o(){n.classList.add('open');s.classList.add('open');b.classList.add('open');document.body.style.overflow='hidden';}
    function x(){n.classList.remove('open');s.classList.remove('open');b.classList.remove('open');document.body.style.overflow='';}
    n.addEventListener('click',o);b.addEventListener('click',x);
})();
