(function(){
var btn=document.getElementById("menuBtn"),dr=document.getElementById("mobDrawer"),root=document.documentElement;
if(!btn||!dr)return;
function setOpen(o){dr.classList.toggle("open",o);btn.setAttribute("aria-expanded",o?"true":"false");btn.setAttribute("aria-label",o?"Close menu":"Open menu");root.style.overflow=o?"hidden":"";root.classList.toggle("menu-open",o);}
btn.addEventListener("click",function(){setOpen(!dr.classList.contains("open"));});
dr.addEventListener("click",function(e){if(e.target.closest("a"))setOpen(false);});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false);});
window.addEventListener("resize",function(){if(window.innerWidth>900)setOpen(false);});
})();
