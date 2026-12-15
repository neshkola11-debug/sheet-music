const hero=document.querySelector('.hero'), canvas=hero.querySelector('canvas'), ctx=canvas.getContext('2d');
const toggle=hero.querySelector('button'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches, elapsed=0, previous=0, frame=0, visible=true;
function paint(time){
  const w=hero.clientWidth,h=hero.clientHeight,d=Math.min(devicePixelRatio,2);
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
  if(previous&&!paused)elapsed+=Math.min(time-previous,64)/1000;
  previous=time;
  const mobile=w<=700, originX=w*(mobile?.55:.74),originY=h*(mobile?.84:.68);
  for(let i=0;i<37;i++){
    const u=(i*.618+elapsed*(.05+(i%5)*.004))%1,depth=(i%7)/6;
    const wave=u*(mobile?3:4)+i*.86;
    const x=originX+Math.sin(wave)*w*(.025+u*(mobile?.34:.145));
    const y=originY-u*h*(mobile?.46:.72);
    ctx.save();ctx.translate(x,y);ctx.rotate(.42*Math.cos(wave));ctx.globalAlpha=Math.sin(Math.PI*u)*(.48+.48*depth);
    ctx.shadowColor='#efad50';ctx.shadowBlur=5+depth*8;
    ctx.fillStyle=i%3?'#ffe0a2':'#fff2c6';
    if(i%3===0){ctx.font=(13+depth*19)+'px Georgia, serif';ctx.fillText(i%2?'♪':'♫',0,0)}
    else{ctx.beginPath();ctx.ellipse(0,0,1+depth,1.3+2*depth,0,0,2*Math.PI);ctx.fill()}
    ctx.restore()
  }
  if(!paused&&visible)frame=requestAnimationFrame(paint)
}
function refresh(){cancelAnimationFrame(frame);previous=0;toggle.textContent=paused?'Включить анимацию':'Пауза анимации';toggle.setAttribute('aria-pressed',String(paused));paint(performance.now())}
toggle.onclick=()=>{paused=!paused;hero.style.removeProperty('--px');hero.style.removeProperty('--py');refresh()};
hero.onpointermove=e=>{if(paused||e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();hero.style.setProperty('--px',((e.clientX-r.left)/r.width-.5)*12+'px');hero.style.setProperty('--py',((e.clientY-r.top)/r.height-.5)*8+'px')};
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(hero);
reduced.addEventListener('change',()=>{paused=reduced.matches;refresh()});addEventListener('resize',refresh);refresh()
