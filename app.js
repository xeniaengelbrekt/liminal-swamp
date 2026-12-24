const records = new Set(["001", "893", "052", "531", "970", "319", "725"]);
const form = document.querySelector("#code-form");
const input = document.querySelector("#location-code");
const feedback = document.querySelector("#feedback");
const entry = document.querySelector(".entry");

input.addEventListener("input", () => {
  input.value = input.value.replace(/\D/g, "").slice(0, 3);
  feedback.hidden = true;
});

function showFeedback(title, message, detail = "", isError = false) {
  feedback.hidden = false;
  feedback.className = isError ? "feedback error" : "feedback";
  feedback.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = title;
  const body = document.createElement("div");
  body.textContent = message;
  feedback.append(heading, body);
  if (detail) {
    const sub = document.createElement("div");
    sub.className = "sub";
    sub.textContent = detail;
    feedback.append(sub);
  }
}

function showDepartureChoice(code) {
  form.hidden = true;
  document.querySelector(".intro").hidden = true;
  feedback.hidden = true;
  const panel = document.createElement("section");
  panel.className = "journey-panel";
  panel.innerHTML = `
    <p class="eyebrow">RECORD ${code} // ACCESS GRANTED</p>
    <h2>HOW DOES YOUR<br><em>JOURNEY</em> BEGIN?</h2>
    <p class="journey-copy">Choose your point of arrival. The destination remains classified.</p>
    <div class="choice-list">
      <button class="choice" data-start="local"><span>01</span><b>I LIVE IN SAINT PETERSBURG</b><small>Start from the metro network</small></button>
      <button class="choice" data-start="visitor"><span>02</span><b>I ARRIVED FROM ANOTHER CITY</b><small>Start at Moskovsky Railway Station</small></button>
    </div>
    <p class="hint">YOUR POSTCARD KNOWS THE DESTINATION. YOU CHOOSE THE BEGINNING.</p>`;
  entry.append(panel);
  panel.querySelectorAll("[data-start]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.start === "local") showStationChoice(code);
      else showRouteIntro(code, "MOSKOVSKY RAILWAY STATION", "Arriving by train");
    });
  });
}

function showStationChoice(code) {
  const panel = document.querySelector(".journey-panel");
  panel.innerHTML = `
    <p class="eyebrow">LOCAL DEPARTURE // RECORD ${code}</p>
    <h2>SELECT YOUR<br><em>STARTING POINT</em></h2>
    <p class="journey-copy">For this first journey, the route begins at Prospekt Prosveshcheniya.</p>
    <div class="choice-list">
      <button class="choice selected" data-station="PROSPEKT PROSVESHCHENIYA"><span>01</span><b>PROSPEKT PROSVESHCHENIYA</b><small>Recommended starting station</small></button>
    </div>
    <button class="text-button" id="back-choice">← BACK</button>`;
  panel.querySelector("[data-station]").addEventListener("click", () => showRouteIntro(code, "PROSPEKT PROSVESHCHENIYA METRO", "Metro → bus 148 → Osinovaya Roshcha"));
  panel.querySelector("#back-choice").addEventListener("click", () => showDepartureChoice(code));
}

function showRouteIntro(code, start, route) {
  const panel = document.querySelector(".journey-panel");
  panel.innerHTML = `
    <p class="eyebrow">ROUTE PREPARED // RECORD ${code}</p>
    <h2>THE FOREST<br><em>IS CALLING.</em></h2>
    <div class="route-ticket">
      <span>STARTING POINT</span><b>${start}</b>
      <span>KNOWN TRANSPORT</span><b>BUS 148 · TOWARDS OSINOVAYA ROSHCHA</b>
      <span>ROUTE</span><b>${route}</b>
    </div>
    <p class="journey-copy">A real-world route, retold as a small pixel journey. Follow the signs and find the bus stop.</p>
    <button class="start-button" id="begin-game">BEGIN JOURNEY ↗</button>`;
  panel.querySelector("#begin-game").addEventListener("click", () => startWalkScene(code, start));
}

