// Pour tes vraies photos, mets le lien dans img, ex: img:"images/ensemble.jpg"
// cat: femmes / hommes / chaussures / accessoires   |   promo:true pour la section Promotions
const grandes=["S","M","L","XL","XXL","3XL","4XL"];
const produits=[
 {nom:"Ensemble Sport Femme",cat:"femmes",prix:299,img:"",tailles:grandes,couleurs:["Noir","Rose","Blanc"]},
 {nom:"Legging Taille Haute",cat:"femmes",prix:179,promo:true,img:"",tailles:grandes,couleurs:["Noir","Rose"]},
 {nom:"Brassière Sport",cat:"femmes",prix:129,img:"",tailles:grandes,couleurs:["Noir","Blanc"]},
 {nom:"Survêtement Homme",cat:"hommes",prix:349,img:"",tailles:grandes.slice(1),couleurs:["Noir","Gris"]},
 {nom:"T-shirt Training",cat:"hommes",prix:119,promo:true,img:"",tailles:grandes.slice(1),couleurs:["Noir","Blanc"]},
 {nom:"Chaussures Running",cat:"chaussures",prix:499,img:"",tailles:["39","40","41","42","43","44","45","46"],couleurs:["Blanc","Noir"]},
 {nom:"Baskets Training",cat:"chaussures",prix:459,promo:true,img:"",tailles:["38","39","40","41","42","43","44"],couleurs:["Blanc","Rose"]},
 {nom:"Sac de Sport",cat:"accessoires",prix:199,img:"",tailles:["Unique"],couleurs:["Noir","Rose"]},
 {nom:"Haltères",cat:"accessoires",prix:89,img:"",tailles:["2 kg","3 kg","5 kg"],couleurs:["Rose","Noir"]}
];
const sections=[
 {id:"femmes",titre:"Femmes",test:p=>p.cat==="femmes"},
 {id:"hommes",titre:"Hommes",test:p=>p.cat==="hommes"},
 {id:"chaussures",titre:"Chaussures",test:p=>p.cat==="chaussures"},
 {id:"accessoires",titre:"Accessoires",test:p=>p.cat==="accessoires"},
 {id:"promotions",titre:"Promotions 🔥",test:p=>p.promo}
];
let panier=[];
const opts=l=>l.map(x=>`<option>${x}</option>`).join("");

function carte(p,s){
 const i=produits.indexOf(p), k=s+i; // id فريد حتى فالبروموسيون
 return `<div class="card">
  <img src="${p.img||'https://placehold.co/400x500/ffd3ea/111?text='+encodeURIComponent(p.nom)}" alt="${p.nom}">
  <div class="info"><h3>${p.nom}${p.promo?'<span class="promo">PROMO</span>':''}</h3>
  <div class="price">${p.prix} DH</div>
  <select id="t${k}" aria-label="Taille">${opts(p.tailles)}</select>
  <select id="c${k}" aria-label="Couleur">${opts(p.couleurs)}</select>
  <button class="btn" onclick="ajouter(${i},'${k}')">Ajouter au panier</button></div></div>`;
}
function afficher(liste){
 document.getElementById("sections").innerHTML=sections.map(s=>{
  const items=liste.filter(s.test);
  return `<section id="${s.id}"><h2>${s.titre}</h2>
   <div class="grid">${items.length?items.map(p=>carte(p,s.id)).join(""):'<p class="vide">Aucun produit</p>'}</div></section>`;
 }).join("");
}
function chercher(q){
 q=q.toLowerCase();
 afficher(produits.filter(p=>p.nom.toLowerCase().includes(q)));
}
function aller(id){
 document.getElementById(id).scrollIntoView({behavior:"smooth"});
 document.querySelector("nav").classList.remove("show");
}
function ajouter(i,k){
 const p=produits[i];
 panier.push({nom:p.nom,prix:p.prix,t:document.getElementById("t"+k).value,c:document.getElementById("c"+k).value});
 maj();
}
function maj(){
 document.getElementById("count").textContent=panier.length;
 document.getElementById("lines").innerHTML=panier.map(l=>`<div class="line"><span>${l.nom}<br>${l.t} - ${l.c}</span><span>${l.prix} DH</span></div>`).join("");
 document.getElementById("total").textContent=panier.reduce((s,l)=>s+l.prix,0);
 const c=document.getElementById("count");
 c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop");
}
function togglePanel(){document.getElementById("panel").classList.toggle("open")}
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("nav").classList.remove("show")));

// Menu actif selon la section visible + bouton retour en haut
window.addEventListener("scroll",()=>{
 document.getElementById("haut").classList.toggle("show",scrollY>400);
 let actuel="accueil";
 ["accueil",...sections.map(s=>s.id)].forEach(id=>{
  const el=document.getElementById(id);
  if(el && el.getBoundingClientRect().top<200) actuel=id;
 });
 document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("actif",a.getAttribute("href")==="#"+actuel));
});

