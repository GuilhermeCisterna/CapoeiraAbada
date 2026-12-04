var KEY="abada_rascunho",BASE=clone(window.CONTEUDO||{}),D=clone(BASE),st=document.getElementById("status"),cur="fotosFundo";
try{var r0=localStorage.getItem(KEY);if(r0){if(confirm("Há um rascunho salvo neste navegador. Continuar de onde parou?"))D=JSON.parse(r0);else localStorage.removeItem(KEY);}}catch(e){}
norm();
function clone(o){return JSON.parse(JSON.stringify(o));}
function norm(){["fotosFundo","citacoes","mestres","mestrandos","cidades"].forEach(function(k){if(!Array.isArray(D[k]))D[k]=[];});D.fotoCamisa=D.fotoCamisa||"";D.contato=D.contato||{};if(!D.estados||typeof D.estados!=="object")D.estados={};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D));st.className="";st.textContent="Rascunho salvo neste navegador. Para publicar, baixe o conteudo.js.";}catch(e){st.className="warn";st.textContent="Imagens grandes demais para o rascunho do navegador. Baixe o conteudo.js agora para não perder o trabalho.";}}
function el(t,p,k){var e=document.createElement(t);for(var a in p){if(a==="class")e.className=p[a];else if(a==="text")e.textContent=p[a];else e[a]=p[a];}(k||[]).forEach(function(c){e.appendChild(c);});return e;}
function btn(l,f){return el("button",{class:"sm",text:l,onclick:f});}
function rot(l,x){return el("div",{class:"fl"},[el("span",{text:l}),x]);}
function shrink(f,max,cb){var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){var s=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext("2d").drawImage(i,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.82));};i.src=r.result;};r.readAsDataURL(f);}
function fixUrl(u){u=u.trim().replace(/^["']+|["']+$/g,"");var m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?[^ ]*?id=)([\w-]+)/);if(m)return"https://lh3.googleusercontent.com/d/"+m[1];if(/^www\./.test(u))u="https://"+u;return u.replace("//www.dropbox.com","//dl.dropboxusercontent.com").replace(/[?&]dl=0/,"");}
function img(get,set,max){
var pv=el("div",{class:"pv"}),url;
function draw(){pv.innerHTML="";var v=get();if(v)pv.appendChild(el("img",{src:v,referrerPolicy:"no-referrer",onerror:function(){pv.textContent="não carregou";st.className="warn";st.textContent="Essa imagem não abriu. Use o link direto da imagem (que termina em .jpg, .png ou .webp) ou envie o arquivo pelo botão Escolher foto.";}}));else pv.textContent="sem foto";}
var file=el("input",{type:"file",accept:"image/*",onchange:function(){var f=this.files[0];this.value="";if(!f)return;shrink(f,max,function(u){set(u);url.value="";draw();save();});}});
url=el("input",{type:"text",placeholder:"ou cole o endereço de uma imagem",value:(get()&&get().indexOf("data:")!==0)?get():"",onchange:function(){var v=fixUrl(this.value);this.value=v;set(v);draw();save();},onpaste:function(){var i=this;setTimeout(function(){i.onchange();},0);}});
draw();
return el("div",{class:"img"},[pv,el("div",{class:"ctl"},[el("label",{class:"bt up",text:"Escolher foto"},[file]),url,btn("Remover foto",function(){set("");url.value="";draw();save();})])]);}
function campo(o,k,t,l,max){
if(t==="img")return rot(l,img(function(){return o[k];},function(v){o[k]=v;},max||900));
var i=el(t==="a"?"textarea":"input",{value:o[k]||"",oninput:function(){o[k]=this.value;save();}});
if(t==="a")i.rows=3;else i.type="text";i.setAttribute("aria-label",l);return rot(l,i);}
var TABS=[["fotosFundo","Fotos do topo","Fotos que passam ao fundo do título da página inicial. Prefira fotos horizontais."],["fotoCamisa","Foto do Mestre Camisa","Foto em destaque na página de mestres."],["citacoes","Citações","Carrossel de citações da página inicial."],["mestres","Mestres","Carrossel que mostra 2 mestres por vez."],["mestrandos","Mestrandos","Carrossel que mostra 3 mestrandos por vez."],["estados","Mapa do Brasil","Escolha o estado e cadastre as cidades onde há Abadá-Capoeira. Os estados com cidades ficam em vermelho no mapa."],["cidades","Outros países","Um cartão por país, com as cidades onde há Abadá-Capoeira."],["contato","Contato","Aparece no fim da página inicial e no rodapé."]];
var LISTS={
fotosFundo:{str:1,novo:function(){return"";},f:[[0,"img","Foto de fundo",1600]]},
citacoes:{tit:"nome",novo:function(){return{nome:"",papel:"",foto:"",citacao:""};},f:[["foto","img","Foto"],["nome","t","Nome"],["papel","t","Papel (ex.: Fundador do Abadá-Capoeira)"],["citacao","a","Citação"]]},
mestres:{tit:"n",novo:function(){return{n:"",d:"",f:""};},f:[["f","img","Foto"],["n","t","Nome"],["d","a","Descrição"]]},
mestrandos:{tit:"n",novo:function(){return{n:"",d:"",f:""};},f:[["f","img","Foto"],["n","t","Nome"],["d","a","Descrição"]]},
cidades:{tit:"pais",novo:function(){return{pais:"",texto:""};},f:[["pais","t","País"],["texto","a","Cidades e descrição"]]}};
function lista(k,a,L2){var L=L2||LISTS[k],arr=a||D[k],w=el("div");
function mv(i,d){var j=i+d;if(j<0||j>=arr.length)return;var t=arr[i];arr[i]=arr[j];arr[j]=t;save();mostrar();}
arr.forEach(function(it,i){
var c=el("div",{class:"item"},[el("div",{class:"hd"},[el("b",{text:L.str?(L.rot||"Foto ")+(i+1):(it[L.tit]||"Novo item")}),el("span",{},[btn("↑",function(){mv(i,-1);}),btn("↓",function(){mv(i,1);}),btn("Excluir",function(){if(confirm("Excluir este item?")){arr.splice(i,1);save();mostrar();}})])])]);
L.f.forEach(function(f){c.appendChild(campo(L.str?arr:it,L.str?i:f[0],f[1],f[2],f[3]));});
w.appendChild(c);});
w.appendChild(el("button",{class:"add",text:"+ Adicionar",onclick:function(){arr.push(L.novo());save();mostrar();}}));return w;}
var ufSel="SP";
function estados(){var w=el("div"),sl=el("select",{onchange:function(){ufSel=this.value;mostrar();}});
Object.keys(MAPA_BR).sort(function(a,b){return MAPA_BR[a].n.localeCompare(MAPA_BR[b].n,"pt");}).forEach(function(u){var n=(D.estados[u]||[]).filter(function(c){return String(c).trim();}).length;sl.appendChild(el("option",{value:u,text:MAPA_BR[u].n+" ("+u+")"+(n?" · "+n+(n>1?" cidades":" cidade"):""),selected:u===ufSel}));});
w.appendChild(rot("Estado",sl));if(!D.estados[ufSel])D.estados[ufSel]=[];
w.appendChild(lista("estados",D.estados[ufSel],{str:1,rot:"Cidade ",novo:function(){return"";},f:[[0,"t","Cidade"]]}));return w;}
function mostrar(){var tb=document.getElementById("tabs"),m=document.getElementById("main");tb.innerHTML="";m.innerHTML="";
TABS.forEach(function(t){tb.appendChild(el("button",{class:t[0]===cur?"on":"",text:t[1],onclick:function(){cur=t[0];mostrar();}}));});
var t=TABS.filter(function(x){return x[0]===cur;})[0];
m.appendChild(el("h2",{text:t[1]}));m.appendChild(el("p",{class:"ajuda",text:t[2]}));
if(LISTS[cur])m.appendChild(lista(cur));else if(cur==="estados")m.appendChild(estados());
else if(cur==="fotoCamisa")m.appendChild(el("div",{class:"item"},[img(function(){return D.fotoCamisa;},function(v){D.fotoCamisa=v;},900)]));
else m.appendChild(el("div",{class:"item"},[campo(D.contato,"local","t","Endereço"),campo(D.contato,"horarios","t","Dias e horários"),campo(D.contato,"whatsapp","t","WhatsApp (com DDD)"),campo(D.contato,"cidade","t","Nome da cidade")]));}
function baixar(){var t="// Conteúdo do site. Gerado pelo painel admin.html (também pode ser editado à mão).\nwindow.CONTEUDO="+JSON.stringify(D,null,1)+";\n";var a=el("a",{href:URL.createObjectURL(new Blob([t],{type:"text/javascript"})),download:"conteudo.js"});document.body.appendChild(a);a.click();a.remove();st.className="";st.textContent="conteudo.js baixado. Coloque-o na pasta do site, no lugar do arquivo antigo.";}
function importar(f){var r=new FileReader();r.onload=function(){try{var s=r.result;D=JSON.parse(s.slice(s.indexOf("{"),s.lastIndexOf("}")+1));norm();save();mostrar();}catch(e){alert("Não consegui ler este arquivo.");}};r.readAsText(f);}
document.getElementById("down").onclick=baixar;
document.getElementById("imp").onchange=function(){var f=this.files[0];this.value="";if(f)importar(f);};
document.getElementById("rest").onclick=function(){if(confirm("Descartar o rascunho e voltar ao conteúdo do arquivo conteudo.js?")){try{localStorage.removeItem(KEY);}catch(e){}D=clone(BASE);norm();mostrar();}};
mostrar();
