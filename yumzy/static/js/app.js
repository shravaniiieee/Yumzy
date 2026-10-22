const R=[
{id:1,n:"Biryani Junction",c:"Biryani, Mughlai",r:4.5,t:28,cost:350,e:"🍛",bg:"#ffb347,#ff7e5f",veg:false,off:"20% off up to ₹100",items:[["Chicken Dum Biryani",289,0],["Paneer Tikka Biryani",249,1],["Mutton Seekh Kebab",329,0],["Raita",49,1]]},
{id:2,n:"Pizza Piazza",c:"Pizza, Italian",r:4.3,t:32,cost:400,e:"🍕",bg:"#f9d423,#ff4e50",veg:false,off:"Free garlic bread",items:[["Margherita",199,1],["Farmhouse Pizza",299,1],["Pepperoni Feast",379,0],["Garlic Bread",99,1]]},
{id:3,n:"Dosa Darbar",c:"South Indian",r:4.6,t:18,cost:200,e:"🥞",bg:"#c3e88d,#2ecc71",veg:true,off:"Flat ₹75 off",items:[["Masala Dosa",89,1],["Idli Vada Combo",79,1],["Mysore Set Dosa",109,1],["Filter Coffee",39,1]]},
{id:4,n:"Burger Barn",c:"Burgers, Fast food",r:4.1,t:22,cost:250,e:"🍔",bg:"#fbc2eb,#f6416c",veg:false,off:"Buy 1 get 1",items:[["Aloo Tikki Burger",99,1],["Chicken Zinger",179,0],["Peri Peri Fries",109,1],["Choco Shake",129,1]]},
{id:5,n:"Wok & Roll",c:"Chinese, Asian",r:4.2,t:35,cost:300,e:"🍜",bg:"#84fab0,#8fd3f4",veg:false,off:"15% off",items:[["Veg Hakka Noodles",169,1],["Chilli Chicken",229,0],["Veg Manchurian",189,1],["Spring Rolls",129,1]]},
{id:6,n:"Sweet Tooth",c:"Desserts, Bakery",r:4.7,t:20,cost:180,e:"🍰",bg:"#a18cd1,#fbc2eb",veg:true,off:"Items from ₹59",items:[["Chocolate Truffle",149,1],["Gulab Jamun (4)",79,1],["Rasmalai",119,1],["Brownie Sundae",169,1]]}];
const CATS=[["🍛","Biryani"],["🍕","Pizza"],["🥞","South Indian"],["🍔","Burgers"],["🍜","Chinese"],["🍰","Desserts"]];
const S={view:"home",rid:null,cat:"",q:"",f:{veg:false,fast:false,top:false},cart:{}};
const $=s=>document.querySelector(s),inr=n=>"₹"+n;
const key=(r,i)=>r+"-"+i;
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),1600)}
function count(){return Object.values(S.cart).reduce((a,b)=>a+b,0)}
function total(){return Object.entries(S.cart).reduce((a,[k,q])=>{const[r,i]=k.split("-");return a+R[r-1].items[i][1]*q},0)}
function list(){let l=R.filter(r=>(!S.cat||r.c.toLowerCase().includes(S.cat.toLowerCase()))&&(!S.f.veg||r.veg)&&(!S.f.fast||r.t<=25)&&(!S.f.top||r.r>=4.5)&&(!S.q||(r.n+r.c+r.items.map(i=>i[0]).join()).toLowerCase().includes(S.q.toLowerCase())));return l}
function home(){const l=list();
return `<header><div style="font-weight:800;font-size:24px;letter-spacing:-.03em;color:var(--brand);margin-bottom:6px">Yumzy</div><div class="loc"><div><b>Home ▾</b><small>Pune, Maharashtra</small></div><div class="avatar">A</div></div>
<label class="search">🔍<input id="q" value="${S.q}" placeholder="Search for dishes or restaurants" aria-label="Search"></label></header>
<h2>What’s on your mind?</h2>
<div class="cats">${CATS.map(c=>`<button class="cat ${S.cat===c[1]?"on":""}" data-cat="${c[1]}"><span>${c[0]}</span><small>${c[1]}</small></button>`).join("")}</div>
<div class="chips" style="margin-top:16px">
<button class="chip ${S.f.veg?"on":""}" data-f="veg">Pure veg</button><button class="chip ${S.f.fast?"on":""}" data-f="fast">Under 25 min</button><button class="chip ${S.f.top?"on":""}" data-f="top">Rating 4.5+</button></div>
<h2>${l.length} restaurants near you</h2>
${l.length?l.map(r=>`<button class="card" data-r="${r.id}"><div class="hero" style="background:linear-gradient(135deg,${r.bg})">${r.e}<div class="offer">${r.off}</div></div>
<div class="info"><div class="row"><h3>${r.n}</h3><span class="rate">★ ${r.r}</span></div><div class="meta">${r.c}</div><div class="meta">${r.t} min · ${inr(r.cost)} for two</div></div></button>`).join(""):`<div class="empty">No restaurants match. Clear a filter to see more.</div>`}`}
function menu(){const r=R[S.rid-1];
return `<button class="back" data-back>← Back</button><div class="rhead"><h1>${r.n}</h1><div class="meta">${r.c} · ★ ${r.r} · ${r.t} min</div></div>
${r.items.map((it,i)=>{const q=S.cart[key(r.id,i)]||0;return `<div class="item"><div><span class="dot ${it[2]?"":"nv"}"></span><h4 style="display:inline">${it[0]}</h4><div class="price">${inr(it[1])}</div></div>
${q?`<div class="stepper"><button data-dec="${key(r.id,i)}" aria-label="Remove one">−</button>${q}<button data-inc="${key(r.id,i)}" aria-label="Add one">+</button></div>`:`<button class="add" data-inc="${key(r.id,i)}">ADD</button>`}</div>`}).join("")}`}
function render(){
$("#app").innerHTML=(S.view==="menu"?menu():home())+(count()?`<button class="bar" data-cart><span>${count()} item${count()>1?"s":""} · ${inr(total())}</span><span>View cart</span></button>`:"")+
`<button class="fab" data-ai aria-label="Open Meta AI"><i></i></button>
<nav><button class="${S.view==="home"?"on":""}" data-back><span>🏠</span>Home</button><button data-search><span>🔍</span>Search</button><button data-cart><span>🛒</span>Cart</button><button><span>👤</span>Account</button></nav>`;
const q=$("#q");if(q){q.oninput=e=>{S.q=e.target.value;const p=e.target.selectionStart;render();const n=$("#q");n.focus();n.setSelectionRange(p,p)}}}
function cartSheet(){const e=Object.entries(S.cart);const p=$("#cartSheet .panel");
const d=e.length?30:0,tx=Math.round(total()*.05);
p.innerHTML=`<div class="ph"><span>Your cart</span><button data-close aria-label="Close">✕</button></div><div class="pb">${e.length?e.map(([k,q])=>{const[r,i]=k.split("-");const it=R[r-1].items[i];return `<div class="item" style="padding:10px 0"><div><h4>${it[0]}</h4><div class="meta">${R[r-1].n}</div></div><div class="row" style="gap:12px"><div class="stepper"><button data-dec="${k}">−</button>${q}<button data-inc="${k}">+</button></div><b>${inr(it[1]*q)}</b></div></div>`}).join("")+`<div class="bill" style="margin-top:12px"><div><span>Item total</span><span>${inr(total())}</span></div><div><span>Delivery</span><span>${inr(d)}</span></div><div><span>Taxes</span><span>${inr(tx)}</span></div><div class="tot"><span>To pay</span><span>${inr(total()+d+tx)}</span></div></div>`:`<div class="empty">Your cart is empty. Add dishes from a restaurant to get started.</div>`}</div>${e.length?`<button class="cta" data-pay>Place order · ${inr(total()+d+tx)}</button>`:""}`}
function openCart(){cartSheet();$("#cartSheet").classList.add("open")}
function change(k,dlt){S.cart[k]=(S.cart[k]||0)+dlt;if(S.cart[k]<=0)delete S.cart[k];render();if($("#cartSheet").classList.contains("open"))cartSheet()}
document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
if("cat"in d){S.cat=S.cat===d.cat?"":d.cat;render()}
else if("f"in d){S.f[d.f]=!S.f[d.f];render()}
else if("r"in d){S.view="menu";S.rid=+d.r;render();scrollTo(0,0)}
else if("back"in d){S.view="home";render();scrollTo(0,0)}
else if("search"in d){S.view="home";render();$("#q").focus()}
else if("inc"in d){change(d.inc,1)}else if("dec"in d){change(d.dec,-1)}
else if("cart"in d){openCart()}
else if("close"in d){$("#cartSheet").classList.remove("open")}
else if("pay"in d){S.cart={};$("#cartSheet").classList.remove("open");render();toast("Order placed. Arriving in about 30 min")}
else if("ai"in d){$("#aiSheet").classList.add("open");if(!$("#msgs").children.length)say("Hi! I can find dishes, filter by budget or diet, and add items to your cart. What are you craving?",["Veg under ₹200","Fastest delivery","Best rated","Show my cart"]);$("#aiIn").focus()}
else if("say"in d){ask(d.say)}
else if("addi"in d){change(d.addi,1);say("Added to your cart.",["Show my cart","Keep exploring"])}
else if("rest"in d){$("#aiSheet").classList.remove("open");S.view="menu";S.rid=+d.rest;render();scrollTo(0,0)}
});
$("#cartSheet").addEventListener("click",e=>{if(e.target.id==="cartSheet")e.target.classList.remove("open")});
$("#aiClose").onclick=()=>$("#aiSheet").classList.remove("open");
/* ---- Assistant (rule-based demo; swap reply() for a real LLM call via your backend) ---- */
function say(text,acts=[],me=false,btns=[]){const m=document.createElement("div");m.className="m "+(me?"me":"ai");m.textContent=text;
if(acts.length||btns.length){const a=document.createElement("div");a.className="acts";acts.forEach(x=>{const b=document.createElement("button");b.textContent=x;b.dataset.say=x;a.append(b)});btns.forEach(([l,k,v])=>{const b=document.createElement("button");b.textContent=l;b.dataset[k]=v;a.append(b)});m.append(a)}
$("#msgs").append(m);$("#aiBody").scrollTop=1e9}
function ask(t){say(t,[],true);setTimeout(()=>reply(t),350)}
function localReply(t){const s=t.toLowerCase();const bud=(s.match(/(?:under|below|less than|within|₹|rs\.?)\s*(\d{2,4})/)||[])[1];
const veg=/\bveg|vegetarian/.test(s)&&!/non/.test(s);
if(/cart|bill|total/.test(s)){return count()?say(`You have ${count()} item(s), ${inr(total())} before delivery and taxes.`,[],false,[["Open cart","cart",""]]):say("Your cart is empty. Tell me what you feel like eating.",["Veg under ₹200","Best rated"])}
if(/fast|quick|soon/.test(s)){const r=[...R].sort((a,b)=>a.t-b.t)[0];return say(`${r.n} is the quickest right now at ${r.t} minutes.`,[],false,[["Open menu","rest",r.id]])}
if(/best|top|rated/.test(s)){const r=[...R].sort((a,b)=>b.r-a.r)[0];return say(`${r.n} leads with ★ ${r.r}.`,[],false,[["Open menu","rest",r.id]])}
const hits=[];R.forEach(r=>r.items.forEach((it,i)=>{if((!veg||it[2])&&(!bud||it[1]<=+bud)&&(!/biryani|pizza|burger|dosa|noodle|dessert|cake|coffee|shake|fries|roll/.test(s)||s.split(/\W+/).some(w=>w.length>3&&(it[0]+r.c).toLowerCase().includes(w.replace(/s$/,""))))){hits.push([r,i,it])}}));
if(!hits.length&&!bud&&!veg)return say("I didn’t find a match. Try a dish like biryani or pizza, or add a budget like “under ₹200”.",["Veg under ₹200","Fastest delivery"]);
const top=hits.sort((a,b)=>a[2][1]-b[2][1]).slice(0,3);
if(!top.length)return say("Nothing fits that budget. Try a higher amount.",["Veg under ₹300"]);
say(`Here ${top.length>1?"are "+top.length+" options":"is an option"}${veg?" (veg)":""}${bud?" under "+inr(bud):""}:\n`+top.map(x=>`• ${x[2][0]} – ${inr(x[2][1])} at ${x[0].n}`).join("\n"),[],false,top.map(x=>["Add "+x[2][0],"addi",key(x[0].id,x[1])]))}
async function reply(t){
  try{
    const menu=R.map(r=>r.n+" ("+r.c+"): "+r.items.map(i=>i[0]+" Rs"+i[1]+(i[2]?" veg":" non-veg")).join(", ")).join("\n");
    const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t,menu:menu,cartItems:count(),cartTotal:total()})});
    const d=await res.json();
    if(d.reply)return say(d.reply,["Show my cart","Best rated"]);
  }catch(e){}
  localReply(t);
}
$("#aiForm").onsubmit=e=>{e.preventDefault();const v=$("#aiIn").value.trim();if(!v)return;$("#aiIn").value="";ask(v)};
render();
