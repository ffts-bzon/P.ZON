'use strict';
/* P.ZON is a directory and hand-off router, not a proxy server. No browsing state is persisted. */
const PROVIDERS=[
{id:'4everproxy',name:'4everproxy',url:'https://www.4everproxy.com/proxy',tier:'verified',kind:'Selectable web proxy',desc:'Free web proxy with separate WebServer and IPLocation selectors.',source:'https://www.4everproxy.com/locations',note:'10 locations are explicitly marked Web Proxy servers. Other listed countries are IP-location/double-proxy options, not confirmed standalone web-proxy servers.',locations:[
['United States — Virginia','United States','North America','web'],['United States — New York','United States','North America','web'],['United States — Nevada','United States','North America','web'],['Canada — Quebec','Canada','North America','web'],['France','France','Europe','web'],['United Kingdom — London','United Kingdom','Europe','web'],['Germany','Germany','Europe','web'],['Poland','Poland','Europe','web'],['Australia — Sydney','Australia','Asia-Pacific','web'],['Singapore','Singapore','Asia-Pacific','web'],['Luxembourg','Luxembourg','Europe','web'],['Netherlands','Netherlands','Europe','ip'],['Portugal','Portugal','Europe','ip'],['Spain','Spain','Europe','ip'],['Lithuania','Lithuania','Europe','ip'],['Ireland','Ireland','Europe','ip'],['Finland','Finland','Europe','ip'],['Belgium','Belgium','Europe','ip'],['Czechia','Czechia','Europe','ip'],['Italy','Italy','Europe','ip']].map(x=>({name:x[0],country:x[1],region:x[2],mode:x[3]}))},
{id:'proxysite',name:'ProxySite',url:'https://www.proxysite.com/',tier:'limited',kind:'Region selector',desc:'Free web proxy with US and EU server groups; individual country mapping is not clearly published.',source:'https://www.proxysite.com/',note:'Server groups are shown as regions; no specific EU exit country is claimed.',locations:[{name:'United States (server group)',country:'United States',region:'North America',mode:'region'},{name:'Europe (server group)',country:'Europe — unspecified',region:'Europe',mode:'region'}]},
{id:'proxyium',name:'Proxyium',url:'https://proxyium.com/',tier:'limited',kind:'Direct destination handoff',directPost:'proxyium',desc:'Free web proxy with three published server choices.',source:'https://proxyium.com/',note:'The provider currently lists Poland/France (Fast), United States (Slow), and Singapore (Slow). Germany is not listed as a selectable location.',locations:[{name:'Poland / France (Fast)',country:'Poland / France',region:'Europe',mode:'web'},{name:'United States (Slow)',country:'United States',region:'North America',mode:'web'},{name:'Singapore (Slow)',country:'Singapore',region:'Asia-Pacific',mode:'web'}]},
{id:'croxyproxy',name:'CroxyProxy',url:'https://www.croxyproxy.com/',tier:'limited',kind:'Automatic location',desc:'Free web proxy fallback; no manual free-tier country selector confirmed.',source:'https://www.croxyproxy.com/',note:'Included as an automatic-location fallback only; no country selection is claimed.',locations:[{name:'Automatic / provider-selected',country:'Unspecified',region:'Other',mode:'auto'}]},
{id:'kproxy',name:'KProxy',url:'https://www.kproxy.com/',tier:'limited',kind:'Country unclear',desc:'Public web proxy with server choices, but country-level mapping is not consistently published.',source:'https://www.kproxy.com/',note:'Server numbers are not treated as country choices.',locations:[{name:'Public server (country unspecified)',country:'Unspecified',region:'Other',mode:'auto'}]}
];
const $=s=>document.querySelector(s),state={target:'',region:'all',country:'all',sort:'recommended',checks:Object.create(null),selected:Object.create(null),fastestProvider:null};
const grid=$('#providerGrid'),regionSelect=$('#regionSelect'),countrySelect=$('#countrySelect');$('#year').textContent=new Date().getFullYear();
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function countries(){const m=new Map();PROVIDERS.forEach(p=>p.locations.forEach(l=>{if(l.region!=='Other'&&l.country!=='Unspecified'&&l.country!=='Europe — unspecified')m.set(l.country,l.region)}));return [...m].sort((a,b)=>a[0].localeCompare(b[0]));}
function updateCountries(){const cs=countries().filter(x=>state.region==='all'||x[1]===state.region);countrySelect.innerHTML='<option value="all">All available locations</option>'+cs.map(x=>'<option value="'+esc(x[0])+'">'+esc(x[0])+'</option>').join('');if(cs.some(x=>x[0]===state.country))countrySelect.value=state.country;else{state.country='all';countrySelect.value='all';}}
function visible(){let a=PROVIDERS.filter(p=>(state.region==='all'||p.locations.some(l=>l.region===state.region))&&(state.country==='all'||p.locations.some(l=>l.country===state.country)));if(state.sort==='name')a.sort((x,y)=>x.name.localeCompare(y.name));else if(state.sort==='speed')a.sort((x,y)=>(state.checks[x.id]?.ms??1e6)-(state.checks[y.id]?.ms??1e6));else a.sort((x,y)=>(x.tier==='verified'?0:1)-(y.tier==='verified'?0:1));return a;}
function selectedLoc(p){const chosen=p.locations.find(l=>l.name===state.selected[p.id]);if(chosen)return chosen;const matching=p.locations.filter(l=>(state.region==='all'||l.region===state.region)&&(state.country==='all'||l.country===state.country));return matching.find(l=>l.mode==='web')||matching[0]||p.locations.find(l=>l.mode==='web')||p.locations[0];}
function render(){const list=visible();$('#resultCount').textContent=list.length+' provider'+(list.length===1?'':'s');if(!list.length){grid.innerHTML='<div class="empty">No providers match these filters. Try another country or region.</div>';return;}grid.innerHTML=list.map(p=>{const locs=p.locations.filter(l=>(state.region==='all'||l.region===state.region)&&(state.country==='all'||l.country===state.country));const chips=locs.slice(0,9).map(l=>'<button class="location-chip '+(state.selected[p.id]===l.name?'selected':'')+'" data-provider="'+p.id+'" data-location="'+esc(l.name)+'" title="'+esc(l.mode)+'">'+esc(l.name)+(l.mode==='ip'?' · IP route':l.mode==='region'?' · region':l.mode==='reported'?' · reported':'')+'</button>').join('');const st='Not tested';return '<article class="provider-card"><div class="card-top"><div><div class="provider-name">'+esc(p.name)+'</div><div class="provider-desc">'+esc(p.desc)+'</div></div><span class="tag '+(p.tier==='verified'?'':'unknown')+'">'+(p.tier==='verified'?'LOCATION LISTED':'LIMITED DATA')+'</span></div><div class="section-kicker">AVAILABLE OPTIONS</div><div class="location-list">'+(chips||'<span class="location-chip">Automatic location</span>')+'</div><div class="card-meta"><span class="check-state"><i class="dot uncertain"></i>' + st + '</span><span>'+esc(p.kind)+'</span></div><div class="card-actions"><a class="launch-link" href="'+p.url+'" target="_blank" rel="noopener noreferrer" data-launch="'+p.id+'">Open provider ↗</a><button class="details-link" data-details="'+p.id+'">Details</button></div></article>';}).join('');}
function normalizedTarget(raw){let s=raw.trim();if(!s)return '';if(/\s/.test(s)&&!/^https?:\/\//i.test(s))return 'https://www.google.com/search?q='+encodeURIComponent(s);if(!/^https?:\/\//i.test(s))s='https://'+s;try{const u=new URL(s);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}}
function notify(message){const n=$('#routeNotice');n.textContent=message;n.hidden=false;}
function submitProxyium(p,target){
  const loc=selectedLoc(p);
  const country=loc.country.includes('United States')?'us':loc.country.includes('Singapore')?'sg':'pl';
  const form=document.createElement('form');
  form.method='POST';
  form.action='https://cdn.proxyium.com/proxyrequest.php';
  form.target='_blank';
  form.acceptCharset='UTF-8';
  const fields={url:target,proxy_country:country,type:'web'};
  Object.entries(fields).forEach(([name,value])=>{
    const input=document.createElement('input');
    input.type='hidden';input.name=name;input.value=value;form.appendChild(input);
  });
  document.body.appendChild(form);
  form.submit();
  form.remove();
  notify('Sending '+target+' directly to Proxyium ('+loc.name+'). If Safari blocks the new tab, allow pop-ups for P.ZON.');
}
function launch(p,preopened){if(p.directPost==='proxyium'){submitProxyium(p,target);if(preopened)preopened.close();return;}const target=normalizedTarget(state.target);if(!target){if(preopened)preopened.close();notify('Enter a website address or search term first.');return;}const loc=selectedLoc(p);const tab=preopened||window.open('about:blank','_blank');if(!tab){notify('Safari blocked the new tab. Tap Open provider again, or allow pop-ups for this site in Safari settings.');return;}try{tab.opener=null;tab.location.href=p.url;}catch{tab.close();notify('Safari could not open this provider. Try another provider.');return;}if(navigator.clipboard?.writeText){navigator.clipboard.writeText(target).then(()=>notify('Provider tab opened. '+p.name+' — choose '+loc.name+' there, then paste your destination (copied).')).catch(()=>notify('Provider tab opened. '+p.name+' — choose '+loc.name+' there, then copy/paste this destination manually: '+target));}else notify('Provider tab opened. '+p.name+' — choose '+loc.name+' there, then paste your destination manually: '+target);}
function chooseProvider(list){
  const score=p=>{
    const loc=selectedLoc(p);
    return (loc.mode==='web'?0:loc.mode==='region'?10:20)+(p.tier==='verified'?0:5);
  };
  return [...list].sort((x,y)=>(x.directPost?0:1)-(y.directPost?0:1)||score(x)-score(y))[0]||null;
}
function autoSelect(){
  state.target=$('#targetInput').value;
  if(!normalizedTarget(state.target)){notify('Enter a valid website address or search term first.');return;}
  const list=visible();
  const provider=chooseProvider(list);
  if(!provider){notify('No provider matches these filters. Choose another location.');return;}
  state.fastestProvider=provider.id;
  render();
  launch(provider);
  notify('Selected '+provider.name+' based on the available location information — not a live speed or availability test. Choose the matching server on the provider page, then paste your destination.');
}
grid.addEventListener('click',e=>{const chip=e.target.closest('[data-location]');if(chip){state.selected[chip.dataset.provider]=chip.dataset.location;render();return;}const d=e.target.closest('[data-details]');if(d){const p=PROVIDERS.find(x=>x.id===d.dataset.details);alert(p.name+'\n\n'+p.note+'\n\nLocation source: '+p.source+'\n\nP.ZON does not test live availability or speed. Confirm the selected server on the provider website.');return;}const a=e.target.closest('[data-launch]');if(a){e.preventDefault();launch(PROVIDERS.find(p=>p.id===a.dataset.launch));}});
$('#launchForm').addEventListener('submit',e=>{e.preventDefault();state.target=$('#targetInput').value;const list=visible();if(!list.length){notify('No provider matches this location.');return;}launch(list.find(p=>p.directPost)||list.find(p=>p.id===state.fastestProvider)||list.find(p=>p.tier==='verified')||list[0]);});
regionSelect.addEventListener('change',()=>{state.region=regionSelect.value;updateCountries();render()});countrySelect.addEventListener('change',()=>{state.country=countrySelect.value;render()});$('#sortSelect').addEventListener('change',e=>{state.sort=e.target.value;render()});$('#autoBtn').addEventListener('click',autoSelect);
$('#privacyBtn').addEventListener('click',()=>$('#modal').hidden=false);$('#modalClose').addEventListener('click',()=>$('#modal').hidden=true);$('#modalOk').addEventListener('click',()=>$('#modal').hidden=true);$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')$('#modal').hidden=true});
$('#clearBtn').addEventListener('click',()=>{state.target='';state.region='all';state.country='all';state.sort='recommended';state.checks=Object.create(null);state.selected=Object.create(null);state.fastestProvider=null;$('#targetInput').value='';regionSelect.value='all';$('#sortSelect').value='recommended';updateCountries();render()});updateCountries();render();