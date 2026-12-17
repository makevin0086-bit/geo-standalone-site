document.querySelectorAll('img[data-local]').forEach(img=>{function backup(){img.onerror=null; img.src=img.dataset.local}img.onerror=backup;if(img.complete&&!img.naturalWidth)backup()});
(function siteSearch(document=globalThis.document,location=globalThis.location){
 const q=document.getElementById('q'),results=document.getElementById('results'),info=document.getElementById('count');
 if(!q)return;
 const db=JSON.parse(document.getElementById('local-index').textContent);
 const normalize=t=>t.toLowerCase().replace(/[-–]/g,' ').replace(/\s+/g,' ').trim();
 const render=()=>{
 const phrase=normalize(q.value),words=phrase.split(' ');
 const score=i=>{
  const title=normalize(i.t),kind=normalize(i.k);
  return (title===phrase||kind===phrase?100:0)+(title.includes(phrase)?25:0)+words.reduce((n,w)=>n+(title.includes(w)?4:0)+(kind.includes(w)?2:0),0);
 };
 const hits=db.filter(i=>{const full=normalize([i.t,i.k,i.b].join(' '));return words.every(w=>full.includes(w))});
 if(phrase)hits.sort((a,b)=>score(b)-score(a));
  info.textContent=hits.length?hits.length+' results':'No matches. Try “sample”, “shipping” or “almond”.';
 results.replaceChildren();
 for(const item of hits){const li=document.createElement('li'),a=document.createElement('a'),k=document.createElement('small'),desc=document.createElement('p');a.href=item.u;a.textContent=item.t;k.textContent=item.k;desc.textContent=item.b.slice(0,160)+(item.b.length>160?'…':'');li.append(k,a,desc);results.append(li)}
 };
 q.value=new URLSearchParams(location.search).get('q')||'';q.addEventListener('input',render);render();
})();
(function setupCatalog(document=globalThis.document){
 const panel=document.getElementById('catalog-filter');
 if(!panel)return;
 const cards=[...document.querySelectorAll('#all-products article')],fields=[...panel.querySelectorAll('select')],input=panel.querySelector('input'),count=panel.querySelector('output'),clear=panel.querySelector('button');
 const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 function update(){
  const q=clean(input.value);let total=0;
  for(const card of cards){
   const match=fields.every(f=>!f.value||card.getAttribute('data-'+f.name)===f.value)&&(!q||clean(card.getAttribute('data-sku')+' '+card.textContent).includes(q));
   card.hidden=!match;if(match)total++;
  }
  count.textContent=total?total+' of '+cards.length+' designs':'No matching designs. Try clearing a filter.';
  clear.disabled=!q&&!fields.some(f=>f.value);
 }
 panel.addEventListener('input',update);panel.addEventListener('change',update);
 clear.onclick=()=>{for(const f of fields)f.value='';input.value='';update();input.focus()};
 panel.hidden=false;update();
})();
(function setupShapeMenu(doc=globalThis.document){
 const menu=doc.querySelector('details.shape-menu');
 if(!menu)return;
 const toggle=menu.querySelector('summary');
 let hover=false;
 const close=()=>{hover=false;menu.open=false};
 menu.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse'&&!menu.open){hover=true;menu.open=true}
 });
 menu.addEventListener('pointerleave',e=>{
  if(e.pointerType==='mouse'&&hover&&!menu.contains(doc.activeElement))close()
 });
 toggle.addEventListener('click',e=>{
  if(hover&&menu.open){e.preventDefault();hover=false}
 });
 doc.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))close()});
 doc.addEventListener('focusin',e=>{if(!menu.contains(e.target))close()});
 doc.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.open){const focused=menu.contains(doc.activeElement);close();if(focused)toggle.focus()}
 });
})();