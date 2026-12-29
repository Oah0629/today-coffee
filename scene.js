// 3D 吧台：杯子、液體分層、固體料、拉花表面、鏡頭
const T3 = THREE, stage = document.getElementById('stage');
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// r128 不會自動把網頁色碼轉成線性色，這裡補上
const setStyle0 = T3.Color.prototype.setStyle; T3.Color.prototype.setStyle = function (c) { return setStyle0.call(this, c).convertSRGBToLinear() };
const V = (() => {
  const H = 2.6, RB = .74, RT = 1.06, rad = y => RB + (RT - RB) * Math.pow(clamp(y / H), .55);
  const renderer = new T3.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true });
  renderer.outputEncoding = T3.sRGBEncoding; renderer.toneMapping = T3.ACESFilmicToneMapping; renderer.toneMappingExposure = .72;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
  const scene = new T3.Scene(), cam = new T3.PerspectiveCamera(30, 1, .1, 60);
  scene.background = new T3.Color('#8fcadb');
  const mat = (color, o = {}) => new T3.MeshStandardMaterial({ color, roughness: .5, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0, p = scene) => { const o = new T3.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o };
  const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c };
  const tex = c => { const t = new T3.CanvasTexture(c); t.encoding = T3.sRGBEncoding; t.anisotropy = 4; return t };

  // 環境反射
  { const s = new T3.Scene(); s.background = new T3.Color('#6f97a3');
    const box = (c, i, x, y, z, w, h, d) => { const m = new T3.Mesh(new T3.BoxGeometry(w, h, d), new T3.MeshBasicMaterial({ color: new T3.Color(c).multiplyScalar(i) })); m.position.set(x, y, z); s.add(m) };
    box('#fff', 7, -5, 4, 2, .2, 5, 3); box('#fff3d8', 5, 5, 5, 1, .2, 3, 4); box('#fff', 4, 0, 7, 0, 6, .2, 4); box('#c9a98a', 1, 0, -5, 0, 20, .2, 20);
    const p = new T3.PMREMGenerator(renderer); scene.environment = p.fromScene(s, .03).texture; }
  scene.add(new T3.HemisphereLight('#eaf8ff', '#c99d7c', .3));
  const sun = new T3.DirectionalLight('#fff1d6', 1.6); sun.position.set(-4.5, 8, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0006;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -5 }); scene.add(sun);

  // 磁磚牆與磨石子檯面
  { const t = tex(cv(1024, 1024, (x, w) => { x.fillStyle = '#eef6f2'; x.fillRect(0, 0, w, w); const pal = ['#7fc0d3', '#8ccbdc', '#74b8cc', '#93d0dd', '#6cb0c6', '#a5d8e0']; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const a = i * 128 + 5 + rnd(3), b = j * 128 + 5 + rnd(3), s = 114 + rnd(5), k = () => rnd(12, 24); x.fillStyle = pal[(i * 5 + j * 3 + (i * j) % 4) % 6]; const c = [k(), k(), k(), k()]; x.beginPath(); x.moveTo(a + c[0], b); x.quadraticCurveTo(a + s / 2, b + rnd(-3, 3), a + s - c[1], b); x.quadraticCurveTo(a + s, b, a + s, b + c[1]); x.quadraticCurveTo(a + s + rnd(-3, 3), b + s / 2, a + s, b + s - c[2]); x.quadraticCurveTo(a + s, b + s, a + s - c[2], b + s); x.quadraticCurveTo(a + s / 2, b + s + rnd(-3, 3), a + c[3], b + s); x.quadraticCurveTo(a, b + s, a, b + s - c[3]); x.quadraticCurveTo(a + rnd(-3, 3), b + s / 2, a, b + c[0]); x.quadraticCurveTo(a, b, a + c[0], b); x.fill(); x.strokeStyle = '#ffffff70'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(a + 18, b + 42 + rnd(14)); x.quadraticCurveTo(a + 18, b + 17, a + 42 + rnd(20), b + 16); x.stroke() } })); t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(9.25, 1.75);
    mesh(new T3.PlaneGeometry(74, 14), mat('#fff', { map: t, roughness: .28 }), 0, 5, -5).castShadow = false;
    const z = tex(cv(1024, 1024, (x, w) => { x.fillStyle = '#f7ead9'; x.fillRect(0, 0, w, w); const c = ['#d3273b', '#1f6f8b', '#e9b949', '#a07b62', '#fff', '#5f4a42']; for (let i = 0; i < 1500; i++) { x.fillStyle = c[i % 6]; x.globalAlpha = .75; x.beginPath(); const a = rnd(w), b = rnd(w), r = rnd(2, 11); for (let k = 0; k < 5; k++) x.lineTo(a + Math.cos(k * 1.26) * r * rnd(.5, 1), b + Math.sin(k * 1.26) * r * rnd(.5, 1)); x.fill() } })); z.wrapS = z.wrapT = T3.RepeatWrapping; z.repeat.set(8.54, 2.6);
    mesh(new T3.BoxGeometry(74, .6, 22), mat('#fff', { map: z, roughness: .3 }), 0, -.3, 5); }
  const rb = (w, h, d, r) => { const s = new T3.Shape(), a = w / 2 - r, b = h / 2 - r; s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2); const e = Math.min(r * .5, d * .3); const g = new T3.ExtrudeGeometry(s, { depth: d - e * 2, bevelSize: e, bevelThickness: e, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, -d / 2 + e); return g };
  const cyl = (a, b, h, n = 32) => new T3.CylinderGeometry(a, b, h, n), lathe = (p, n = 48) => new T3.LatheGeometry(p.map(q => new T3.Vector2(q[0], q[1])), n);
  const chrome = mat('#e8eef0', { metalness: 1, roughness: .16 }), red = mat('#cf2338', { roughness: .22 }), dark = mat('#2b1713', { roughness: .4 });
  // 紅色義式咖啡機
  { const m = new T3.Group(); m.position.set(-.3, 0, -3); scene.add(m);
    mesh(rb(5.2, 1.5, 1.7, .4), red, 0, 2.9, 0, m); mesh(rb(5.2, .5, 2.1, .2), red, 0, .3, .1, m); mesh(rb(4.9, 2, .7, .15), chrome, 0, 1.5, -.5, m); mesh(rb(4.7, .1, 1.6, .04), chrome, 0, .6, .25, m); mesh(rb(4.3, .1, 1.2, .04), chrome, 0, 3.72, 0, m);
    for (const x of [-1.35, 1.35]) { mesh(cyl(.38, .34, .5), chrome, x, 2.05, .35, m); const h = mesh(cyl(.1, .13, 1), dark, x, 1.85, 1.15, m); h.rotation.x = Math.PI / 2; mesh(cyl(.07, .09, .25), chrome, x, 1.65, .35, m) }
    mesh(cyl(.32, .32, .1), mat('#fffdf5'), 0, 2.95, 1.06, m).rotation.x = Math.PI / 2; mesh(new T3.BoxGeometry(.03, .24, .03), red, .05, 3, 1.13, m).rotation.z = -.6;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2 - (i % 2); j++) mesh(lathe([[0, 0], [.22, 0], [.36, .38], [.33, .38], [.2, .05]], 28), mat(['#fffdf5', '#ffe48f', '#fffdf5', '#8fcadb'][i], { roughness: .2, side: T3.DoubleSide }), -1.5 + i, 3.78 + j * .16, .05, m); }
  // 糖罐、豆罐、小盆栽
  { const j = new T3.Group(); j.position.set(3.5, 0, -1.6); scene.add(j); mesh(cyl(.5, .5, 1.25), new T3.MeshPhysicalMaterial({ color: '#dff', transparent: true, opacity: .25, roughness: .05 }), 0, .65, 0, j).castShadow = false; mesh(cyl(.45, .45, .85), mat('#4a2314', { roughness: .8 }), 0, .47, 0, j); mesh(cyl(.52, .52, .2), red, 0, 1.36, 0, j); const bg = new T3.SphereGeometry(.085, 10, 8); bg.scale(1, .7, .7); for (let i = 0; i < 70; i++) { const a = rnd(6.3), r = Math.sqrt(rnd()) * .42; mesh(bg, dark, Math.cos(a) * r, .9 + rnd(.06), Math.sin(a) * r, j).rotation.set(rnd(3), rnd(3), 0) }
    const p = new T3.Group(); p.position.set(-4.1, 0, -1.5); scene.add(p); mesh(cyl(.5, .38, .75), mat('#ffe48f', { roughness: .35 }), 0, .38, 0, p); const lg = new T3.SphereGeometry(.34, 14, 8); lg.scale(.55, .1, 1); lg.translate(0, 0, .34); for (let i = 0; i < 22; i++) { const l = mesh(lg, mat(i % 2 ? '#4c9a52' : '#2f7d47', { roughness: .45 }), 0, .75 + i * .035, 0, p); l.rotation.set(-1.15 + i * .045, i * 2.4, 0, 'YXZ') } }

  // 杯子
  const cup = new T3.Group(); scene.add(cup);
  const saucer = mesh(lathe([[0, 0], [.8, 0], [1.5, .16], [1.52, .2], [.85, .07], [0, .07]], 64), mat('#1f6f8b', { roughness: .18 }), 0, 0, 0);
  const MATS = {
    glass: new T3.MeshPhysicalMaterial({ color: '#eefcff', transparent: true, opacity: .08, roughness: .03, envMapIntensity: 2, clearcoat: 1, depthWrite: false, side: T3.DoubleSide }),
    white: new T3.MeshPhysicalMaterial({ color: '#fffaf0', roughness: .2, clearcoat: 1, side: T3.DoubleSide }),
    blue: new T3.MeshPhysicalMaterial({ color: '#1f6f8b', roughness: .25, clearcoat: 1, side: T3.DoubleSide }),
    pink: new T3.MeshPhysicalMaterial({ color: '#f29aa6', roughness: .25, clearcoat: 1, side: T3.DoubleSide }) };
  const wall = [...Array(15)].map((_, i) => H * (i + 1) / 15); const glass = mesh(lathe([[0, 0], [RB * .82, 0], [RB * .97, .03], ...wall.map(y => [rad(y), y]), [RT - .035, H + .03], ...wall.slice().reverse().map(y => [rad(y) - .055, Math.max(y, .12)]), [RB - .06, .1], [0, .09]], 72), MATS.glass, 0, .07, 0, cup); glass.renderOrder = 5;
  const handle = mesh(new T3.TorusGeometry(.5, .1, 14, 32, Math.PI * 1.1), MATS.glass, .98, 1.4, 0, cup); handle.rotation.z = -Math.PI * .55; handle.scale.set(1.1, .95, 1); handle.renderOrder = 5;
  const lid = mesh(lathe([[RT + .05, -.12], [RT + .05, .08], [.78, .5], [.5, .6], [.48, .95], [.4, 1.05], [0, 1.06]], 48), chrome, 0, H + .1, 0, cup); lid.visible = false;

  // 液體
  const sideC = cv(8, 256, () => { }), sideT = tex(sideC), topC = cv(512, 512, () => { }), topT = tex(topC);
  const lm = new T3.MeshStandardMaterial({ map: sideT, side: T3.DoubleSide, roughness: .4, envMapIntensity: .3, emissive: '#fff', emissiveMap: sideT, emissiveIntensity: .2 }), tm = new T3.MeshStandardMaterial({ map: topT, roughness: .45, envMapIntensity: .25, emissive: '#fff', emissiveMap: topT, emissiveIntensity: .1 });
  const body = mesh(new T3.BufferGeometry(), lm, 0, .07, 0, cup), top = mesh(new T3.CircleGeometry(1, 64).rotateX(-Math.PI / 2), tm, 0, 0, 0, cup); body.castShadow = false; top.castShadow = false;
  const whip = new T3.Group(); cup.add(whip); { const wm = mat('#fffcf3', { roughness: .55, emissive: '#fff4dd', emissiveIntensity: .12 }); for (let i = 0; i < 5; i++) { const r = .62 - i * .13; const o = mesh(new T3.TorusGeometry(Math.max(r, .06), .25 - i * .025, 14, 36), wm, 0, .12 + i * .25, 0, whip); o.rotation.x = Math.PI / 2; o.rotation.y = .1 } mesh(new T3.SphereGeometry(.45, 20, 14), wm, 0, .15, 0, whip); mesh(new T3.ConeGeometry(.14, .4, 16), wm, 0, 1.4, 0, whip) }
  const FILL = H - .32, yOf = f => .13 + clamp(f, 0, 1.02) * FILL;
  const ch = (c, i) => parseInt(c.length < 7 ? c[i + 1] + c[i + 1] : c.substr(i * 2 + 1, 2), 16), hex = (a, b, k) => '#' + [0, 1, 2].map(i => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * k).toString(16).padStart(2, '0')).join('');
  let level = 0, whipH = 0;
  // layers: [{c, v}] 由下到上
  function liquid(layers, frac, whipAmt) {
    level = yOf(frac); body.visible = top.visible = frac > .004; whipH = clamp(whipAmt / 18, 0, 1.4); whip.visible = whipAmt > .5; { const w = Math.min(.55 + whipH * .4, (rad(level) - .1) / .87); whip.scale.set(w, .35 + whipH * .65, w) } whip.position.y = level + .02;
    top.position.y = level + .07; const r = rad(level) - .13; top.scale.set(r, 1, r); if (!body.visible) return;
    const pts = []; for (let i = 0; i <= 10; i++) { const y = .13 + (level - .13) * i / 10; pts.push([rad(y) - .13, y]) } body.geometry.dispose(); body.geometry = lathe([[0, .13], ...pts], 72);
    { const uv = body.geometry.attributes.uv, p = body.geometry.attributes.position; for (let i = 0; i < uv.count; i++) uv.setY(i, clamp((p.getY(i) - .13) / Math.max(level - .13, .01), .003, .997)) }
    const x = sideC.getContext('2d'), tot = layers.reduce((a, l) => a + l.v, 0) || 1, g = x.createLinearGradient(0, 256, 0, 0); let s = 0; const soft = .035;
    layers.forEach((l, i) => { const e = s + l.v / tot, k = Math.min(soft, l.v / tot * .4); g.addColorStop(clamp(i ? s + k : 0), l.c); g.addColorStop(clamp(i < layers.length - 1 ? e - k : 1), l.c); s = e }); x.fillStyle = g; x.fillRect(0, 0, 8, 256); sideT.needsUpdate = true;
  }
  // 表面：底色 + 拉花多邊形
  function surface(base, polys) {
    const x = topC.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, 512, 512); const g = x.createRadialGradient(256, 256, 170, 256, 256, 256); g.addColorStop(0, '#0000'); g.addColorStop(1, '#2d100840'); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    if (polys) for (const p of polys) { x.fillStyle = p.w ? '#fff8ea' : base; x.beginPath(); for (let i = 0; i < p.p.length; i += 2) x.lineTo(p.p[i] * 256 + 256, p.p[i + 1] * 256 + 256); x.fill() } topT.needsUpdate = true;
  }

  // 固體料
  const pieces = []; const count = k => pieces.filter(p => p.slot === k).length;
  const G = { ice: rb(.46, .46, .46, .1), boba: new T3.SphereGeometry(.105, 14, 10), jelly: rb(.3, .26, .3, .05), scoop: new T3.SphereGeometry(.45, 48, 32), marsh: cyl(.14, .14, .2, 16), crumb: new T3.DodecahedronGeometry(.075), dust: new T3.SphereGeometry(.018, 5, 4), leaf: (() => { const g = new T3.SphereGeometry(.24, 14, 8); g.scale(.6, .1, 1); return g })(), slice: cyl(.4, .4, .07, 32), bean: (() => { const g = new T3.SphereGeometry(.1, 12, 8); g.scale(1, .55, .7); return g })() };
  { const p = G.scoop.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + Math.sin(p.getX(i) * 17 + p.getY(i) * 6) * Math.cos(p.getY(i) * 21) * .022; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k) } G.scoop.computeVertexNormals() }
  const sm = (c, o) => mat(c, { side: T3.DoubleSide, envMapIntensity: .3, ...o }), pm = {}, pmat = (id, c, k) => pm[id] || (pm[id] = k == 'ice' ? new T3.MeshPhysicalMaterial({ color: '#f2fcff', transparent: true, opacity: .62, roughness: .08, envMapIntensity: 1.8, clearcoat: 1 }) : k == 'slice' ? [sm(c), sm('#fff', { emissive: c, emissiveIntensity: .16, map: tex(cv(128, 128, x => { x.fillStyle = c; x.fillRect(0, 0, 128, 128); x.fillStyle = '#fff6d8'; x.beginPath(); x.arc(64, 64, 57, 0, 7); x.fill(); x.fillStyle = c; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(64 + Math.cos(i * .785 + .39) * 7, 64 + Math.sin(i * .785 + .39) * 7); x.arc(64, 64, 52, i * .785 + .07, i * .785 + .71); x.fill() } })) }), sm(c)] : mat(c, { roughness: k == 'boba' || k == 'jelly' ? .12 : .6 }));
  // 有自己造型的食材（沒列在這裡的用上面的基本形）
  const grp = f => { const g = new T3.Group(); f(g); return g }, M = {}, mm = (c, o) => M[c] || (M[c] = mat(c, o));
  const leafGeo = (w, l, teeth) => { const g = new T3.PlaneGeometry(1, 1, 8, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) * 2, t = p.getY(i) + .5, k = Math.pow(Math.sin(Math.PI * Math.min(t * .93 + .05, 1)), .8) * (1 + teeth * Math.sin(t * 44)); p.setXYZ(i, u * w * k, Math.abs(u) * w * .45 + Math.sin(t * 2.6) * l * .28, t * l) } g.computeVertexNormals(); return g };
  const GX = { mint: leafGeo(.15, .4, .09), cil: leafGeo(.12, .24, .22), flan: lathe([[0, 0], [.2, 0], [.23, .03], [.19, .22], [.17, .25], [0, .25]], 28), flanTop: lathe([[0, .275], [.14, .275], [.178, .25], [.196, .2], [.19, .19], [0, .2]], 28), puff: lathe([[0, -.13], [.09, -.13], [.16, -.09], [.175, 0], [.16, .09], [.09, .13], [0, .13]], 24), disc: cyl(.15, .15, .035, 24), cream: cyl(.135, .135, .04, 24), ring: new T3.TorusGeometry(.085, .032, 10, 20), seed: new T3.SphereGeometry(.016, 6, 5), half: new T3.CylinderGeometry(.42, .42, .08, 28, 1, false, 0, Math.PI), crease: new T3.TorusGeometry(.078, .012, 6, 18, Math.PI), salt: new T3.BoxGeometry(.034, .034, .034), nib: new T3.DodecahedronGeometry(.034), drip: new T3.SphereGeometry(.13, 14, 10) };
  let nth = 0; const DS = { side: T3.DoubleSide, roughness: .5 };
  const MK = {
    pudding: () => grp(g => { mesh(GX.flan, mm('#ffd24d', { roughness: .25 }), 0, -.12, 0, g); mesh(GX.flanTop, mm('#9a4815', { roughness: .12 }), 0, -.12, 0, g) }),
    marsh: () => mesh(GX.puff, mm(nth++ % 2 ? '#ffc2d0' : '#fffaf4', { roughness: .85 }), 0, 0, 0, cup),
    cookie: () => nth++ % 3 ? mesh(G.crumb, mm('#35231f', { roughness: .85 }), 0, 0, 0, cup) : grp(g => { mesh(GX.disc, mm('#35231f'), 0, .037, 0, g); mesh(GX.cream, mm('#fff3dc'), 0, 0, 0, g); mesh(GX.disc, mm('#35231f'), 0, -.037, 0, g) }),
    chili: () => grp(g => { mesh(GX.ring, mm('#e02a26', { roughness: .2 }), 0, 0, 0, g); mesh(GX.seed, mm('#ffe9a8'), .03, .02, 0, g); mesh(GX.seed, mm('#ffe9a8'), -.03, -.02, 0, g) }),
    mint: () => grp(g => { for (let i = 0; i < 5; i++) { const l = mesh(GX.mint, mm(i % 2 ? '#2f9a4c' : '#1f7f3c', DS), 0, i * .02, 0, g); l.rotation.set(i > 3 ? -.9 : -.15 - i * .08, i * 1.75, 0, 'YXZ') } }),
    cilan: () => grp(g => { const st = mesh(cyl(.013, .017, .5, 6), mm('#5da23a'), 0, 0, -.2, g); st.rotation.x = 1.35; for (let i = 0; i < 5; i++) { const l = mesh(GX.cil, mm(i % 2 ? '#86c43c' : '#69b02c', DS), 0, .05, 0, g); l.rotation.set(-.25, (i - 2) * .62, 0, 'YXZ') } }),
    oslice: () => mesh(GX.half, pmat('oslice', '#ff9420', 'slice'), 0, 0, 0, cup),
    bean: () => grp(g => { mesh(G.bean, mm('#5c2c17', { roughness: .3 }), 0, 0, 0, g); const c = mesh(GX.crease, mm('#220d06'), 0, -.008, 0, g); c.scale.set(1.2, .78, 1) }),
    salt: () => mesh(GX.salt, mm('#ffffff', { roughness: .15 }), 0, 0, 0, cup), peanut: () => mesh(GX.nib, mm('#dda658', { roughness: .8 }), 0, 0, 0, cup),
    gelato: () => grp(g => { const m = mm('#ffedbf', { roughness: .7 }); mesh(G.scoop, m, 0, 0, 0, g); for (let i = 0; i < 11; i++) { const a = i * .571, o = mesh(GX.drip, m, Math.cos(a) * .39, -.23 - (i % 3) * .03, Math.sin(a) * .39, g); o.scale.set(1.15, .75 + (i % 3) * .2, 1) } }) };
  const SLOT = { ice: 'ice', boba: 'sink', jelly: 'sink', scoop: 'top', marsh: 'top', leaf: 'top', slice: 'top', crumb: 'bits', dust: 'bits', bean: 'bits' };
  // 每塊料轉好角度後取 26 個方向的最外點，用來確保整塊都待在杯壁內、杯底上
  const DIRS = []; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) DIRS.push([x, y, z]);
  function hull(m) {
    const best = DIRS.map(() => [-1e9, 0, 0, 0]), v = new T3.Vector3(), mx = new T3.Matrix4(); m.updateMatrix();
    const scan = (o, w) => { const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(w); DIRS.forEach((d, j) => { const s = v.x * d[0] + v.y * d[1] + v.z * d[2]; if (s > best[j][0]) best[j] = [s, v.x, v.y, v.z] }) } };
    if (m.geometry) scan(m, m.matrix); m.children.forEach(o => { o.updateMatrix(); scan(o, mx.multiplyMatrices(m.matrix, o.matrix)) }); return best.map(b => b.slice(1));
  }
  const fit = (p, x, y, z) => { for (let n = 0; n < 4; n++) for (const q of p.hull) { const a = x + q[0], b = z + q[2], d = Math.hypot(a, b), o = d - rad(y + q[1]) + .02; if (o > 0) { x -= a / d * o; z -= b / d * o } } return [x, z] };
  function drop(ing, fast) {
    const k = ing.kind, slot = SLOT[k], i = count(slot), same = pieces.filter(p => p.k == k).length, m = MK[ing.id] ? MK[ing.id]() : mesh(G[k], pmat(ing.id, ing.color, k), 0, 0, 0, cup), p = { m, id: ing.id, k, slot, i, same, under: 0, v: 0, ph: rnd(6), rest: false };
    if (k == 'dust' || k == 'ice') m.castShadow = false; if (k == 'ice') m.renderOrder = 2;
    cup.add(m); const a = i * 2.4 + rnd(-.15, .15) + (k == 'jelly' ? 1.1 : 0); p.a = a;
    p.r = slot == 'ice' ? .5 : slot == 'sink' ? (k == 'boba' ? [.92, .92, .92, .5, .92, .92, .2][i % 7] : 1) : k == 'scoop' ? (i ? .36 : 0) : k == 'slice' ? .55 : slot == 'top' ? rnd(.2, .55) : Math.sqrt(rnd()) * .72;
    m.rotation.set(k == 'slice' ? 1.35 : k == 'leaf' ? rnd(-.5, .1) : rnd(3), k == 'slice' ? 0 : rnd(6), k == 'slice' ? rnd(-.35, .35) : k == 'leaf' ? 0 : rnd(3));
    if (ing.id == 'pudding' || k == 'scoop') m.rotation.set(rnd(-.18, .18), rnd(6), rnd(-.18, .18)); if (k == 'leaf') m.rotation.order = 'YXZ'; if (k == 'slice') p.a = .7 + same * 1.25; m.position.set(0, 0, 0); if (k != 'dust') { p.hull = hull(m); p.lo = Math.min(...p.hull.map(q => q[1])); p.hi = Math.max(...p.hull.map(q => q[1])) }
    if (slot == 'sink') p.under = k == 'boba' ? Math.floor(same / 9) * .17 + (i - same) * .075 : Math.floor(same / 4) * .3 + (i - same) * .019;
    m.position.set(0, fast ? 0 : 5, 0); p.y = fast ? null : 5; pieces.push(p); return p;
  }
  // 沉底料依實際堆疊高度往上長；快滿時整體壓密，不會冒出杯口
  const pile = () => pieces.reduce((a, p) => p.slot == 'sink' ? Math.max(a, p.under) : a, -.1);
  const rest = (p, sink) => {
    const n = p.i; if (p.slot == 'sink') return (p.k == 'boba' ? .24 : .32) + p.under * Math.min(1, 1.9 / Math.max(sink, .01));
    if (p.slot == 'ice') return Math.max(.42 + Math.max(0, Math.min(sink, 1.9) + .1) + Math.floor(n / 3) * .46, level + .04 - Math.floor((count('ice') - 1 - n) / 3) * .42);
    const wh = whip.visible ? 1.5 * whip.scale.y * clamp(1 - p.r * 1.15, .1, 1) : 0; return level + .09 + wh + (p.k == 'scoop' ? .26 : p.k == 'dust' ? .015 : p.k == 'slice' ? .1 : .05) };
  const target = (p, sink) => { let y = rest(p, sink); if (!p.hull) return y; if (p.slot == 'ice' || p.slot == 'sink') y = Math.min(y, H - .04 - p.hi); return Math.max(y, .1 - p.lo) };
  const removePiece = id => { const i = pieces.map(p => p.id).lastIndexOf(id); if (i < 0) return 0; cup.remove(pieces[i].m); pieces.splice(i, 1); return 1 };
  const clearPieces = () => { pieces.forEach(p => cup.remove(p.m)); pieces.length = 0 };

  // 水柱、蒸氣、噴濺
  const stream = [0, 1].map(() => { const s = mesh(new T3.CylinderGeometry(1.25, .72, 1, 12, 18), new T3.MeshPhysicalMaterial({ roughness: .1, clearcoat: 1 })); s.visible = false; return s });
  const spoon = new T3.Group(); scene.add(spoon); mesh(cyl(.035, .035, 3.4, 10), chrome, 0, 1.9, 0, spoon); { const s = mesh(new T3.SphereGeometry(.2, 16, 10), chrome, 0, .18, 0, spoon); s.scale.set(.8, 1.2, .3) } spoon.visible = false;
  const wand = mesh(cyl(.05, .035, 3.6, 12), chrome, .3, 0, 0); wand.rotation.z = -.22; wand.visible = false;
  const puffT = new T3.CanvasTexture(cv(64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#ffffffc0'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64) }));
  const parts = []; const spg = new T3.SphereGeometry(.05, 8, 6);
  function puff() { if (parts.length > 90) return; const s = new T3.Sprite(new T3.SpriteMaterial({ map: puffT, transparent: true, opacity: .4, depthWrite: false })); s.position.set(rnd(-.4, .4), level + .3 + cup.position.y, rnd(-.3, .3)); s.scale.setScalar(.4); scene.add(s); parts.push({ o: s, vx: rnd(-.12, .12), vy: rnd(.5, .9), vz: 0, l: 1.6, puff: 1 }) }
  function splash(c, n = 10, up = 3) { const m = new T3.MeshStandardMaterial({ color: c, roughness: .2 }); for (let i = 0; i < n && parts.length < 160; i++) { const o = mesh(spg, m, rnd(-.8, .8), Math.max(level, H * .9) + cup.position.y, rnd(-.6, .6)); const a = rnd(6.3); parts.push({ o, vx: Math.cos(a) * rnd(1.8), vy: rnd(up * .5, up), vz: Math.sin(a) * rnd(1.8), l: 1.4 }) } }

  // 萃取結果：完美噴金光、燒焦冒黑煙
  function gold(k = 1) { const m = new T3.MeshStandardMaterial({ color: '#ffcf4a', emissive: '#ffb01f', emissiveIntensity: 1.1, roughness: .3 }); for (let i = 0; i < (calm ? 14 : 46 * k); i++) { const o = mesh(spg, m, rnd(-.5, .5), level + .3, rnd(-.4, .4)), a = rnd(6.3), s = rnd(1, 3.2); o.castShadow = false; o.scale.setScalar(rnd(.6, 1.7)); parts.push({ o, vx: Math.cos(a) * s, vy: rnd(3, 6.5), vz: Math.sin(a) * s * .6, l: rnd(.8, 1.4) }) } }
  function smoke() { for (let i = 0; i < (calm ? 6 : 20); i++) { const s = new T3.Sprite(new T3.SpriteMaterial({ map: puffT, color: '#2a1a16', transparent: true, opacity: .5, depthWrite: false })); s.position.set(rnd(-.6, .6), level + rnd(.1, .7), rnd(-.3, .5)); s.scale.setScalar(rnd(.5, 1)); scene.add(s); parts.push({ o: s, vx: rnd(-.35, .35), vy: rnd(.7, 1.7), vz: 0, l: rnd(1, 1.7), puff: 1, k: .62 }) } }
  const shake = k => { st.shake = k };

  // 鏡頭與動作
  const st = { mode: 'home', pour: null, stir: 0, steam: false, zoom: 0, shake: 0, air: null, spin: 0, orbit: .35, pitch: 0, T: 20 }, look = new T3.Vector3(0, 1.4, 0), pos = new T3.Vector3(0, 3, 12), tl = new T3.Vector3(), tp = new T3.Vector3();
  let W = 1, Hh = 1; const size = () => { W = stage.clientWidth || 1; Hh = stage.clientHeight || 1; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix() }; const ro = new ResizeObserver(size); ro.observe(stage); size();
  function camera(k, tray) {
    const nar = W / Hh, wide = W > 640; let shX = 0, shY = 0;
    if (st.mode == 'art') { tl.set(0, level, 0); tp.set(0, level + (nar < .8 ? 6.6 / Math.max(nar, .4) * .8 : 6.4), 1.1); shY = tray / 2 - 20 }
    else { const o = st.mode == 'result' ? st.orbit : 0, d = st.mode == 'play' ? Math.max(9.4 * Hh / Math.max(Hh - tray - 90, 200), 6 / nar) * (1 - (calm ? 0 : st.zoom) * .17) : st.mode == 'result' ? (W >= 1000 ? 10.5 : 19) : wide ? 10.5 : 20; const p = st.mode == 'result' ? .34 + st.pitch : .24; tl.set(0, st.mode == 'home' ? 1.5 : 1.45, 0); tp.set(Math.sin(o) * Math.cos(p) * d, 1.45 + Math.sin(p) * d, Math.cos(o) * Math.cos(p) * d); shY = st.mode == 'play' ? tray / 2 - 45 : st.mode == 'result' ? (W >= 1000 ? 0 : Hh * .27) : wide ? 0 : Hh * .265; shX = st.mode == 'home' && wide ? -W * .22 : st.mode == 'result' && W >= 1000 ? W * .17 : 0 }
    pos.lerp(tp, k); look.lerp(tl, k); cam.position.copy(pos); cam.lookAt(look); st.sx = (st.sx || 0) + (shX - (st.sx || 0)) * k; st.sy = (st.sy || 0) + (shY - (st.sy || 0)) * k; const j = calm ? 0 : st.shake * 16; cam.setViewOffset(W, Hh, st.sx + rnd(-j, j), st.sy + rnd(-j, j), W, Hh);
  }
  let time = 0;
  const spr = { q: 0, qv: 0, s: 0, sv: 0 }, bump = (q, s = 0) => { if (!calm) { spr.qv += q; spr.sv += s } };
  const spring = dt => { spr.qv += (-190 * spr.q - 9 * spr.qv) * dt; spr.q = clamp(spr.q + spr.qv * dt, -.16, .16); spr.sv += (-60 * spr.s - 2.6 * spr.sv) * dt; spr.s = clamp(spr.s + spr.sv * dt, -.07, .07); cup.scale.set(1 - spr.q * .55, 1 + spr.q, 1 - spr.q * .55); top.rotation.set(spr.s * .5, 0, spr.s); if (!st.air) cup.rotation.z = -spr.s * .45 };
  const wig = (s, w, i) => { const p = s.geometry.attributes.position; for (let v = 0; v < p.count; v++) { if (!s.x0) s.x0 = p.array.slice(); const y = p.getY(v), k = .5 - y; p.setX(v, s.x0[v * 3] + (Math.sin(y * 9 + time * 13 + i) * .3 + Math.sin(y * 4 - time * 6) * .45) * k) } p.needsUpdate = true };
  function tick(dt, tray) {
    time += dt; st.shake = Math.max(0, st.shake - dt * 2.4); spring(dt); const tc = st.pour; if (tc && !tc.solid) bump(0, Math.sin(time * 7) * dt * 1.1);
    stream.forEach((s, i) => { s.visible = !!tc && (i == 0 || tc.two) && !tc.solid; if (!s.visible) return; s.material.color.set(tc.c); const y0 = level + .07, y1 = 5.6, w = tc.w * (1 + Math.sin(time * 40 + i) * .08); s.position.set(tc.two ? (i ? .09 : -.09) : 0, (y0 + y1) / 2, 0); s.scale.set(w, y1 - y0, w); if (!calm) wig(s, w, i) });
    if (st.air) { const a = st.air; a.v -= 17 * dt; cup.position.y += a.v * dt; a.rot += a.w * dt; cup.rotation.x = a.rot; cup.position.z = -Math.sin(cup.position.y) * .1; if (cup.position.y <= 0 && a.v < 0) { cup.position.set(0, 0, 0); cup.rotation.x = 0; st.air = null; bump(-2.6, .5); st.land && st.land() } }
    lid.visible = !!st.air; if (st.lidless) lid.visible = false;
    if (st.stir > 0) { st.stir -= dt; spoon.visible = true; spoon.position.set(Math.cos(time * 9) * .3, .2, Math.sin(time * 9) * .3); spoon.rotation.set(Math.sin(time * 9) * .14, 0, -Math.cos(time * 9) * .14); bump(0, Math.sin(time * 9) * dt * 2) } else spoon.visible = false;
    wand.visible = st.steam; if (st.steam) wand.position.set(.42, Math.max(level - .5, .5) + 1.8, 0); if (st.steam ? Math.random() < dt * 40 : (st.T > 50 && body.visible && Math.random() < dt * 5)) puff();
    const sink = pile(); for (const p of pieces) { const ty = target(p, sink), m = p.m, R = (rad(clamp(ty, 0, H)) - .02), q = p.k == 'boba' ? (R - .1) / R : p.slot == 'ice' ? .92 : p.k == 'jelly' ? 1 : .9; if (p.y === null) p.y = ty; if (p.y > ty) { p.v -= 14 * dt; p.y += p.v * dt; if (p.y <= ty) { p.y = ty; if (p.v < -2 && !p.rest) { p.rest = true; if (p.k != 'dust') bump(p.k == 'scoop' ? -1.1 : -.28, rnd(-.12, .12)); st.hit && st.hit(p) } p.v = 0 } } else p.y += (ty - p.y) * Math.min(1, dt * 6); if (p.k == 'boba' && st.stir > 0) p.a += dt * 2.5; if (p.slot == 'ice' && st.stir > 0) p.a += dt * 3; let x = Math.cos(p.a) * p.r * R * q, z = Math.sin(p.a) * p.r * R * q; if (p.hull) [x, z] = fit(p, x, ty, z); m.position.set(x, p.y + (p.slot == 'ice' || p.k == 'marsh' ? (1 + Math.sin(time * 1.6 + p.ph)) * .018 : 0), z) }
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.l -= dt; p.o.position.x += p.vx * dt; p.o.position.y += p.vy * dt; p.o.position.z += p.vz * dt; if (p.puff) { p.o.scale.addScalar(dt * .7); p.o.material.opacity = clamp(p.l / 1.6) * (p.k || .35) } else p.vy -= 9 * dt; if (p.l <= 0 || p.o.position.y < 0) { scene.remove(p.o); if (p.puff) p.o.material.dispose(); parts.splice(i, 1) } }
    if (st.mode == 'home' && !calm) cup.rotation.y += dt * .25; else if (st.mode != 'home') cup.rotation.y *= Math.max(0, 1 - dt * 5);
    camera(calm ? 1 : 1 - Math.exp(-dt * 6), tray); renderer.render(scene, cam);
  }
  const ray = new T3.Raycaster(), pl = new T3.Plane(new T3.Vector3(0, 1, 0), 0), hit = new T3.Vector3();
  const pick = (cx, cy) => { const b = stage.getBoundingClientRect(); ray.setFromCamera({ x: (cx - b.left) / b.width * 2 - 1, y: 1 - (cy - b.top) / b.height * 2 }, cam); pl.constant = -top.position.y; if (!ray.ray.intersectPlane(pl, hit)) return null; return [hit.x / top.scale.x, hit.z / top.scale.z] };
  const toss = () => { bump(1.4); if (st.air) { st.air.v = 7.4; st.air.w = -Math.PI * 2 / .87; return true } st.air = { v: 7.2, rot: 0, w: -Math.PI * 2 / .847 }; return false };
  function photo() { renderer.render(scene, cam); const c = document.createElement('canvas'); c.width = 180; c.height = 212; const pr = renderer.domElement.width / W, v = new T3.Vector3(0, 1.5, 0).project(cam), px = (v.x + 1) / 2 * W, py = (1 - v.y) / 2 * Hh, v2 = new T3.Vector3(0, 4.1, 0).project(cam), h = Math.abs((1 - v2.y) / 2 * Hh - py) * 2, w = h * 180 / 212; c.getContext('2d').drawImage(renderer.domElement, (px - w / 2) * pr, Math.max(0, py - h / 2) * pr, w * pr, h * pr, 0, 0, 180, 212); return c.toDataURL('image/jpeg', .8) }
  const setCup = k => { glass.material = handle.material = MATS[k]; const o = k != 'glass'; glass.castShadow = handle.castShadow = o; handle.visible = o; glass.renderOrder = handle.renderOrder = o ? 0 : 5 }; setCup('glass');
  return { st, bump, tick, liquid, surface, drop, pieces, removePiece, clearPieces, splash, puff, gold, smoke, shake, pick, toss, photo, setCup, hex, topC };
})();
