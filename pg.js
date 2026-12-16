const $=s=>document.querySelector(s);
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
let L=store("lang")||(navigator.language||"pt").slice(0,2);if(!["pt","en","es"].includes(L))L="en";
const theme=v=>{document.documentElement.dataset.theme=v;$("#theme").textContent=v==="dark"?"☀︎":"☾"};
const stores=()=>{const dl={pt:["Baixar na","Disponível no"],en:["Download on the","Get it on"],es:["Descárgalo en el","Disponible en"]}[L];
return `<div class="stores"><a href="https://apps.apple.com/app/id6836546202"><img src="img/badges/apple_${L}.svg" alt="${dl[0]} App Store"></a><a href="https://play.google.com/store/apps/details?id=com.cristianstassun.hiperfoco&hl=${L==="pt"?"pt_BR":L}"><img src="img/badges/google_${L}.png" alt="${dl[1]} Google Play"></a></div>`};
function start(render){
 $("header").innerHTML='<a class="brand" href="index.html"><img src="img/icon.png" alt="">Hiperfoco</a><button class="ctl" id="lang" aria-label="Idioma"></button><button class="ctl" id="theme" aria-label="Tema"></button>';
 theme(store("theme")||(matchMedia("(prefers-color-scheme:light)").matches?"light":"dark"));
 const go=()=>{document.documentElement.lang=L;$("#lang").textContent=L.toUpperCase();render()};
 $("#theme").onclick=()=>{const v=document.documentElement.dataset.theme==="dark"?"light":"dark";store("theme",v);theme(v)};
 $("#lang").onclick=()=>{L={pt:"en",en:"es",es:"pt"}[L];store("lang",L);go()};
 go();
}