function startWalkScene(code, start) {
  const panel = document.querySelector(".journey-panel");
  panel.innerHTML = `
    <p class="eyebrow">FIELD SIMULATION // 001</p>
    <h2>FIND THE<br><em>BUS STOP.</em></h2>
    <p class="journey-copy">Use ← → or A / D to walk. On a phone, use the controls below. Find the glowing stop sign.</p>
    <div class="game-frame">
      <canvas id="walk-game" width="640" height="360" aria-label="Pixel scene: a frog walking through a snowy city street"></canvas>
      <div class="game-hud"><span>START: ${start}</span><span>DESTINATION: 001</span></div>
    </div>
    <div class="touch-controls"><button data-move="-1">←</button><button data-move="1">→</button></div>
    <p id="game-message" class="game-message" aria-live="polite">THE CITY IS QUIET. KEEP WALKING.</p>
    <button class="text-button" id="restart-game">↻ RESTART SCENE</button>`;
  const canvas = panel.querySelector("#walk-game");
  const ctx = canvas.getContext("2d");
  const message = panel.querySelector("#game-message");
  let frogX = 64;
  let reached = false;
  const keys = new Set();
  const draw = () => {
    ctx.fillStyle = "#b8c5bb"; ctx.fillRect(0, 0, 640, 360);
    ctx.fillStyle = "#7b8d82"; ctx.fillRect(0, 230, 640, 130);
    ctx.fillStyle = "#dce5dc"; ctx.fillRect(0, 0, 640, 230);
    // panel buildings
    for (let b = 0; b < 3; b++) {
      const x = 25 + b * 205;
      ctx.fillStyle = "#687a72"; ctx.fillRect(x, 78, 165, 152);
      ctx.fillStyle = "#87988d"; ctx.fillRect(x + 8, 88, 149, 142);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
        ctx.fillStyle = (r + c + b) % 4 === 0 ? "#d7d69b" : "#35483f";
        ctx.fillRect(x + 18 + c * 27, 101 + r * 29, 13, 17);
      }
      ctx.fillStyle = "#dce5dc"; ctx.fillRect(x, 70, 165, 8);
    }
    // snowy sidewalk and road
    ctx.fillStyle = "#eef0e8"; ctx.fillRect(0, 220, 640, 18);
    ctx.fillStyle = "#59665f"; ctx.fillRect(0, 274, 640, 86);
    ctx.fillStyle = "#d5d9c9"; for (let x = 0; x < 640; x += 70) ctx.fillRect(x, 314, 35, 3);
    // bus stop sign
    ctx.fillStyle = "#293d34"; ctx.fillRect(525, 175, 5, 65);
    ctx.fillStyle = "#b7f34b"; ctx.fillRect(510, 155, 35, 30);
    ctx.fillStyle = "#142016"; ctx.fillRect(520, 160, 15, 20);
    ctx.fillStyle = "#142016"; ctx.font = "bold 12px monospace"; ctx.fillText("BUS", 512, 149);
    // frog
    ctx.fillStyle = "#1e3426"; ctx.fillRect(frogX + 5, 249, 30, 8);
    ctx.fillStyle = "#8ebd48"; ctx.fillRect(frogX, 220, 40, 27);
    ctx.fillRect(frogX + 3, 213, 13, 12); ctx.fillRect(frogX + 24, 213, 13, 12);
    ctx.fillStyle = "#101611"; ctx.fillRect(frogX + 8, 217, 4, 5); ctx.fillRect(frogX + 28, 217, 4, 5);
    ctx.fillStyle = "#dce5dc"; ctx.fillRect(frogX + 15, 235, 12, 2);
    ctx.fillStyle = "#314a39"; ctx.fillRect(0, 0, 640, 5);
    if (reached) {
      ctx.fillStyle = "rgba(10,18,12,.78)"; ctx.fillRect(100, 105, 440, 95);
      ctx.fillStyle = "#b7f34b"; ctx.font = "bold 20px monospace"; ctx.fillText("BUS STOP FOUND", 215, 145);
      ctx.fillStyle = "#e7eadf"; ctx.font = "12px monospace"; ctx.fillText("NEXT: BOARD BUS 148", 225, 171);
    }
  };
  const move = direction => {
    if (reached) return;
    frogX = Math.max(8, Math.min(570, frogX + direction * 12));
    if (frogX >= 485) {
      reached = true;
      message.textContent = "STOP FOUND. NEXT STEP: BOARD BUS 148 TOWARDS OSINOVAYA ROSHCHA.";
    }
    draw();
  };
  const keydown = event => {
    if (["ArrowLeft", "ArrowRight", "a", "d", "A", "D"].includes(event.key)) event.preventDefault();
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") move(1);
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") move(-1);
  };
  window.addEventListener("keydown", keydown);
  panel.querySelectorAll("[data-move]").forEach(button => {
    button.addEventListener("click", () => move(Number(button.dataset.move)));
    button.addEventListener("pointerdown", () => {
      button.dataset.timer = String(window.setInterval(() => move(Number(button.dataset.move)), 130));
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(name => button.addEventListener(name, () => {
      if (button.dataset.timer) window.clearInterval(Number(button.dataset.timer));
    }));
  });
  panel.querySelector("#restart-game").addEventListener("click", () => {
    window.removeEventListener("keydown", keydown);
    startWalkScene(code, start);
  });
  draw();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const code = input.value.trim();
  if (!/^\d{3}$/.test(code)) {
    showFeedback("INVALID CODE FORMAT", "Please enter the three digits printed on your postcard.", "LOCATION RECORDS REQUIRE EXACTLY THREE DIGITS.", true);
    input.focus(); return;
  }
  if (code === "404") {
    showFeedback("ANOMALY RECORD RECOGNIZED", "FOREST NOT FOUND.", "This record is known to the archive. Its destination remains classified.", true); return;
  }
  if (!records.has(code)) {
    showFeedback("ERROR 404 // RECORD NOT FOUND", "No location record matches this code.", "Check the number on your postcard and try again.", true); return;
  }
  if (code !== "001") {
    showFeedback("RECORD FOUND // " + code, "This location is registered in the archive.", "ROUTE ACCESS: NOT YET AVAILABLE. The archive is still mapping this destination."); return;
  }
  showDepartureChoice(code);
});
