// Os textos e as imagens do site ficam em conteudo.js (editável pelo painel admin.html).
function E(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
try{if(/previa/.test(location.search)){var rasc=localStorage.getItem("abada_rascunho");if(rasc)CONTEUDO=JSON.parse(rasc);}}catch(e){}
var MESTRES=CONTEUDO.citacoes;
(function(){
var s=document.getElementById("slides"),d=document.getElementById("dots"),i=0,t,els=[],dots=[];
MESTRES.forEach(function(m,k){
var e=document.createElement("div");e.className="slide";
var ini=E(m.nome).replace("Mestre ","").charAt(0);
var ph=E(m.foto)?'<img class="ph" referrerpolicy="no-referrer" src="'+E(m.foto)+'" alt="Foto de '+E(m.nome)+'">':'<div class="ph" role="img" aria-label="Foto de '+E(m.nome)+'">'+ini+'</div>';
e.innerHTML=ph+'<blockquote>“'+E(m.citacao)+'”</blockquote><h3>'+E(m.nome)+'</h3><small>'+E(m.papel)+'</small>';
s.appendChild(e);els.push(e);
var b=document.createElement("i");b.onclick=function(){go(k);};d.appendChild(b);dots.push(b);
});
function go(n){i=(n+els.length)%els.length;els.forEach(function(e,k){e.classList.toggle("on",k===i);dots[k].classList.toggle("on",k===i);});reset();}
function reset(){clearInterval(t);t=setInterval(function(){go(i+1);},6000);}
document.getElementById("prev").onclick=function(){go(i-1);};
document.getElementById("next").onclick=function(){go(i+1);};
var c=document.getElementById("car");
c.onmouseenter=function(){clearInterval(t);};c.onmouseleave=reset;
go(0);
})();
var PAGES=["inicio","mestres","cidades","fazenda"];
function route(){var h=location.hash.slice(1)||"inicio",ok=PAGES.indexOf(h)>-1,pg=ok?h:"inicio";
PAGES.forEach(function(p){document.getElementById("p-"+p).classList.toggle("on",p===pg);});
document.querySelectorAll("nav div a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+pg);});
if(ok){window.scrollTo(0,0);}else{var el=document.getElementById(h);if(el)el.scrollIntoView();}}
window.addEventListener("hashchange",route);route();
var IC={"Para todas as idades":"👨‍👩‍👧","Cultura viva":"🎶","Comunidade":"🤝","Sem pré-requisitos":"🌱","Corpo":"💪","Mente":"🧠","Caráter":"🔥","Social":"🌍"};
document.querySelectorAll(".card h3").forEach(function(h){var k=IC[h.textContent];if(k){h.innerHTML='<span class="ic">'+k+'</span>'+h.textContent;}});
document.querySelectorAll(".ic").forEach(function(e){if(!e.querySelector("svg"))e.innerHTML=I(nm(e.textContent));});
document.querySelectorAll("nav div a").forEach(function(a){var t=a.textContent.split(" ");a.innerHTML=I(nm(t[0]))+t.slice(1).join(" ");});
document.querySelector(".sym").innerHTML=["drum","music","person","leaf"].map(function(n){return '<span class="ic big">'+I(n)+'</span>';}).join("");
var FOTO_CAMISA=CONTEUDO.fotoCamisa;
var MESTRES=CONTEUDO.mestres;
var MESTRANDOS=CONTEUDO.mestrandos;
document.getElementById("fotoCamisa").innerHTML=FOTO_CAMISA?'<img referrerpolicy="no-referrer" src="'+E(FOTO_CAMISA)+'" alt="Foto de Mestre Camisa">':I("person");
function br(s){return s.replace(/\n/g,"<br>").replace(/(?:\s|<br>)*Reconhecimento/g,"<br>Reconhecimento").replace(/^(<br>)+/,"");}
function pcard(m){var d=document.createElement("div");d.className="card pc";var av=E(m.f)?'<img class="av" referrerpolicy="no-referrer" src="'+E(m.f)+'" alt="Foto de '+E(m.n)+'">':'<div class="av" role="img" aria-label="Foto de '+E(m.n)+'">'+I("person")+'</div>';d.innerHTML=av+'<h3>'+br(E(m.n))+'</h3><p>'+(br(E(m.d))||"[Escreva aqui a trajetória e o núcleo.]")+'</p>';return d;}
function multi(el,items,per){var pages=Math.ceil(items.length/per),i=0,t,box=el.querySelector(".mt"),dots=el.querySelector(".dots"),ds=[];
box.style.gridTemplateColumns="repeat("+per+",minmax(0,1fr))";
for(var k=0;k<pages;k++){var b=document.createElement("i");(function(k){b.onclick=function(){go(k);};})(k);dots.appendChild(b);ds.push(b);}
function go(n){i=(n+pages)%pages;box.innerHTML="";items.slice(i*per,i*per+per).forEach(function(m){box.appendChild(pcard(m));});box.classList.remove("fx");void box.offsetWidth;box.classList.add("fx");ds.forEach(function(d,k){d.classList.toggle("on",k===i);});reset();}
function reset(){clearInterval(t);t=setInterval(function(){go(i+1);},7000);}
el.querySelector(".pv").onclick=function(){go(i-1);};el.querySelector(".nx").onclick=function(){go(i+1);};
el.onmouseenter=function(){clearInterval(t);};el.onmouseleave=reset;go(0);}
multi(document.getElementById("mc-mestres"),MESTRES,2);
multi(document.getElementById("mc-mestrandos"),MESTRANDOS,3);
var FOTOS_FUNDO=CONTEUDO.fotosFundo;
var FB=["linear-gradient(135deg,#111,#6b3e26)","linear-gradient(135deg,#6b3e26,#b3121b)","linear-gradient(135deg,#b3121b,#111)"];
var bg=document.getElementById("bg"),bsrc=FOTOS_FUNDO.length?FOTOS_FUNDO.map(function(u){return 'url("'+u.replace(/"/g,"%22")+'")';}):FB,bi=0;
bsrc.forEach(function(s){var e=document.createElement("i");e.style.backgroundImage=s;bg.appendChild(e);});
function nb(){var l=bg.children;for(var k=0;k<l.length;k++)l[k].classList.toggle("on",k===bi);bi=(bi+1)%l.length;}
nb();setInterval(nb,5000);
var C=CONTEUDO,ct=C.contato||{},wa=(ct.whatsapp||"").replace(/\D/g,"");
document.getElementById("gridCidades").innerHTML=(C.cidades||[]).map(function(c){return '<div class="card"><h3><span class="ic">'+I("pin")+'</span>'+E(c.pais)+'</h3><p>'+E(c.texto)+'</p></div>';}).join("");
document.getElementById("contatoInfo").innerHTML='<b>Local:</b> '+E(ct.local)+' · <b>Horários:</b> '+E(ct.horarios)+(ct.whatsapp?' · <b>WhatsApp:</b> '+(wa?'<a href="https://wa.me/'+wa+'" style="color:var(--accent)">'+E(ct.whatsapp)+'</a>':E(ct.whatsapp)):'');
document.getElementById("cidadeRodape").textContent=ct.cidade||"";
