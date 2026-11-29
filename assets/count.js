/* Reports a page view, and a press on a share, giving or picture button, to the site's own counter.
   No cookies; no address is kept. The counter lives on the mordechaisones.com server. */
(function(){
"use strict";
var U="https://mordechaisones.com/api/gt/hit";
function send(o){try{var b=new Blob([JSON.stringify(o)],{type:"text/plain"});
  if(!(navigator.sendBeacon&&navigator.sendBeacon(U,b)))fetch(U,{method:"POST",body:b,keepalive:true,mode:"no-cors"}).catch(function(){})}catch(e){}}
send({t:"view",p:location.pathname,r:document.referrer,q:location.search});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-k],a[href]");if(!a)return;
  var k=a.getAttribute("data-k");
  if(!k&&a.host&&a.host!==location.host&&/^https?:$/.test(a.protocol))k="out:"+a.host.replace(/^www\./,"");
  if(k)send({t:"click",p:location.pathname,k:k})},true);
})();
