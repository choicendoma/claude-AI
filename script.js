var items=[
["🍞","Soft Sandwich Loaf","Fluffy white bread, sliced.","₦1,800","bread"],
["🥖","Crusty Baguette","Crisp outside, soft inside.","₦1,500","bread"],
["🌾","Whole Wheat Loaf","Hearty and full of fibre.","₦2,200","bread"],
["🎂","Birthday Cake","Vanilla or chocolate, custom design.","from ₦25,000","cakes"],
["🧁","Cupcakes (box of 6)","Buttercream topped.","₦6,000","cakes"],
["🍰","Red Velvet Slice","Rich cream cheese frosting.","₦2,500","cakes"],
["🥐","Butter Croissant","Flaky and golden.","₦1,200","pastries"],
["🥧","Meat Pie","Classic Nigerian favourite.","₦1,000","pastries"],
["🍩","Sugar Donut","Soft, fried fresh daily.","₦700","pastries"],
["🥟","Spring Rolls (10)","Crispy with veggie filling.","₦4,500","snacks"],
["🍗","Chicken Samosa (10)","Spiced and crunchy.","₦5,000","snacks"],
["🍤","Party Small Chops Pack","Mixed tray for 10 people.","₦15,000","snacks"]];
var box=document.getElementById("items");
function show(f){
 box.innerHTML=items.filter(function(i){return f==="all"||i[4]===f}).map(function(i){
 return '<article class="card"><div class="pic" aria-hidden="true">'+i[0]+'</div><div class="body"><h3>'+i[1]+'</h3><p>'+i[2]+'</p><span class="price">'+i[3]+'</span></div></article>'}).join("");
}
show("all");
document.getElementById("tabs").addEventListener("click",function(e){
 var b=e.target.closest(".tab");if(!b)return;
 document.querySelectorAll(".tab").forEach(function(t){t.setAttribute("aria-pressed",t===b)});
 show(b.dataset.f);
});
var mb=document.getElementById("mb"),ul=document.getElementById("links");
mb.addEventListener("click",function(){var o=ul.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
ul.addEventListener("click",function(e){if(e.target.tagName==="A"){ul.classList.remove("open");mb.setAttribute("aria-expanded","false")}});
var dt=document.getElementById("d");dt.min=new Date().toISOString().split("T")[0];
document.getElementById("f").addEventListener("submit",function(e){
 e.preventDefault();
 var n=document.getElementById("n").value.trim(),p=document.getElementById("p").value.trim(),d=dt.value,ok=true;
 document.getElementById("en").textContent=n?"":"Please enter your name.";
 document.getElementById("ep").textContent=/^[0-9+\s]{9,15}$/.test(p)?"":"Please enter a valid phone number.";
 document.getElementById("ed").textContent=d?"":"Please choose a date.";
 if(!n||!/^[0-9+\s]{9,15}$/.test(p)||!d)return;
 var t="Hello Golden Crumb, my name is "+n+" ("+p+"). I would like: "+document.getElementById("s").value+" on "+d+". "+document.getElementById("m").value;
 document.getElementById("wa").href="https://wa.me/2348000000000?text="+encodeURIComponent(t);
 document.getElementById("ok").classList.add("show");
});
document.getElementById("y").textContent=new Date().getFullYear();
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.15});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});
