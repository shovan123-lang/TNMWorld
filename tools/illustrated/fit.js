document.fonts.ready.then(function(){
function over(el){return el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1}
function fill(el){
  var m=document.createElement('span');m.textContent='​';
  var kids=el.querySelectorAll('p,li,.rs,.sig,div.tli');var last=kids.length?kids[kids.length-1]:el;
  last.appendChild(m);
  var r=m.getBoundingClientRect(),e=el.getBoundingClientRect();m.parentNode.removeChild(m);
  var cols=parseInt(getComputedStyle(el).columnCount)||1;
  if(cols<=1)return (r.bottom-e.top)/e.height;
  var gap=parseFloat(getComputedStyle(el).columnGap)||0;var cw=(e.width-gap*(cols-1))/cols;
  var ci=Math.min(cols-1,Math.floor((r.left-e.left+1)/(cw+gap)));
  return (ci+(r.bottom-e.top)/e.height)/cols;
}
function fitsize(el,mn,mx){
  var lo=mn,hi=mx;el.style.fontSize=hi+'px';
  if(!over(el))return hi;
  for(var i=0;i<14;i++){var mid=(lo+hi)/2;el.style.fontSize=mid+'px';if(over(el))hi=mid;else lo=mid;}
  el.style.fontSize=lo+'px';return lo;
}
window.__fit=[];
document.querySelectorAll('.fit').forEach(function(el){
  var mn=parseFloat(el.dataset.min||7),mx=parseFloat(el.dataset.max||13);
  var lo=fitsize(el,mn,mx);
  var f=fill(el);
  if(el.dataset.pq&&f<0.93){
    var ps=el.querySelectorAll(':scope > p');
    var at=ps[Math.max(1,Math.floor(ps.length*0.42))]||ps[ps.length-1];
    var q=document.createElement('div');q.className='pq';q.textContent=el.dataset.pq;
    if(at)el.insertBefore(q,at);else el.appendChild(q);
    var a=12,b=el.closest('.color')?40:36;q.style.fontSize=b+'px';
    if(over(el)){for(var i=0;i<12;i++){var m=(a+b)/2;q.style.fontSize=m+'px';if(over(el))b=m;else a=m;}q.style.fontSize=a+'px';}
    if(over(el)){q.parentNode.removeChild(q);}
    lo=fitsize(el,mn,lo);
  }
  var pg=el.closest('.pg');
  window.__fit.push({pg:pg&&pg.id,cls:el.className,size:+lo.toFixed(2),over:over(el),fill:+fill(el).toFixed(2),mn:mn,mx:mx});
});
document.documentElement.dataset.fitted='1';
});
