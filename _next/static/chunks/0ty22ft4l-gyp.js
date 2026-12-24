(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,16031,17816,20306,e=>{"use strict";var a=e.i(43476);let t={primary:"border-transparent bg-s2 text-white hover:bg-s2-quente hover:shadow-glow-s2",outline:"border-branco/35 text-branco hover:border-ambar hover:text-ambar"},r={md:"px-6 py-3.5",lg:"px-8 py-4"};function o(e="Olá! Vi o site e quero agendar uma visita técnica."){return`https://wa.me/5581998994246?text=${encodeURIComponent(e)}`}e.s(["IconButton",0,function({className:e="",label:t,children:r,...o}){return(0,a.jsx)("button",{type:"button","aria-label":t,className:`grid size-12 place-items-center rounded-lamina border-[1.5px] border-grade-forte text-branco transition duration-200 hover:border-ambar hover:text-ambar active:scale-95 ${e}`,...o,children:r})},"default",0,function({variant:e="primary",size:o="md",children:i,className:n="",...l}){return(0,a.jsx)("a",{className:`inline-flex min-h-14 items-center justify-center gap-2 rounded-lamina border-[1.5px] font-display text-[1.25rem] font-semibold uppercase leading-none tracking-[0.03em] transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${r[o]} ${t[e]} ${n}`,...l,children:i})}],16031),e.s(["default",0,function({className:e="size-6"}){return(0,a.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",focusable:"false",className:`shrink-0 ${e}`,children:(0,a.jsx)("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"})})}],17816);let i=o();e.s(["WHATSAPP_URL",0,i,"external",0,{target:"_blank",rel:"noopener noreferrer"},"whatsapp",0,o],20306)},87604,e=>{e.v({className:"orbitron_e19333da-module__BVzQOa__className"})},84860,e=>{e.v({mark:"ss-mark-module__RfJ4ja__mark",mirror:"ss-mark-module__RfJ4ja__mirror",red:"ss-mark-module__RfJ4ja__red",yellow:"ss-mark-module__RfJ4ja__yellow"})},67065,e=>{"use strict";var a=e.i(43476),t=e.i(87604);let r={className:t.default.className,style:{fontFamily:"'Orbitron', 'Orbitron Fallback'",fontWeight:400,fontStyle:"normal"}};null!=t.default.variable&&(r.variable=t.default.variable);var o=e.i(84860);let i=(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{children:"S"}),(0,a.jsx)("span",{className:o.default.mirror,children:"S"})]});e.s(["default",0,function({className:e="",label:t}){return(0,a.jsxs)("span",{className:`${o.default.mark} ${r.className} ${e}`,role:t?"img":void 0,"aria-label":t,"aria-hidden":!t||void 0,children:[(0,a.jsx)("span",{className:o.default.yellow,children:i}),(0,a.jsx)("span",{className:o.default.red,children:i})]})}],67065)},74582,e=>{e.v({abre:"intro-module__Kb9Noq__abre",mark:"intro-module__Kb9Noq__mark",overlay:"intro-module__Kb9Noq__overlay",stage:"intro-module__Kb9Noq__stage",surge:"intro-module__Kb9Noq__surge",tela:"intro-module__Kb9Noq__tela"})},8887,e=>{"use strict";var a=e.i(43476),t=e.i(71645),r=e.i(67065);let o=`#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`,i=`#version 300 es
precision highp float;
out vec4 cor;
uniform sampler2D uS;
uniform vec2 uCentro;   // centro da marca, em pixels
uniform float uEsc;     // pixels por unidade
uniform vec2 uRes;
uniform vec2 uGiro;     // yaw, pitch
uniform float uT, uCab, uLuz, uFlash, uRaios, uFundo, uMarca, uBrilho, uFaisca;
uniform vec2 uHead;
uniform vec4 uF[26];

const float H=.17, R=.03, BORDA=20./360.;
const vec2 LO=vec2(-200.,-200.)/360., HI=vec2(791.,920.)/360.;

vec2 S(vec2 p){
  vec2 q=vec2(2.19722-abs(p.x),p.y+1.);
  vec2 c=clamp(q,LO,HI);
  vec2 v=textureLod(uS,(c-LO)/(HI-LO),0.).rg;
  v.x+=length(q-c);
  return v;
}
float mapa(vec3 p){
  vec2 w=vec2(S(p.xy).x-BORDA+R,abs(p.z)-H+R);
  return min(max(w.x,w.y),0.)+length(max(w,0.))-R;
}
float ruido(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
mat3 giro(vec2 g){
  float cy=cos(g.x),sy=sin(g.x),cp=cos(g.y),sp=sin(g.y);
  return mat3(cy,0.,-sy, 0.,1.,0., sy,0.,cy)*mat3(1.,0.,0., 0.,cp,sp, 0.,-sp,cp);
}
// est\xfadio escuro: um painel de luz em cima, um rebatedor embaixo e a l\xe2mpada que varre
float estudio(vec3 d){
  float v=.05+.16*smoothstep(-.6,.9,d.y);
  v+=1.25*smoothstep(.22,.04,abs(d.y-.52))*smoothstep(-.2,.2,d.z);
  v+=.35*smoothstep(.16,.02,abs(d.y+.55));
  v+=2.4*smoothstep(.20,.0,abs(d.x+d.y*.35-uBrilho));
  return v;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-uCentro)/uEsc;
  float px=1.3/uEsc;
  mat3 m=giro(uGiro);
  vec3 ro=m*vec3(0.,0.,6.5), rd=normalize(m*vec3(uv,0.)-ro);

  vec3 luz=vec3(0.); float a=uFundo;
  // fundo: o noturno do site, um pouco azul no meio
  vec2 tela=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec3 base=mix(vec3(.027,.039,.059),vec3(.045,.085,.17),exp(-dot(tela,tela)*3.)*(.25+.75*uLuz));
  luz+=base*uFundo;

  // plano m\xe9dio da marca, para o que acontece no ar
  vec3 pm=ro-rd*(ro.z/rd.z);

  // raios que saem por tr\xe1s e passam pelos v\xe3os das letras
  if(uRaios>.002){
    float s=0.,w=1.,j=ruido(gl_FragCoord.xy);
    for(int i=0;i<26;i++){
      vec2 q=pm.xy*(1.-.8*(float(i)+j)/26.);
      s+=w*smoothstep(-.01,.03,S(q).x-BORDA); w*=.955;
    }
    s/=15.;
    float r=length(pm.xy*vec2(.62,1.));
    float f=s*s*exp(-r*.95);
    luz+=uRaios*f*mix(vec3(.62,.82,1.),vec3(.05,.17,.52),smoothstep(.0,1.5,r));
  }
  // onda do encontro das fa\xedscas
  if(uFlash>.002){
    float r=length(pm.xy-vec2(0.,.62));
    luz+=uFlash*vec3(.75,.88,1.)*(.05/(r*r+.05)+.35*exp(-pow((r-(1.-uFlash)*3.4)*7.,2.)));
  }

  // a marca
  vec3 ir=1./rd, t0=(-vec3(2.18,1.1,H+.01)-ro)*ir, t1=(vec3(2.18,1.1,H+.01)-ro)*ir;
  vec3 mn=min(t0,t1), mx=max(t0,t1);
  float t=max(max(mn.x,mn.y),mn.z), tf=min(min(mx.x,mx.y),mx.z);
  float cob=0.;
  if(t<tf&&uMarca>0.){
    float perto=1e3,tp=t;
    for(int i=0;i<56;i++){
      float d=mapa(ro+rd*t);
      if(d<perto){perto=d;tp=t;}
      if(d<.0012||t>tf)break;
      t+=max(d*.92,.002);
    }
    cob=(perto<.0012?1.:clamp(1.-perto/px,0.,1.))*uMarca;
    if(cob>0.){
      vec3 p=ro+rd*tp; vec2 e=vec2(.007,0.); vec2 s=S(p.xy);
      vec2 g=vec2(S(p.xy+e.xy).x-S(p.xy-e.xy).x,S(p.xy+e.yx).x-S(p.xy-e.yx).x);
      g/=max(length(g),1e-4);
      bool frente=p.z>H-R*.6;
      vec3 n; bool verm=false; float fresta=1.;
      if(frente){
        if(s.x<0.){ // esmalte vermelho, abaulado
          float k=clamp((s.x+.1125)/.1125,0.,1.); verm=true;
          n=normalize(vec3(g*k*k*.95,1.));
        }else{ // filete de ouro
          float k=clamp(s.x/BORDA,0.,1.)*2.-1.;
          n=normalize(vec3(g*k*.9,1.));
        }
        fresta=smoothstep(0.,.012,abs(s.x));
      }else{
        n=normalize(vec3(g,clamp((abs(p.z)-H+R)/R,0.,1.)*sign(p.z)));
      }
      vec3 v=-rd, rf=reflect(rd,n);
      float fr=pow(1.-max(dot(n,v),0.),5.);
      vec3 alb=verm?vec3(.93,.002,.014):vec3(1.,.46,.035);
      float dif=max(dot(n,normalize(vec3(-.35,.75,.75))),0.);
      float amb=estudio(rf);
      vec3 c=verm? alb*(.30+.85*dif)+vec3(1.,.82,.78)*amb*(.055+.6*fr)
                 : alb*(.40+.60*dif)+vec3(1.,.72,.30)*amb*(.72+.4*fr);
      if(!frente)c*=.5;
      c*=uLuz*mix(.45,1.,fresta);
      // as fa\xedscas s\xe3o a \xfanica luz at\xe9 o encontro
      vec3 el=vec3(.42,.72,1.);
      for(int i=0;i<2;i++){
        vec3 L=vec3(i==0?uHead.x:-uHead.x,uHead.y,H+.16)-p; float d2=dot(L,L); L/=sqrt(d2);
        float at=uFaisca/(1.+d2*9.);
        c+=at*(alb*1.6+.12)*el*max(dot(n,L),0.)+at*el*1.7*pow(max(dot(rf,L),0.),14.);
      }
      // o rastro: fio em brasa no meio da faixa, azul na ponta e laranja atr\xe1s
      if(frente&&s.y<uCab){
        float id=uCab-s.y, ds=s.x+.1125+.006*sin(s.y*210.+uT*50.)*exp(-id*9.);
        vec3 q=mix(vec3(.7,.88,1.),vec3(1.,.33,.05),smoothstep(0.,.3,id));
        float br=uFaisca*(.35+1.3*exp(-id*5.));
        c+=q*br*(1.6*smoothstep(.017,.006,ds)+.5*exp(-ds*26.));
      }
      c+=vec3(1.,.9,.8)*uFlash*uFlash*.5*(verm?alb+.12:alb+.3);
      luz=mix(luz,c,cob); a=max(a,cob);
    }
  }

  // brilho das cabe\xe7as e fagulhas, na frente de tudo
  if(uFaisca>.002){
    for(int i=0;i<2;i++){
      vec3 h=vec3(i==0?uHead.x:-uHead.x,uHead.y,H+.03)-ro;
      float d=length(cross(h,rd));
      luz+=uFaisca*vec3(.45,.72,1.)*(.0011/(d*d+.0006)+.10*exp(-d*7.));
    }
  }
  vec3 pf=ro+rd*((H+.05-ro.z)/rd.z); vec2 q=vec2(abs(pf.x),pf.y);
  for(int i=0;i<26;i++){
    vec4 f=uF[i]; if(f.w<=0.)continue;
    vec2 d=q-f.xy; float r2=dot(d,d);
    luz+=mix(vec3(1.,.42,.1),vec3(.85,.93,1.),f.w)*f.w*f.w*(.00016/(r2+.00007));
  }
  luz=luz/(1.+max(luz-.75,0.)*.55);
  luz=pow(max(luz,0.),vec3(.92));
  luz+=(ruido(gl_FragCoord.xy+uT)-.5)/200.*a;
  cor=vec4(luz,clamp(a,0.,1.));
}`,n=(e,a,t)=>Math.max(0,Math.min(1,(e-a)/(t-a))),l=e=>e*e*(3-2*e),s=(e,a,t)=>e+(a-e)*t;var c=e.i(74582);e.s(["default",0,function(){let e=(0,t.useRef)(null),m=(0,t.useRef)(null);return(0,t.useEffect)(()=>{let a=e.current,t=m.current;if(!a||!t||Number(a.getAnimations()[0]?.currentTime??0)>2400)return;let r=matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.documentElement,d=r?null:function(e,a){let t,r,c=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!0});if(!c)return null;let m=c.createProgram();for(let[e,a]of[[c.VERTEX_SHADER,o],[c.FRAGMENT_SHADER,i]]){let t=c.createShader(e);if(!t)return null;c.shaderSource(t,a),c.compileShader(t),c.attachShader(m,t)}if(c.linkProgram(m),!c.getProgramParameter(m,c.LINK_STATUS))return null;c.useProgram(m);let{dados:d,em:u}=function(e){let a=e.slice(1).map((a,t)=>{let r=e[t],o=a[0]-r[0],i=a[1]-r[1];return{ax:r[0],ay:r[1],dx:o,dy:i,n:Math.hypot(o,i)||1e-6,ini:0}}),t=0;for(let e of a)e.ini=t,t+=e.n;let r=new Float32Array(138880);for(let o=0;o<280;o++)for(let i=0;i<248;i++){let n=-200+(i+.5)/248*991,l=-200+(o+.5)/280*1120,s=1e9,c=0;for(let e of a){let a=Math.max(0,Math.min(1,((n-e.ax)*e.dx+(l-e.ay)*e.dy)/(e.n*e.n))),t=Math.hypot(n-e.ax-e.dx*a,l-e.ay-e.dy*a);t<s&&(s=t,c=e.ini+a*e.n)}let m=s-40.5;if(c<1||c>t-1){let[a,t]=c<1?e[0]:e[e.length-1];m=Math.max(c<1?l-t:t-l,Math.abs(n-a)-40.5)}else(c<40||c>t-40)&&(m=Math.max(m,-Math.min(c,t-c)));r[(248*o+i)*2]=m/360,r[(248*o+i)*2+1]=c/t}return{dados:r,em:e=>{let r=Math.max(0,Math.min(1,e))*t,o=a.find(e=>e.ini+e.n>=r)??a[a.length-1],i=(r-o.ini)/o.n;return[2.1972222222222224-(o.ax+o.dx*i)/360,(o.ay+o.dy*i)/360-1]}}}((t=[[91.5,148]],(r=(e,a,r,o)=>{for(let i=0;i<=10;i++){let n=(r+(o-r)*i/10)*Math.PI/180;t.push([e+79.5*Math.cos(n),a+79.5*Math.sin(n)])}})(171,120,180,270),r(651,120,270,360),r(651,280.5,0,90),r(171,439.5,270,180),r(171,600,180,90),r(651,600,90,0),t.push([730.5,572]),t));for(let[e,a]of(c.bindTexture(c.TEXTURE_2D,c.createTexture()),c.texImage2D(c.TEXTURE_2D,0,c.RG16F,248,280,0,c.RG,c.FLOAT,d),[[c.TEXTURE_MIN_FILTER,c.LINEAR],[c.TEXTURE_MAG_FILTER,c.LINEAR],[c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE],[c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE]]))c.texParameteri(c.TEXTURE_2D,e,a);let f={centro:c.getUniformLocation(m,"uCentro"),esc:c.getUniformLocation(m,"uEsc"),res:c.getUniformLocation(m,"uRes"),giro:c.getUniformLocation(m,"uGiro"),t:c.getUniformLocation(m,"uT"),cab:c.getUniformLocation(m,"uCab"),luz:c.getUniformLocation(m,"uLuz"),flash:c.getUniformLocation(m,"uFlash"),raios:c.getUniformLocation(m,"uRaios"),fundo:c.getUniformLocation(m,"uFundo"),marca:c.getUniformLocation(m,"uMarca"),brilho:c.getUniformLocation(m,"uBrilho"),faisca:c.getUniformLocation(m,"uFaisca"),head:c.getUniformLocation(m,"uHead"),f:c.getUniformLocation(m,"uF")},x=(e,a)=>{let t=43758.5453*Math.sin(127.1*e+311.7*a);return t-Math.floor(t)},h=e=>Math.pow(n(e,.1,1.35),1.35),p=new Float32Array(104),v=1;return{alivia(){v=Math.max(.45,.7*v)},quadro(t){let r=innerWidth,o=innerHeight,i=Math.min(Math.max(devicePixelRatio||1,1.5),2,Math.sqrt(34e5/(r*o)))*v,m=Math.round(r*i),d=Math.round(o*i);(e.width!==m||e.height!==d)&&(e.width=m,e.height=d),c.viewport(0,0,m,d);let b=h(t),g=l(n(t,1.33,1.35+.35)),y=t<1.35?0:Math.exp(-(5.2*(t-1.35))),_=l(n(t,2.75,3.4)),M=1-Math.pow(1-n(t,0,2.1),3),R=Math.min(.82*r,1e3,1.15*o)/4.227777777777778,w=t<1.35?0:.07*Math.exp(-(7*(t-1.35))),z=s(1.12,1,M)+w+.03*n(t,1.35,2.75),L=a?.getBoundingClientRect(),j=L?L.left+L.width/2:r/2,N=L?L.top+L.height/2:o/2,E=L?L.width/4.394444444444445:R,F=Math.exp(s(Math.log(R*z),Math.log(E),_)),T=(R*z-F)/Math.max(1e-6,R*z-E);c.uniform2f(f.centro,s(r/2,j,T)*i,(o-s(o/2,N,T))*i),c.uniform1f(f.esc,F*i),c.uniform2f(f.res,m,d),c.uniform2f(f.giro,(s(-.62,0,M)+.3*l(n(t,1.3,2.75)))*(1-_),(s(-.3,0,M)+.1*l(n(t,1.3,2.75)))*(1-_)),c.uniform1f(f.t,t),c.uniform1f(f.cab,b),c.uniform1f(f.luz,g),c.uniform1f(f.flash,y),c.uniform1f(f.raios,(.55*g+1.5*y)*(1-n(t,2.75,3.15))),c.uniform1f(f.fundo,1-l(n(t,2.85,3.35))),c.uniform1f(f.marca,1-n(t,3.38,3.5)),c.uniform1f(f.brilho,s(-1.5,1.6,n(t,1.75,2.6))),c.uniform1f(f.faisca,n(t,.1,.22)*(1-n(t,1.35,1.35+.3)));let[A,S]=u(b);c.uniform2f(f.head,A,S);for(let e=0;e<26;e++){let a=e>=14,r=a?1.35:.2+e/14*1.15,o=t-r,i=.3+.35*x(e,1),n=4*e;if(p[n+3]=o<0?0:Math.max(0,1-o/i),0===p[n+3])continue;let[l,s]=u(h(r)),c=x(e,2)*Math.PI*2,m=(a?2.6:1)*(.4+x(e,3));p[n]=l+Math.cos(c)*m*o,p[n+1]=s+Math.sin(c)*m*o-2.2*o*o}c.uniform4fv(f.f,p),c.drawArrays(c.TRIANGLES,0,3)},fecha(){c.getExtension("WEBGL_lose_context")?.loseContext()}}}(t,document.querySelector("[data-marca-barra] > span"));if(!d){a.dataset.modo="simples";return}a.dataset.modo="cena",c.dataset.intro="";let u=0,f=0,x=0,h=0,p=()=>{cancelAnimationFrame(u),removeEventListener("pointerdown",v),removeEventListener("wheel",v),removeEventListener("keydown",v),delete c.dataset.intro,a.dataset.modo="fim"},v=()=>{f=Math.min(f,performance.now()-2750)},b=e=>{f||=e;let a=(e-f)/1e3;if(a>=3.5){p(),d.fecha();return}x&&e-x>30&&4==++h&&(d.alivia(),h=0),x=e,d.quadro(a),u=requestAnimationFrame(b)};return addEventListener("pointerdown",v,{passive:!0}),addEventListener("wheel",v,{passive:!0}),addEventListener("keydown",v),d.quadro(0),u=requestAnimationFrame(b),p},[]),(0,a.jsxs)("div",{ref:e,className:c.default.overlay,"aria-hidden":"true",children:[(0,a.jsx)("canvas",{ref:m,className:c.default.tela}),(0,a.jsx)("div",{className:c.default.stage,children:(0,a.jsx)(r.default,{className:c.default.mark})})]})}],8887)},88106,e=>{"use strict";var a=e.i(43476),t=e.i(71645),r=e.i(67065),o=e.i(16031),i=e.i(17816);let n=[{label:"Câmeras",href:"#cameras"},{label:"Alarme",href:"#alarme"},{label:"Cerca elétrica",href:"#cerca"},{label:"Portão",href:"#portao"},{label:"Contato",href:"#contato"}];var l=e.i(20306);let s="size-6 stroke-current";function c(){return(0,a.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",strokeWidth:1.8,"aria-hidden":"true",className:s,children:(0,a.jsx)("path",{d:"M4 8h16M4 16h16"})})}function m(){return(0,a.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",strokeWidth:1.8,"aria-hidden":"true",className:s,children:(0,a.jsx)("path",{d:"m6 6 12 12M18 6 6 18"})})}e.s(["default",0,function(){let[e,s]=(0,t.useState)(!1);return(0,a.jsxs)("header",{className:"fixed inset-x-0 top-0 z-40 border-b border-grade bg-noite",children:[(0,a.jsxs)("nav",{"aria-label":"Principal",className:"mx-auto flex h-nav max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10",children:[(0,a.jsxs)("a",{href:"#top","data-marca-barra":!0,className:"group flex min-h-11 items-center gap-3 transition-opacity duration-200","aria-label":"Sylvio Santos Segurança, página inicial",children:[(0,a.jsx)(r.default,{className:"text-[34px] transition duration-300 group-hover:scale-110 [--ss-stroke:0.1em]"}),(0,a.jsx)("span",{className:"font-display text-[1.3rem] leading-none font-semibold uppercase tracking-[0.02em] sm:text-[1.6rem]",children:"Sylvio Santos"})]}),(0,a.jsx)("ul",{className:"hidden items-center gap-8 lg:flex",children:n.map(e=>(0,a.jsx)("li",{children:(0,a.jsx)("a",{href:e.href,className:"flex min-h-11 items-center text-[1.12rem] font-medium text-branco/80 transition-colors hover:text-branco",children:e.label})},e.href))}),(0,a.jsxs)("div",{className:"flex items-center gap-3",children:[(0,a.jsxs)("a",{href:l.WHATSAPP_URL,...l.external,className:"group/zap inline-flex min-h-12 items-center gap-2.5 rounded-lamina border-[1.5px] border-branco/35 px-3 font-display text-[1.35rem] font-semibold uppercase leading-none tracking-[0.06em] transition duration-200 hover:border-s2 hover:bg-s2 hover:text-white md:px-5",children:[(0,a.jsx)(i.default,{className:"size-6 text-zap transition-colors group-hover/zap:text-white"}),(0,a.jsx)("span",{className:"max-sm:sr-only",children:"WhatsApp"})]}),(0,a.jsx)(o.IconButton,{label:e?"Fechar menu":"Abrir menu","aria-expanded":e,"aria-controls":"menu-mobile",onClick:()=>s(!e),className:"lg:hidden",children:e?(0,a.jsx)(m,{}):(0,a.jsx)(c,{})})]})]}),e&&(0,a.jsx)("div",{id:"menu-mobile",className:"absolute inset-x-0 top-full h-[calc(100svh-var(--spacing-nav))] overflow-y-auto border-t border-grade bg-noite px-6 py-10 lg:hidden",children:(0,a.jsx)("ul",{className:"flex flex-col divide-y divide-grade border-y border-grade",children:n.map(e=>(0,a.jsx)("li",{children:(0,a.jsx)("a",{href:e.href,onClick:()=>s(!1),className:"block py-5 font-display text-[1.75rem] font-semibold uppercase",children:e.label})},e.href))})})]})}],88106)}]);