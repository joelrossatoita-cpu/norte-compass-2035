function createTrajectoryScene(model) {
  const ns = "http://www.w3.org/2000/svg";
  const add = (parent, tag, attrs = {}) => {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  };
  model.replaceChildren();
  const svg = add(model, "svg", {xmlns: ns, viewBox: "-115 -65 332 152", "aria-hidden": "true", focusable: "false"});
  svg.style.cssText = "display:block;width:100%;height:auto;overflow:hidden";
  const clamp = x => Math.max(0, Math.min(1, x));
  const ease = t => t * t * (3 - 2 * t);
  const mix = (a, b, t) => a + (b - a) * t;
  const interpolate = (a, b, t) => a.map((n, i) => mix(n, b[i], t));
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  // Cabinetmaker's drawing of a modular exhibit. Units are local to each plinth.
  const project = ([x, y, z = 0]) => [.92 * x - .73 * y, .32 * x + .49 * y - z];
  const coords = p => project(p).map(n => n.toFixed(2)).join(",");
  const face = (g, vertices, fill, stroke = "#344b55", width = .45) =>
    add(g, "polygon", {points: vertices.map(coords).join(" "), fill, stroke, "stroke-width": width, "stroke-linejoin": "round"});
  const line = (g, vertices, stroke, width = 1, attrs = {}) =>
    add(g, "polyline", {points: vertices.map(coords).join(" "), fill: "none", stroke, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round", ...attrs});
  const round = (g, p, r, fill, attrs = {}) => {
    const [cx, cy] = project(p);
    return add(g, "circle", {cx, cy, r, fill, ...attrs});
  };
  function inscription(g, pos, value, size = 5, color = "#263d47") {
    const [x, y] = project(pos);
    add(g, "text", {transform: `matrix(.92 .32 0 1 ${x} ${y})`, fill: color, "font-family": "'Source Code Pro', Consolas, monospace", "font-weight": 650, "font-size": size}).textContent = value;
  }
  const alloy = ["#e3e9e7", "#95a7a9", "#b7c3c3"];
  const ivory = ["#fffcf2", "#b3b7af", "#d7d9cc"];
  const cobalt = ["#5f87a4", "#284961", "#3a627d"];
  const dark = ["#5a7078", "#243f4c", "#35525e"];
  const amber = ["#edb985", "#a57049", "#cc9162"];
  const mint = ["#c9e2d9", "#769b96", "#9fbbb0"];
  const paper = ["#fffdf3", "#b9bcb0", "#deded0"];
  function block(g, x, y, z, w, d, h, paint) {
    const X = x + w, Y = y + d, Z = z + h;
    face(g, [[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]], paint[0]);
    face(g, [[X,y,Z],[X,Y,Z],[X,Y,z],[X,y,z]], paint[1]);
    face(g, [[x,Y,Z],[X,Y,Z],[X,Y,z],[x,Y,z]], paint[2]);
  }
  const stations = [[0,0],[152,0],[304,0],[304,119],[152,119],[0,119],[0,238],[152,238],[304,238]];
  const layer = add(svg, "g");
  const shadows = add(layer, "g");
  const route = add(layer, "g");
  const layouts = add(layer, "g");
  const stock = [];
  function part(assembly, at, draw) {
    const group = add(assembly, "g");
    draw(group);
    stock.push({group, at, station: Number(assembly.dataset.station), last: -1});
  }
  function makePlinth(g) {
    block(g, 2, 2, 0, 108, 71, 5, dark);
    block(g, 0, 0, 5, 112, 75, 4, ivory);
    face(g, [[4,4,9.2],[108,4,9.2],[108,71,9.2],[4,71,9.2]], "#e5e9df", "#94a69f", .55);
    for (const [x,y] of [[5,5],[106,5],[106,69],[5,69]]) {
      const [cx,cy] = project([x,y,9.5]);
      add(g,"ellipse",{cx,cy,rx:1.45,ry:.63,fill:"#7d8f8c"});
    }
    for (const x of [9,13,17]) line(g, [[x,75,7.6],[x+1.1,75,6]], "#697e83", .65);
    // The blue inset is the physical plug where the route reaches this module.
    block(g, 66, 74, 1, 13, 4, 5, cobalt);
  }
  const builders = workshopBuilders({part, block, face, line, round, inscription, alloy, ivory, cobalt, dark, amber, mint, paper});

  for(const [i,[sx,sy]] of stations.entries()){
    const [gx,gy]=project([sx,sy]);
    const placement=`translate(${gx} ${gy})`;
    const shadow=add(shadows,"g",{transform:placement});
    const outline=[[0,0],[112,0],[112,75],[0,75],[0,0]];
    face(shadow,[[3,3],[117,3],[117,79],[3,79]],"#537079","none").setAttribute("opacity",.10);
    line(shadow,outline,"#aebebc",.8,{"stroke-dasharray":"3 4"});
    const assembly=add(layouts,"g",{transform:placement,"data-station":i});
    part(assembly,0,makePlinth);
    builders[i](assembly);
  }
  // Paint the back modules first, even on the return run of the serpentine.
  [...layouts.children].sort((a,b)=>{
    const depth=el=>project(stations[Number(el.dataset.station)])[1];
    return depth(a)-depth(b);
  }).forEach(el=>layouts.append(el));

  const sockets=stations.map(([x,y])=>[x+73,y+80]);
  const paths=sockets.map((s,i)=>{
    if(!i) return [[-26,80],s];
    const from=sockets[i-1];
    if(s[1]===from[1]) return [from,s];
    const outside=i===3?442:-24;
    return [from,[outside,from[1]],[outside,s[1]],s];
  });
  const vertices=[], stops=[];
  function push(xy){
    const previous=vertices.at(-1);
    vertices.push({xy,len:previous?previous.len+distance(previous.xy,xy):0});
  }
  for(const leg of paths){
    const v=leg.map(project);
    if(!vertices.length) push(v[0]);
    for(let i=1;i<v.length-1;i++){
      const a=v[i-1],b=v[i],c=v[i+1];
      const r=Math.min(11,distance(a,b)/3,distance(b,c)/3);
      const u=interpolate(b,a,r/distance(a,b)),w=interpolate(b,c,r/distance(b,c));
      push(u);
      for(let k=1;k<=8;k++){
        const t=k/8;
        push(interpolate(interpolate(u,b,t),interpolate(b,w,t),t));
      }
    }
    push(v.at(-1));
    stops.push(vertices.at(-1).len);
  }
  const d=vertices.map((p,i)=>(i?"L":"M")+p.xy.map(n=>n.toFixed(2)).join(" ")).join(" ");
  const track={d,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"};
  add(route,"path",{...track,stroke:"#99aaa8","stroke-width":1,"stroke-dasharray":"3 4",opacity:.65});
  const ink="#315d76";
  const trails=[["#fff",5.5],[ink,3.1]].map(([stroke,w])=>add(route,"path",{...track,stroke,"stroke-width":w,pathLength:1,"stroke-dasharray":"1 1"}));
  const pins=sockets.map(p=>{
    const [cx,cy]=project(p);
    return add(layer,"circle",{cx,cy,r:2.5,fill:"#fefcf4",stroke:ink,"stroke-width":1.2});
  });
  const tip=add(layer,"g");
  add(tip,"circle",{r:8,fill:ink,"fill-opacity":.13});
  add(tip,"circle",{r:3.8,fill:"#c48e62",stroke:"#fff","stroke-width":1.5});
  const full=[-274,-45,746];
  const cameras=stations.map(([x,y],i)=>{
    const [cx,cy]=project([x+55,y+40,17]);
    const w=[302,342,345,355,325,315,370,345,344][i];
    return [cx-w*.49,cy-w*.228,w];
  });
  function tipPosition(len){
    let lo=1,hi=vertices.length-1;
    while(lo<hi){
      const mid=(lo+hi)>>1;
      if(vertices[mid].len<len) lo=mid+1;
      else hi=mid;
    }
    const a=vertices[lo-1],b=vertices[lo];
    return interpolate(a.xy,b.xy,(len-a.len)/(b.len-a.len));
  }
  let previous=-1,wasReduced;
  function paint(progress,reduced){
    const p=Math.min(9,Math.max(0,reduced?Math.floor(progress):progress));
    if(p===previous && reduced===wasReduced) return;
    previous=p;
    wasReduced=reduced;
    const i=Math.min(8,Math.floor(p)),j=Math.min(8,i+1);
    const t=i===0?clamp(p/.96):ease(clamp((p-i-.14)/.82));
    const length=mix(stops[i],stops[j],t);
    const view=interpolate(cameras[i],i===8?full:cameras[j],t);
    svg.setAttribute("viewBox",`${view[0]} ${view[1]} ${view[2]} ${view[2]*.458}`);
    for(const trail of trails) trail.setAttribute("stroke-dashoffset",1-length/stops[8]);
    tip.setAttribute("transform",`translate(${tipPosition(length).join(" ")})`);
    pins.forEach((pin,n)=>pin.setAttribute("opacity",length+.01>=stops[n]?1:0));
    for(const piece of stock){
      const distanceToStop=stops[piece.station]-length;
      const amount=piece.station===0?1:ease(clamp((48-distanceToStop-piece.at*45)/12));
      // Finish the last fastener exactly at its socket.
      const v=distanceToStop<=.01?1:Math.round(amount*100)/100;
      if(v===piece.last) continue;
      piece.last=v;
      piece.group.setAttribute("opacity",v);
      if(v>0 && v<1 && !reduced) piece.group.setAttribute("transform",`translate(0 ${-13*(1-v)})`);
      else piece.group.removeAttribute("transform");
    }
  }
  paint(0,false);
  return paint;
}

function workshopBuilders({part, block, face, line, round, inscription, alloy, ivory, cobalt, dark, amber, mint, paper}) {
  return [
    // Twin tolerance gauges, with a workpiece on a small rail between them.
    g => {
      part(g, .25, p => {
        block(p, 16, 21, 9, 78, 34, 3, dark);
        for (const y of [28,47]) block(p, 17, y, 12, 76, 3, 2, alloy);
        block(p, 40, 30, 14, 20, 16, 3, cobalt);
        block(p, 45, 32, 17, 11, 12, 8, amber);
      });
      for (const [x,paint,label,t] of [[21,alloy,"2026",.45],[68,cobalt,"2035",.70]]) {
        part(g, t, p => {
          block(p, x, 20, 12, 7, 6, 36, paint);
          block(p, x, 49, 12, 7, 6, 36, paint);
          block(p, x, 19, 48, 7, 37, 5, paint);
          block(p, x-4, 55, 9, 24, 8, 10, paint);
          inscription(p,[x-2,63.1,12],label,7,paint===cobalt?"#fffaf0":"#2d4654");
        });
      }
    },
    // Separate information terminals share a bus embedded in the station.
    g => {
      part(g,.22,p=>{
        for(const y of [32,49]) line(p,[[14,y,10],[91,y,10],[91,56,10]],"#5b8792",1.9);
        block(p,83,51,10,14,10,4,dark);
      });
      for(const [i,[x,y,height]] of [[15,20,26],[54,13,37],[43,48,22]].entries()) {
        part(g,.35+i*.18,p=>{
          block(p,x,y,9,22,12,4,alloy);
          block(p,x+4,y+1,13,15,5,height,i===1?cobalt:dark);
          face(p,[[x+5,y+6.2,15],[x+18,y+6.2,15],[x+18,y+6.2,11+height],[x+5,y+6.2,11+height]],"#d7e9df");
          for(let j=0;j<3;j++) line(p,[[x+7,y+6.3,17+j*4],[x+14+(j%2)*2,y+6.3,17+j*4]],"#688b90",.85);
        });
      }
    },
    // Northern-light roof and a door with corrugated shutters.
    g => {
      part(g,.18,p=>block(p,12,15,9,78,42,20,ivory));
      for(let k=0;k<3;k++) part(g,.32+k*.13,p=>{
        const x=12+k*26;
        face(p,[[x,15,29],[x+26,15,45],[x+26,57,45],[x,57,29]],k===1?"#adc5c6":"#c8d6d0");
        face(p,[[x,57,29],[x+26,57,45],[x+26,57,29]],"#99b6bc");
        face(p,[[x+26,15,45],[x+26,57,45],[x+26,57,29],[x+26,15,29]],"#688b9b");
        for(let j=1;j<4;j++) line(p,[[x+26,15+j*10,30],[x+26,15+j*10,44]],"#dce5dc",1);
      });
      part(g,.74,p=>{
        block(p,45,57,9,26,1,17,dark);
        for(let j=1;j<6;j++) line(p,[[46,58.2,9+j*2.7],[70,58.2,9+j*2.7]],"#a2b2ae",.8);
        block(p,82,54,9,13,11,8,amber);
      });
    },
    // Orange articulated arm next to an optical inspection bridge.
    g => {
      part(g,.22,p=>{
        block(p,15,30,9,76,27,10,dark);
        block(p,14,29,19,78,29,2,alloy);
        for(let x=18;x<=88;x+=5) line(p,[[x,31,21.2],[x,55,21.2]],"#798e90",1.1);
        block(p,54,38,21,12,9,4,ivory);
      });
      part(g,.42,p=>{
        block(p,73,24,9,5,5,34,cobalt);
        block(p,73,57,9,5,5,34,cobalt);
        block(p,71,23,43,9,40,3,cobalt);
        line(p,[[76,42,42],[76,42,24]],"#75aca3",2,{"stroke-dasharray":"2 2"});
      });
      part(g,.62,p=>{
        block(p,20,12,9,19,16,5,dark);
        const joints=[[29,20,14],[29,20,33],[41,22,51],[54,36,37],[56,40,32]];
        line(p,joints,"#745b4b",7);
        line(p,joints,"#d79a60",5);
        for(const v of joints.slice(1,4)) round(p,v,3.1,"#e4be91",{stroke:"#635e56","stroke-width":.9});
        line(p,[[53,39,29],[56,40,32],[60,40,30]],"#344954",2);
      });
    },
    // Two discrete server racks and their local patch bay.
    g => {
      for(const [i,[x,y,h]] of [[24,15,51],[54,25,43]].entries()) part(g,.25+i*.26,p=>{
        block(p,x,y,9,23,21,h,dark);
        for(let k=0;k<6;k++){
          block(p,x+2,y+21,13+k*(h-8)/6,18,1.1,3.5,cobalt);
          round(p,[x+5,y+22.3,15+k*(h-8)/6],.8,k===5?"#f8c48c":"#b9e8ce");
        }
        for(let j=0;j<5;j++) line(p,[[x+3+j*3.6,y+5,9+h+.2],[x+3+j*3.6,y+15,9+h+.2]],"#84949a",.8);
      });
      part(g,.77,p=>{
        line(p,[[33,40,10],[33,53,10],[79,53,10],[79,46,10]],"#c0925d",1.8);
        block(p,73,38,9,15,10,6,mint);
      });
    },
    // An independent reader accepts a report before it goes to the library.
    g => {
      part(g,.22,p=>{
        block(p,15,23,9,54,34,8,cobalt);
        block(p,17,23,17,50,21,11,alloy);
        block(p,23,44,17,38,2,4,dark);
      });
      part(g,.48,p=>{
        face(p,[[25,25,52],[55,25,52],[55,42,23],[25,42,23]],"#fffbed");
        for(let j=0;j<4;j++) line(p,[[29,28+j*2.9,47-j*4.9],[48-(j%2)*5,28+j*2.9,47-j*4.9]],"#8a9b97",.8);
        line(p,[[48,35,35],[50,36,33],[54,32,39]],"#397b67",2.1);
        inscription(p,[30,57.1,11],"REVY",6,"#eff8ee");
      });
      part(g,.72,p=>{
        for(let j=0;j<4;j++) block(p,74+j*3,33-j*2,9,2.5,15,15+j%2*4,j%2?ivory:mint);
      });
    },
    // Six work bays and five agent indicators are independent counts.
    g => {
      for(let row=0;row<2;row++) for(let col=0;col<3;col++) part(g,.15+(row*3+col)*.064,p=>{
        const x=14+col*27,y=14+row*22;
        block(p,x,y,9,23,18,3,alloy);
        block(p,x+3,y+4,12,15,5,5,(col+row)%2?mint:cobalt);
        if(col!==1) block(p,x+9,y+8,12,8,6,7,ivory);
      });
      part(g,.62,p=>{
        block(p,15,60,9,79,6,3,dark);
        for(let i=0;i<5;i++){
          const x=22+i*16;
          line(p,[[x,63,12],[x,63,21]],"#3d6874",1.35);
          round(p,[x,63,23],2.8,"#6b9eaa",{stroke:"#294f62","stroke-width":.8});
        }
      });
    },
    // Drafting desk with a revision tree and a pencil on its inclined drawing.
    g => {
      part(g,.20,p=>{
        for(const x of [20,73]) {
          block(p,x,20,9,6,30,3,dark);
          line(p,[[x+3,23,12],[x+3,35,36],[x+3,48,12]],"#748b8d",3);
        }
        face(p,[[11,16,43],[90,16,43],[90,55,29],[11,55,29]],"#789097");
      });
      part(g,.47,p=>{
        const onSheet=(x,y)=>[x,y,43.7-(y-16)*14/39];
        face(p,[[17,21],[78,21],[78,49],[17,49]].map(([x,y])=>onSheet(x,y)),"#fff8e8");
        for(const chain of [[[22,40],[38,40],[38,29],[53,29]],[[38,40],[56,40],[56,34],[70,34]]]) line(p,chain.map(([x,y])=>onSheet(x,y)),"#4a777f",1.1);
        for(const [x,y] of [[22,40],[38,40],[53,29],[70,34]]) round(p,onSheet(x,y),1.6,"#476d78");
        line(p,[onSheet(80,26),onSheet(80,44)],"#d59b64",2);
      });
      part(g,.74,p=>{
        for(let i=0;i<3;i++) block(p,57+i,60,9+i*1.1,20,8,.7,paper);
      });
    },
    // Dock canopy, a loaded cart and a separate dispatch lane.
    g => {
      part(g,.20,p=>{
        block(p,13,12,9,56,27,18,ivory);
        block(p,10,9,27,62,34,3,cobalt);
        block(p,24,39,9,26,1,16,dark);
        for(let j=0;j<5;j++) line(p,[[25,40.1,11+j*2.7],[49,40.1,11+j*2.7]],"#99b0b0",1);
      });
      part(g,.51,p=>{
        block(p,31,45,14,49,15,3,dark);
        block(p,32,45,17,33,15,17,ivory);
        block(p,66,46,17,13,14,11,cobalt);
        face(p,[[68,60.2,27],[76,60.2,27],[76,60.2,22],[68,60.2,22]],"#c3dcd8");
        for(const x of [39,62,74]){
          round(p,[x,60,15],3.5,"#304a54");
          round(p,[x,60,15],1.65,"#aabbba");
        }
      });
      part(g,.75,p=>{
        block(p,83,23,9,12,10,6,amber);
        block(p,83,23,15.2,12,10,5,amber);
      });
    }
  ];
}
