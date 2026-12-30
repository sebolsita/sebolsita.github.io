// Adapt to measured presentation intervals, not a GPU model or user agent.
// Separate frame pacing from the animation clock so a stall stays measurable.
function createSceneQuality() {
  const limits = [921600, 2073600, 3686400, 8294400];
  const names = ["Low", "Medium", "High", "Ultra"];
  let settle = 0, level = 1, ceiling = 3, goal = 0, guard = 0, strikes = 0;
  let worst = 0, elapsed = 0, frames = 0, late = 0, stable = 0, misses = 0;
  let mean = 0, lockActive = false, dimensions = "";
  function resetWindow() {
    worst = frames = elapsed = late = 0;
  }
  function suspend() {
    goal = mean = stable = 0;
    resetWindow();
  }
  function configure(w,h,ratio,save) {
    const key = w+"x"+h+"@"+ratio+"/"+save;
    if (dimensions === key) return;
    dimensions = key;
    const pixels = w*h*Math.min(1.6,ratio)**2;
    const next = save ? 0 : w < 1200 ? 2 : pixels <= limits[2] ? 2 : 3;
    if (next !== ceiling) {
      lockActive = false;
      strikes = guard = 0;
    }
    ceiling = next;
    level = Math.min(level, ceiling);
    suspend();
  }
  function sample(ms, fps) {
    if (fps !== goal) {
      suspend();
      goal = fps;
      return;
    }
    if (!fps || ms <= 0) return;
    const target = 1000/fps;
    elapsed += ms;
    frames++;
    worst = Math.max(worst, ms);
    if (ms > target*1.55) { late++; misses++; }
    if (elapsed < 600 && !(frames >= 3 && elapsed > 210 && late === frames)) return;
    mean = elapsed / frames;
    // Ignore intentional background throttling. Require several late frames.
    if (fps >= 30) {
      guard = Math.max(0, guard-elapsed);
      const settling = settle > 0;
      settle = Math.max(0,settle-elapsed);
      // Trim one stall for adaptation only. Keep real timing in diagnostics.
      const sustained = (elapsed-worst)/Math.max(1,frames-1);
      if (frames >= 3 && sustained > target*1.22) {
        stable = 0;
        if (!settling && level > 0) {
          level--;
          settle = 500;
          strikes = Math.min(4, strikes+1);
          guard = 5000 * strikes;
          if (fps === 60) lockActive = true;
        }
      } else if (mean <= target*1.08 && late <= frames*.29 && !guard &&
                 (!lockActive || fps === 60)) {
        stable += elapsed;
        if (stable >= (level === 2 ? 7500 : 4000) && level < ceiling) {
          level++;
          stable = 0;
          guard = 2000;
        }
      } else stable = 0;
    }
    resetWindow();
  }
  function settings(w,h,ratio,save,still) {
    const index = still ? ceiling : level;
    const budget = save ? 460000 : w < 1200 ? [500000,1050000,1480000][index] : limits[index];
    const density = Math.min(1.6, ratio, Math.sqrt(budget/(w*h)));
    return {level:index,name:names[index],density,aa:index >= 2 ? 4 : 2,
      goal,mean,misses};
  }
  return {configure,sample,settings,suspend};
}
function cloudField() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 256;
  const c = tile.getContext("2d");
  let seed = 311;
  for (let n = 4; n <= 128; n *= 2) {
    const grid = document.createElement("canvas");
    grid.width = grid.height = n;
    const g = grid.getContext("2d"),
      data = g.createImageData(n, n);
    for (let i = 0; i < data.data.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      data.data[i] = 208;
      data.data[i + 1] = 222;
      data.data[i + 2] = 239;
      data.data[i + 3] = seed >>> 24;
    }
    g.putImageData(data, 0, 0);
    // Interpolate across wrapped cell boundaries.
    const pad = document.createElement("canvas");
    pad.width = pad.height = n + 2;
    const p = pad.getContext("2d");
    for (let j = -1; j < 2; j++)
      for (let k = -1; k < 2; k++) p.drawImage(grid, 1 + j * n, 1 + k * n);
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = 0.42 * Math.pow(4 / n, 0.65);
    c.drawImage(pad, 1, 1, n, n, 0, 0, 256, 256);
  }
  return tile;
}
// Adapted from StarSky Works. Cache textures and the context between routes.
let landscapeEngine;
function getRenderer() {
  return (landscapeEngine ||= createRenderer().catch((e) => {
    console.warn("Static scene fallback", e);
    return null;
  }));
}
async function createRenderer() {
  const canvas = document.createElement("canvas");
  const quiet = {
    get matches() {
      return paused;
    },
  };
  const ease = (v) => {
    let x = Math.max(0, Math.min(1, v));
    return x * x * (3 - 2 * x);
  };
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    powerPreference: innerWidth >= 1200 && !navigator.connection?.saveData ? "default" : "low-power",
  });
  if (!gl) return null;
  function cameraFrame(w, h) {
    const ratio = w / h;
    const portrait = 1 - ease((ratio - 0.55) / 0.68);
    const tall = 1 - ease((ratio - 0.42) / 0.16);
    const wideScreen = ease((ratio - 1.8) / 0.85);
    const sx =
      Math.min(1, ratio / 1.77577) *
      0.97 *
      (1 + 0.12 * portrait + 0.035 * tall);
    const sy = Math.min(1, 1.77577 / ratio) * 0.97;
    const left = (1 - sx) * (0.5 + 0.122 * portrait - 0.019 * tall);
    const top = (1 - sy) * (0.5 + 0.092 * wideScreen);
    return { sx, sy, left, top };
  }
  // Integrate gusts to advance the mist without reversing its motion.
  let windTime = 0;
  function atmosphere(t, dt, w, h) {
    const gust = ease(
      0.43 +
        0.28 * Math.sin(0.31 * t) +
        0.18 * Math.sin(0.73 * t + 0.8) +
        0.11 * Math.sin(0.129 * t),
    );
    const cover = ease(
      0.48 +
        0.29 * Math.sin(0.111 * t + 0.5) +
        0.19 * Math.sin(0.239 * t - 1.6),
    );
    if (!quiet.matches) windTime += dt * (0.75 + 0.65 * gust);
    const wind = windTime;
    const exposure =
      (0.69 + 0.21 * Math.sin(t * 0.43) + 0.1 * Math.sin(t * 0.81 + 0.8)) *
      (1 - 0.59 * cover);
    const view = cameraFrame(w, h);

    return { view, wind, gust, cover, exposure };
  }
  function shore(v) {
    return Math.max(728 + 1.25 * (v - 801), 1075 - 2.37 * (v - 655));
  }
  // Clean the static glare without discarding the fine ripples.
  // The wall and path stay outside the water mask.
  function prepareSurface(c) {
    const band = c.getImageData(0, 650, 1671, 291);
    const data = band.data;
    for (let y = 650; y < 941; y++) {
      const start = (y - 650) * 1671 * 4;
      const lip = shore(y);
      for (let x = Math.floor(lip); x < 1671; x++) {
        const k = start + 4 * x;
        const r = data[k],
          g = data[k + 1],
          b = data[k + 2];
        const warm = Math.min(1, Math.max(0, (r - b + 24) / 37));
        const amount =
          warm *
          Math.min(1, (x - lip + 1) / 7) *
          Math.min(1, Math.max(0, (y - 667) / 24));
        const depth = Math.min(1, (y - 666) / 260);
        const level = 79 - 47 * depth + (g - 112) * 0.19;
        data[k] = r + (level - 19 - r) * amount;
        data[k + 1] = g + (level + 6 - g) * amount;
        data[k + 2] = b + (level + 22 - b) * amount;
      }
    }
    // Reflect only the face below the walkway. Light sources behind the
    // parapet have no direct line of sight to the near water.
    const original = band.data.slice();
    for (let y = 670; y < 941; y++) {
      const lip = shore(y);
      for (let x = Math.ceil(lip); x < 1100; x++) {
        const k = ((y - 650) * 1671 + x) * 4;
        const line = 655 + (1075 - x) / 2.37;
        const depth = y - line;
        if (depth <= 0) continue;
        const rough =
          Math.sin(y * 1.35 + x * 0.039) + 0.62 * Math.sin(y * 2.7 - x * 0.081);
        const top = 651 + 0.00038 * (1070 - x) * (1070 - x);
        const sampleY = Math.max(
          top + 6,
          line - depth + rough * Math.min(6, depth * 0.14),
        );
        const sampleX = x + Math.round(rough * Math.min(7, depth * 0.18));
        const src = ((Math.floor(sampleY) - 650) * 1671 + sampleX) * 4;
        const reach = Math.max(2, line - top);
        const weight =
          Math.min(1, (x - lip) / 4) *
          Math.max(0, Math.min(1, (1075 - x) / 97));
        // Blend in wave detail from open water at the same distance.
        const donorX = Math.round(1075 + (1075 - x) * 1.13 + rough * 3);
        const donor = ((y - 650) * 1671 + donorX) * 4;
        const blue = Math.min(1, Math.max(0, (1095 - x) / 70));
        const mirror = 0.69 * Math.max(0, 1 - depth / (reach * 1.25));
        const shade = 1 - 0.46 * Math.exp(-depth / 34);
        for (let j = 0; j < 3; j++) {
          const color =
            data[k + j] * (1 - blue) + original[donor + j] * blue * 0.92;
          const wall = original[src + j] * 0.68 + 9 + j * 5;
          data[k + j] +=
            weight *
            ((color * (1 - mirror) + wall * mirror) * shade - data[k + j]);
        }
      }
    }
    c.putImageData(band, 0, 650);
    // Preserve surface texture and the original light falloff along
    // each joint. Roll the orange highlights off toward soft brass.
    const basalt = c.getImageData(0, 0, 1671, 941);
    const rgb = basalt.data;
    for (let y = 165; y < 941; y++) {
      for (let x = 0; x < 1040; x++) {
        if (y > 655 && x >= shore(y)) continue;
        const k = (y * 1671 + x) * 4;
        if (!rgb[k + 3]) continue;
        const r = rgb[k],
          g = rgb[k + 1],
          b = rgb[k + 2];
        const heat = Math.max(0, Math.min(1, (r - b - 5) / 48));
        const v = r * 0.32 + g * 0.51 + b * 0.17;
        const cap = 1 - 0.23 * Math.min(1, v / 160);
        rgb[k] += heat * (v * 1.26 * cap - r);
        rgb[k + 1] += heat * (v * 0.99 * cap - g);
        rgb[k + 2] += heat * (v * 0.64 * cap - b);
      }
    }
    c.putImageData(basalt, 0, 0);
  }
  // Keep the footings and waterline together. Leave the canyon visible through the gaps.
  function cutArchitecture(source) {
    const sheet = document.createElement("canvas");
    sheet.width = 1671;
    sheet.height = 941;
    const c = sheet.getContext("2d", { willReadFrequently: true });
    const contour = [
      [0, 0],
      [590, 0],
      [418, 691],
      [476, 677],
      [550, 670],
      [602, 667],
      [688, 318],
      [722, 320],
      [719, 344],
      [728, 332],
      [756, 336],
      [683, 663],
      [707, 661],
      [762, 421],
      [785, 422],
      [784, 433],
      [790, 429],
      [807, 432],
      [758, 658],
      [769, 657],
      [810, 478],
      [828, 480],
      [828, 488],
      [833, 485],
      [844, 488],
      [804, 656],
      [812, 656],
      [844, 516],
      [857, 516],
      [857, 522],
      [868, 523],
      [836, 655],
      [841, 655],
      [867, 543],
      [878, 544],
      [877, 549],
      [886, 549],
      [860, 655],
      [864, 655],
      [886, 564],
      [895, 565],
      [895, 568],
      [901, 569],
      [880, 654],
      [883, 654],
      [901, 580],
      [911, 580],
      [896, 653],
      [899, 653],
      [912, 591],
      [920, 592],
      [907, 652],
      [909, 652],
      [923, 597],
      [930, 598],
      [919, 652],
      [921, 652],
      [933, 604],
      [940, 604],
      [930, 652],
      [932, 652],
      [945, 609],
      [951, 610],
      [942, 652],
      [944, 652],
      [953, 615],
      [966, 619],
      [973, 623],
      [990, 629],
      [1012, 637],
      [1041, 646],
      [1060, 650],
      [1671, 659],
      [1671, 941],
      [0, 941],
    ];
    c.save();
    c.beginPath();
    contour.forEach(([x, y]) => c.lineTo(x, y));
    c.closePath();
    c.clip();
    c.drawImage(source, 0, 0, sheet.width, sheet.height);
    c.restore();
    // Blend the horizon only beyond the last support.
    const lake = horizonLayer(source, 0.65, 0.69);
    const edge = lake.getContext("2d");
    const transition = edge.createLinearGradient(1058, 0, 1168, 0);
    transition.addColorStop(0, "transparent");
    transition.addColorStop(1, "black");
    edge.fillStyle = transition;
    edge.globalCompositeOperation = "destination-in";
    edge.fillRect(0, 0, 1671, 941);
    c.drawImage(lake, 0, 0);
    prepareSurface(c);
    return sheet;
  }
  // Feather only the haze between planes. The solids never change shape.
  function horizonLayer(image, start, end) {
    const layer = document.createElement("canvas");
    layer.width = image.width;
    layer.height = image.height;
    const c = layer.getContext("2d");
    c.drawImage(image, 0, 0);
    const fade = c.createLinearGradient(
      0,
      start * layer.height,
      0,
      end * layer.height,
    );
    fade.addColorStop(0, "transparent");
    fade.addColorStop(1, "black");
    c.globalCompositeOperation = "destination-in";
    c.fillStyle = fade;
    c.fillRect(0, 0, layer.width, layer.height);
    return layer;
  }
  const landscape = new Image();
  // Choose one pair at startup so the landscape cannot pop during a drag.
  const detailed = innerWidth >= 1200 && innerWidth * devicePixelRatio >= 2000 &&
    !navigator.connection?.saveData && (navigator.deviceMemory || 8) >= 4 &&
    gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 3342;
  async function loadPlanes(detail) {
    landscape.src = detail ? "landscape-detail.webp" : assets["landscape.webp"];
    photo.src = detail ? "world-detail.webp" : assets["world.webp"];
    await Promise.all([photo.decode(), landscape.decode()]);
    canvas.dataset.source = detail ? "AI" : "Standard";
  }
  // A tileable density field shared by both renderers. Only the sampling moves.
  const clouds = cloudField();
  const photo = new Image();
  const rings = new Image();
  rings.src = assets["planet.webp"];
  let structure;
  const planet = document.createElement("canvas");
  planet.width = 1671;
  planet.height = 941;
  function buildPlanet() {
    const c = planet.getContext("2d");
    // Correct the uneven limb once, before the atmospheric fade.
    // Half widths measured every ten rows, excluding the rings.
    const widths = [
      18, 61.5, 84.5, 102, 116.5, 128.5, 139, 148.5, 157, 165, 172, 178, 184,
      189, 194, 198, 202, 205, 208.5, 211, 213.5, 215.5, 217.5, 218, 219, 219,
      218.5, 217.5, 216.5, 214, 211, 207, 202, 196.5, 190.5, 183.5, 176, 167,
      156.5, 145, 131, 114.5, 93, 61.5,
    ];
    const corrected = document.createElement("canvas");
    corrected.width = 1080;
    corrected.height = 450;
    const scan = corrected.getContext("2d");
    const ratio = widths.map(
      (w, i) => Math.sqrt(219 * 219 - (10 * i - 218) ** 2) / w,
    );
    // Stabilise the two poles where the measured diameter approaches zero.
    ratio[0] = ratio[1];
    for (let y = 0; y < 450; y++) {
      const pos = Math.max(0, Math.min(ratio.length - 1, (y - 10) / 10));
      const k = Math.floor(pos);
      const scale =
        ratio[k] + ((ratio[k + 1] || ratio[k]) - ratio[k]) * (pos - k);
      scan.drawImage(
        rings,
        0,
        y,
        1080,
        1,
        536 * (1 - scale),
        y,
        1080 * scale,
        1,
      );
    }
    // Lift the planet out of frame. Keep the sunlit limb toward the sunset.
    c.save();
    c.translate(1385, 155);
    c.rotate(-0.34);
    c.scale(1.93, -1.93);
    c.drawImage(corrected, -536, -228);
    c.restore();
    const air = c.createLinearGradient(0, 250, 0, 615);
    air.addColorStop(0, "#000");
    air.addColorStop(0.85, "rgba(0,0,0,.84)");
    air.addColorStop(1, "transparent");
    c.globalCompositeOperation = "destination-in";
    c.fillStyle = air;
    c.fillRect(0, 0, planet.width, planet.height);
  }


  const badge = new Image();
  badge.src = assets["relief.png"];
  const planes = loadPlanes(detailed).catch(error=>{
    if (!detailed) throw error;
    return loadPlanes(false);
  });
  await Promise.all([planes, rings.decode(), badge.decode()]);
  buildPlanet();
  structure = cutArchitecture(photo);

  const prog = gl.createProgram();
  function attach(type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(prog, shader);
  }
  attach(
    gl.VERTEX_SHADER,
    "attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}",
  );
  attach(gl.FRAGMENT_SHADER, fragmentSource);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const p = gl.getAttribLocation(prog, "pos");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  for (const [unit, name, asset] of [
    [0, "scene", landscape],
    [1, "architecture", structure],
    [2, "planet", planet],
    [3, "clouds", clouds],
    [4, "emblem", badge],
  ]) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.uniform1i(gl.getUniformLocation(prog, name), unit);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(
        gl.TEXTURE_2D,
        k,
        unit === 3 ? gl.REPEAT : gl.CLAMP_TO_EDGE,
      );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, asset);
  }
  const u = (name) => gl.getUniformLocation(prog, name),
    res = u("res"),
    move = u("move"),
    clock = u("clock"),
    ball = u("ball"),
    turn = u("turn"),
    shade = u("shade"),
    journey = u("travel"),
    rippleTime = u("rippleTime"),
    spark = u("spark"),
    orbAlpha = u("orbAlpha");
  const fidelity = u("fidelity"),
    crop = u("crop"),
    weather = u("weather");

  // Reconstruct each background plane once. No extra texture reads in the
  // animation loop. The two separable passes use premultiplied RGBA.
  const textureLimit = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  const viewportLimit = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
  const detailCapable = textureLimit >= 3342 && viewportLimit[0] >= 3342 &&
    viewportLimit[1] >= 1882 && (navigator.deviceMemory || 8) >= 4;
  let detailStage = 0, healthyFrames = 0;
  function refinePlane(unit) {
    const target = gl.TEXTURE_2D, fb = gl.FRAMEBUFFER;
    const pass = gl.createProgram(), frame = gl.createFramebuffer();
    const temporary = gl.createTexture(), output = gl.createTexture();
    if (!pass || !frame || !temporary || !output) {
      gl.deleteTexture(temporary);
      gl.deleteTexture(output);
      gl.deleteFramebuffer(frame);
      gl.deleteProgram(pass);
      return false;
    }
    gl.activeTexture(gl.TEXTURE0 + unit);
    const original = gl.getParameter(gl.TEXTURE_BINDING_2D);
    let ok = false;
    try {
      function compile(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(pass, shader);
        gl.deleteShader(shader);
      }
      compile(gl.VERTEX_SHADER, "attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}");
      compile(gl.FRAGMENT_SHADER, `
        precision highp float;
        uniform sampler2D source;
        uniform vec2 size,axis;
        void main(){
          vec2 src=gl_FragCoord.xy*(1.-axis*.5)-.5;
          float f=fract(dot(src,axis));
          vec2 stepUV=axis/size;
          vec2 uv=(src+.5)/size-f*stepUV;
          vec4 a=texture2D(source,uv-stepUV);
          vec4 b=texture2D(source,uv);
          vec4 c=texture2D(source,uv+stepUV);
          vec4 d=texture2D(source,uv+2.*stepUV);
          // Cubic interpolation with a bounded high-frequency boost.
          vec4 base=mix(b,c,f);
          vec4 detail=mix(2.*b-a-c,2.*c-b-d,f);
          vec4 value=base+clamp(detail*(.5*f*(1.-f)+.22),-.045,.045);
          value=clamp(value,min(b,c)-.018,max(b,c)+.018);
          // Bake stone pores once in texture space. Keep the sky and alpha clean.
          if(axis.y>.5 && ${unit===1 && canvas.dataset.source==="AI" ? "true":"false"} && value.a>.99){
            vec2 q=gl_FragCoord.xy;
            float grain=fract(52.982*fract(dot(q,vec2(.06711056,.00583715))))-.5;
            float contrast=smoothstep(.008,.11,length(b.rgb-c.rgb));
            float surface=1.-smoothstep(.72,.76,uv.y)*smoothstep(.4,.6,uv.x);
            value.rgb+=grain*(.008+.024*contrast)*surface;
          }
          gl_FragColor=vec4(clamp(value.rgb,vec3(0.),vec3(value.a)),value.a);
        }`);
      gl.bindAttribLocation(pass, p, "pos");
      gl.linkProgram(pass);
      if (!gl.getProgramParameter(pass, gl.LINK_STATUS)) return false;
      gl.useProgram(pass);
      gl.uniform1i(gl.getUniformLocation(pass, "source"), unit);
      gl.bindFramebuffer(fb, frame);
      for (const horizontal of [true,false]) {
        const h = horizontal ? 941 : 1882;
        gl.bindTexture(target, horizontal ? temporary : output);
        gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(target, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(target, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(target,0,gl.RGBA,3342,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.framebufferTexture2D(fb,gl.COLOR_ATTACHMENT0,target,horizontal ? temporary : output,0);
        if (gl.checkFramebufferStatus(fb) !== gl.FRAMEBUFFER_COMPLETE) return false;
        gl.bindTexture(target, horizontal ? original : temporary);
        gl.uniform2f(gl.getUniformLocation(pass,"size"),horizontal ? 1671 : 3342,941);
        gl.uniform2f(gl.getUniformLocation(pass,"axis"),horizontal ? 1 : 0,horizontal ? 0 : 1);
        gl.viewport(0,0,3342,h);
        gl.drawArrays(gl.TRIANGLES,0,3);
      }
      ok = gl.getError() === gl.NO_ERROR;
      return ok;
    } catch {
      return false;
    } finally {
      gl.bindFramebuffer(fb,null);
      gl.deleteFramebuffer(frame);
      gl.deleteTexture(temporary);
      gl.bindTexture(target,ok ? output : original);
      gl.deleteTexture(ok ? original : output);
      gl.useProgram(prog);
      gl.deleteProgram(pass);
      gl.viewport(0,0,canvas.width,canvas.height);
    }
  }
  const quality = createSceneQuality();
  let stats;
  function diagnostics() {
    return { ...stats, width:canvas.width, height:canvas.height,
      texture:(canvas.dataset.detail || "1671x941")+" / "+canvas.dataset.source };
  }
  function paint(
    w,
    h,
    ratio,
    bx,
    by,
    r,
    dx,
    dy,
    time,
    dt,
    spin,
    lift,
    light,
    progress,
    blend,
    ripple,
    target = 0,
    intervalMs = 0,
  ) {
    if (gl.isContextLost()) return false;
    const save = !!navigator.connection?.saveData;
    quality.configure(w,h,ratio,save);
    if (target) quality.sample(intervalMs,target);
    stats = quality.settings(w,h,ratio,save,paused);
    const scale = stats.aa === 4 ? 1 : .75;
    // Upgrade the layers during stable idle frames, never mid-drag.
    if (w >= 1200 && w * ratio >= 2000 && !save && detailCapable &&
        stats.level >= 2 && detailStage < 2) {
      healthyFrames = target === 30 && intervalMs < 46 ? healthyFrames+1 : 0;
      if (paused || (target === 30 && healthyFrames >= 30)) {
        do {
          if (!refinePlane(1-detailStage)) {
            detailStage = 3;
            break;
          }
          detailStage++;
          canvas.dataset.detail = detailStage === 2 ? "3342x1882" : "foreground";
        } while (paused && detailStage < 2);
        healthyFrames = 0;
      }
    } else healthyFrames = 0;
    let density = stats.density;
    density = Math.min(density, viewportLimit[0] / w, viewportLimit[1] / h);
    const W = Math.round(w * density),
      H = Math.round(h * density);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
      gl.viewport(0, 0, W, H);
    }
    const { view, wind, gust, cover, exposure } = atmosphere(time, dt, w, h);
    const { sx, sy, left, top } = view;
    gl.uniform4f(crop, sx, sy, left, top);
    gl.uniform4f(weather, wind, gust, cover, exposure);
    gl.uniform1f(fidelity, scale);
    gl.uniform2f(res, W, H);
    gl.uniform1f(clock, time);
    gl.uniform3f(move, dx, dy, w < 761 ? 1 : 0);
    gl.uniform3f(ball, bx / w, by / h, r / h);
    gl.uniform1f(orbAlpha, 1 - ease((progress - 0.1) / 0.66));
    gl.uniform1f(journey, ease(progress) * 0.33);
    gl.uniform2f(turn, spin, lift);
    gl.uniform1f(rippleTime, Math.min(3, ripple));
    gl.uniform1f(spark, light);
    gl.uniform2f(shade, blend, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  }
  // Invalidate the cached renderer even when its canvas is detached.
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      landscapeEngine = null;
    },
    { once: true },
  );
  return { canvas, paint, diagnostics, suspend:quality.suspend };
}
