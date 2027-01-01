{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let es=false;
$$('[data-es]').forEach(e=>e.dataset.en=e.innerHTML);
function lang(v){
  es=v;document.documentElement.lang=es?'es':'en';
  $$('[data-es]').forEach(e=>e.innerHTML=es?e.dataset.es:e.dataset.en);   // our own fixed text, never outside input
  $('#logo').src=es?$('#logo').dataset.esSrc:$('#logo').dataset.enSrc;
  $('#logo').alt=es?'Rata Samurái vs Topos Zombis':'Samurai Rat Vs Zombie Moles';
  $('#lang').textContent=es?'English':'Español';$('#lang').setAttribute('aria-label',es?'See in English':'Ver en español');
  $$('[data-copy],[data-text]').forEach(b=>b.textContent=es?'Copiar':'Copy');
  document.title=es?'Rata Samurái, kit de prensa':'Samurai Rat press kit';
}
$('#lang').onclick=()=>{lang(!es);try{localStorage.lang=es?'es':'en'}catch{}};
let first='';try{first=localStorage.lang||''}catch{}
lang(first?first=='es':(navigator.language||'').startsWith('es'));
async function copy(b,text){let ok=true;try{await navigator.clipboard.writeText(text)}catch{ok=false}
  const was=b.dataset.hex||(es?'Copiar':'Copy');b.textContent=ok?(es?'Copiado':'Copied'):(es?'No se pudo':'Could not copy');setTimeout(()=>b.textContent=was,1400)}
$$('[data-copy]').forEach(b=>b.onclick=()=>copy(b,document.getElementById(b.dataset.copy).innerText));
$$('[data-text]').forEach(b=>b.onclick=()=>copy(b,b.dataset.text));
$$('[data-hex]').forEach(b=>b.onclick=()=>copy(b,b.dataset.hex));
const big=$('#big'),all=$$('.shots a');let at=0;
function show(i){at=(i+all.length)%all.length;const a=all[at],l=big.querySelector('a');big.querySelector('img').src=a.href;big.querySelector('img').alt=a.innerText;l.href=a.href;l.textContent=(es?'Descargar PNG: ':'Download PNG: ')+a.innerText.trim()}
all.forEach((a,i)=>a.onclick=e=>{e.preventDefault();show(i);big.showModal()});
$('#pv').onclick=()=>show(at-1);$('#nx').onclick=()=>show(at+1);$('#cl').onclick=()=>big.close();
big.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(at-1);if(e.key=='ArrowRight')show(at+1)});
$$('video').forEach(v=>v.addEventListener('play',()=>$$('video').forEach(o=>o!=v&&o.pause())));
}
