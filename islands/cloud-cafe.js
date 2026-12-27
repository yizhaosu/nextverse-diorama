(()=>{
const CREAM=[.98,.93,.84],COFFEE=[.5,.3,.2],WOOD=[.66,.44,.29],BLUE=[.4,.54,.8],AMBER=[.96,.66,.28],CLOUD=[.93,.93,.99];
const vn=(a,b)=>.5+.5*Math.sin(a*3.1+Math.sin(b*2.3)*2)*Math.cos(b*2.7+a);
window.ISLAND={
  title:'云上咖啡馆',
  tod:'dusk',
  ground:{top:(x,y,z)=>{const k=vn(x*1.3,z*1.5);return[.78+.14*k,.79+.13*k,.9+.08*k]},soil:[.8,.78,.92]},
  me:{outfit:'#f2e6d2',wear:{top:'apron',apron:'#8a5234',sleeve:'short',pants:'#3d4a72',shoe:'#f4f2ec',noScarf:1},look:{hand:[.27,.77,.2]}},
  items:[
    {t:'me',x:-.3,z:-.08,r:0},
    {t:'sign',x:1.55,z:1.05,r:7},
    {t:'cat',x:-1.25,z:.85,r:1},
    {t:'lamp',x:1.6,z:-.55,r:0},
    {t:'pot',x:-1.55,z:-.5,r:0}
  ],
  build(c,K,S){
    const lit=!S.day;
    const puff=(x,y,z,r,sq)=>ell(c,x,y,z,r,r*(sq||.75),r,.026,{c:CLOUD,v:.03});
    /* 岛边的云团：把小岛变成一朵云 */
    for(let i=0;i<11;i++){const x=-1.9+i*.38,r=.24+.08*((i*7)%3)/2;puff(x,-.17,1.6,r);puff(x,-.17,-1.6,r)}
    for(let i=1;i<9;i++){const z=-1.6+i*.355,r=.24+.08*((i*5)%3)/2;puff(-1.9,-.17,z,r);puff(1.9,-.17,z,r)}

    /* 后面的咖啡小屋 */
    const hx=-.35,hz=-1.15;
    box(c,hx,.68,hz,1.75,1.36,.5,.022,{c:CREAM});
    box(c,hx,1.42,hz,1.9,.14,.66,.02,{c:COFFEE});
    /* 暖窗和门 */
    const win={c:(X,Y,Z,s,t)=>K.frame(s,t,.08)||Math.abs(s-.5)<.025?WOOD:(t<.2?COFFEE:[1,.84,.55]),em:lit?.85:0,fl:lit?F_NOSHADOW:0};
    quad(c,[hx-.72,.45,hz+.262],[.72,0,0],[0,.62,0],.014,win);
    quad(c,[hx+.24,0,hz+.262],[.48,0,0],[0,1.04,0],.014,{c:(X,Y,Z,s,t)=>K.frame(s,t,.07)?COFFEE:(Math.hypot((s-.5)*.48,(t-.72)*1.04)<.11?[1,.86,.6]:BLUE)});
    ell(c,hx+.62,.52,hz+.29,.03,.03,.02,.007,{c:AMBER});
    /* 条纹雨棚 */
    quad(c,[hx-.92,1.19,hz+.6],[1.84,0,0],[0,.17,-.34],.017,{c:(X,Y,Z,s,t)=>fract(s*5)<.5?BLUE:CREAM});
    for(let k=0;k<10;k++)ell(c,hx-.828+k*.184,1.18,hz+.6,.09,.07,.02,.012,{c:k%2?CREAM:BLUE});

    /* 屋顶上的大咖啡杯 */
    const i0=c.n;
    const cx=hx,cy=1.5,cz=hz;
    ell(c,cx,cy+.02,cz,.46,.05,.34,.018,{c:BLUE});
    cap(c,[cx,cy+.05,cz],[cx,cy+.48,cz],.23,.31,.018,{c:(X,Y,Z)=>Math.abs(Y-cy-.27)<.055?AMBER:CREAM},0);
    ell(c,cx,cy+.475,cz,.29,.012,.29,.016,{c:COFFEE});
    for(let k=0;k<=14;k++){const a=-1.5+k/14*3;ell(c,cx+.28+Math.cos(a)*.14,cy+.28+Math.sin(a)*.13,cz,.04,.04,.04,.013,{c:CREAM})}
    /* 热气是小云朵 */
    for(const [x,y,r] of[[-.06,.64,.09],[.08,.78,.12],[-.02,.93,.08]])ell(c,cx+x,cy+y,cz,r,r*.75,r,.022,{c:CLOUD,em:lit?.92:0,fl:F_SWAY|F_NOSHADOW});

    /* 杯子整体放大一点 */
    for(let i=i0;i<c.n;i++){c.P[i*4]=cx+(c.P[i*4]-cx)*1.2;c.P[i*4+1]=cy+(c.P[i*4+1]-cy)*1.2;c.P[i*4+2]=cz+(c.P[i*4+2]-cz)*1.2;c.P[i*4+3]*=1.2}

    /* 柜台 */
    const bx=-.38,bz=.38;
    box(c,bx,.3,bz,1.2,.6,.34,.02,{c:(X,Y,Z)=>fract((X+9)/.15)<.1?mul3(WOOD,.7):WOOD});
    box(c,bx,.625,bz,1.3,.055,.42,.015,{c:CREAM});
    /* 咖啡机 */
    box(c,bx-.43,.81,bz-.02,.32,.3,.24,.014,{c:BLUE});
    box(c,bx-.43,.98,bz-.02,.35,.05,.27,.012,{c:CREAM});
    for(const k of[-1,1])ell(c,bx-.43+k*.07,.87,bz+.11,.028,.028,.016,.007,{c:AMBER});
    line(c,[bx-.43,.8,bz+.12],[bx-.43,.73,bz+.14],.022,{c:K.DK});
    const cup=(x,y,z,col)=>{ell(c,x,y+.008,z,.09,.01,.08,.01,{c:BLUE});cap(c,[x,y+.012,z],[x,y+.11,z],.048,.062,.009,{c:col},0);ell(c,x,y+.108,z,.055,.005,.055,.008,{c:COFFEE});
      for(let k=0;k<=6;k++){const a=-1.5+k*.5;ell(c,x+.06+Math.cos(a)*.026,y+.062+Math.sin(a)*.028,z,.01,.01,.01,.006,{c:col})}};
    /* 刚做好、正要递出的一杯 */
    cup(bx+.34,.652,bz+.04,CREAM);
    ell(c,bx+.33,.83,bz+.04,.03,.04,.03,.01,{c:CLOUD,fl:F_SWAY});ell(c,bx+.36,.91,bz+.04,.022,.03,.022,.009,{c:CLOUD,fl:F_SWAY});
    cup(bx-.12,.652,bz+.06,AMBER);

    /* 客人的小圆桌：没喝完的咖啡和咬了一口的蛋糕 */
    const tx=1.05,tz=.35;
    ell(c,tx,.52,tz,.34,.03,.34,.016,{c:CREAM});
    cap(c,[tx,0,tz],[tx,.5,tz],.04,.035,.014,{c:COFFEE},0);ell(c,tx,.02,tz,.18,.025,.18,.016,{c:COFFEE});
    cup(tx-.14,.55,tz+.06,CREAM);
    ell(c,tx+.11,.555,tz+.08,.11,.008,.11,.01,{c:BLUE});
    box(c,tx+.11,.6,tz+.08,.12,.08,.09,.008,{c:(X,Y,Z)=>Y>.622?CLOUD:(Math.abs(Y-.595)<.01?AMBER:[.86,.62,.4])});
    ell(c,tx+.11,.66,tz+.08,.022,.022,.022,.006,{c:[.88,.26,.24]});
    K.stool(tx+.2,tz-.42,.3,BLUE);
    npc(c,K,tx+.2,tz-.42,-.5,{sit:1,s:.95,top:AMBER,pants:[.3,.36,.55],hair:[.36,.22,.16]});
    K.stool(tx-.42,tz+.42,.3,BLUE);

    /* 漂在旁边的小云 */
    for(const [x,z] of[[-1.45,.3],[-1.6,1.35]]){puff(x,.07,z,.17);puff(x+.18,.05,z+.04,.12);puff(x-.17,.04,z+.03,.11)}

    if(lit){
      glow(c,[hx-.36,.78,hz+.4],[1,.8,.5],.6,.28);
      /* 雨棚下的小灯，照着主角 */
      ell(c,-.02,1.1,-.52,.05,.055,.05,.01,K.em([1,.9,.62]));
      glow(c,[-.1,1.05,-.15],[1,.84,.56],.8,.3);
      glow(c,[bx+.2,.95,bz+.35],[1,.82,.54],.5,.2);
    }
  }
};
})();
