এই নাও, Copy বাটনে চাপ দিলেই পুরো কোড কপি হবে।

```javascript

const products = [
  {name:"PUBG Mobile Top Up",category:"Top-up",price:"৳120",symbol:"PUBG",tag:"MOBILE<br>TOP UP",desc:"Add UC to your PUBG Mobile account with a simple order process.",group:"trending"},
  {name:"Roblox Robux",category:"Top-up",price:"৳150",symbol:"R",tag:"ROBLOX<br>ROBUX",desc:"Get Robux for your Roblox experience.",group:"trending"},
  {name:"TikTok Coins",category:"Top-up",price:"৳185",symbol:"♪",tag:"TIKTOK<br>COINS",desc:"Recharge TikTok coins through our demo product flow.",group:"trending"},
  {name:"eFootball Coins",category:"Top-up",price:"৳130",symbol:"e",tag:"E-FOOTBALL<br>COINS",desc:"Choose an eFootball coin package that suits you.",group:"trending"},
  {name:"Apple Gift Card",category:"Gift Card",price:"৳550",symbol:"",tag:"APPLE<br>GIFT CARD",desc:"Digital Apple gift card. Select a denomination to continue.",group:"gift"},
  {name:"Roblox Gift Card",category:"Gift Card",price:"৳699",symbol:"R",tag:"ROBLOX<br>GIFT CARD",desc:"A digital gift card for Roblox players.",group:"gift"},
  {name:"Google Play Gift Card",category:"Gift Card",price:"৳450",symbol:"G",tag:"GOOGLE PLAY<br>GIFT CARD",desc:"Digital Google Play gift card.",group:"gift"},
  {name:"YouTube Premium",category:"Subscription",price:"৳199",symbol:"▶",tag:"YOUTUBE<br>PREMIUM",desc:"Enjoy an enhanced YouTube experience.",group:"subscription"},
  {name:"Netflix Subscription",category:"Subscription",price:"৳299",symbol:"N",tag:"NETFLIX<br>SUBSCRIPTION",desc:"Explore available Netflix subscription options.",group:"subscription"},
  {name:"Canva Pro",category:"Subscription",price:"৳150",symbol:"C",tag:"CANVA<br>PRO",desc:"Unlock more creative tools with Canva Pro.",group:"subscription"},
  {name:"Spotify Premium",category:"Subscription",price:"৳180",symbol:"≋",tag:"SPOTIFY<br>PREMIUM",desc:"Listen with Spotify Premium features.",group:"subscription"},
  {name:"Gemini AI Pro",category:"Subscription",price:"৳250",symbol:"✦",tag:"GEMINI<br>AI PRO",desc:"AI subscription demo listing.",group:"subscription"}
];

const makeCard = p => `<article class="product-card" data-name="${p.name}" tabindex="0"><div class="product-art"><span class="bolt">⚡</span><span class="product-tag">${p.tag}</span><span class="product-symbol">${p.symbol}</span></div><div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.category}</span><b>From ${p.price}</b></div></div></article>`;

function render(id,list){
  const el=document.getElementById(id);
  if(el)el.innerHTML=list.map(makeCard).join("");
}

render("trendingGrid",products.filter(p=>p.group==="trending"));
render("giftGrid",products.filter(p=>p.group==="gift"));
render("subscriptionGrid",products.filter(p=>p.group==="subscription"));
render("allGrid",products);

function openProduct(name){
  const p=products.find(x=>x.name===name);
  if(!p)return;
  document.getElementById("modalTitle").textContent=p.name;
  document.getElementById("modalDescription").textContent=p.desc;
  document.getElementById("modalPrice").textContent="From "+p.price;
  document.getElementById("modalArt").innerHTML=p.tag.replace("<br>"," ");
  document.getElementById("modalBackdrop").classList.add("open");
}

document.addEventListener("click",e=>{
  const card=e.target.closest(".product-card");
  if(card)openProduct(card.dataset.name);
});

document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    document.getElementById("modalBackdrop").classList.remove("open");
    document.getElementById("searchPanel").classList.remove("open");
  }
  if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("product-card"))
    openProduct(e.target.dataset.name);
});

document.getElementById("modalClose").onclick=()=>document.getElementById("modalBackdrop").classList.remove("open");

document.getElementById("modalBackdrop").onclick=e=>{
  if(e.target.id==="modalBackdrop")e.currentTarget.classList.remove("open");
};

document.getElementById("demoOrder").onclick=()=>alert("This is a frontend demo. Payment and order placement will be connected in the next stage.");

document.getElementById("searchToggle").onclick=()=>{
  document.getElementById("searchPanel").classList.add("open");
  document.getElementById("searchInput").focus();
};

document.getElementById("closeSearch").onclick=()=>document.getElementById("searchPanel").classList.remove("open");

document.getElementById("searchInput").addEventListener("input",e=>{
  const q=e.target.value.toLowerCase();
  render("allGrid",products.filter(p=>p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
  document.getElementById("all-products").scrollIntoView({behavior:"smooth"});
});

document.querySelectorAll(".filter").forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active");
  render("allGrid",btn.dataset.filter==="All"?products:products.filter(p=>p.category===btn.dataset.filter));
});

document.getElementById("loginBtn").onclick=()=>alert("Sign-in will be connected when we build the backend.");

document.getElementById("menuBtn").onclick=()=>document.getElementById("all-products").scrollIntoView({behavior:"smooth"});
```
