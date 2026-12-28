// Procedural geometry only. Each face is projected and sorted at draw time.
function studyModel(key) {
  const pc = ["vii", "build", "repair"].includes(key);
  const label = pc
    ? "Compact PC layout|Układ kompaktowego PC|Kompakter PC-Aufbau|Компонування компактного ПК"
    : "Mounting bracket|Uchwyt montażowy|Montagewinkel|Монтажний кронштейн";
  return (
    '<div class="model">' +
    mark("3D concept / " + t(label)) +
    '<canvas role="img" aria-label="' +
    t(label) +
    '"></canvas><div class="controls3d">' +
    [
      ["left", "↶", "Rotate left|Obróć w lewo|Links drehen|Повернути ліворуч"],
      [
        "right",
        "↷",
        "Rotate right|Obróć w prawo|Rechts drehen|Повернути праворуч",
      ],
      ["less", "−", "Zoom out|Oddal|Verkleinern|Зменшити"],
      ["more", "+", "Zoom in|Przybliż|Vergrößern|Збільшити"],
      ["mesh", t("Wireframe|Siatka|Gitter|Сітка")],
      ["reset", t("Reset|Resetuj|Zurücksetzen|Скинути")],
    ]
      .map(
        ([k, s, l]) =>
          '<button data-cmd="' +
          k +
          '" ' +
          (l ? 'aria-label="' + t(l) + '"' : "") +
          (k === "mesh" ? 'aria-pressed="false"' : "") +
          ">" +
          s +
          "</button>",
      )
      .join("") +
    "</div></div>"
  );
}
function startModel(key) {
  const host = el(".model"),
    canvas = host.querySelector("canvas"),
    ctx = canvas.getContext("2d");
  let yaw = -0.56,
    pitch = -0.29,
    zoom = 1,
    wire = false,
    grab = null,
    frame = 0;
  const faces = [];
  function box(x, y, z, w, h, d, c) {
    const vertices = Array.from({ length: 8 }, (_, n) => [
      x + (n & 1 ? w : -w) / 2,
      y + (n & 2 ? h : -h) / 2,
      z + (n & 4 ? d : -d) / 2,
    ]);
    for (const ids of [
      [0, 1, 3, 2],
      [4, 5, 7, 6],
      [1, 5, 7, 3],
      [0, 2, 6, 4],
      [0, 1, 5, 4],
      [2, 3, 7, 6],
    ])
      faces.push([ids.map((i) => vertices[i]), c]);
  }
  function drum(x, y, z, r, h, c) {
    const rim = Array.from({ length: 36 }, (_, n) => [
      x + r * Math.cos((n * Math.PI) / 18),
      y + r * Math.sin((n * Math.PI) / 18),
      z,
    ]);
    const top = rim.map(([u, v]) => [u, v, z + h]);
    faces.push([rim, c], [top, c]);
    rim.forEach((v, i) => {
      const j = (i + 1) % 36;
      faces.push([[v, rim[j], top[j], top[i]], c]);
    });
  }
  const gold = [245, 192, 109],
    steel = [138, 184, 207],
    ink = [42, 67, 92];
  if (key === "print") {
    box(0, 0.57, 0, 2.4, 0.15, 1.35, steel);
    box(0, -0.12, -0.6, 2.4, 1.24, 0.15, steel);
    for (const x of [-0.84, 0.84]) {
      box(x, 0.15, 0, 0.13, 0.68, 0.99, gold);
      drum(x, -0.4, -0.52, 0.146, 0.11, ink);
      drum(x, -0.4, -0.41, 0.075, 0.016, gold);
    }
  } else {
    for (const x of [-1.23, 1.23])
      for (const z of [-0.62, 0.62]) box(x, 0, z, 0.075, 1.85, 0.075, steel);
    for (const y of [-0.95, 0.95]) box(0, y, 0, 2.55, 0.09, 1.34, ink);
    box(-0.32, 0, -0.5, 1.65, 1.68, 0.1, steel);
    box(0.84, -0.19, -0.03, 0.62, 1.23, 1, ink);
    box(-0.31, -0.27, -0.23, 1.18, 0.74, 0.38, ink);
    drum(-0.42, -0.28, -0.03, 0.29, 0.12, steel);
    drum(-0.42, -0.28, 0.09, 0.19, 0.02, gold);
    for (let x = 0.05; x < 0.35; x += 0.12)
      box(x, -0.27, 0.05, 0.06, 0.65, 0.1, gold);
    box(-0.05, 0.49, 0.25, 2.14, 0.55, 0.44, ink);
    for (const x of [-0.72, -0.05, 0.62]) {
      drum(x, 0.49, 0.47, 0.222, 0.035, steel);
      drum(x, 0.49, 0.505, 0.17, 0.025, ink);
      drum(x, 0.49, 0.53, 0.065, 0.028, gold);
    }
    for (let i = 0; i < 9; i++)
      box(0.83, -0.65 + 0.11 * i, 0.49, 0.45, 0.027, 0.02, steel);
  }
  let pixels, depthBuffer;
  function draw() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight,
      scale = Math.min(devicePixelRatio, 1.6);
    if (!w || !h) return;
    const desiredWidth = Math.floor(w * scale),
      desiredHeight = Math.floor(h * scale);
    if (canvas.width !== desiredWidth || canvas.height !== desiredHeight) {
      canvas.width = desiredWidth;
      canvas.height = desiredHeight;
      pixels = depthBuffer = null;
    } else {
      ctx.resetTransform();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    ctx.setTransform(scale, 0, 0, scale, (w * scale) / 2, (h * scale) / 2);
    const rotate = ([x, y, z]) => {
      const u = x * Math.cos(yaw) + z * Math.sin(yaw),
        v = z * Math.cos(yaw) - x * Math.sin(yaw);
      const depth = y * Math.sin(pitch) + v * Math.cos(pitch);
      const f = (Math.min(w / 3.6, h / 2.95) * zoom * 7) / (7 - depth);
      return [u * f, (y * Math.cos(pitch) - v * Math.sin(pitch)) * f, depth];
    };
    const polygons = faces
      .map(([vs, c]) => {
        const p = vs.map(rotate);
        return [p, c, p.reduce((s, v) => s + v[2], 0) / p.length];
      })
      .sort((a, b) => a[2] - b[2]);
    if (!wire) {
      // Depth test at the actual display resolution, including overlapping parts.
      const W = canvas.width,
        H = canvas.height;
      const frame = (pixels ||= ctx.createImageData(W, H));
      const depth = (depthBuffer ||= new Float32Array(W * H));
      frame.data.fill(0);
      depth.fill(-Infinity);
      const pixel = ([x, y, z]) => [
        x * scale + W * 0.5,
        y * scale + H * 0.5,
        1 / (7 - z),
      ];
      function triangle(a, b, c, rgb) {
        const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))),
          x1 = Math.min(W - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
        const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))),
          y1 = Math.min(H - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
        const u = b[0] - a[0],
          v = b[1] - a[1],
          s = c[0] - a[0],
          t = c[1] - a[1],
          det = u * t - v * s;
        if (Math.abs(det) < 0.001) return;
        for (let y = y0; y <= y1; y++)
          for (let x = x0; x <= x1; x++) {
            const i = ((x - a[0]) * t - (y - a[1]) * s) / det,
              j = ((y - a[1]) * u - (x - a[0]) * v) / det;
            if (i < -0.00001 || j < -0.00001 || i + j > 1.00001) continue;
            const z = a[2] + i * (b[2] - a[2]) + j * (c[2] - a[2]),
              n = y * W + x;
            if (z <= depth[n]) continue;
            depth[n] = z;
            const k = n * 4;
            frame.data[k] = rgb[0];
            frame.data[k + 1] = rgb[1];
            frame.data[k + 2] = rgb[2];
            frame.data[k + 3] = 255;
          }
      }
      for (const [p, c, z] of polygons) {
        const vs = p.map(pixel),
          a = vs[0],
          b = vs[1],
          d = vs[vs.length - 1];
        const area = Math.abs(
          (b[0] - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (b[1] - a[1]),
        );
        const f = clampShade(
          0.68 + z * 0.1 + Math.min(1, area / (scale * scale * 1250)) * 0.29,
        );
        const rgb = c.map((n) => n * f);
        for (let i = 2; i < vs.length; i++) triangle(a, vs[i - 1], vs[i], rgb);
      }
      function clampShade(f) {
        return Math.max(0.45, Math.min(1.09, f));
      }
      ctx.putImageData(frame, 0, 0);
      return;
    }
    for (const [p, c, z] of polygons) {
      ctx.beginPath();
      p.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.closePath();
      ctx.lineWidth = 0.65;
      ctx.strokeStyle = "#afdef754";
      ctx.stroke();
    }
  }
  const paint = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  };
  const resize = new ResizeObserver(paint);
  resize.observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    grab = [e.clientX, e.clientY, yaw, pitch];
  };
  canvas.onlostpointercapture = () => (grab = null);
  canvas.onpointermove = (e) => {
    if (!grab) return;
    yaw = grab[2] + (e.clientX - grab[0]) * 0.012;
    pitch = Math.max(
      -1.1,
      Math.min(1.1, grab[3] - (e.clientY - grab[1]) * 0.009),
    );
    paint();
  };
  host.querySelectorAll("button").forEach(
    (b) =>
      (b.onclick = () => {
        const cmd = b.dataset.cmd;
        if (cmd === "mesh") wire = !wire;
        if (cmd === "reset") {
          yaw = -0.56;
          pitch = -0.29;
          zoom = 1;
          wire = false;
        }
        if (cmd === "left" || cmd === "right")
          yaw += cmd === "left" ? -0.38 : 0.38;
        if (cmd === "less" || cmd === "more")
          zoom = Math.max(
            0.6,
            Math.min(1.75, zoom + (cmd === "less" ? -0.15 : 0.15)),
          );
        host
          .querySelector("[data-cmd=mesh]")
          .setAttribute("aria-pressed", wire);
        paint();
      }),
  );
  return () => {
    resize.disconnect();
    cancelAnimationFrame(frame);
  };
}
// Start each drawing once as it comes into view. The extra groups preserve
// each path's original perspective, skew and rotation during assembly.
let drawingWatch;
function assemble(svg, reverse = false) {
  if (!svg || paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  const id = svg.dataset.drawing;
  if (!svg.querySelector(".piece")) {
    const nodes = Array.from(svg.children);
    nodes.forEach((node, i) => {
      const g = document.createElementNS(svg.namespaceURI, "g");
      g.classList.add("piece");
      node.replaceWith(g);
      g.append(node);
      const f = i / Math.max(1, nodes.length - 1),
        side = i % 2 ? 1 : -1;
      const pose = {
        xr: [(f - 0.48) * 95, 22 - 50 * f, side * 3],
        games: [side * 12, -28 - 64 * f, 0],
        web: [(f - 0.5) * 140, 50 * f - 25, 0],
        design: [side * 55, i < 3 ? -42 : 45, side * 22],
        print: [0, -f * 76 - 14, 0],
        build: [side * 58, 24 - f * 50, 0],
        repair: [0, 0, -58],
      }[id] || [0, 12, 0];
      g.style.transformOrigin = "210px 134px";
      g.dataset.from =
        "translate(" +
        pose[0] +
        "px," +
        pose[1] +
        "px) rotate(" +
        pose[2] +
        "deg) scale(" +
        (id === "repair" ? 0.58 : 0.96) +
        ")";
      g.dataset.phase = String(i ? f : 0);
    });
  }
  svg.querySelectorAll(".piece").forEach((g) => {
    g.getAnimations().forEach((a) => a.cancel());
    const from = { opacity: 0, transform: g.dataset.from };
    const to = { opacity: 1, transform: "none" };
    g.animate(reverse ? [to, from] : [from, to], {
      duration: reverse ? 230 : 620,
      delay: reverse ? 0 : Math.round(235 * g.dataset.phase),
      fill: reverse ? "forwards" : "backwards",
      easing: reverse ? "ease-in" : "cubic-bezier(.2,.72,.24,1)",
    });
  });
}
function switchPlan(panel, id) {
  const old = panel.querySelector(".blueprint");
  const box = panel.querySelector(".planDrawing");
  const canMove =
    !paused &&
    old &&
    box.offsetWidth > 0 &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const next = document.createElement("template");
  next.innerHTML = previewService(serviceById(id));
  if (!old) panel.replaceChildren(next.content);
  else {
    const fresh = next.content.querySelector(".blueprint");
    panel
      .querySelector(".planText")
      .replaceWith(next.content.querySelector(".planText"));
    box.querySelectorAll(".outgoing").forEach((x) => x.remove());
    if (canMove) {
      old.classList.add("outgoing");
      assemble(old, true);
      setTimeout(() => old.remove(), 250);
    } else old.remove();
    box.prepend(fresh);
    if (canMove) assemble(fresh);
  }
  wireLinks(panel);
}
function watchArt() {
  drawingWatch?.disconnect();
  if (paused) return;
  drawingWatch = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          assemble(e.target);
          drawingWatch.unobserve(e.target);
        }
    },
    { threshold: 0.18 },
  );
  for (const svg of main.querySelectorAll(".blueprint")) {
    drawingWatch.observe(svg);
    const area = svg.closest(".areaLink,.categoryName,.serviceArt");
    if (area)
      area.addEventListener("pointerenter", (e) => {
        if (
          e.pointerType === "mouse" &&
          performance.now() - Number(svg.dataset.last || -2000) > 1400
        ) {
          svg.dataset.last = String(performance.now());
          assemble(svg);
        }
      });
  }
}
