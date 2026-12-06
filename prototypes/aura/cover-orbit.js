/* The cover draws the same workshop pieces as the reader, through an independent camera. */
function mountCoverOrbit(plate) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const palette = {
    alloy:["#e3e9e7","#95a7a9","#b7c3c3"], ivory:["#fffcf2","#b3b7af","#d7d9cc"],
    cobalt:["#5f87a4","#284961","#3a627d"], dark:["#5a7078","#243f4c","#35525e"],
    amber:["#edb985","#a57049","#cc9162"], mint:["#c9e2d9","#769b96","#9fbbb0"],
    paper:["#fffdf3","#b9bcb0","#deded0"]
  };
  const ink = "#344b55";
  let phase = 0, focus = -1;
  const pieces = workshopBuilders({
    ...palette, part:(g,at,draw)=>draw(g),
    block:(g,x,y,z,w,d,h,paint)=>g.push({kind:"block",x,y,z,w,d,h,paint}),
    face:(g,v,color,stroke=ink,width=.45)=>g.push({kind:"face",v,color,stroke,width}),
    line:(g,v,color,width,attrs={})=>g.push({kind:"line",v,color,width,attrs}),
    round:(g,p,r,color,attrs={})=>g.push({kind:"dot",v:[p],r,color,attrs}),
    inscription:(g,p,value,size,color)=>g.push({kind:"text",v:[p],value,size,color})
  });
  const stations = [[0,0],[152,0],[304,0],[304,119],[152,119],[0,119],[0,238],[152,238],[304,238]]
    .map(([x,y],i)=>{const items=[]; pieces[i](items);return {x,y,i,items};});
  const names = ["Testing an idea","Connecting records","Receiving materials","Inspecting a part","Running local models","Reviewing a report","Coordinating work","Tracing a decision","Dispatching an order"];
  canvas.tabIndex=0;
  canvas.setAttribute("aria-label","Workshop model. Use left and right arrows to orbit. Press Enter to inspect a process, up and down to change processes, and Escape for the overview.");
  const bar=document.createElement("figcaption");
  bar.className="orbit-controls";
  bar.hidden=true;
  const label=document.createElement("span");
  label.setAttribute("aria-live","polite");
  const back=document.createElement("button");
  back.type="button";back.textContent="↶ Overview";
  bar.append(label,back);
  plate.append(canvas,bar);
  plate.querySelector("img").style.display="none";

  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let angle=.67,goal=angle, zoom=1, center=[208,156,16], W,H,S,cs,sn,hits=[],frame=0,visible=false,last=0;
  function P(x,y,z=0){
    x-=center[0]; y-=center[1];
    return [W/2+S*(cs*x-sn*y),H/2+S*((sn*x+cs*y)*.48-(z-center[2])*.89)];
  }
  function path(v){const p=new Path2D(); v.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));return p;}
  function polygon(v,color,stroke=ink,width=.55){
    const p=path(v);p.closePath();ctx.fillStyle=color;ctx.fill(p);
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=S*width;ctx.stroke(p);}
    return p;
  }
  function polyline(v,color,width){ctx.strokeStyle=color;ctx.lineWidth=S*width;ctx.stroke(path(v));}
  function box(x,y,z,w,d,h,paint){
    const X=x+w,Y=y+d,Z=z+h,fx=sn>=0?X:x,fy=cs>=0?Y:y;
    polygon([P(fx,y,z),P(fx,Y,z),P(fx,Y,Z),P(fx,y,Z)],paint[1]);
    polygon([P(x,fy,z),P(X,fy,z),P(X,fy,Z),P(x,fy,Z)],paint[2]);
    return polygon([P(x,y,Z),P(X,y,Z),P(X,Y,Z),P(x,Y,Z)],paint[0]);
  }
  function drawStation({x,y,i,items}){
    const wave=(1-Math.cos(phase))/2,active=i===focus;
    polygon([P(x+4,y+4),P(x+117,y+4),P(x+117,y+80),P(x+4,y+80)],"#dce1db",null);
    box(x+2,y+2,0,108,71,5,palette.dark);
    box(x,y,5,112,75,4,palette.ivory);
    polygon([P(x+4,y+4,9),P(x+108,y+4,9),P(x+108,y+71,9),P(x+4,y+71,9)],"#e5e9df","#94a69f");
    box(x+66,y+74,1,13,4,5,palette.cobalt);
    for(const [a,b] of [[5,5],[106,5],[106,69],[5,69]]){
      const [u,v]=P(x+a,y+b,9.3);ctx.beginPath();ctx.ellipse(u,v,1.1*S,.55*S,0,0,Math.PI*2);ctx.fillStyle="#899b95";ctx.fill();
    }
    // Include the machinery above the deck in the pick area.
    const verts=[0,60].flatMap(z=>[[0,0],[112,0],[112,75],[0,75]].map(([a,b])=>P(x+a,y+b,z)));
    const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    verts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    const half=v=>{const h=[];for(const p of v){while(h.length>1&&cross(h.at(-2),h.at(-1),p)<=0)h.pop();h.push(p);}return h.slice(0,-1);};
    hits.push([i,path([...half(verts),...half(verts.reverse())])]);
    const ordered=items.map(o=>{
      let [a,b,c]=o.kind==="block"?[o.x+o.w/2,o.y+o.d/2,o.z+o.h/2]:o.v.reduce((sum,p)=>sum.map((n,k)=>n+(p[k]||0)/o.v.length),[0,0,0]);
      let dx=0,dy=0,dz=0,lit=false;
      if(active){
        if(i===0&&o.kind==="block"&&[14,17].includes(o.z)) dx=20*wave-7;
        if(i===1&&o.kind==="line"&&c>14) lit=(Math.floor(phase*1.4)%3)===(a<40?0:b<35?1:2);
        if(i===2&&o.kind==="block"&&o.paint===palette.amber) dx=-20*wave;
        if(i===3&&o.kind==="block"&&o.x===54) dx=24*wave;
        if(i===4&&o.kind==="dot") lit=(Math.floor(phase*2+c/5)%4)<2;
        if(i===5&&c>22&&b<44){dy=4*wave;dz=-7*wave;}
        if(i===6&&o.kind==="dot") lit=Math.floor(phase*1.4)%5===Math.round((a-22)/16);
        if(i===7&&o.kind==="dot") lit=Math.floor(phase*1.4)%4===[22,38,53,70].indexOf(a);
        if(i===8&&b>=45&&a<82) dx=20*wave;
      }
      return {o,dx,dy,dz,lit,depth:(a+dx)*sn+(b+dy)*cs+(c+dz)*.54};
    });
    if(sn<0||cs<0)ordered.sort((a,b)=>a.depth-b.depth);
    for(const {o,dx,dy,dz,lit} of ordered){
      if(o.kind==="block"){box(x+o.x+dx,y+o.y+dy,o.z+dz,o.w,o.d,o.h,o.paint);continue;}
      const v=o.v.map(([a,b,c])=>P(x+a+dx,y+b+dy,c+dz));
      if(o.kind==="face")polygon(v,o.color,o.stroke,o.width);
      if(o.kind==="line"){if(o.attrs["stroke-dasharray"])ctx.setLineDash([2*S,2*S]);polyline(v,lit?"#d48d42":o.color,o.width);ctx.setLineDash([]);}
      const [u,k]=v[0];
      if(o.kind==="dot"){ctx.beginPath();ctx.arc(u,k,S*o.r*(lit?1.4:1),0,Math.PI*2);ctx.fillStyle=lit?"#f4b867":o.color;ctx.fill();}
      if(o.kind==="text"&&cs>.25){ctx.save();ctx.transform(cs*S,sn*.48*S,0,S,u,k);ctx.fillStyle=o.color;ctx.font="bold "+o.size+"px monospace";ctx.fillText(o.value,0,0);ctx.restore();}
    }
  }
  const revolutionMs=120000;
  let resumeAt=0;
  function holdOrbit(){resumeAt=performance.now()+1400;}
  function schedule(){if(visible&&!frame)frame=requestAnimationFrame(draw);}
  function draw(now){
    frame=0;
    const dt=Math.min(50,now-last);last=now;
    if(focus<0&&!down&&!reduced.matches&&now>=resumeAt)goal+=dt*2*Math.PI/revolutionMs;
    const blend=reduced.matches?1:1-Math.exp(-dt/100);
    angle+=(goal-angle)*blend;cs=Math.cos(angle);sn=Math.sin(angle);
    const st=stations[focus],target=st?[st.x+56,st.y+37,28]:[208,156,16],z=st?3.15:1;
    center=center.map((n,i)=>n+(target[i]-n)*blend);zoom+=(z-zoom)*blend;
    if(!reduced.matches)phase+=dt*.002;
    W=canvas.clientWidth;H=canvas.clientHeight;
    if(!W||!H)return;
    const dpr=Math.min(devicePixelRatio,2),w=Math.round(W*dpr),h=Math.round(H*dpr);
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    S=Math.min(W/595,H/320)*zoom;
    ctx.lineJoin="round";ctx.lineCap="round";
    const route=[[-24,80],[377,80],[442,80],[442,199],[-24,199],[-24,318],[377,318]].map(p=>P(...p));
    polyline(route,"#fff",5.5);polyline(route,"#315d76",3);
    for(const [i,{x,y}] of stations.entries()){
      const [u,v]=P(x+73,y+80);ctx.beginPath();ctx.arc(u,v,(i===8?3.7:2.4)*S,0,Math.PI*2);
      ctx.fillStyle=i===8?"#c48e62":"#fefcf4";ctx.fill();ctx.strokeStyle=i===8?"#fff":"#315d76";ctx.lineWidth=S;ctx.stroke();
    }
    hits=[];stations.slice().sort((a,b)=>(a.x-b.x)*sn+(a.y-b.y)*cs).forEach(station=>{
      if(focus>=0&&station.i!==focus&&zoom>2.6)return;
      drawStation(station);
    });ctx.globalAlpha=1;
    if(Math.abs(goal-angle)>.0001||Math.abs(z-zoom)>.001||target.some((n,i)=>Math.abs(n-center[i])>.05)||!reduced.matches)schedule();
  }
  function choose(i){
    focus=i;phase=0;bar.hidden=i<0;label.textContent=names[i]||"";
    schedule();
  }
  back.onclick=()=>{choose(-1);canvas.focus({preventScroll:true});};
  plate.onkeydown=e=>{
    if(e.target===canvas&&["Enter"," ","ArrowUp","ArrowDown"].includes(e.key)){
      e.preventDefault();
      choose(["Enter"," "].includes(e.key)?(focus<0?0:-1):(focus<0?0:(focus+(e.key==="ArrowDown"?1:-1)+names.length)%names.length));
    }
    if(e.key==="Escape"&&focus>=0){choose(-1);canvas.focus({preventScroll:true});}
    if(e.target===canvas&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();holdOrbit();goal+=(e.key==="ArrowLeft"?-1:1)*Math.PI/12;schedule();}
  };
  let previousX=null,down=null,dragged=false;
  canvas.onpointerdown=e=>{holdOrbit();down=[e.clientX,e.clientY];previousX=e.clientX;dragged=false;canvas.setPointerCapture(e.pointerId);};
  canvas.onpointermove=e=>{
    if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)dragged=true;
    if(previousX!==null&&(down||e.pointerType==="mouse")&&(down||!reduced.matches)){
      holdOrbit();goal+=(e.clientX-previousX)/canvas.clientWidth*(down?6.28:1.2);schedule();
    }
    previousX=e.clientX;
  };
  canvas.onpointerleave=()=>{if(!down)previousX=null;};
  canvas.onpointercancel=()=>{down=null;previousX=null;};
  canvas.onpointerup=e=>{
    if(down&&!dragged&&focus>=0){holdOrbit();choose(-1);}
    else if(down&&!dragged){
      const rect=canvas.getBoundingClientRect();
      ctx.save();ctx.resetTransform();
      const hit=hits.slice().reverse().find(([,p])=>ctx.isPointInPath(p,e.clientX-rect.left,e.clientY-rect.top));ctx.restore();
      if(hit)choose(hit[0]);
    }
    down=null;previousX=null;
  };
  new ResizeObserver(schedule).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule();else{cancelAnimationFrame(frame);frame=0;}}).observe(canvas);
  reduced.addEventListener("change",schedule);
}
