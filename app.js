
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9/]/g,'');
const list=[...document.querySelectorAll('section')];
function show(){
if(active !== "escouades") return drawGallery();
let n=0;document.body.classList.toggle('three',!rain.checked);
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
zoom.onclick=e=>{if(e.target===zoom)zoom.close()};

const gallery = document.getElementById('gallery');
const heading = document.querySelector('h1');
const subtitle = document.querySelector('header small');
const footer = document.querySelector('footer');
const originalFooter = footer.innerHTML;
const titles = {
  escouades: ['Les Escouades', 'SOLEIL ET LUNE'],
  prime: ['Pokémon Prime', 'HEARTGOLD SOULSILVER'],
  stars: ['Pokémon Gold Star ☆', 'EX ET POP']
};
const infoBox = document.querySelector('#info');
const teamInfo = infoBox.innerHTML;
const priceInfo = `<summary>Cotes · 22 décembre 2026 · Comment lire les prix ?</summary>
En vert, ventes françaises sur 90 jours, tous états confondus. En jaune, offres ou estimations.
NM signifie quasi neuf. FR et EN indiquent la langue de la carte cotée, qui peut différer du visuel.
Une offre isolée peut dépasser largement le prix de vente. Pour les deux POP Série 5, conversion au
<a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/usd.xml" target="_blank" rel="noopener">taux BCE</a> de 1 € pour 1,069 USD.
Prix arrondis, sans actualisation automatique. Clique sur une carte pour voir les sources.`;
let active;
function drawGallery() {
  const words = q.value.trim().split(/\s+/).map(norm);
  const cards = collections[active];
  gallery.replaceChildren();
  let grid, previous, total = 0;
  for (const [set, name, number, english, src] of cards) {
    const title = name + (active === 'stars' ? ' ☆' : ' Prime');
    const language = english ? 'Anglais' : 'Français';
    const key = norm([title, number, set, language].join(' '));
    if (!words.every(word => key.includes(word))) continue;
    if (previous !== set) {
      previous = set;
      const group = document.createElement('section');
      const h = document.createElement('h2');
      h.textContent = set;
      grid = document.createElement('div');
      grid.className = 'grid';
      group.append(h, grid);
      gallery.append(group);
    }
    const button = document.createElement('button');
    const img = new Image();
    img.src = src;
    img.alt = title + ' · ' + number;
    button.append(img, name, document.createElement('br'), number);
    if (english) {
      const badge = document.createElement('em');
      badge.textContent = language;
      button.append(badge);
    }
    const quotes = collectionPrices[src];
    const [label, value] = quotes[0];
    const tag = document.createElement('span');
    tag.className = label === 'Ventes FR' ? 'price' : 'price offer';
    tag.innerHTML = '≈ ' + euros(value) + '<small>' + label + '</small>';
    button.append(tag);
    button.onclick = () => {
      namecard.textContent = img.alt;
      detailsPrice.textContent = set + ' · Visuel ' + language.toLowerCase();
      for (const [type, price, url, source] of quotes) {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = type + ' · ' + euros(price) + ' · ' + source + ' ↗';
        detailsPrice.append(link);
      }
      if (label === 'Ventes FR' && /· [1-4] vente/.test(quotes[0][3])) {
        detailsPrice.append('Peu de ventes, estimation fragile.');
      }
      zoom.querySelector('img').src = img.src;
      zoom.showModal();
    };
    grid.append(button);
    total++;
  }
  count.textContent = total + ' / ' + cards.length;
  empty.hidden = total > 0;
  scrollTo(0, 0);
}

function switchCollection() {
  const id = location.hash.slice(1);
  active = Object.hasOwn(titles, id) ? id : 'escouades';
  const teams = active === 'escouades';
  heading.textContent = document.title = titles[active][0];
  subtitle.textContent = 'JCC POKÉMON　 /　 ' + titles[active][1];
  document.querySelectorAll('.tabs a').forEach(link => {
    link.setAttribute('aria-current', link.hash === '#' + active ? 'page' : 'false');
  });
  document.querySelectorAll('main, nav label, nav select, nav .grid').forEach(el => el.hidden = !teams);
  infoBox.innerHTML = teams ? teamInfo : priceInfo;
  infoBox.open = false;
  gallery.hidden = teams;
  footer.innerHTML = teams ? originalFooter : 'Visuels © Pokémon / Nintendo / Creatures / GAME FREAK · <a href="https://tcgdex.dev/fr">TCGdex</a>';
  document.body.classList.remove('three');
  zoom.close();
  q.value = '';
  show();
}
window.addEventListener('hashchange', switchCollection);
switchCollection();
