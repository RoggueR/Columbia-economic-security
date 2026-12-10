const b=document.getElementById('burger'),m=document.getElementById('menu');
if(b)b.addEventListener('click',()=>m.classList.toggle('open'));
const f=(x,d)=>x.toLocaleString('uk-UA',{minimumFractionDigits:d,maximumFractionDigits:d});
const badge=k=>`<span class="badge ${k}">${LEVELS[k]}</span>`;
const verdict=o=>`<span class="${o.positive?'pos':'neg'}">${o.positive?'позитивний':'негативний'}</span>`;
function trend(ys,v){const n=v.length,mx=ys.reduce((a,c)=>a+c)/n,my=v.reduce((a,c)=>a+c)/n;
 const k=ys.reduce((a,y,i)=>a+(y-mx)*(v[i]-my),0)/ys.reduce((a,y)=>a+(y-mx)**2,0);return ys.map(y=>my+k*(y-mx));}
const sum=document.getElementById('summary'),box=document.getElementById('cards');
if(sum&&box){
 sum.innerHTML='<tr><th>№</th><th>Показник</th><th>Період</th><th>Середнє</th><th>Інтервал</th><th>Рівень безпеки</th><th>Тренд</th></tr>'+
  DATA.map(o=>`<tr><td>${o.id}</td><td><a href="#p${o.id}">${o.sh}</a></td><td>${o.years[0]}–${o.years.at(-1)}</td><td>${f(o.mean,o.dec)}</td><td>${o.interval}</td><td>${badge(o.lv)}</td><td>${verdict(o)}</td></tr>`).join('');
 const cnt={};DATA.forEach(o=>cnt[o.lv]=(cnt[o.lv]||0)+1);
 document.getElementById('counts').innerHTML=Object.keys(LEVELS).map(k=>`<span>${badge(k)} — ${cnt[k]||0}</span>`).join('');
 DATA.forEach(o=>{
  const mv=o.rows[o.main].vals,head='<tr><th>Показник</th>'+o.years.map(y=>`<th>${y}</th>`).join('')+'</tr>';
  const body=o.rows.map(r=>`<tr><td>${r.label}</td>`+r.vals.map(v=>`<td>${f(v,r.dec)}</td>`).join('')+'</tr>').join('');
  const bands=o.bands.map(([t,k])=>`<tr class="${t===o.interval?'on':''}"><td>${t}</td><td>${badge(k)}</td><td>${t===o.interval?'◄ середнє значення':''}</td></tr>`).join('');
  const s=document.createElement('section');s.className='card';s.id='p'+o.id;s.style.marginTop='18px';
  s.innerHTML=`<h3>${o.id}. ${o.sh}</h3><div class="facts"><span>Середнє: <b>${f(o.mean,o.dec)} ${o.unit}</b></span><span>Рівень: ${badge(o.lv)}</span><span>Тренд: ${verdict(o)}</span></div>
  <div class="cv"><canvas id="c${o.id}"></canvas></div>
  <p>У ${o.years[0]}–${o.years.at(-1)} рр. за показником ${o.name} рівень економічної безпеки Колумбії був на рівні «${LEVELS[o.lv].toLowerCase()}», бо середнє значення належало до інтервалу ${o.interval}. Оптимальний інтервал: <b>${o.opt}</b>. Тенденція була до ${o.rising?'зростання':'зменшення'}, тобто тренд ${verdict(o)}.</p>
  <div class="tw"><table>${head}${body}</table></div>
  <details><summary>Порогові значення показника</summary><div class="tw"><table class="bands"><tr><th>Інтервал</th><th>Рівень</th><th></th></tr>${bands}</table></div></details>
  <p style="color:#5b6b7c;font-size:13px">Джерело: ${o.src}</p>`;
  box.appendChild(s);
  new Chart(document.getElementById('c'+o.id),{type:'line',data:{labels:o.years,datasets:[
   {label:o.rows[o.main].label,data:mv,borderColor:'#1f4e78',backgroundColor:'#1f4e78',tension:.15,pointRadius:4},
   {label:'Лінія тренду',data:trend(o.years,mv),borderColor:'#c00000',borderDash:[6,4],pointRadius:0,borderWidth:2}]},
   options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}},scales:{y:{title:{display:true,text:o.unit}}}}});
 });
}
