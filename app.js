
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9/]/g,'');
const list=[...document.querySelectorAll('section')];
function show(){let n=0;document.body.classList.toggle('three',!rain.checked);
for(let s of list){let t=filter.value;s.hidden=!!((t&&t!=s.dataset.type&&!(t=='promo'&&s.querySelector('em')))||!q.value.trim().split(/\s+/).every(w=>s.dataset.key.includes(norm(w))));if(!s.hidden){n++;let d=s.querySelector("details");if(d)d.open=!!q.value&&norm(d.textContent).includes(norm(q.value))}}
count.textContent=n+' / 39';empty.hidden=n>0;scrollTo(0,0)}
q.oninput=filter.onchange=rain.onchange=show;

list.forEach(s=>s.dataset.key=norm(s.textContent));

const euros=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:x<5?2:0})+' €';
let idx=0;
document.querySelectorAll('main button').forEach(b=>{
const en=b.textContent.includes('Anglais'),data=en?[]:prices[idx++];
const tag=document.createElement('span');tag.className='price';
if(!en){
const [type,v,url,qty]=data[0],sale=type==='Ventes FR',values=data.map(d=>d[1]),lo=Math.min(...values),hi=Math.max(...values),spread=!sale&&hi>lo*1.5&&hi-lo>10;
if(!sale)tag.classList.add('offer');
tag.innerHTML=(spread?euros(lo).replace(' €','')+'–'+euros(hi):'≈ '+euros(v))+'<small>'+(sale?qty+' ventes FR':spread?'Offres FR':type==='Offre NM'?'Offre FR · NM':'Offre FR')+'</small>';
b.append(tag)}
b.onclick=()=>{
detailsPrice.innerHTML=en?'Exclusivité étrangère · pas de cote française':data.map(([type,v,url,qty])=>'<a href="'+url+'" target="_blank" rel="noopener">'+(qty?'Pioche · '+qty+' ventes FR sur 90 j · tous états':type==='Offre NM'?'Pika Collect · offre FR quasi neuf':'Collectionniste · offre FR')+' · '+euros(v)+' ↗</a>').join('')+(data[0][3]&&Number(data[0][3])<5?'Peu de ventes, estimation fragile.':'');
namecard.textContent=b.firstChild.alt;zoom.querySelector('img').src=b.firstChild.src;zoom.showModal()}});
zoom.onclick=e=>{if(e.target===zoom)zoom.close()};show()