afficher(produits);

// ===== تصاور المنتوجات، السلة، البروفيل =====
const nouveau=(nom,cat,prix,tailles,couleurs,promo)=>produits.push({nom,cat,prix,tailles,couleurs,promo,img:""});
const hommeT=grandes.slice(1), pointures=["39","40","41","42","43","44"];
nouveau("Veste Sport Femme","femmes",249,grandes,["Noir","Rose"]);
nouveau("Short Training Homme","hommes",99,hommeT,["Noir","Gris"]);
nouveau("Sweat à Capuche Homme","hommes",229,hommeT,["Noir","Blanc"]);
nouveau("Sneakers Femme","chaussures",429,["37","38","39","40","41"],["Blanc","Rose"]);
nouveau("Chaussures Fitness","chaussures",389,pointures,["Noir","Blanc"]);
nouveau("Gourde Sport","accessoires",59,["500 ml","1 L"],["Rose","Noir"],true);
nouveau("Tapis de Yoga","accessoires",129,["Unique"],["Rose","Noir"]);
const fichiers=["ensemble-femme","legging","brassiere","survetement","tshirt","running","baskets","sac","halteres","veste-femme","short","sweat","sneakers-femme","fitness","gourde","tapis"];
const icones=["👚","👖","🎽","🧥","👕","👟","👟","👜","🏋️","🧥","🩳","🧥","👟","👟","🧴","🧘"];
const photosProduits = [
 "images/p-ensemble.jpg",
 "images/p-legging.jpg",
 "images/p-brassiere.jpg",
 "images/p-survetement.jpg",
 "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",
 "https://unsplash.com/photos/XiZ7pRvCzro/download?force=true&w=800",
 "https://unsplash.com/photos/W0iDskWnbYc/download?force=true&w=800",
 "images/p-sac.jpg",
 "images/p-halteres.jpg",
 "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=85",
 "https://unsplash.com/photos/0HlI76m4jxU/download?force=true&w=800",
 "https://unsplash.com/photos/dQpT4iZ7Aos/download?force=true&w=800",
 "https://unsplash.com/photos/LxVxPA1LOVM/download?force=true&w=800",
 "https://unsplash.com/photos/FvURQ4dmNFk/download?force=true&w=800",
 "images/p-gourde.jpg",
 "images/p-tapis.jpg"
];
produits.forEach((p,i)=>p.img=p.img||photosProduits[i]||"");
// إلا ما كانتش التصويرة كيبان مربع فيه السمية
document.addEventListener("error",e=>{
 const im=e.target;
 if(!im.matches(".card img")||im.src.startsWith("data:")) return;
 const n=produits.findIndex(p=>p.nom===im.alt);
 im.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#ffe1f0"/><circle cx="200" cy="250" r="140" fill="#fff"/><text x="200" y="300" font-size="140" text-anchor="middle">${icones[n]}</text></svg>`);
},true);
// الاختيارات كأزرار
const afficherBase=afficher;
afficher=function(liste){
 afficherBase(liste);
 document.querySelectorAll(".card select").forEach(sel=>{
  const groupe=document.createElement("div");
  groupe.className="puces";
  groupe.innerHTML=`<small>${sel.getAttribute("aria-label")}</small>`;
  [...sel.options].forEach((o,n)=>{
   const b=document.createElement("button");
   b.textContent=o.value;if(!n)b.className="choisi";
   b.onclick=()=>{sel.value=o.value;groupe.querySelectorAll("button").forEach(x=>x.classList.toggle("choisi",x===b))};
   groupe.appendChild(b);
  });
  sel.hidden=true;sel.after(groupe);
 });
};
afficher(produits);

const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const garder=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

const majBase=maj;
maj=function(){
 majBase();
 document.querySelectorAll("#lines .line").forEach((ligne,n)=>{
  const b=document.createElement("button");
  b.textContent="✕";b.className="suppr";b.setAttribute("aria-label","Supprimer");
  b.onclick=()=>{panier.splice(n,1);maj()};
  ligne.appendChild(b);
 });
 garder("panier",panier);
};
panier=lire("panier",[]);maj();

document.body.insertAdjacentHTML("beforeend",`<aside id="profil">
 <h3>Mon profil <button class="suppr" id="fermer" style="float:right">✕</button></h3>
 <input id="nom" placeholder="Nom complet" autocomplete="name">
 <input id="tel" type="tel" placeholder="Téléphone" autocomplete="tel">
 <input id="ville" placeholder="Ville" autocomplete="address-level2">
 <input id="adresse" placeholder="Adresse" autocomplete="street-address">
 <button class="btn" id="save">Enregistrer</button><p id="msg"></p></aside>`);
