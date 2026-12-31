(() => {
 const c=document.getElementById('sparkles'); if(!c)return;
 const x=c.getContext('2d'); let w=0,h=0,pts=[],t=0;
 function size(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';x.setTransform(d,0,0,d,0,0);pts=Array.from({length:Math.min(60,Math.floor(w/6))},()=>({x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*1.7,p:Math.random()*6,s:.008+Math.random()*.015}));}
 function draw(){x.clearRect(0,0,w,h);t++;for(const p of pts){const a=.15+(Math.sin(t*p.s+p.p)+1)*.25;x.beginPath();x.arc(p.x,p.y,p.r,0,Math.PI*2);x.fillStyle=`rgba(255,226,164,${a})`;x.shadowBlur=9;x.shadowColor='rgba(255,218,145,.7)';x.fill();}requestAnimationFrame(draw);}
 size();addEventListener('resize',size,{passive:true});draw();
})();