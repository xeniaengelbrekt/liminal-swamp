/**
 * LIMINAL SWAMP — Bestiary & transport passengers
 * Edition 2.1 · first playable set
 *
 * Creatures are rare, non-hostile, observational.
 * CRT monitors ride as ordinary passengers.
 * Mushrooms appear as quiet background life, not collectibles.
 */
(function (global) {
  "use strict";

  function drawCRTMonitor(ctx, x, y, variant, t) {
    const isSnow = variant === "snow";
    const w = isSnow ? 28 : 22;
    const h = isSnow ? 34 : 28;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.fillStyle = isSnow ? "#c8b896" : "#3a3f3c";
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = isSnow ? "#a8946e" : "#2a2e2c";
    ctx.fillRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 10);
    const sx = -w / 2 + 4, sy = -h / 2 + 4, sw = w - 8, sh = h - 14;
    ctx.fillStyle = isSnow ? "#1a1a1a" : "#0e1a12";
    ctx.fillRect(sx, sy, sw, sh);
    if (isSnow) {
      for (let i = 0; i < 18; i++) {
        const nx = sx + ((i * 17 + Math.floor(t * 0.07)) % sw);
        const ny = sy + ((i * 11 + Math.floor(t * 0.11)) % sh);
        ctx.fillStyle = i % 3 === 0 ? "#e8e8e8" : "#666";
        ctx.fillRect(nx, ny, 1 + (i % 2), 1);
      }
      if (Math.floor(t / 40) % 7 === 0) {
        ctx.fillStyle = "rgba(200,200,200,0.35)";
        ctx.fillRect(sx, sy + (Math.floor(t / 3) % sh), sw, 2);
      }
    } else {
      ctx.fillStyle = "#1a2e22";
      ctx.fillRect(sx, sy, sw, sh);
      const phase = Math.floor(t / 30) % 4;
      ctx.fillStyle = "rgba(120,180,130,0.45)";
      if (phase === 0) { ctx.fillRect(sx + 2, sy + 4, 4, 6); ctx.fillRect(sx + 8, sy + 10, 6, 3); }
      else if (phase === 1) { ctx.fillRect(sx + 3, sy + 6, 5, 5); }
      else if (phase === 2) { ctx.fillRect(sx + 6, sy + 3, 3, 8); ctx.fillRect(sx + 2, sy + 12, 7, 2); }
      if (Math.floor(t / 55) % 5 === 0) {
        ctx.fillStyle = "rgba(80,120,90,0.5)";
        ctx.fillRect(sx, sy + sh / 2 - 1, sw, 3);
      }
    }
    ctx.strokeStyle = isSnow ? "#6a5a40" : "#2a2e2c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(isSnow ? 4 : -3, h / 2 + 10);
    ctx.stroke();
    ctx.fillStyle = "#2a2a28";
    ctx.fillRect(-6, h / 2 - 8, 12, 3);
    ctx.restore();
  }

  function drawSeatMushroom(ctx, x, y, seed) {
    const s = 0.7 + (seed % 3) * 0.15;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.fillStyle = seed % 2 ? "#6b5a3a" : "#5a4a32";
    ctx.fillRect(-2 * s, 0, 4 * s, 5 * s);
    ctx.fillStyle = seed % 3 === 0 ? "#8a9a6a" : "#7a6a4a";
    ctx.beginPath();
    ctx.ellipse(0, -1 * s, 5 * s, 3 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTransportPassengers(ctx, type, t) {
    const seats = [];
    if (type === "train") {
      for (let i = 0; i < 5; i++) {
        seats.push({ x: 90 + i * 145, y: 430, side: "left" });
        seats.push({ x: 90 + i * 145, y: 490, side: "right" });
      }
    } else if (type === "bus") {
      for (let i = 0; i < 6; i++) {
        seats.push({ x: 100 + i * 120, y: 440, side: "left" });
        seats.push({ x: 100 + i * 120, y: 500, side: "right" });
      }
    } else if (type === "suburbantrain") {
      for (let i = 0; i < 5; i++) {
        seats.push({ x: 80 + i * 160, y: 435, side: "left" });
        seats.push({ x: 80 + i * 160, y: 495, side: "right" });
      }
    }
    seats.forEach((s) => {
      ctx.fillStyle = "#2a3a30";
      ctx.fillRect(s.x - 22, s.y - 18, 44, 14);
      ctx.fillStyle = "#3a4e42";
      ctx.fillRect(s.x - 20, s.y - 16, 40, 10);
    });
    const monitorSlots = type === "train" ? [1, 6] : type === "bus" ? [2, 8] : [0, 7];
    monitorSlots.forEach((idx, n) => {
      if (!seats[idx]) return;
      const s = seats[idx];
      drawCRTMonitor(ctx, s.x, s.y - 28, n === 0 ? "snow" : "delayed", t + n * 40);
    });
    const mushSlots = type === "train" ? [3, 5, 9] : type === "bus" ? [1, 4, 10] : [2, 5];
    mushSlots.forEach((idx, n) => {
      if (!seats[idx]) return;
      drawSeatMushroom(ctx, seats[idx].x + 18, seats[idx].y + 6, n + idx);
    });
  }

  const ENTITY_DEFS = {
    "A-01": { id: "A-01", name: "Тётушка из ягодного рукава", location: "osinovaya", title: "ТЁТУШКА ИЗ ЯГОДНОГО РУКАВА", note: "Стоит у кустов. Перебирает содержимое рукава, будто считает ягоды. Не предлагает их.", size: 22 },
    "A-02": { id: "A-02", name: "Сухой альтиас", location: "osinovaya", title: "СУХОЙ АЛЬТИАС", note: "Высокий тонкий силуэт между стволами. При повторном взгляде оказывается чуть в стороне.", size: 36 },
    "S-01": { id: "S-01", name: "Певчий пень", location: "shuvalovsky", title: "ПЕВЧИЙ ПЕНЬ", note: "Широкий пень с маленьким лицом на срезе. Иногда будто поёт — звук приходит с задержкой.", size: 28 },
    "S-02": { id: "S-02", name: "Свернувшийся проводник", location: "shuvalovsky", title: "СВЕРНУВШИЙСЯ ПРОВОДНИК", note: "Фигура в слишком большом плаще. Капюшон складывается внутрь. Не указывает путь.", size: 30 },
    "K-01": { id: "K-01", name: "Мать мелкой воды", location: "komarovo", title: "МАТЬ МЕЛКОЙ ВОДЫ — VESI-EMÄ", note: "Стоит на мелководье. Нижняя часть растворяется в воде. Смотрит не на вас, а на отражение.", size: 34 },
    "K-02": { id: "K-02", name: "Собиратель береговой линии", location: "komarovo", title: "СОБИРАТЕЛЬ БЕРЕГОВОЙ ЛИНИИ", note: "Маленькая фигура из плоских камней. Перекладывает гальку, строит насыпь, разбирает её снова.", size: 20 }
  };

  const ENTITY_PLACEMENTS = {
    osinovayaFreeWalk: [ { def: "A-01", x: 220, y: 310 }, { def: "A-02", x: 710, y: 180 } ],
    osinovayaWetland: [{ def: "A-01", x: 340, y: 280 }],
    osinovayaKames: [{ def: "A-02", x: 620, y: 220 }],
    osinovayaLakes: [{ def: "A-01", x: 480, y: 200 }],
    osinovayaEstate: [{ def: "A-02", x: 700, y: 260 }],
    osinovayaSouth: [{ def: "A-01", x: 300, y: 360 }],
    shuvalovskyFreeWalk: [ { def: "S-01", x: 360, y: 340 }, { def: "S-02", x: 680, y: 200 } ],
    shuvalovskyOldParnassus: [{ def: "S-01", x: 420, y: 280 }],
    shuvalovskyNewParnassus: [{ def: "S-02", x: 550, y: 240 }],
    shuvalovskyTufa: [{ def: "S-01", x: 480, y: 300 }],
    shuvalovskyPalace: [{ def: "S-02", x: 600, y: 220 }],
    shuvalovskyStarozhilovka: [{ def: "S-01", x: 400, y: 320 }],
    komarovoFreeWalk: [ { def: "K-01", x: 480, y: 420 }, { def: "K-02", x: 200, y: 360 } ],
    komarovoShoreFree: [{ def: "K-01", x: 500, y: 400 }],
    komarovoDunesFree: [{ def: "K-02", x: 320, y: 300 }],
    komarovoForestFree: [{ def: "K-02", x: 600, y: 260 }],
    komarovoVillaFree: [{ def: "K-01", x: 450, y: 380 }],
    komarovoLittorinaFree: [{ def: "K-02", x: 280, y: 340 }]
  };

  function getEntitiesForScene(type) {
    return (ENTITY_PLACEMENTS[type] || []).map((p) => {
      const def = ENTITY_DEFS[p.def];
      return { id: def.id, x: p.x, y: p.y, def, seen: false, phase: Math.random() * 100 };
    });
  }

  function drawEntity(ctx, ent, t) {
    const d = ent.def;
    const x = Math.round(ent.x), y = Math.round(ent.y);
    const phase = t * 0.02 + ent.phase;
    ctx.save();
    ctx.translate(x, y);
    if (d.id === "A-01") {
      ctx.fillStyle = "#8a7a9a"; ctx.fillRect(-8, -18, 16, 22);
      ctx.fillStyle = "#6a5a7a"; ctx.fillRect(-10, -6, 6, 20);
      ctx.fillStyle = "#8a2a4a"; ctx.fillRect(-9, 2, 3, 3); ctx.fillRect(-7, 6, 2, 2);
      ctx.fillStyle = "#c07090"; ctx.fillRect(-8, -2, 2, 2);
      ctx.fillStyle = "#a89878"; ctx.fillRect(-5, -26, 10, 10);
      ctx.fillStyle = "#1a1a14"; ctx.fillRect(-3, -23, 2, 2); ctx.fillRect(1, -23, 2, 2);
      ctx.fillStyle = "#5a6a4a"; ctx.fillRect(-6, -30, 2, 5); ctx.fillRect(3, -29, 2, 4);
    } else if (d.id === "A-02") {
      const sway = Math.sin(phase * 0.4) * 1.5;
      ctx.fillStyle = "#c8c0b0";
      ctx.fillRect(-4 + sway, -40, 5, 42); ctx.fillRect(2, -38, 4, 40); ctx.fillRect(-8, -36, 4, 38);
      ctx.fillStyle = "#d8d0c0"; ctx.fillRect(-6, -50, 12, 12);
      if (Math.floor(phase) % 9 < 3) { ctx.fillStyle = "#1a1810"; ctx.fillRect(-3, -46, 2, 2); ctx.fillRect(2, -46, 2, 2); }
      ctx.fillStyle = "#6a7a5a"; ctx.fillRect(-12, 0, 8, 4); ctx.fillRect(4, 0, 8, 4);
    } else if (d.id === "S-01") {
      ctx.fillStyle = "#4a3a28"; ctx.fillRect(-16, -8, 32, 18);
      ctx.fillStyle = "#6a5a40"; ctx.fillRect(-14, -6, 28, 14);
      ctx.fillStyle = "#c8b890"; ctx.beginPath(); ctx.ellipse(0, -8, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#a09070"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, -8, 9, 3.5, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#3a2a18"; ctx.fillRect(-3, -11, 2, 2); ctx.fillRect(2, -11, 2, 2);
      const open = 1 + Math.sin(phase * 0.3) * 1.5; ctx.fillRect(-2, -7, 4, open);
      if (Math.sin(phase * 0.3) > 0.6) { ctx.fillStyle = "rgba(180,140,120,0.35)"; ctx.fillRect(-3, -8, 6, 3); }
    } else if (d.id === "S-02") {
      ctx.fillStyle = "#6a7a8a";
      ctx.beginPath(); ctx.moveTo(-14, 4); ctx.lineTo(-18, -20); ctx.lineTo(0, -28); ctx.lineTo(16, -18); ctx.lineTo(12, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#2a3038"; ctx.fillRect(-6, -26, 12, 10);
      const noiseY = -22 + Math.sin(phase * 0.5);
      ctx.fillStyle = "#4a5a68"; ctx.fillRect(-4, noiseY, 8, 5);
      for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#7a8a98" : "#3a4a58"; ctx.fillRect(-3 + (i % 3) * 3, noiseY + (i % 2) * 2, 2, 1); }
      ctx.strokeStyle = "rgba(180,160,200,0.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(10, 2); ctx.lineTo(22, 8); ctx.stroke();
    } else if (d.id === "K-01") {
      ctx.fillStyle = "rgba(120,160,170,0.35)"; ctx.beginPath(); ctx.ellipse(0, 8, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(100,150,160,0.5)"; ctx.fillRect(-8, -8, 16, 16);
      ctx.fillStyle = "rgba(140,170,180,0.7)"; ctx.fillRect(-7, -22, 14, 16);
      ctx.fillStyle = "rgba(160,190,200,0.55)"; ctx.fillRect(-6, -28, 12, 10);
      ctx.fillStyle = "rgba(180,200,210,0.8)"; ctx.fillRect(-6, -36, 12, 10);
      ctx.fillStyle = "#1a2a30"; ctx.fillRect(-4, -33, 2, 2); ctx.fillRect(2, -31, 2, 2);
      ctx.strokeStyle = "rgba(80,120,100,0.7)"; ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-5 + i * 3, -36); ctx.quadraticCurveTo(-8 + i * 4, -44 - Math.sin(phase + i) * 3, -2 + i * 2, -48); ctx.stroke(); }
      if (Math.sin(phase * 0.6) > 0.4) { ctx.globalAlpha = 0.25; ctx.fillStyle = "#8ab0b8"; ctx.fillRect(10, -20, 8, 20); ctx.globalAlpha = 1; }
    } else if (d.id === "K-02") {
      ctx.fillStyle = "#7a7a70"; ctx.fillRect(-6, -4, 12, 8);
      ctx.fillStyle = "#8a8a80"; ctx.fillRect(-8, -10, 16, 7);
      ctx.fillStyle = "#9a9a90"; ctx.fillRect(-5, -16, 10, 7);
      ctx.fillStyle = "#a8a898"; ctx.fillRect(-7, -24, 14, 10);
      ctx.fillStyle = "#3a3a30"; ctx.fillRect(-4, -19, 8, 1);
      ctx.strokeStyle = "#5a4a30"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(-14, -2); ctx.moveTo(6, -8); ctx.lineTo(14, 0); ctx.stroke();
      ctx.fillStyle = "#6a6a60"; ctx.fillRect(-16, -3, 4, 3); ctx.fillRect(13, -1, 4, 3);
      ctx.fillStyle = "rgba(100,140,90,0.5)"; ctx.fillRect(-2, -8, 4, 3);
      ctx.fillStyle = "#c8b890"; ctx.fillRect(-4, -12, 8, 2);
    }
    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.beginPath(); ctx.ellipse(0, 6, d.size * 0.35, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  const LOCATION_FINALE = {
    "001": { title: "ОСИНОВАЯ РОЩА", lines: ["Северная влажная котловина, холмы и цепочка озёр.", "Старый усадебный парк соседствует с лесничеством.", "Здесь лес помнит себя дольше, чем город."] },
    "893": { title: "ШУВАЛОВСКИЙ ПАРК", lines: ["Старый парк с остатками планировки и звёздными аллеями.", "Природа медленно возвращает себе дорожки и пруды.", "Ориентация здесь иногда работает неправильно."] },
    "052": { title: "КОМАРОВСКИЙ БЕРЕГ", lines: ["Песок, дюны, хвойный край и холодная вода.", "Экотропа пересекает шоссе и ведёт к морю.", "Береговая линия каждый раз чуть другая."] }
  };

  global.LIMINAL_BESTIARY = {
    drawTransportPassengers,
    drawCRTMonitor,
    getEntitiesForScene,
    drawEntity,
    ENTITY_DEFS,
    LOCATION_FINALE
  };
})(typeof window !== "undefined" ? window : globalThis);
