/* Orthographic cutaway of the CamaÃ§ari harness plant. Coordinates are on the factory floor. */
window.ConduttaModel = (() => {
  const palette = {
    floor: ["#f4f6f6","#ccd5d8","#dce3e5"], tile: ["#e9eff0","#c4d0d4","#d3dfe1"],
    enamel: ["#edf2f3","#bac9ce","#d4dfe2"], steel: ["#c6d3d7","#8da0a9","#a5b8c0"],
    blue: ["#7795a5","#496674","#5c7b8a"], dark: ["#647987","#374e5d","#4e6573"],
    glass: ["#dce9ec","#acc5cf","#c3d8de"], carton: ["#e4ddcd","#bdaf97","#d0c3aa"],
    wood: ["#d2c4aa","#a99a81","#c0b197"]
  };
  function project(x,y,z=0) { return [205 + .99*x - .48*y, 78 + .18*x + .53*y - .89*z]; }
  const pair = p => p.map(n=>Number(n.toFixed(2))).join(",");
  const points = vertices => vertices.map(v => pair(project(...v))).join(" ");
  const polygon = (vs,fill,cls="") => '<polygon class="'+cls+'" points="'+points(vs)+'" fill="'+fill+'"/>';
  function box(x,y,z,w,d,h,material="enamel") {
    const [top,side,front]=palette[material], X=x+w,Y=y+d,Z=z+h;
    return polygon([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],top)+polygon([[X,y,Z],[X,Y,Z],[X,Y,z],[X,y,z]],side)+polygon([[x,Y,Z],[X,Y,Z],[X,Y,z],[x,Y,z]],front);
  }
  function line(vertices,color,width=1,dash="") {
    return '<polyline points="'+points(vertices)+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+(dash?'stroke-dasharray="'+dash+'"':"")+'/>';
  }
  function circle(x,y,z,r,fill) {
    const [cx,cy]=project(x,y,z);
    return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'"/>';
  }
  function shade(x,y,w,d,h=6) {
    return polygon([[x+2,y+2,0],[x+w,y+2,0],[x+w+h,y+d+h*.5,0],[x+h,y+d+h*.5,0]],"#657e8e","pm-shadow");
  }
  // Reel axis follows the Y direction. The annular end and hub remain visible from the aisle.
  function reel(x,y,z,r,length) {
    function ring(at,rad) {
      return Array.from({length:24},(_,i)=>[x+Math.cos(i*Math.PI/12)*rad,at,z+Math.sin(i*Math.PI/12)*rad]);
    }
    let out=polygon(ring(y,r),"#b6c7cc");
    for(let i=0;i<length;i+=2) out+=polygon(ring(y+Math.min(length,i+2),r*.88),i%4?"#627b88":"#859aa4");
    out+=polygon(ring(y+length,r),"#c7d4d9")+polygon(ring(y+length+.1,r*.74),"#aabdc6");
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      out+=line([[x,y+length,z],[x+Math.cos(a)*r*.65,y+length,z+Math.sin(a)*r*.65]],"#eceff0",1.1);
    }
    return out+polygon(ring(y+length+.2,r*.22),"#536d7c");
  }
  function rack(x,y) {
    let out=shade(x,y,65,14,16);
    for(const z of [1,18,35]) {
      out+=box(x,y,z,65,13,2.5,"steel");
      for(let i=0;i<4;i++){
        const xx=x+2+i*16;
        out+=box(xx,y+2,z+2.5,12,9,8+(i%3)*2,"carton");
        out+=box(xx+5,y+2,z+10.5+(i%3)*2,2,9,.4,"wood");
      }
    }
    for(const xx of [x,x+32,x+64])out+=box(xx,y+12,0,1.6,1.6,51,"blue");
    return out;
  }
  function pallet(x,y,stack) {
    let out=shade(x,y,26,20)+box(x,y,0,27,21,2,"wood");
    for(let k=0;k<stack;k++)for(let i=0;i<2;i++)out+=box(x+1+i*12,y+1,2+k*8,11.5,18,7.8,"carton");
    return out;
  }
  function press(x,y) {
    let out=shade(x,y,54,25,12)+box(x,y+2,0,17,19,3,"steel");
    out+=reel(x+9,y+4,12,10,10);
    out+=box(x+18,y+5,0,34,19,7,"dark")+box(x+17,y+4,7,36,21,9);
    out+=box(x+28,y+4,16,23,15,13)+box(x+25,y+4,29,26,18,4,"steel");
    out+=box(x+25,y+9,23,4,8,7,"blue")+box(x+18,y+10,15,15,8,2,"steel");
    out+=line([[x+10,y+14,15],[x+30,y+14,17]],"#637d88",1.3);
    out+=box(x+43,y+23,10,7,1,3,"blue");
    for(let i=0;i<4;i++)out+=line([[x+33+i*2,y+25,10],[x+33+i*2,y+25,13]],"#97a9ae",.7);
    return out;
  }
  function arm(x,y,z,mirror) {
    const s=mirror?-1:1;
    const joints=[[x,y,z],[x,y,z+5],[x-3*s,y+1,z+12],[x+3*s,y+2,z+16],[x+7*s,y+3,z+11]];
    return line(joints,"#597483",3.4)+line(joints,"#aabfc8",1.8)+[1,2,3].map(i=>circle(...joints[i],1.65,"#536c7b")).join("")+line([joints[4],[x+7*s,y+3,z+8]],"#435e6d",1.1);
  }
  function cell(x,y,i) {
    let out=shade(x,y,25,18,5)+box(x+1,y,0,24,14,2,"steel");
    out+=box(x+2,y+2,2,6,11,6,"enamel")+box(x+18,y+2,2,6,11,6,"enamel");
    out+=box(x,y,8,26,15,2.6,"steel")+box(x+1,y+1,10.6,24,13,1,"enamel");
    out+=line([[x+3,y+8,12],[x+7,y+6,12],[x+13,y+8,12],[x+20,y+5,12]],"#668594",.85);
    out+=line([[x+12,y+7.5,12],[x+15,y+11,12],[x+20,y+11,12]],"#668594",.65);
    out+=arm(x+(i%2?9:17),y+3,12,i%2===0);
    return out;
  }
  function testBench(x,y) {
    return shade(x,y,28,19)+box(x,y,0,27,17,3,"steel")+box(x+2,y+1,3,23,14,8)+box(x,y,11,28,18,2,"steel")+box(x+2,y,13,24,5,12)+box(x+4,y+5,18,12,1,5,"blue")+box(x+5,y+8,13,14,7,2,"glass")+circle(x+22,y+5,19,1.3,"#648a83");
  }
  function camera(x,y) {
    return shade(x,y,15,8)+box(x,y,0,14,8,1.8,"steel")+box(x+1,y+1,2,2,3,15,"steel")+box(x,y,17,12,4,2,"blue")+box(x+8,y+1,15,5,5,3,"dark")+circle(x+10,y+6,16,1,"#96b9cb");
  }
  function desk(x,y) {
    return shade(x,y,37,16)+box(x+2,y+1,0,3,12,9,"steel")+box(x+31,y+1,0,4,12,9,"steel")+box(x,y,9,37,15,2.2)+box(x+13,y+3,11,4,3,3,"steel")+box(x+8,y+2,14,15,1.4,8,"dark")+box(x+9,y+3.4,15,13,.5,6,"glass")+box(x+11,y+8,11.3,11,4,.5,"steel");
  }
  function van(x,y) {
    let out=shade(x,y,66,24,12)+box(x,y,4,61,20,4,"dark")+box(x,y,8,45,20,23)+box(x+46,y+1,8,17,19,12,"steel")+box(x+47,y+1,20,12,19,5)+box(x+48,y+20,17,10,.8,6,"blue");
    for(let i=0;i<10;i++)out+=line([[x+3+i*4,y+20,11],[x+3+i*4,y+20,28]],"#b9c9cd",.8);
    for(const dx of [10,39,54])out+=circle(x+dx,y+20,5,4.5,"#526875")+circle(x+dx,y+20,5,2,"#c4d0d6");
    return out;
  }
  const zones=[
    {id:"warehouse",x:8,y:8,w:166,d:143,label:[18,24,0]},
    {id:"crimp",x:8,y:177,w:166,d:163,label:[18,198,0]},
    {id:"cells",x:194,y:8,w:378,d:236,label:[203,27,0]},
    {id:"inspect",x:592,y:8,w:191,d:179,label:[600,26,0]},
    {id:"office",x:194,y:271,w:378,d:69,label:[204,287,0]},
    {id:"shipping",x:592,y:213,w:191,d:127,label:[601,231,0]}
  ];
  const labels={warehouse:"Receiving & stock",crimp:"Cutting & crimping",cells:"Assembly cells",inspect:"HV test & inspection",office:"Planning & purchasing",shipping:"Shipping"};
  const escape=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
  function render(areas,pendingCount) {
    const items=[], tags=[];
    const count=id=>Number(pendingCount(id)) || 0;
    const anchor=(id,body,attrs="")=>'<a href="#network/'+id+'" data-plant-target="'+id+'" aria-label="'+escape(areas[id].name)+(count(id)?', needs attention':'')+'" '+attrs+'><title>'+escape(areas[id].name)+'</title>'+body+'</a>';
    function marker(at) {
      const [x,y]=project(...at);
      return '<g class="plant-alert" transform="translate('+x+' '+y+')"><circle class="pm-alert-halo" r="9"/><circle class="pm-alert-core" r="4.6"/><path d="M0 -2v2 M0 2v.3" stroke="white" stroke-width="1.35" stroke-linecap="round"/></g>';
    }
    function put(x,y,geometry,id,mark) {
      let body='<g pointer-events="none">'+geometry+'</g>';
      if(id)body=anchor(id,geometry+(count(id)?marker(mark):""),'class="pm-equipment"');
      items.push({depth:y+.18*x,body});
    }
    let floor=box(-6,-6,-6,804,360,6,"floor");
    for(let x=0;x<=792;x+=24)floor+=line([[x,-4,.1],[x,351,.1]],"#dae2e4",.45);
    for(let y=0;y<=348;y+=24)floor+=line([[-5,y,.1],[797,y,.1]],"#dae2e4",.45);
    for(const zone of zones){
      const {x,y,w,d,id,label}=zone;
      const base=polygon([[x,y,0],[x+w,y,0],[x+w,y+d,0],[x,y+d,0]],id==="cells"?"#e4eaeb":"#e9edef","pm-zone-pad");
      const [lx,ly]=project(...label);
      const text=labels[id];
      const width=text.length*5.25+14;
      const alert=count(id);
      const plaque='<g transform="translate('+lx+' '+ly+')" class="pm-plaque"><rect x="0" y="-10" width="'+(width+(alert?14:0))+'" height="14" rx="2" /><text x="'+(alert?18:6)+'" y=".5">'+escape(text)+'</text>'+(alert?'<g transform="translate(9 -3)" class="plant-alert"><circle class="pm-alert-core" r="4"/><path d="M0 -1.9v1.5 M0 1.5v.3" stroke="white" stroke-width="1.1" stroke-linecap="round"/></g>':'')+'</g>';
      floor+=anchor(id,base+plaque,'class="pm-zone"');
      // Repeat the label above the equipment so its pointer remains accessible.
      tags.push('<a href="#network/'+id+'" aria-hidden="true" tabindex="-1" class="pm-label-link" data-plant-focus="'+id+'">'+plaque+'</a>');
    }
    // Two cutaway walls, posts and dock openings establish the envelope of the hall.
    let walls=box(-5,-5,0,804,3,20)+box(-5,-4,0,3,356,15);
    for(let x=0;x<=790;x+=66)walls+=box(x,-5,0,3,4,27,"steel");
    for(let x=18;x<775;x+=66)walls+=box(x,-3,7,42,2,9,"glass");
    for(let y=8;y<=340;y+=50)walls+=box(-5,y,0,3,3,19,"steel");
    for(let x=21;x<150;x+=73)for(let y=38;y<=95;y+=38)put(x,y,rack(x,y));
    for(let i=0;i<4;i++)put(25+i*34,126,reel(25+i*34,126,9,9,9));
    for(let i=0;i<4;i++){
      const x=22+(i%2)*78,y=218+Math.floor(i/2)*66;
      put(x,y,press(x,y),"c-"+(i+1),[x+29,y+14,36]);
    }
    for(let i=0;i<41;i++){
      const col=i%9,row=Math.floor(i/9);
      const x=206+col*39+(col>3?6:0),y=47+row*40+(row>1?8:0);
      put(x,y,cell(x,y,i),"cell-"+(i+1),[x+13,y+10,31]);
    }
    for(let i=0;i<6;i++){
      const x=604+(i%3)*57,y=53+Math.floor(i/3)*44;
      put(x,y,testBench(x,y),"bench-"+(i+1),[x+16,y+9,25]);
    }
    for(let i=0;i<9;i++){
      const x=602+i*19.3,y=153;
      put(x,y,camera(x,y),"camera-"+(i+1),[x+8,y+4,22]);
    }
    // Low partition and glazing along the planning room keep the workstations visible.
    put(195,275,box(195,274,0,374,2,5,"steel")+box(195,274,5,374,1.2,6,"glass"));
    put(749,112,testBench(749,112));
    for(let i=0;i<4;i++){
      const x=216+i*56,y=308;
      put(x,y,desk(x,y));
    }
    for(let i=0;i<3;i++)put(465+i*19,303,box(465+i*19,303,0,15,15,26,"steel")+box(466+i*19,318,4,13,.5,18,"blue"));
    for(let i=0;i<4;i++)put(607+i%2*31,251+Math.floor(i/2)*32,pallet(607+i%2*31,251+Math.floor(i/2)*32,i%2+1));
    put(699,269,van(699,269));
    let lanes=line([[182,338,.1],[182,164,.1],[580,164,.1],[580,204,.1],[777,204,.1]],"#c1cdd0",1.3,"6 5");
    const pathShadow=polygon([[-8,-3,-8],[801,-3,-8],[812,365,-8],[-3,365,-8]],"#8196a4","pm-floor-shadow");
    return '<svg xmlns="http://www.w3.org/2000/svg" class="pm-scene" data-plant-scene="" viewBox="0 0 1040 476" role="group" aria-label="Interactive three-dimensional cutaway of the Condutta harness plant"><defs><filter id="pm-soft-shadow" x="-20%" y="-30%" width="145%" height="165%"><feGaussianBlur stdDeviation="5"/></filter></defs>'+pathShadow+floor+'<g pointer-events="none">'+lanes+walls+'</g>'+items.sort((a,b)=>a.depth-b.depth).map(it=>it.body).join("")+tags.join("")+'</svg>';
  }
  return {render};
})();
