/* 長押しで開く「じっくりなでる」画面。羽毛を薄い層の重なりとしてWebGLで描く。 */
(function () {
  'use strict';
  const { V, ss, grad, skin, build } = window.Models, LAYERS = 30, DIST = 5.2, FOCAL = 3.3;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), cache = {};

  function prepare(id) {
    if (cache[id]) return cache[id];
    const m = build[id](), { pts, tri } = skin(m.sdf, m.box[0], m.box[1], m.cell), n = pts.length, st = new Float32Array(n * 14);
    pts.forEach((p, i) => {
      const N = grad(m.sdf, p), a = V.sub(p, m.flowFrom), T = V.norm(V.add(a, N, -V.dot(a, N)));
      st.set([...p, ...N, ...m.color(p, N), m.length(p), ...T, m.head(p)], i * 14);
    });
    return cache[id] = { ...m, n, st, tri: new Uint16Array(tri), sv: new Float32Array(m.solid.v), si: new Uint16Array(m.solid.idx) };
  }

  /* 羽毛の断面。R=芯からの近さ G=長さのばらつき B=色のばらつき */
  function strands() {
    const S = 256, C = 32, q = S / C, px = new Uint8Array(S * S * 4); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const c = Array.from({ length: C * C }, () => [rnd(), rnd(), rnd(), rnd()]);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      let best = 9, w; const gx = Math.floor(x / q), gy = Math.floor(y / q);
      for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const k = c[(gy + j + C) % C * C + (gx + i + C) % C], d = Math.hypot(gx + i + k[0] - x / q, gy + j + k[1] - y / q); if (d < best) { best = d; w = k; } }
      px.set([Math.max(0, 1 - best * 1.05) * 255, w[2] * 255, w[3] * 255, 255], (y * S + x) * 4);
    }
    return px;
  }

  const POSE = `uniform vec4 view; uniform vec4 head; uniform vec3 neck; uniform vec2 body; uniform float zoom;
    mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
    mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
    mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
    void pose(inout vec3 p, inout vec3 n, float bone, float moves){
      if(bone>0.){ mat3 h=ry(head.x*bone)*rz(head.y*bone)*rx(head.z*bone); p=neck+h*(p-neck); n=h*n; }
      if(bone<0.){ mat3 t=rz(head.w); vec3 o=vec3(-.5,-.1,0.); p=o+t*(p-o); n=t*n; }
      if(moves>.5){ mat3 b=rx(body.x); vec3 o=vec3(0.,-.75,0.); p=o+b*(p-o); p.y+=body.y*(p.y+.75); n=b*n; }
    }
    vec4 cam(inout vec3 p, inout vec3 n){ mat3 v=rx(view.y)*ry(view.x); p=v*p+vec3(view.z,view.w,-${DIST.toFixed(2)}); n=v*n; return vec4(p.xy*${FOCAL.toFixed(2)}*zoom, (-p.z-.8)/13.2*(-p.z)*2.+p.z, -p.z); }`;
  const LIGHT = `vec3 shade(vec3 c, vec3 n, float soft){
      vec3 L=normalize(vec3(-.45,.75,.6)); float k=clamp((dot(n,L)+soft)/(1.+soft),0.,1.);
      vec3 sky=mix(vec3(.30,.29,.25),vec3(.50,.58,.70),n.y*.5+.5);
      return c*(sky*.78+vec3(1.,.93,.82)*k*.86+vec3(.9,.95,1.)*.16*pow(1.-clamp(n.z,0.,1.),2.)); }
    vec3 tone(vec3 c){ c=c/(1.+max(max(c.r,c.g),c.b)*.12)*1.06; return pow(clamp(c,0.,1.),vec3(1./2.2)); }`;
  const FUR_V = `attribute vec3 p,n; attribute vec4 cl,tb; attribute vec3 d,r; uniform float h,puff; varying vec3 vb,vn,vm,vc; varying float vr;
    ${POSE}
    void main(){
      float len=cl.w*puff, m=length(r); vec3 t=normalize(tb.xyz*(1.-min(m,1.)*.55)+r*1.25+vec3(0.,-.25,0.)); t-=n*dot(t,n);
      float lift=1.-.28*clamp(dot(r,tb.xyz),-1.,1.); // 羽なみに沿うと寝て、逆らうと立つ
      vec3 q=p+d+n*len*h*.72*lift+t*len*pow(h,1.6)*1.15;
      vb=p; vn=n; vc=cl.rgb; vr=m; vec3 e=normalize(n+t*.25*h); pose(q,e,tb.w,1.); gl_Position=cam(q,e); vm=e; }`;
  const FUR_F = `precision highp float; varying vec3 vb,vn,vm,vc; varying float vr; uniform sampler2D tex; uniform float h; ${LIGHT}
    void main(){
      vec3 w=pow(abs(normalize(vn)),vec3(9.)); w/=w.x+w.y+w.z; vec3 q=vb*1.75;
      vec3 s=texture2D(tex,q.yz).rgb*w.x+texture2D(tex,q.xz+.37).rgb*w.y+texture2D(tex,q.xy+.71).rgb*w.z;
      vec3 b=texture2D(tex,q.yz*.23).rgb*w.x+texture2D(tex,q.xz*.23).rgb*w.y+texture2D(tex,q.xy*.23).rgb*w.z; // 大きめの毛束
      float a=h<.01?1.:smoothstep(-.02,.13,s.r*(.72+.5*s.g)*(.8+.35*b.r)-h*.86); if(a<.02) discard;
      vec3 n=normalize(vm+(vec3(s.b,s.g,b.g)-.5)*(.28+.25*min(vr,1.)));
      vec3 c=vc*(.92+.14*s.b); c=shade(c,n,.55)*mix(.62,1.05,pow(h,.7)); gl_FragColor=vec4(tone(c),a); }`;
  const SOLID_V = `attribute vec3 p,n,c; attribute vec4 u; varying vec3 vn,vc,vp; varying vec3 vu; ${POSE}
    void main(){ vec3 q=p,e=n; pose(q,e,u.w,u.z<1.5||u.z>2.5&&u.z<3.5||u.z>4.5&&u.z<5.5?1.:0.); gl_Position=cam(q,e); vp=q; vn=e; vc=c; vu=u.xyz; }`;
  const SOLID_F = `precision highp float; varying vec3 vn,vc,vp; varying vec3 vu; uniform sampler2D tex; uniform float lid; uniform vec3 lidc; ${LIGHT}
    void main(){
      vec3 n=normalize(vn), e=normalize(-vp), H=normalize(normalize(vec3(-.45,.75,.6))+e), c=vc; if(dot(n,e)<0.&&vu.z>.5&&vu.z<1.5) n=-n;
      float sp=pow(max(dot(n,H),0.),40.)*.35;
      if(vu.z>2.5&&vu.z<3.5){
        float line=mix(-1.3,.2,lid)-.55*lid*vu.x*vu.x, y=vu.y-line;
        float er=length(vu.xy); vec3 ball=mix(vec3(.012,.009,.008),vec3(.05,.03,.02),smoothstep(.75,.3,er)); ball=mix(ball,vc,step(.001,dot(vc,vec3(1.)))*smoothstep(.5,.56,er)*(1.-.6*smoothstep(.8,1.,er)));
        ball+=vec3(0.)+vec3(.12,.16,.2)*pow(max(n.y,0.),2.)*.5
          +vec3(1.)*smoothstep(.93,.96,dot(n,normalize(vec3(-.3,.5,.8))))+vec3(.35)*smoothstep(.975,.99,dot(n,normalize(vec3(.35,-.3,.85))));
        vec3 skin=shade(lidc,n,.6); c=mix(ball,skin,max(smoothstep(.03,-.03,y),smoothstep(.6,1.,lid)));
        c=mix(c,vec3(.03,.022,.02),(1.-smoothstep(.12,.24,abs(y)))*smoothstep(.04,.3,lid)*(1.-smoothstep(.78,.95,abs(vu.x))));
        gl_FragColor=vec4(tone(c),1.); return;
      }
      if(vu.z>.5&&vu.z<1.5){ float s=texture2D(tex,vec2(vu.x*.12+vu.y*.9,vu.y*.25)).g; c*=.82+.3*s; c*=1.-.35*(1.-smoothstep(.02,.09,abs(vu.x))); sp*=.35; }
      if(vu.z>1.5&&vu.z<2.5){ float s=texture2D(tex,vec2(vu.x*.5,vu.y*1.6)).r,k=texture2D(tex,vec2(vu.x*1.,vu.y*6.)).r; c*=.55+.45*s+.4*k; n=normalize(n+vec3(k-.5,s-.5,0.)*.5); sp=0.; }
      if(vu.z<.5){ float g=min(abs(vu.x-.55),abs(vu.x-.95)); c*=1.-.65*smoothstep(.022,.0,g); }
      if(vu.z>5.5){ float s=texture2D(tex,vu.xy*.9).g,k=texture2D(tex,vu.xy*.23).b; c*=.6+.45*s+.35*k; n=normalize(n+vec3(s-.5,0.,k-.5)*.5); sp=0.; }
      if(vu.z>3.5&&vu.z<4.5){ c*=.85+.25*smoothstep(.2,.5,abs(fract(vu.y*9.)-.5)*2.); }
      gl_FragColor=vec4(tone(shade(c,n,vu.z>.5&&vu.z<1.5?.7:.25)+sp),1.); }`;
  const BG_V = 'attribute vec2 p; varying vec2 v; void main(){ v=p; gl_Position=vec4(p,0.,1.); }';
  const BG_F = `precision highp float; varying vec2 v;
    float ring(vec2 c,float r){ return smoothstep(r*1.15,r*.45,length(v-c)); }
    void main(){ vec3 c=mix(vec3(.60,.72,.62),vec3(.80,.89,.94),smoothstep(-1.,.7,v.y+v.x*.25));
      c=mix(c,vec3(.50,.66,.52),.55*ring(vec2(-.8,-.7),.8)); c=mix(c,vec3(.93,.95,.86),.5*ring(vec2(.65,.75),.6)); c=mix(c,vec3(.55,.70,.58),.35*ring(vec2(.9,-.35),.55));
      c=mix(c,vec3(.97,.97,.9),.28*ring(vec2(-.55,.5),.2)); c=mix(c,vec3(.95,.97,.88),.22*ring(vec2(-.22,.76),.13)); c=mix(c,vec3(.72,.84,.70),.4*ring(vec2(.45,-.75),.24)); gl_FragColor=vec4(c,1.); }`;

  function renderer(cv, M) {
    const gl = cv.getContext('webgl', { antialias: true, alpha: false }); if (!gl) return null;
    const program = (vs, fs) => {
      const pr = gl.createProgram();
      [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, src]) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(pr, s); });
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      const U = {}; return { pr, u: (k) => (k in U ? U[k] : U[k] = gl.getUniformLocation(pr, k)), a: (k) => gl.getAttribLocation(pr, k) };
    };
    const A = program(FUR_V, FUR_F), B = program(SOLID_V, SOLID_F), G = program(BG_V, BG_F);
    const buf = (t, data, use) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, data, use || gl.STATIC_DRAW); return b; };
    const AB = gl.ARRAY_BUFFER, EB = gl.ELEMENT_ARRAY_BUFFER;
    const fur = buf(AB, M.st), dyn = buf(AB, new Float32Array(M.n * 6), gl.DYNAMIC_DRAW), fi = buf(EB, M.tri), sv = buf(AB, M.sv), si = buf(EB, M.si), bg = buf(AB, new Float32Array([-1, -1, 3, -1, -1, 3]));
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, strands()); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const bind = (P, b, list, stride) => { gl.bindBuffer(AB, b); for (const [k, n, o] of list) { const l = P.a(k); if (l < 0) continue; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, stride * 4, o * 4); } };
    const off = () => { for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i); };
    const pose = (P, o) => { gl.uniform4fv(P.u('view'), o.view); gl.uniform4fv(P.u('head'), o.head); gl.uniform3fv(P.u('neck'), M.neck); gl.uniform2fv(P.u('body'), o.body); gl.uniform1f(P.u('zoom'), M.zoom || 1); };
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    return {
      draw(o, d) {
        const s = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (s && cv.width !== s) { cv.width = cv.height = s; } gl.viewport(0, 0, cv.width, cv.height);
        gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
        off(); gl.useProgram(G.pr); bind(G, bg, [['p', 2, 0]], 2); gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.enable(gl.DEPTH_TEST); off(); gl.useProgram(B.pr); pose(B, o); gl.uniform1f(B.u('lid'), o.lid); gl.uniform3fv(B.u('lidc'), M.lid);
        bind(B, sv, [['p', 3, 0], ['n', 3, 3], ['c', 3, 6], ['u', 4, 9]], 13); gl.bindBuffer(EB, si); gl.drawElements(gl.TRIANGLES, M.si.length, gl.UNSIGNED_SHORT, 0);
        gl.enable(gl.BLEND); off(); gl.useProgram(A.pr); pose(A, o); gl.uniform1f(A.u('puff'), o.puff);
        bind(A, fur, [['p', 3, 0], ['n', 3, 3], ['cl', 4, 6], ['tb', 4, 10]], 14);
        gl.bindBuffer(AB, dyn); gl.bufferSubData(AB, 0, d); bind(A, dyn, [['d', 3, 0], ['r', 3, 3]], 6); gl.bindBuffer(EB, fi);
        for (let i = 0; i < LAYERS; i++) { gl.uniform1f(A.u('h'), i / (LAYERS - 1)); gl.drawElements(gl.TRIANGLES, M.tri.length, gl.UNSIGNED_SHORT, 0); }
      },
      free() { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); },
    };
  }

  /* on.bond: 今のなつき度 { n, lv, name, next }。on.pat(): ゲージが満ちて1回なでたと数え、新しいなつき度を返す。
     on.sing(強さ): 鳴いて、鳴き声のカナを返す。on.happy(): ごきげんが満ちた。返した文字を画面に出す */
  function open(id, name, on) {
    const dlg = document.getElementById('pet'); if (!build[id] || dlg.open) return;
    dlg.innerHTML = `<div class="photo"><canvas tabindex="0" role="img" aria-label="${name}。指やマウスでなでる。矢印キーでもなでられる"></canvas><p class="say" aria-live="polite"></p><div class="meter" role="meter" aria-label="ごきげん" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
      <div class="petinfo"><div class="petbar"><h2>${name}</h2><button class="buy">とじる</button></div>
      <p class="bond"><b></b><span class="hearts" aria-hidden="true"></span><span class="next"></span></p>
      <p class="credit">体をなでて、ゲージが満ちると1回。まわりを左右に動かすと、向きが変わります</p></div>`;
    const q = (s) => dlg.querySelector(s), cv = q('canvas'), say = q('.say');
    q('button').onclick = () => dlg.close();
    dlg.showModal(); cv.focus({ preventScroll: true });
    let M, R; try { M = prepare(id); R = renderer(cv, M); } catch (e) { console.error(e); }
    if (!R) { say.textContent = 'この端末では3Dを表示できませんでした'; say.classList.add('on'); return; }

    const dyn = new Float32Array(M.n * 6), vel = new Float32Array(M.n * 3), HOME = M.yaw || -0.86, ZOOM = M.zoom || 1, [vx, vy] = M.view || [0.16, 0.05];
    const view = [HOME, 0.1, vx, vy], look = [0, 0, 0], goal = [0, 0, 0];
    let spin = HOME, mood = 0, lid = 0, calm = 0, touch = 0, blink = 0, nextBlink = 2, nextLook = 1, songAt = 0.3, sayT = 0, roll = 0, tail = 0, flick = 0, puff = 1, prev = null, mode = '', last = null, raf;
    let B = on.bond, rubbed = 0, shy = 0, hop = 0, hold = 0, met = false;
    const speak = (t, sec = 1.6) => { if (hold > 0) return; say.textContent = t; say.classList.add('on'); sayT = sec; };
    const CALM = [0.6, 1, 1.3, 1.7, 2.2], LEAN = [0.6, 1, 1.25, 1.4, 1.5], WORD = ['…', '♪', '♪♪', '♪ ♥', '♥ ♥'];
    function showBond() {
      q('.bond b').textContent = `なでた回数 ${B.n.toLocaleString('ja-JP')}回`; q('.hearts').textContent = '♥'.repeat(B.lv) + '♡'.repeat(4 - B.lv);
      q('.next').textContent = B.name + (B.next ? `（あと${B.next.left.toLocaleString('ja-JP')}回で「${B.next.name}」）` : '');
    }
    showBond();
    function heart() {
      const e = document.createElement('span'); e.className = 'heart'; e.textContent = '♥'; e.setAttribute('aria-hidden', 'true');
      e.style.left = 35 + Math.random() * 35 + '%'; e.style.top = 25 + Math.random() * 25 + '%'; q('.photo').append(e); setTimeout(() => e.remove(), 1300);
    }
    /* なかよしの鳥は、なでているあいだもハートが出る */
    function rub(len) {
      rubbed += Math.min(len, 0.3); if (rubbed < 0.8) return; rubbed -= 0.8;
      if (B.lv >= 2 && Math.random() < 0.12 + 0.1 * B.lv) heart();
    }
    /* ごきげんのゲージが満ちた。これを1回と数える */
    function full() {
      const got = on.happy(); B = on.pat(); showBond(); on.sing(B.up ? 4 : 3); flick = 1 + B.lv * 0.5; if (B.lv > 1) hop = B.lv * 0.7;
      if (!B.up) { speak(got || '♪♪', 2.2); for (let i = 0; i < B.lv; i++) heart(); return; }
      hold = 0; speak(`「${B.name}」になった！\n${got}`, 3); hold = 3; hop = 1.5; for (let i = 0; i < 5; i++) setTimeout(() => dlg.open && q('.photo') && heart(), i * 140);
    }

    /* 画面の位置から、鳥の体に当たる点をさがす */
    function hit(x, y) {
      const back = (v) => { // カメラの回転を戻す
        const c = Math.cos(view[1]), s = Math.sin(view[1]), Y = c * v[1] + s * v[2], Z = -s * v[1] + c * v[2], C = Math.cos(view[0]), S = Math.sin(view[0]);
        return [C * v[0] - S * Z, Y, S * v[0] + C * Z];
      };
      const o = back([-view[2], -view[3], DIST]), dir = back(V.norm([x * 2 - 1, 1 - y * 2, -FOCAL * ZOOM]));
      for (let t = 3, i = 0; i < 70 && t < 7.5; i++) { const p = V.add(o, dir, t), d = M.sdf(p) - (M.touch || 0.07); if (d < 0.004) return p; t += d * 0.9; }
      return null;
    }
    function stroke(p, m) {
      const len = V.len(m); if (len < 1e-4) return; const u = V.norm(m), st = M.st, amt = Math.min(1, len * 9);
      for (let i = 0; i < M.n; i++) {
        const a = i * 14, X = st[a] - p[0], Y = st[a + 1] - p[1], Z = st[a + 2] - p[2], g = Math.exp(-(X * X + Y * Y + Z * Z) / 0.05); if (g < 0.02) continue;
        const N = [st[a + 3], st[a + 4], st[a + 5]], un = V.dot(u, N), soft = Math.min(1, st[a + 9] * 11), k = i * 6 + 3, w = i * 3;
        for (let c = 0; c < 3; c++) { dyn[k + c] += (u[c] - N[c] * un - dyn[k + c]) * g * amt; vel[w + c] += (m[c] * 5 - N[c] * Math.min(len, 0.1) * 5) * g * soft; }
      }
      touch = 0.5; const gain = Math.min(len, 0.2) * 0.048; mood += gain; calm = Math.min(1, calm + gain * 5 * CALM[B.lv]); rub(len);
      if (!met) { met = true; if (!B.lv) { shy = 1.2; speak('びくっ'); } } // はじめのうちは、さわると身をすくめる
      const k = shy > 0 ? -1 : LEAN[B.lv]; // なつくほど、手のほうへ頭をよせる
      goal[0] = clamp(-Math.atan2(p[2], Math.max(0.3, p[0] + 0.5)) * 0.7, -0.45, 0.45) * k; goal[1] = clamp((p[1] - 0.3) * 0.3, -0.2, 0.12); goal[2] = clamp(p[2] * 0.5, -0.28, 0.28) * k; nextLook = 1.5;
      if (mood > songAt) { songAt += 0.3; speak(`${on.sing(B.lv > 2 || songAt > 1 ? 2 : 1)}${WORD[B.lv]}`); flick = 1; if (B.lv > 2) heart(); }
      if (mood >= 1) { mood = 0; songAt = 0.3; full(); }
    }
    const pos = (e) => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
    const area = q('.photo');
    area.onpointerdown = (e) => { const p = pos(e), h = hit(...p); mode = h ? 'pet' : 'turn'; prev = h || p; area.setPointerCapture(e.pointerId); };
    area.onpointermove = (e) => {
      const p = pos(e);
      if (B.lv > 3 && mode !== 'pet') { goal[0] = clamp((0.5 - p[0]) * -0.9, -0.45, 0.45); goal[1] = clamp((0.4 - p[1]) * 0.4, -0.2, 0.15); nextLook = 1.2; } // しんゆうは、手の動きを目で追う
      if (!mode) return;
      if (mode === 'turn') { spin += (p[0] - prev[0]) * 3.2; prev = p; return; }
      const h = hit(...p); if (h && prev) { const m = V.sub(h, prev); if (V.len(m) < 0.5) stroke(h, m); } prev = h;
    };
    area.onpointerup = area.onpointercancel = () => { mode = ''; prev = null; };
    area.oncontextmenu = (e) => e.preventDefault();
    cv.onkeydown = (e) => {
      const s = { ArrowLeft: [-0.12, 0, 0], ArrowRight: [0.12, 0, 0], ArrowUp: [0, 0.12, 0], ArrowDown: [0, -0.12, 0] }[e.key]; if (!s) return;
      e.preventDefault(); stroke(hit(0.55, 0.55) || [0.3, 0, 0.4], s);
    };

    function frame(now) {
      // 最初のコマは経過0とする。組み立てに時間がかかると now が過去の時刻になり、差がマイナスになるため
      const dt = last === null ? 0 : clamp((now - last) / 1000, 0, 0.033), t = now / 1000, ease = (k) => 1 - Math.exp(-dt * k); last = now;
      shy = Math.max(0, shy - dt); hop = Math.max(0, hop - dt); hold = Math.max(0, hold - dt);
      touch = Math.max(0, touch - dt); if (!touch) { calm = Math.max(0, calm - dt * 0.3); mood = Math.max(0, mood - dt * 0.02); songAt = Math.max(0.3, Math.min(songAt, Math.floor(mood / 0.3 + 1) * 0.3)); }
      if ((nextLook -= dt) < 0) { nextLook = 1 + Math.random() * 2.5; goal[0] = (Math.random() - 0.5) * 0.9; goal[1] = (Math.random() - 0.5) * 0.2; goal[2] = (Math.random() - 0.5) * 0.4; }
      for (let i = 0; i < 3; i++) look[i] += (goal[i] - look[i]) * ease(touch ? 4 : 9);
      if ((nextBlink -= dt) < 0) { blink = 0.14; nextBlink = 2 + Math.random() * 4; } blink = Math.max(0, blink - dt);
      lid += (Math.max(shy > 0 ? 0 : ss(0.35, 0.8, calm), blink > 0 ? 1 : 0) - lid) * ease(blink > 0 ? 38 : 9);
      view[0] += (spin - view[0]) * ease(12); puff += ((shy > 0 ? 0.72 : 1 + 0.28 * calm) - puff) * ease(shy > 0 ? 12 : 3); flick = Math.max(0, flick - dt * 1.4);
      roll += (Math.sin(t * 9) * 0.05 * Math.min(1, flick) - roll) * ease(14); tail += (Math.sin(t * 22) * 0.1 * Math.min(1, flick) + Math.sin(t * 1.3) * 0.02 - tail) * ease(18);
      const damp = Math.exp(-dt * 10), fade = Math.exp(-dt * 0.8);
      for (let i = 0; i < M.n * 3; i++) {
        const k = Math.floor(i / 3) * 6 + i % 3; vel[i] = (vel[i] - dyn[k] * 130 * dt) * damp;
        dyn[k] = clamp(dyn[k] + vel[i] * dt, -0.07, 0.07); dyn[k + 3] *= fade;
      }
      R.draw({ view, head: [look[0], look[1], look[2], tail], body: [roll, Math.sin(t * 3) * 0.008 + Math.abs(Math.sin(t * 9)) * 0.05 * Math.min(1, hop * 2)], lid, puff }, dyn);
      if (sayT && (sayT = Math.max(0, sayT - dt)) === 0) say.classList.remove('on');
      q('.meter i').style.width = mood * 100 + '%'; q('.meter').setAttribute('aria-valuenow', Math.round(mood * 100));
      raf = requestAnimationFrame(frame);
    }
    if (B.lv > 2) { const s = on.sing(B.lv - 1); speak(B.lv > 3 ? `まってたよ！ ♥\n${s}` : `${s}♪ ♥`, 2); flick = 1.5; hop = 0.9; heart(); heart(); } // なついた鳥は、会うとよろこぶ
    raf = requestAnimationFrame(frame);
    dlg.addEventListener('close', () => { cancelAnimationFrame(raf); R.free(); dlg.innerHTML = ''; }, { once: true });
  }

  window.Pet = { open, has: (id) => !!build[id] };
})();
