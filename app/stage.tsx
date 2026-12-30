"use client";
import { useEffect, useState } from "react";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const clamp = (v:number) => Math.max(0, Math.min(1,v));
function ease(v:number) {
  const u=clamp(v);
  return u*u*(3-2*u);
}

// Source coordinates in the 1770 × 365 transparent lineup.
// The head, eyes, fleece and buckle are always a single untouched source region.
// The black sheep has its own 6x master (public/sheep/black-sheep.webp, 1296 x 2190):
// bow tie, separated legs, and enough detail for the close-up. Until it loads, the lineup is used.
const K=6;
function black(ctx:CanvasRenderingContext2D, photo:HTMLImageElement, hi:HTMLImageElement|null,
  sx:number,sy:number,sw:number,sh:number,dx:number,dy:number,dw:number,dh:number){
  if(hi&&hi.complete&&hi.naturalWidth===216*K) ctx.drawImage(hi,(sx-765)*K,sy*K,sw*K,sh*K,dx,dy,dw,dh);
  else ctx.drawImage(photo,sx,sy,sw,sh,dx,dy,dw,dh);
}
function flock(ctx:CanvasRenderingContext2D, photo:HTMLImageElement, hi:HTMLImageElement|null,
  w:number,h:number,part:number,stride:number,close:number,phone:boolean) {
  ctx.clearRect(0,0,w,h);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  const scale=Math.min(w*(phone?1.03:.94)/1770,h*(phone?.50:.43)/365);
  const x=w/2, y=h-365*scale;
  // Outer sheep clear the way first. Each moves on its own arc and timing.
  const edges=[0,194,382,570,765,981,1178,1368,1562,1770];
  for(let i=0;i<9;i++){
    if(i===4)continue;
    const side=i<4?-1:1, rank=4-Math.abs(i-4);
    const t=clamp((part-rank*.145-(side>0?.045:0))/.52);
    const travel=t*t;
    const left=edges[i], span=edges[i+1]-left;
    const sway=Math.sin(t*Math.PI*4)*Math.sin(t*Math.PI);
    ctx.save();
    ctx.translate(x+(left+span/2-880)*scale+side*travel*w*(.29+rank*.104),
      y+scale*(346-8*Math.abs(sway)-rank*7*travel));
    ctx.rotate(side*(.086*Math.sin(t*Math.PI)+.026*sway));
    ctx.scale(scale*(1-.12*travel),scale*(1-.12*travel));
    ctx.drawImage(photo,left,0,span,365,-span/2,-346,span,365);
    ctx.restore();
  }
  const beat=stride*Math.PI*4;
  const lift=Math.sin(beat);
  const size=scale+(h*(phone?.88:.86)/365-scale)*stride;
  const zoom=Math.pow(Math.max(w/125,h/82)/size,close);
  ctx.save();
  ctx.translate(x+lift*size*3,(h-180*size-18*size*stride+Math.abs(lift)*size*2)*(1-close)+h*.5*close);
  ctx.scale(size*zoom,size*zoom);
  ctx.translate(-880,-185-18*close);
  if(stride===0) black(ctx,photo,hi,765,0,216,365,765,0,216,365);
  else {
    // Diagonal stance pairs. Knees flex on the returning step only.
    const gait=ease(stride*8);
    for(const side of [-1,1]){
      for(const rear of [true,false]){
        const phase=beat+(side===1?Math.PI:0)+(rear?Math.PI*.5:0);
        const start=880+side*(rear?43:32)*gait;
        const len=(rear?80:101)+gait*(5*Math.cos(phase)-22*Math.max(0,Math.sin(phase)));
        const knee=start+side*3*Math.sin(phase)*gait;
        const width=rear?9:19-5*gait;
        const foot=start+side*4*gait*Math.cos(phase);
        const shade=ctx.createLinearGradient(start-width,0,start+width,0);
        shade.addColorStop(0,'#494749');shade.addColorStop(.18,'#141313');
        shade.addColorStop(.72,'#080808');shade.addColorStop(1,'#343234');
        ctx.fillStyle=shade;
        ctx.beginPath();ctx.moveTo(start-width,232);
        ctx.quadraticCurveTo(start-width*1.23,264,knee-width*.65,248+len*.54);
        ctx.quadraticCurveTo(foot-width*.4,248+len*.82,foot-width*.54,248+len);
        ctx.lineTo(foot+width*.54,248+len);ctx.lineTo(knee+width*.72,248+len*.54);
        ctx.lineTo(start+width,232);ctx.fill();
        ctx.save();ctx.clip();ctx.globalAlpha=rear?.32:.6;
        black(ctx,photo,hi,847,276,18,60,start-width*1.35,240,width*2.7,len+10);
        ctx.restore();
        ctx.fillStyle='#131213';ctx.beginPath();ctx.ellipse(foot,248+len,width*.61,4,0,0,Math.PI*2);ctx.fill();
      }
    }
    ctx.save();ctx.beginPath();ctx.rect(765,0,216,253);ctx.ellipse(880,238,67,36,0,0,Math.PI*2);ctx.clip();
    black(ctx,photo,hi,765,0,216,365,765,0,216,365);ctx.restore();
    ctx.globalAlpha=1-gait;
    black(ctx,photo,hi,765,253,216,112,765,253,216,112);
    ctx.globalAlpha=1;
  }
  ctx.restore();
}

