/* A cena da intro: o monograma SS em 3D, desenhado por um fragment shader.
   Sem biblioteca. O contorno é o mesmo do Orbitron que o ss-mark.tsx usa (cada
   "S" é uma faixa de largura constante sobre a linha LINHA), então a marca não
   muda: o que se acrescenta é volume, material e luz.

   Roteiro, em segundos:
     0.10  duas faíscas entram pelas pontas de fora e correm os dois "S"
     1.35  elas se encontram no meio: o emblema acende
     2.75  a marca voa para o lugar dela na barra e a página aparece
     3.50  fim */

const U = 360; // unidades da fonte por unidade da cena (meia altura da letra)
const CX = 791 / U; // do eixo de espelho até a origem do "S"
export const T_FAISCA = 0.1;
export const T_ACENDE = 1.35;
export const T_SAIDA = 2.75;
export const T_FIM = 3.5;

type P = [number, number];

/* Linha central do "S", da ponta de fora (embaixo) até a do meio (em cima). */
function linha(): P[] {
  const l = 91.5, r = 730.5, b = 40.5, m = 360, t = 679.5, R = 79.5;
  const pts: P[] = [[l, 148]];
  const arco = (cx: number, cy: number, a0: number, a1: number) => {
    for (let i = 0; i <= 10; i++) {
      const a = ((a0 + ((a1 - a0) * i) / 10) * Math.PI) / 180;
      pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    }
  };
  arco(l + R, b + R, 180, 270);
  arco(r - R, b + R, 270, 360);
  arco(r - R, m - R, 0, 90);
  arco(l + R, m + R, 270, 180);
  arco(l + R, t - R, 180, 90);
  arco(r - R, t - R, 90, 0);
  pts.push([r, 572]);
  return pts;
}

const TW = 248, TH = 280;
const X0 = -200, X1 = 791, Y0 = -200, Y1 = 920;

/* Distância até a borda da faixa (R) e posição ao longo da linha (G). */
function campo(pts: P[]) {
  const seg = pts.slice(1).map((p, i) => {
    const a = pts[i], dx = p[0] - a[0], dy = p[1] - a[1];
    return { ax: a[0], ay: a[1], dx, dy, n: Math.hypot(dx, dy) || 1e-6, ini: 0 };
  });
  let total = 0;
  for (const s of seg) { s.ini = total; total += s.n; }
  const dados = new Float32Array(TW * TH * 2);
  for (let j = 0; j < TH; j++)
    for (let i = 0; i < TW; i++) {
      const x = X0 + ((i + 0.5) / TW) * (X1 - X0);
      const y = Y0 + ((j + 0.5) / TH) * (Y1 - Y0);
      let melhor = 1e9, pos = 0;
      for (const s of seg) {
        const k = Math.max(0, Math.min(1, ((x - s.ax) * s.dx + (y - s.ay) * s.dy) / (s.n * s.n)));
        const d = Math.hypot(x - s.ax - s.dx * k, y - s.ay - s.dy * k);
        if (d < melhor) { melhor = d; pos = s.ini + k * s.n; }
      }
      let sd = melhor - 40.5;
      // as duas pontas são retas: a de baixo aponta para cima, a de cima para baixo
      if (pos < 1 || pos > total - 1) {
        const [ex, ey] = pos < 1 ? pts[0] : pts[pts.length - 1];
        sd = Math.max(pos < 1 ? y - ey : ey - y, Math.abs(x - ex) - 40.5);
      } else if (pos < 40 || pos > total - 40) {
        sd = Math.max(sd, -Math.min(pos, total - pos));
      }
      dados[(j * TW + i) * 2] = sd / U;
      dados[(j * TW + i) * 2 + 1] = pos / total;
    }
  const em = (k: number): P => {
    const alvo = Math.max(0, Math.min(1, k)) * total;
    const s = seg.find((q) => q.ini + q.n >= alvo) ?? seg[seg.length - 1];
    const f = (alvo - s.ini) / s.n;
    // devolve já no espaço da cena, do lado direito (o esquerdo é o espelho)
    return [CX - (s.ax + s.dx * f) / U, (s.ay + s.dy * f) / U - 1];
  };
  return { dados, em };
}

