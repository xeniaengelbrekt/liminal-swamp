/**
 * LIMINAL SWAMP — unified 16-bit graphics kit
 * Chunky pixels, limited palette, CRT phosphor accent.
 */
(function (global) {
  "use strict";

  // ─── Fixed palette (weirdcore + forest retro) ─────────────────────────────
  const P = {
    void: "#0e1612",
    ink: "#17231d",
    panel: "#1c2a22",
    panelMid: "#26392e",
    panelLite: "#354a3c",
    metal: "#4a5c52",
    dirt: "#5a4a32",
    bark: "#4a3a28",
    barkLite: "#6a5a40",
    path: "#c4b078",
    pathLite: "#d8c890",
    pathDark: "#9a8858",
    grass: "#4a6848",
    grassMid: "#5a7858",
    grassLite: "#6a8868",
    canopy: "#2a4a38",
    canopyMid: "#355a42",
    canopyLite: "#456b4b",
    canopyHi: "#5a8a58",
    leaf: "#7a9a68",
    water: "#3a5a58",
    waterMid: "#4a7a78",
    waterLite: "#6a9a90",
    waterHi: "#8ab8a8",
    sand: "#c8b890",
    sandLite: "#e0d4b0",
    sandDark: "#a89870",
    stone: "#6a6a60",
    stoneLite: "#8a8a80",
    fence: "#4a4030",
    fenceLite: "#6a6050",
    phosphor: "#b7f34b",
    phosphorDim: "#8ab830",
    text: "#e8eee1",
    textDim: "#a8b8a8",
    snow: "#e8ece4",
    crtBeige: "#c8b896",
    crtBeigeDark: "#a8946e",
    crtGrey: "#3a3f3c",
  };

  function r(ctx, x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  /** Stepped 16-bit pine/broadleaf — no triangles */
  function tree(ctx, x, baseY, scale, variant) {
    scale = scale || 1;
    const px = (v) => Math.max(1, Math.round(v * scale));
    const trunk = variant === "pine" ? P.bark : P.bark;
    const c0 = variant === "pine" ? P.canopy : P.canopyMid;
    const c1 = variant === "pine" ? P.canopyMid : P.canopyLite;
    const c2 = P.leaf;
    // trunk
    r(ctx, x - px(3), baseY - px(4), px(6), px(22), trunk);
    r(ctx, x - px(2), baseY - px(2), px(4), px(18), P.barkLite);
    // stepped canopy (bottom → top)
    if (variant === "pine") {
      r(ctx, x - px(18), baseY - px(18), px(36), px(8), c0);
      r(ctx, x - px(14), baseY - px(28), px(28), px(8), c0);
      r(ctx, x - px(11), baseY - px(38), px(22), px(8), c1);
      r(ctx, x - px(8), baseY - px(48), px(16), px(8), c1);
      r(ctx, x - px(5), baseY - px(56), px(10), px(6), c2);
      r(ctx, x - px(2), baseY - px(52), px(3), px(3), P.canopyHi);
    } else {
      r(ctx, x - px(16), baseY - px(16), px(32), px(10), c0);
      r(ctx, x - px(20), baseY - px(26), px(40), px(10), c0);
      r(ctx, x - px(18), baseY - px(36), px(36), px(10), c1);
      r(ctx, x - px(12), baseY - px(46), px(24), px(9), c1);
      r(ctx, x - px(8), baseY - px(54), px(16), px(7), c2);
      r(ctx, x - px(14), baseY - px(30), px(6), px(4), P.canopyHi);
      r(ctx, x + px(6), baseY - px(22), px(5), px(3), P.leaf);
    }
  }

  function groundNoise(ctx, w, h, color, count) {
    for (let i = 0; i < (count || 28); i++) {
      r(ctx, (i * 97) % w, (i * 53) % h, 12 + (i % 5), 2, color);
    }
  }

  function waterEllipse(ctx, x, y, rx, ry, rot) {
    rot = rot || 0;
    ctx.fillStyle = P.water;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.waterMid;
    ctx.beginPath();
    ctx.ellipse(x - rx * 0.1, y - ry * 0.15, rx * 0.7, ry * 0.5, rot, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.waterHi;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.ellipse(x - rx * 0.25, y - ry * 0.3, rx * 0.3, ry * 0.18, rot, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function sandPath(ctx, points, width) {
    width = width || 14;
    ctx.strokeStyle = P.pathDark;
    ctx.lineWidth = width + 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    points.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
    ctx.strokeStyle = P.path;
    ctx.lineWidth = width;
    ctx.beginPath();
    points.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
    ctx.strokeStyle = P.pathLite;
    ctx.lineWidth = Math.max(2, width * 0.25);
    ctx.beginPath();
    points.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
  }

  function retroSign(ctx, x, y, w, title, sub, accent) {
    accent = accent || P.phosphor;
    r(ctx, x + 4, y + 4, w, 56, P.void);
    r(ctx, x, y, w, 56, P.panel);
    r(ctx, x, y, w, 5, accent);
    r(ctx, x + w - 14, y + 14, 5, 5, accent);
    ctx.fillStyle = P.text;
    ctx.font = "bold 13px monospace";
    ctx.textAlign = "left";
    ctx.fillText(title, x + 12, y + 26);
    ctx.fillStyle = accent;
    ctx.font = "bold 10px monospace";
    ctx.fillText(sub, x + 12, y + 44);
  }

  function fenceSegment(ctx, x0, x1, y, postGap) {
    postGap = postGap || 48;
    for (let x = x0; x <= x1; x += postGap) {
      r(ctx, x, y, 5, 80, P.fence);
      r(ctx, x + 1, y + 4, 2, 72, P.fenceLite);
      if (x + postGap <= x1) {
        r(ctx, x + 5, y + 18, postGap - 5, 3, P.fenceLite);
        r(ctx, x + 5, y + 48, postGap - 5, 3, P.fenceLite);
      }
    }
  }

  function gatePosts(ctx, left, right, y, h) {
    h = h || 110;
    r(ctx, left, y, 16, h, P.fence);
    r(ctx, right, y, 16, h, P.fence);
    r(ctx, left + 2, y + 2, 12, 6, P.fenceLite);
    r(ctx, right + 2, y + 2, 12, 6, P.fenceLite);
  }

  global.LIMINAL_GFX = {
    P,
    r,
    tree,
    groundNoise,
    waterEllipse,
    sandPath,
    retroSign,
    fenceSegment,
    gatePosts,
  };
})(typeof window !== "undefined" ? window : globalThis);
