document.querySelectorAll('img[data-local]').forEach(img=>{function backup(){img.onerror=null; img.src=img.dataset.local}img.onerror=backup;if(img.complete&&!img.naturalWidth)backup()});
(function siteSearch(document=globalThis.document,location=globalThis.location){
 const q=document.getElementById('q'),results=document.getElementById('results'),info=document.getElementById('count');
 if(!q)return;
 const db=JSON.parse(document.getElementById('local-index').textContent);
 const render=()=>{const words=q.value.toLowerCase().replace(/[-–]/g,' ').trim().split(/\s+/),hits=db.filter(i=>words.every(w=>(i.t+' '+i.k+' '+i.b).toLowerCase().replace(/[-–]/g,' ').includes(w)));
 info.textContent=hits.length?hits.length+' results':'No matches. Try “sample”, “shipping” or “almond”.';
 results.replaceChildren();
 for(const item of hits){const li=document.createElement('li'),a=document.createElement('a'),k=document.createElement('small'),desc=document.createElement('p');a.href=item.u;a.textContent=item.t;k.textContent=item.k;desc.textContent=item.b.slice(0,160)+(item.b.length>160?'…':'');li.append(k,a,desc);results.append(li)}
 };
 q.value=new URLSearchParams(location.search).get('q')||'';q.addEventListener('input',render);render();
})();