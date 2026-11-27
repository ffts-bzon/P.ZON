'use strict';
const form=document.getElementById('proxyForm');
const destination=document.getElementById('destination');
const server=document.getElementById('server');
const status=document.getElementById('status');
function normalize(value){
  let raw=value.trim();
  if(!raw)return '';
  if(!/^https?:\/\//i.test(raw))raw='https://'+raw;
  try{const url=new URL(raw);return ['http:','https:'].includes(url.protocol)?url.href:''}catch{return ''}
}
form.addEventListener('submit',async event=>{
  event.preventDefault();
  const target=normalize(destination.value);
  if(!target){status.textContent='Enter a valid website address.';return}
  const tab=window.open('https://www.4everproxy.com/proxy','_blank');
  if(!tab){status.textContent='Safari blocked the new tab. Allow pop-ups for this site and try again.';return}
  try{tab.opener=null}catch{}
  try{
    await navigator.clipboard.writeText(target);
    status.textContent=server.value==='auto'
      ?'Destination copied. 4everproxy will choose its closest web-proxy server. Paste the address into its URL field and press GO.'
      :'Destination copied. In 4everproxy, choose '+server.options[server.selectedIndex].text+' in its WebServer selector, paste the address and press GO.';
  }catch{
    status.textContent='Provider opened. Copy this address and paste it into the provider URL field: '+target;
  }
});
