;(()=>{
 const palettes={ocean:'#186ca9',graphite:'#526575',jade:'#167d72',copper:'#a35a31'};
 function accent(hex){
  const rgb=hex.match(/[a-f\d]{2}/gi).map(n=>parseInt(n,16));
  const luminance=([r,g,b])=>[r,g,b].map(n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}).reduce((v,n,i)=>v+n*[.2126,.7152,.0722][i],0);
  const light=luminance(rgb),ink=luminance([7,21,16]);
  document.documentElement.style.setProperty('--glass-on-accent',(1.05/(light+.05)>=(light+.05)/(ink+.05))?'#ffffff':'#071510');
  document.documentElement.style.setProperty('--primary',hex);
  document.documentElement.style.setProperty('--accent-rgb',rgb.join(','));
  document.documentElement.style.setProperty('--sds-border-focus',hex);
  document.getElementById('custom-colour').value=hex;
  sessionStorage.setItem('jibril-preview-accent',hex);
 }
 document.getElementById('accent').addEventListener('change',e=>accent(palettes[e.target.value]));
 document.getElementById('custom-colour').addEventListener('input',e=>{accent(e.target.value);document.getElementById('accent').selectedIndex=-1;});
 // Existing chat/voice callers keep working while the assistant visual is disabled.
 window.JibrilSamia={setState(){},signal(){},clear(){},getState:()=>({disabled:true}),setAccent:accent};
 accent(sessionStorage.getItem('jibril-preview-accent')||palettes.ocean);
})();

;(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
 const selector='.home-hero,.start-card,.project-card-btn,.resource-card';
 let surface=null,frame=0,x=0,y=0,vx=0,vy=0,tx=0,ty=0;
 function clear(){cancelAnimationFrame(frame);frame=0;if(surface){surface.style.removeProperty('--glass-dx');surface.style.removeProperty('--glass-dy');surface.classList.remove('glass-tracking');surface.removeAttribute('data-glass-depth')}surface=null;x=y=vx=vy=tx=ty=0}
 function tick(){frame=0;if(!surface?.isConnected||document.hidden||motion.matches||!fine.matches){clear();return}vx=(vx+(tx-x)*.14)*.72;vy=(vy+(ty-y)*.14)*.72;x+=vx;y+=vy;surface.style.setProperty('--glass-dx',x.toFixed(3));surface.style.setProperty('--glass-dy',y.toFixed(3));if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy)>.015)frame=requestAnimationFrame(tick);else if(tx===0&&ty===0)clear()}
 function start(){if(!frame)frame=requestAnimationFrame(tick)}
 function target(e){return e.target instanceof Element?e.target.closest(selector):null}
 document.addEventListener('pointermove',e=>{if(motion.matches||!fine.matches||e.pointerType!=='mouse'||e.buttons)return;const card=target(e);if(!card){if(surface){tx=ty=0;start()}return}if(surface!==card){clear();surface=card;surface.dataset.glassDepth='';surface.classList.add('glass-tracking')}const r=card.getBoundingClientRect();tx=Math.max(-1.6,Math.min(1.6,(e.clientX-r.left-r.width/2)/r.width*3.2));ty=Math.max(-1.6,Math.min(1.6,(e.clientY-r.top-r.height/2)/r.height*3.2));start()},{passive:true});
 document.addEventListener('pointerleave',()=>{if(surface){tx=ty=0;start()}},{passive:true});
 document.addEventListener('pointerdown',clear,{passive:true});document.addEventListener('focusin',clear);document.addEventListener('visibilitychange',clear);window.addEventListener('blur',clear);motion.addEventListener('change',clear);fine.addEventListener('change',clear);
})();
;(()=>{
 const saved=sessionStorage.getItem('jibril-glass-theme');if(saved==='light'||saved==='dark')document.body.dataset.theme=saved;
 function sync(){const dark=document.body.dataset.theme==='dark';const button=document.querySelector('#theme');if(button)button.textContent=dark?'Light appearance':'Dark appearance';for(const b of document.querySelectorAll('[data-act="lib-theme"]'))b.textContent=dark?'Show light':'Show dark';sessionStorage.setItem('jibril-glass-theme',dark?'dark':'light')}
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-theme']});sync();
})();
