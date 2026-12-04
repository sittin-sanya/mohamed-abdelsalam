const cart={};
function render(){const ul=document.getElementById("items");let t=0,c=0;ul.innerHTML="";
for(const n in cart){const x=cart[n];t+=x.p*x.q;c+=x.q;ul.innerHTML+=`<li><span>${n} × ${x.q}</span><b>${x.p*x.q} ج.م</b></li>`}
if(!c)ul.innerHTML='<li class="empty">السلة فاضية</li>';document.getElementById("tot").textContent=t;document.getElementById("cnt").textContent=c}
function add(n,p){cart[n]=cart[n]||{p,q:0};cart[n].q++;render()}
function order(){let m="عايز أطلب: ";for(const n in cart)m+=n+" × "+cart[n].q+"، ";
window.open("https://wa.me/XXXXXXXXXX?text="+encodeURIComponent(m),"_blank");return false}