export function Stage(){
  useEffect(()=>{
    const root=document.documentElement;
    const hero=document.querySelector<HTMLElement>('.hero');
    const poster=hero?.querySelector<HTMLImageElement>('.hero-art img');
    const canvas=hero?.querySelector('canvas');
    const ctx=canvas?.getContext('2d');
    const eyes=document.getElementById('approach');
    const end=document.getElementById('contact');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const small=matchMedia('(max-width: 800px)');
    let frame=0,start=0,walked=false,active=true,settled=false;
    // The browser jumps to a #section before "running" changes the layout above it.
    // Realign once, the first time "running" switches, so links land like main.
    function realign(){
      settled=true;
      const id=decodeURIComponent(location.hash.slice(1));
      const target=id?document.getElementById(id):null;
      if(target) window.scrollTo({top:target.getBoundingClientRect().top+scrollY,behavior:'instant'});
    }
    function request(){if(!frame&&active) frame=requestAnimationFrame(update)}
    function update(now:number){
      frame=0;
      const vh=innerHeight;
      root.style.setProperty('--read',String(clamp(scrollY/Math.max(1,root.scrollHeight-vh))));
      if(!hero||!poster||!canvas||!ctx||!eyes)return;
      const enabled=!reduce.matches&&poster.naturalWidth===1770;
      const opening=hero.parentElement;
      if(opening&&opening.classList.contains('running')!==enabled){
        opening.classList.toggle('running',enabled);
        if(!settled){realign();request();return;}
      }
      if(!enabled)return;
      const phone=small.matches;
      const box=canvas.getBoundingClientRect(),w=box.width,h=box.height;
      const a=eyes.getBoundingClientRect().top;
      if(end) end.style.setProperty('--entry',String(ease((vh-end.getBoundingClientRect().top)/(vh*.6))));
      const phase=-a/vh;
      const room=eyes.querySelector<HTMLElement>('.room-beat');
      const reveal=phone ? ease((vh-(room?.getBoundingClientRect().top??vh))/(vh*.58)) : ease((phase-.17)/.69);
      const title=phone ? ease((vh-a)/(vh*.6)) : ease((phase+.9)/.76)*(1-ease((phase-.12)/.55));
      eyes.style.setProperty('--title',String(title));
      eyes.style.setProperty('--club',String(reveal));
      root.style.setProperty('--show-progress',phase>2&&(!end||end.getBoundingClientRect().top>vh)?'1':'0');
      if(!w||!h||box.top>vh)return;
      if(!phone&&a<0){
        canvas.style.opacity='0';hero.style.setProperty('--fade','0');
        hero.toggleAttribute('data-deep',true);return;
      }
      const ratio=Math.min(2,devicePixelRatio,2400/w);
      if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
        canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
      }
      ctx.setTransform(ratio,0,0,ratio,0,0);
      const pos=phone?clamp(-box.top/h):clamp(1-(a-h)/(parseFloat(getComputedStyle(eyes).marginTop)||1));
      let part=ease(pos/.40),stride=ease((pos-.40)/.33),close=ease((pos-.65)/.35);
      if(phone){
        if(!start&&box.bottom<=vh+h*.10&&box.bottom>0)start=now;
        const time=start?clamp((now-start-450)/3000):0;
        if(time===1)walked=true;
        if(start&&!walked)request();
        part=Math.max(ease(time/.42),ease(pos/.27));
        stride=walked?1:ease((time-.42)/.58);
        close=ease((pos-.01)/.67);
      }
      hero.style.setProperty('--fade',String(phone?1:1-ease(pos/.31)));
      const exit=phone?ease((pos-.48)/.37):ease((phase+.94)/.80);
      canvas.style.opacity=String((1-exit)*(phone?1:1));
      hero.toggleAttribute('data-deep',!phone&&pos>.32);
      flock(ctx,poster,hi,w,h,part,stride,close,phone);
    }
    const hi=reduce.matches?null:new Image();
    if(hi){hi.decoding='async';hi.addEventListener('load',request);hi.src=base+'/sheep/black-sheep.webp';}
    poster?.addEventListener('load',request);
    addEventListener('scroll',request,{passive:true});addEventListener('resize',request);
    reduce.addEventListener('change',request);request();
    return ()=>{active=false;cancelAnimationFrame(frame);poster?.removeEventListener('load',request);
      removeEventListener('scroll',request);removeEventListener('resize',request);reduce.removeEventListener('change',request);
      hero?.parentElement?.classList.remove('running')};
  },[]);
  return <div className="read-line" aria-hidden="true"/>;
}

export function Venue(){
  const [late,showLate]=useState(false);
  const [manual,choose]=useState(false);
  useEffect(()=>{
    if(manual)return;
    const el=document.getElementById('venue-switch')!;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    function sync(){
      if(!motion.matches)showLate(el.getBoundingClientRect().top<innerHeight*.24);
    }
    sync();addEventListener('scroll',sync,{passive:true});
    return ()=>removeEventListener('scroll',sync);
  },[manual]);
  return <div id="venue-switch" data-side={late?'late':'early'}>
    <div className="venue-buttons">
      {['Before 10pm','After 10pm'].map((label,i)=><button type="button" key={label}
       aria-pressed={late===(i===1)} aria-controls="venue-photos" onClick={()=>{choose(true);showLate(i===1)}}>{label}</button>)}
    </div>
    <div id="venue-photos">
      <div className="venue-turn">
        <img aria-hidden={late} loading="lazy" decoding="async" src={base+'/club/skyline.jpg'} alt="Guests overlooking the St. Louis skyline at dusk" />
        <img aria-hidden={!late} loading="lazy" decoding="async" src={base+'/concepts/crimson.jpg'} alt="Concept image, not a real event: a dance floor under crimson spotlights" />
      </div>
      <span className="concept-tag" aria-hidden="true">Concept</span>
    </div>
  </div>
}