const champs=["nom","tel","ville","adresse"], el=id=>document.getElementById(id);
const profil=lire("profil",{});
champs.forEach(c=>el(c).value=profil[c]||"");
document.querySelector(".icons span").onclick=()=>el("profil").classList.add("open");
el("fermer").onclick=()=>el("profil").classList.remove("open");
el("save").onclick=()=>{
 champs.forEach(c=>profil[c]=el(c).value.trim());
 garder("profil",profil);
 el("msg").textContent="Profil enregistré";
};
document.querySelector("#panel .btn").onclick=()=>{
 if(!panier.length) return alert("Votre panier est vide");
 if(champs.some(c=>!profil[c])){
  el("panel").classList.remove("open");el("profil").classList.add("open");
  el("msg").textContent="Remplissez tous les champs pour commander";
  return;
 }
 alert(`Merci ${profil.nom} ! (démo : la commande n'est pas encore envoyée)`);
};

// ===== كتابة متحركة فالـ Hero =====
// جملة وحدة كتكتب مرة وحدة، ومن بعد كتبقى تموج
document.querySelector(".hero em").insertAdjacentHTML("afterend",'<p id="frappe"></p>');
const phrase="Nouvelle collection, livraison partout au Maroc";
const zone=document.getElementById("frappe");
zone.setAttribute("aria-label",phrase);
let pos=0;
phrase.split(" ").forEach(mot=>{
 const groupe=document.createElement("span");groupe.setAttribute("aria-hidden","true");
 [...mot].forEach(l=>{
  const i=document.createElement("i");i.textContent=l;i.style.setProperty("--d",(3+pos++*.06)+"s");groupe.appendChild(i);
 });
 zone.append(groupe," ");
});
function voirResultats(){aller("sections")}
// العنوان حرف بحرف، ومن بعد الشعار، وعاد الجمل
let rang=0;
const decouper=n=>[...n.childNodes].forEach(x=>{
 if(x.nodeType===1) return decouper(x);
 x.replaceWith(...[...x.textContent].map(l=>{
  const i=document.createElement("i");i.textContent=l;i.style.animationDelay=(rang++*.12)+"s";return i;
 }));
});
decouper(document.querySelector(".hero h1"));


// ===== رسالة أنيقة =====
document.body.insertAdjacentHTML("beforeend",'<div id="toast" role="alert"></div>');
let minuterie;
function message(t){
 const m=el("toast");m.textContent=t;m.classList.add("show");
 clearTimeout(minuterie);minuterie=setTimeout(()=>m.classList.remove("show"),4500);
}

// ===== الحد ديال كل منتوج: 3، وشي وحدين غير 1 =====
const limites={"Sac de Sport":1,"Tapis de Yoga":1};
const ajouterBase=ajouter;
ajouter=function(i,k){
 const nom=produits[i].nom, max=limites[nom]||3;
 if(panier.filter(l=>l.nom===nom).length>=max)
  return message(`« ${nom} » : limite atteinte. Vous pouvez commander ce produit ${max} fois au maximum.`);
 ajouterBase(i,k);
};

// ===== تفعيل الحساب =====
el("profil").querySelector("h3").insertAdjacentHTML("afterend",'<div id="compte"><div id="avatar">👤</div><b id="etat">Compte non activé</b></div>');
const complet=()=>champs.every(c=>profil[c]);
function activer(){
 el("compte").className="ok";el("avatar").textContent="✓";el("etat").textContent="Compte activé";
 document.querySelector(".icons span").classList.add("connecte");
}
function desactiver(){
 el("compte").className="";el("avatar").textContent="👤";el("etat").textContent="Compte non activé";
 document.querySelector(".icons span").classList.remove("connecte");
}
if(complet()) activer();
let attente;
el("save").onclick=()=>{
 champs.forEach(c=>profil[c]=el(c).value.trim());
 garder("profil",profil);
 clearTimeout(attente);desactiver();
 if(!complet()){el("msg").textContent="Remplissez tous les champs pour activer le compte";return}
 el("compte").className="charge";el("etat").textContent="Activation en cours...";el("msg").textContent="";
 attente=setTimeout(()=>{activer();el("msg").textContent=`Bienvenue ${profil.nom} !`},1800);
};

// ===== الكوموند مازال ما مفعلاش =====
document.querySelector("#panel .btn").onclick=()=>{
 if(!panier.length) return message("Votre panier est vide.");
 if(!complet()){
  el("panel").classList.remove("open");el("profil").classList.add("open");
  el("msg").textContent="Créez votre compte pour commander";
  return;
 }
 message("Cette fonctionnalité n'est pas encore activée. Le site est en cours de révision et n'accepte pas encore les commandes.");
};
