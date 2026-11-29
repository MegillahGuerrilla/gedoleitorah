/* A rabbi's page: "Save as a picture" draws the statement as a picture to send on (1080 x 1350), in the page's own lettering,
   under the rabbi's portrait where the booklet has one.
   On a phone it opens the share menu with the picture; elsewhere it saves the file. */
(function(){
"use strict";
var btns=document.querySelectorAll("[data-card]");if(!btns.length||!document.createElement("canvas").getContext)return;
var W=1080,H=1350,rtl=document.documentElement.dir==="rtl";
var emblem=new Image(),flo=new Image(); // fetched at the first press, not with the page
var cs=function(el){return el?getComputedStyle(el).fontFamily:"serif"};
var SERIF=cs(document.querySelector("h1")),SANS=cs(document.body);
function wrap(ctx,text,maxW){var words=String(text).split(/\s+/),lines=[],cur="";
  for(var i=0;i<words.length;i++){var t=cur?cur+" "+words[i]:words[i];if(cur&&ctx.measureText(t).width>maxW){lines.push(cur);cur=words[i]}else cur=t}
  if(cur)lines.push(cur);return lines}
function fit(ctx,text,maxW,maxH,big,small){ // the largest lettering at which the statement fits; if none does, it is cut at a word
  for(var s=big;s>=small;s-=2){ctx.font="400 "+s+"px "+SERIF;var L=wrap(ctx,text,maxW);if(L.length*s*1.42<=maxH)return{size:s,lines:L}}
  var words=String(text).split(/\s+/);ctx.font="400 "+small+"px "+SERIF;
  while(words.length>4){words.pop();var L2=wrap(ctx,words.join(" ").replace(/[,;:.…]+$/,"")+"…",maxW);if(L2.length*small*1.42<=maxH)return{size:small,lines:L2,cut:true}}
  return{size:small,lines:wrap(ctx,text,maxW),cut:true}}
function arch(x,l,t,w,h,r){x.beginPath();x.moveTo(l,t+h-6);x.lineTo(l,t+r);x.quadraticCurveTo(l,t,l+r,t);x.lineTo(l+w-r,t);x.quadraticCurveTo(l+w,t,l+w,t+r);x.lineTo(l+w,t+h-6);
  x.quadraticCurveTo(l+w,t+h,l+w-6,t+h);x.lineTo(l+6,t+h);x.quadraticCurveTo(l,t+h,l,t+h-6);x.closePath()}
function draw(d,pim){var hasP=!!(pim&&pim.complete&&pim.naturalWidth);var c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d");
  var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#3a2114");g.addColorStop(.45,"#2a170d");g.addColorStop(1,"#170c06");x.fillStyle=g;x.fillRect(0,0,W,H);
  var v=x.createRadialGradient(W/2,250,40,W/2,250,620);v.addColorStop(0,"rgba(255,220,140,.20)");v.addColorStop(1,"rgba(255,220,140,0)");x.fillStyle=v;x.fillRect(0,0,W,H);
  x.strokeStyle="#e3bf62";x.lineWidth=3;x.strokeRect(30,30,W-60,H-60);x.lineWidth=1;x.strokeRect(42,42,W-84,H-84);
  var embB=0;if(!hasP&&emblem.complete&&emblem.naturalWidth){var ew=500,eh=ew*emblem.naturalHeight/emblem.naturalWidth;x.drawImage(emblem,(W-ew)/2,58,ew,eh);embB=58+eh}
  x.direction=rtl?"rtl":"ltr";x.textBaseline="alphabetic";
  // the name and title are measured first, so the statement gets the room that is left
  x.font="700 46px "+SERIF;var nameL=wrap(x,d.name,W-200).slice(0,2);
  x.font="400 27px "+SANS;var titleL=d.title?wrap(x,d.title,W-240).slice(0,2):[];
  var footY=H-96,nameH=nameL.length*58+titleL.length*38+(titleL.length?10:0),top=Math.max(392,embB+10),bottom=footY-70-nameH-64,q;
  if(hasP){ // the portrait is drawn as large as the statement leaves room for
    var hs=[470,420,370,320,280,244],mins=[40,35,31,0],ph=0,i2,i3;
    for(i3=0;i3<mins.length&&!ph;i3++)for(i2=0;i2<hs.length;i2++){top=78+hs[i2]+46;q=fit(x,d.q,W-190,bottom-top,56,27);if(!q.cut&&q.size>=mins[i3]){ph=hs[i2];break}}
    if(!ph){ph=hs[hs.length-1];top=78+ph+46;q=fit(x,d.q,W-190,bottom-top,56,27)}
    var pw=Math.round(ph*pim.naturalWidth/pim.naturalHeight),px=(W-pw)/2,py=78,r=Math.round(pw*.2);
    x.save();x.shadowColor="rgba(0,0,0,.55)";x.shadowBlur=30;x.shadowOffsetY=10;arch(x,px,py,pw,ph,r);x.fillStyle="#170c06";x.fill();x.restore();
    x.save();arch(x,px,py,pw,ph,r);x.clip();x.drawImage(pim,px,py,pw,ph);x.restore();
    x.strokeStyle="#e3bf62";x.lineWidth=4;arch(x,px,py,pw,ph,r);x.stroke();x.lineWidth=1.5;arch(x,px-10,py-10,pw+20,ph+20,r+8);x.stroke();
  }else q=fit(x,d.q,W-190,bottom-top,60,27);
  var lh=q.size*1.42,blockH=q.lines.length*lh,y=top+(bottom-top-blockH)/2+q.size;
  var center=q.lines.length<=6;x.fillStyle="#fff7e6";x.font="400 "+q.size+"px "+SERIF;x.textAlign=center?"center":"start";
  var tx=center?W/2:(rtl?W-95:95);for(var i=0;i<q.lines.length;i++)x.fillText(q.lines[i],tx,y+i*lh);
  var ny=bottom+64;
  if(flo.complete&&flo.naturalWidth){x.save();x.filter="brightness(1.5)";x.drawImage(flo,W/2-130,ny-52,260,26);x.restore()}
  x.textAlign="center";x.fillStyle="#e9c56a";x.font="700 46px "+SERIF;ny+=40;for(var j=0;j<nameL.length;j++){x.fillText(nameL[j],W/2,ny);ny+=58}
  x.fillStyle="#d9c8a8";x.font="400 27px "+SANS;ny-=12;for(var k=0;k<titleL.length;k++){x.fillText(titleL[k],W/2,ny);ny+=38}
  x.fillStyle="#cdbb99";x.font="400 26px "+SERIF;x.fillText(d.site,W/2,footY);
  x.direction="ltr";x.fillStyle="#e3bf62";x.font="700 25px "+SANS;x.fillText("gedoleitorah.com",W/2,footY+40);
  return c}
function ready(d,pim){var w=[];if(pim&&(!pim.complete||!pim.naturalWidth))w.push(new Promise(function(r){pim.addEventListener("load",r);pim.addEventListener("error",r)}));if(document.fonts&&document.fonts.load){var all=d.q+" "+d.name+" "+d.title+" "+d.site+" gedoleitorah.com"; // the faces these very letters need
    ["400 40px "+SERIF,"700 40px "+SERIF,"400 27px "+SANS,"700 25px "+SANS].forEach(function(f){w.push(document.fonts.load(f,all).catch(function(){}))})}
  if(!emblem.src){emblem.src="/assets/keter.png?v=2";flo.src="/assets/flourish.svg"}
  [emblem,flo].forEach(function(im){if(!im.complete||!im.naturalWidth)w.push(new Promise(function(r){im.addEventListener("load",r);im.addEventListener("error",r)}))});return Promise.all(w)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-card]");if(!b)return;
  var d={q:b.dataset.card,name:b.dataset.name,title:b.dataset.title||"",site:b.dataset.site};
  var pim=null;if(b.dataset.img){pim=new Image();pim.src=b.dataset.img}
  ready(d,pim).then(function(){var c=draw(d,pim);
    c.toBlob(function(blob){if(!blob)return;var name=b.dataset.file+".jpg",file=null;
      try{file=new File([blob],name,{type:"image/jpeg"})}catch(err){}
      if(file&&navigator.canShare&&navigator.canShare({files:[file]})&&/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)){navigator.share({files:[file]}).catch(function(){});return}
      var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)},"image/jpeg",0.92)})});
})();