const VERT = `#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;

const NF = 26;
const FRAG = `#version 300 es
precision highp float;
out vec4 cor;
uniform sampler2D uS;
uniform vec2 uCentro;   // centro da marca, em pixels
uniform float uEsc;     // pixels por unidade
uniform vec2 uRes;
uniform vec2 uGiro;     // yaw, pitch
uniform float uT, uCab, uLuz, uFlash, uRaios, uFundo, uMarca, uBrilho, uFaisca;
uniform vec2 uHead;
uniform vec4 uF[${NF}];

const float H=.17, R=.03, BORDA=20./360.;
const vec2 LO=vec2(${X0}.,${Y0}.)/360., HI=vec2(${X1}.,${Y1}.)/360.;

vec2 S(vec2 p){
  vec2 q=vec2(${CX.toFixed(5)}-abs(p.x),p.y+1.);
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
// estúdio escuro: um painel de luz em cima, um rebatedor embaixo e a lâmpada que varre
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

  // plano médio da marca, para o que acontece no ar
  vec3 pm=ro-rd*(ro.z/rd.z);

  // raios que saem por trás e passam pelos vãos das letras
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
  // onda do encontro das faíscas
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
      // as faíscas são a única luz até o encontro
      vec3 el=vec3(.42,.72,1.);
      for(int i=0;i<2;i++){
        vec3 L=vec3(i==0?uHead.x:-uHead.x,uHead.y,H+.16)-p; float d2=dot(L,L); L/=sqrt(d2);
        float at=uFaisca/(1.+d2*9.);
        c+=at*(alb*1.6+.12)*el*max(dot(n,L),0.)+at*el*1.7*pow(max(dot(rf,L),0.),14.);
      }
      // o rastro: fio em brasa no meio da faixa, azul na ponta e laranja atrás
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

  // brilho das cabeças e fagulhas, na frente de tudo
  if(uFaisca>.002){
    for(int i=0;i<2;i++){
      vec3 h=vec3(i==0?uHead.x:-uHead.x,uHead.y,H+.03)-ro;
      float d=length(cross(h,rd));
      luz+=uFaisca*vec3(.45,.72,1.)*(.0011/(d*d+.0006)+.10*exp(-d*7.));
    }
  }
  vec3 pf=ro+rd*((H+.05-ro.z)/rd.z); vec2 q=vec2(abs(pf.x),pf.y);
  for(int i=0;i<${NF};i++){
    vec4 f=uF[i]; if(f.w<=0.)continue;
    vec2 d=q-f.xy; float r2=dot(d,d);
    luz+=mix(vec3(1.,.42,.1),vec3(.85,.93,1.),f.w)*f.w*f.w*(.00016/(r2+.00007));
  }
  luz=luz/(1.+max(luz-.75,0.)*.55);
  luz=pow(max(luz,0.),vec3(.92));
  luz+=(ruido(gl_FragCoord.xy+uT)-.5)/200.*a;
  cor=vec4(luz,clamp(a,0.,1.));
}`;

const faixa = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const suave = (k: number) => k * k * (3 - 2 * k);
const mistura = (a: number, b: number, k: number) => a + (b - a) * k;

/** Devolve `quadro(t)`, ou `null` se o aparelho não tem WebGL 2 de verdade. */
export function criaCena(canvas: HTMLCanvasElement, alvo: Element | null) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;

  const prog = gl.createProgram();
  for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(tipo);
    if (!s) return null;
    gl.shaderSource(s, fonte);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const { dados, em } = campo(linha());
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, TW, TH, 0, gl.RG, gl.FLOAT, dados);
  for (const [k, v] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ] as const)
    gl.texParameteri(gl.TEXTURE_2D, k, v);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uf = {
    centro: u("uCentro"), esc: u("uEsc"), res: u("uRes"), giro: u("uGiro"), t: u("uT"),
    cab: u("uCab"), luz: u("uLuz"), flash: u("uFlash"), raios: u("uRaios"), fundo: u("uFundo"),
    marca: u("uMarca"), brilho: u("uBrilho"), faisca: u("uFaisca"), head: u("uHead"), f: u("uF"),
  };

  /* Fagulhas com sorteio fixo: a cena é sempre a mesma. A primeira parte salta
     das cabeças no caminho; o resto estoura no encontro. */
  const sorte = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const posicao = (t: number) => {
    const k = faixa(t, T_FAISCA, T_ACENDE);
    return Math.pow(k, 1.35);
  };
  const fagulhas = new Float32Array(NF * 4);

  let qualidade = 1;
  return {
    alivia() {
      qualidade = Math.max(0.45, qualidade * 0.7);
    },
    quadro(t: number) {
      const w = innerWidth, h = innerHeight;
      // nunca abaixo de 1,5 ponto por pixel em tela comum: é o que alisa as quinas
      const dpr = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2, Math.sqrt(3.4e6 / (w * h))) * qualidade;
      const W = Math.round(w * dpr), A = Math.round(h * dpr);
      if (canvas.width !== W || canvas.height !== A) {
        canvas.width = W;
        canvas.height = A;
      }
      gl.viewport(0, 0, W, A);

      const cab = posicao(t);
      const luz = suave(faixa(t, T_ACENDE - 0.02, T_ACENDE + 0.35));
      const flash = t < T_ACENDE ? 0 : Math.exp(-(t - T_ACENDE) * 5.2);
      const saida = suave(faixa(t, T_SAIDA, T_FIM - 0.1));
      const chega = 1 - Math.pow(1 - faixa(t, 0, 2.1), 3);

      // tamanho de cena e pouso na barra
      const largura = 1522 / U;
      const cheio = Math.min(w * 0.82, 1000, h * 1.15) / largura;
      const soco = t < T_ACENDE ? 0 : Math.exp(-(t - T_ACENDE) * 7) * 0.07;
      const zoom = mistura(1.12, 1, chega) + soco + faixa(t, T_ACENDE, T_SAIDA) * 0.03;
      const r = alvo?.getBoundingClientRect();
      const px = r ? r.left + r.width / 2 : w / 2;
      const py = r ? r.top + r.height / 2 : h / 2;
      const fim = r ? r.width / (1582 / U) : cheio;
      const esc = Math.exp(mistura(Math.log(cheio * zoom), Math.log(fim), saida));
      // a posição acompanha o tamanho: assim o voo é uma reta em perspectiva
      const k = (cheio * zoom - esc) / Math.max(1e-6, cheio * zoom - fim);

      gl.uniform2f(uf.centro, mistura(w / 2, px, k) * dpr, (h - mistura(h / 2, py, k)) * dpr);
      gl.uniform1f(uf.esc, esc * dpr);
      gl.uniform2f(uf.res, W, A);
      gl.uniform2f(uf.giro, (mistura(-0.62, 0, chega) + 0.3 * suave(faixa(t, 1.3, 2.75))) * (1 - saida),
        (mistura(-0.3, 0, chega) + 0.1 * suave(faixa(t, 1.3, 2.75))) * (1 - saida));
      gl.uniform1f(uf.t, t);
      gl.uniform1f(uf.cab, cab);
      gl.uniform1f(uf.luz, luz);
      gl.uniform1f(uf.flash, flash);
      gl.uniform1f(uf.raios, (luz * 0.55 + flash * 1.5) * (1 - faixa(t, T_SAIDA, T_SAIDA + 0.4)));
      gl.uniform1f(uf.fundo, 1 - suave(faixa(t, T_SAIDA + 0.1, T_FIM - 0.15)));
      gl.uniform1f(uf.marca, 1 - faixa(t, T_FIM - 0.12, T_FIM));
      gl.uniform1f(uf.brilho, mistura(-1.5, 1.6, faixa(t, 1.75, 2.6)));
      gl.uniform1f(uf.faisca, faixa(t, T_FAISCA, T_FAISCA + 0.12) * (1 - faixa(t, T_ACENDE, T_ACENDE + 0.3)));
      const [hx, hy] = em(cab);
      gl.uniform2f(uf.head, hx, hy);

      for (let i = 0; i < NF; i++) {
        const estouro = i >= 14;
        const nasce = estouro ? T_ACENDE : T_FAISCA + 0.1 + (i / 14) * (T_ACENDE - T_FAISCA - 0.1);
        const idade = t - nasce, vida = 0.3 + sorte(i, 1) * 0.35;
        const o = i * 4;
        fagulhas[o + 3] = idade < 0 ? 0 : Math.max(0, 1 - idade / vida);
        if (fagulhas[o + 3] === 0) continue;
        const [x, y] = em(posicao(nasce));
        const ang = sorte(i, 2) * Math.PI * 2, vel = (estouro ? 2.6 : 1) * (0.4 + sorte(i, 3));
        fagulhas[o] = x + Math.cos(ang) * vel * idade;
        fagulhas[o + 1] = y + Math.sin(ang) * vel * idade - 2.2 * idade * idade;
      }
      gl.uniform4fv(uf.f, fagulhas);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    fecha() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
