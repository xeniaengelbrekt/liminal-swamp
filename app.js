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

const metroLines = [
  { name: "LINE 1 · RED", stations: ["Девяткино","Гражданский проспект","Академическая","Политехническая","Площадь Мужества","Лесная","Выборгская","Площадь Ленина","Чернышевская","Площадь Восстания","Владимирская","Пушкинская","Технологический институт","Балтийская","Нарвская","Кировский завод","Автово","Ленинский проспект","Проспект Ветеранов"] },
  { name: "LINE 2 · BLUE", stations: ["Парнас","Проспект Просвещения","Озерки","Удельная","Пионерская","Чёрная речка","Петроградская","Горьковская","Невский проспект","Сенная площадь","Технологический институт","Фрунзенская","Московские ворота","Электросила","Парк Победы","Московская","Звёздная","Купчино"] },
  { name: "LINE 3 · GREEN", stations: ["Беговая","Зенит","Приморская","Василеостровская","Гостиный двор","Маяковская","Площадь Александра Невского","Елизаровская","Ломоносовская","Пролетарская","Обухово","Рыбацкое"] },
  { name: "LINE 4 · ORANGE", stations: ["Горный институт","Спасская","Достоевская","Лиговский проспект","Площадь Александра Невского","Новочеркасская","Ладожская","Проспект Большевиков","Улица Дыбенко"] },
  { name: "LINE 5 · VIOLET", stations: ["Комендантский проспект","Старая Деревня","Крестовский остров","Чкаловская","Спортивная","Адмиралтейская","Садовая","Звенигородская","Обводный канал","Волковская","Бухарестская","Международная","Проспект Славы","Дунайская","Шушары"] },
  { name: "LINE 6 · BROWN", stations: ["Путиловская","Юго-Западная"] }
];

function showStationChoice(code) {
  const panel = document.querySelector(".journey-panel");
  const groups = metroLines.map(line => "<optgroup label=\"" + line.name + "\">" + line.stations.map(station => "<option value=\"" + station + "\" " + (station === "Проспект Просвещения" ? "selected" : "") + ">" + station + "</option>").join("") + "</optgroup>").join("");
  panel.innerHTML = '<p class="eyebrow">LOCAL DEPARTURE // RECORD ' + code + '</p><h2>WHERE DO YOU<br><em>GET ON?</em></h2><p class="journey-copy">Choose any metro station in Saint Petersburg. The route will lead to Prospekt Prosveshcheniya, where the forest-bound bus departs.</p><label class="station-label" for="metro-station">YOUR METRO STATION</label><select id="metro-station" class="station-select">' + groups + '</select><p class="station-note">75 stations · 6 lines · including the new Krasnoselsko-Kalinin line.</p><button class="start-button" id="confirm-station">CONFIRM DEPARTURE ↗</button><button class="text-button" id="back-choice">← BACK</button>';
  panel.querySelector("#confirm-station").addEventListener("click", () => {
    const station = panel.querySelector("#metro-station").value;
    const metroLeg = station === "Проспект Просвещения" ? "Already at Prospekt Prosveshcheniya" : "Metro from " + station + " to Prospekt Prosveshcheniya";
    showRouteIntro(code, station.toUpperCase() + " METRO", metroLeg + " → bus 148 → Osinovaya Roshcha");
  });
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
  panel.innerHTML = '<p class="eyebrow">FIELD SIMULATION // 001</p><h2>FIND THE<br><em>BUS STOP.</em></h2><p class="journey-copy">Use ← → or A / D to walk. On a phone, use the controls below. Find the glowing stop sign.</p><div class="game-frame"><canvas id="walk-game" width="640" height="360" aria-label="Pixel scene: a frog walking through a snowy city street"></canvas><div class="game-hud"><span>START: ' + start + '</span><span>DESTINATION: 001</span></div></div><div class="touch-controls"><button data-move="-1">←</button><button data-move="1">→</button></div><p id="game-message" class="game-message" aria-live="polite">THE CITY IS QUIET. KEEP WALKING.</p><button class="start-button" id="board-bus" hidden>BOARD BUS 148 ↗</button><button class="text-button" id="restart-game">↻ RESTART SCENE</button>';
  const canvas=panel.querySelector("#walk-game"), ctx=canvas.getContext("2d"), message=panel.querySelector("#game-message"), boardButton=panel.querySelector("#board-bus");
  let frogX=64, reached=false;
  const draw=()=>{
    ctx.fillStyle="#b8c5bb";ctx.fillRect(0,0,640,360);ctx.fillStyle="#7b8d82";ctx.fillRect(0,230,640,130);ctx.fillStyle="#dce5dc";ctx.fillRect(0,0,640,230);
    for(let b=0;b<3;b++){const x=25+b*205;ctx.fillStyle="#687a72";ctx.fillRect(x,78,165,152);ctx.fillStyle="#87988d";ctx.fillRect(x+8,88,149,142);for(let r=0;r<4;r++)for(let c=0;c<5;c++){ctx.fillStyle=(r+c+b)%4===0?"#d7d69b":"#35483f";ctx.fillRect(x+18+c*27,101+r*29,13,17);}}
    ctx.fillStyle="#eef0e8";ctx.fillRect(0,220,640,18);ctx.fillStyle="#59665f";ctx.fillRect(0,274,640,86);ctx.fillStyle="#d5d9c9";for(let x=0;x<640;x+=70)ctx.fillRect(x,314,35,3);
    ctx.fillStyle="#293d34";ctx.fillRect(525,175,5,65);ctx.fillStyle="#b7f34b";ctx.fillRect(510,155,35,30);ctx.fillStyle="#142016";ctx.fillRect(520,160,15,20);ctx.font="bold 12px monospace";ctx.fillText("BUS",512,149);
    ctx.fillStyle="#1e3426";ctx.fillRect(frogX+5,249,30,8);ctx.fillStyle="#8ebd48";ctx.fillRect(frogX,220,40,27);ctx.fillRect(frogX+3,213,13,12);ctx.fillRect(frogX+24,213,13,12);ctx.fillStyle="#101611";ctx.fillRect(frogX+8,217,4,5);ctx.fillRect(frogX+28,217,4,5);
    if(reached){ctx.fillStyle="rgba(10,18,12,.82)";ctx.fillRect(90,92,460,125);ctx.fillStyle="#b7f34b";ctx.font="bold 20px monospace";ctx.fillText("BUS STOP FOUND",215,132);ctx.fillStyle="#e7eadf";ctx.font="12px monospace";ctx.fillText("THE BUS IS WAITING.",245,158);ctx.fillText("BOARD WHEN YOU ARE READY.",218,180);}
  };
  const boardBus=()=>{if(!reached)return;window.removeEventListener("keydown",keydown);startBusScene(code,start);};
  const move=direction=>{if(reached)return;frogX=Math.max(8,Math.min(570,frogX+direction*12));if(frogX>=485){reached=true;message.textContent="STOP FOUND. THE BUS TO OSINOVAYA ROSHCHA IS WAITING.";boardButton.hidden=false;}draw();};
  const keydown=event=>{if(["ArrowLeft","ArrowRight","a","d","A","D"].includes(event.key))event.preventDefault();if(event.key==="ArrowRight"||event.key.toLowerCase()==="d")move(1);if(event.key==="ArrowLeft"||event.key.toLowerCase()==="a")move(-1);if(reached&&(event.key==="Enter"||event.key===" "))boardBus();};
  window.addEventListener("keydown",keydown);
  panel.querySelectorAll("[data-move]").forEach(button=>{button.addEventListener("click",()=>move(Number(button.dataset.move)));button.addEventListener("pointerdown",()=>{button.dataset.timer=String(window.setInterval(()=>move(Number(button.dataset.move)),130));});["pointerup","pointerleave","pointercancel"].forEach(name=>button.addEventListener(name,()=>{if(button.dataset.timer)window.clearInterval(Number(button.dataset.timer));}));});
  boardButton.addEventListener("click",boardBus);panel.querySelector("#restart-game").addEventListener("click",()=>{window.removeEventListener("keydown",keydown);startWalkScene(code,start);});draw();
}

function startBusScene(code,start){
  const panel=document.querySelector(".journey-panel");
  panel.innerHTML='<p class="eyebrow">TRANSIT LOG // 148</p><h2>THE CITY<br><em>FADES AWAY.</em></h2><p class="journey-copy">The bus rattles north. Panel buildings give way to low houses, then to the dark line of trees.</p><div class="game-frame"><canvas id="bus-game" width="640" height="360" aria-label="Pixel art bus interior looking out at a snowy forest road"></canvas><div class="game-hud"><span>ROUTE 148</span><span>OSINOVAYA ROSHCHA · APPROACHING</span></div></div><p class="game-message">A FEW STOPS LATER, THE WINDOWS TURN DARK WITH PINE TREES.</p><button class="start-button" id="leave-bus">GET OFF THE BUS ↗</button>';
  const ctx=panel.querySelector("#bus-game").getContext("2d");ctx.fillStyle="#17221b";ctx.fillRect(0,0,640,360);ctx.fillStyle="#d8e2d7";ctx.fillRect(0,0,640,180);
  for(let i=0;i<13;i++){const x=i*55-10;ctx.fillStyle="#263f30";ctx.beginPath();ctx.moveTo(x,205);ctx.lineTo(x+28,65+(i%3)*20);ctx.lineTo(x+56,205);ctx.fill();ctx.fillStyle="#e8eee6";ctx.fillRect(x+23,75+(i%3)*20,10,7);}
  ctx.fillStyle="#28332d";ctx.fillRect(0,205,640,155);ctx.fillStyle="#59645b";ctx.fillRect(0,220,640,140);ctx.fillStyle="#b7f34b";ctx.fillRect(0,0,8,360);ctx.fillRect(632,0,8,360);ctx.fillStyle="#d6b77c";ctx.fillRect(40,245,560,12);ctx.fillStyle="#1c2a21";ctx.fillRect(40,257,560,103);ctx.fillStyle="#b7f34b";ctx.font="bold 18px monospace";ctx.fillText("148",70,295);ctx.fillStyle="#e7eadf";ctx.font="12px monospace";ctx.fillText("OSINOVAYA ROSHCHA",70,322);
  panel.querySelector("#leave-bus").addEventListener("click",()=>startForestScene(code,start));
}

function startForestScene(code,start){
  const panel=document.querySelector(".journey-panel");
  panel.innerHTML='<p class="eyebrow">LOCATION RECORD // 001</p><h2>THE TREES<br><em>ARE CLOSER NOW.</em></h2><p class="journey-copy">You step off the bus. The road is behind you. Follow the snowy path into Osinovaya Roshcha.</p><div class="game-frame"><canvas id="forest-game" width="640" height="360" aria-label="Pixel art snowy path through a pine forest"></canvas><div class="game-hud"><span>LOCATION 001</span><span>OSINOVAYA ROSHCHA</span></div></div><div class="touch-controls"><button data-move="-1">←</button><button data-move="1">→</button></div><p id="forest-message" class="game-message">THE FOREST BEGINS JUST BEYOND THE ROAD.</p><button class="text-button" id="restart-route">↻ RESTART JOURNEY</button>';
  const canvas=panel.querySelector("#forest-game"),ctx=canvas.getContext("2d");let frogX=40,found=false;
  const draw=()=>{ctx.fillStyle="#dce5d8";ctx.fillRect(0,0,640,360);for(let i=0;i<12;i++){const x=i*58-12;ctx.fillStyle="#253d2b";ctx.fillRect(x+20,80,10,190);ctx.beginPath();ctx.moveTo(x,180);ctx.lineTo(x+25,35);ctx.lineTo(x+50,180);ctx.fill();ctx.beginPath();ctx.moveTo(x+2,225);ctx.lineTo(x+25,85);ctx.lineTo(x+48,225);ctx.fill();}ctx.fillStyle="#b8c8ae";ctx.beginPath();ctx.moveTo(235,360);ctx.lineTo(275,170);ctx.lineTo(355,170);ctx.lineTo(420,360);ctx.fill();ctx.fillStyle="#8ebd48";ctx.fillRect(frogX,285,38,26);ctx.fillRect(frogX+3,278,12,12);ctx.fillRect(frogX+24,278,12,12);ctx.fillStyle="#101611";ctx.fillRect(frogX+8,282,4,5);ctx.fillRect(frogX+28,282,4,5);if(found){ctx.fillStyle="rgba(10,18,12,.8)";ctx.fillRect(100,105,440,90);ctx.fillStyle="#b7f34b";ctx.font="bold 20px monospace";ctx.fillText("WELCOME TO THE FOREST",135,145);ctx.fillStyle="#e7eadf";ctx.font="12px monospace";ctx.fillText("LOCATION RECORD 001 // FOUND",185,171);}};
  const move=direction=>{if(found)return;frogX=Math.max(15,Math.min(570,frogX+direction*14));if(frogX>520){found=true;panel.querySelector("#forest-message").textContent="YOU HAVE REACHED THE FIRST FOREST RECORD.";}draw();};
  const keydown=event=>{if(["ArrowLeft","ArrowRight","a","d","A","D"].includes(event.key))event.preventDefault();if(event.key==="ArrowRight"||event.key.toLowerCase()==="d")move(1);if(event.key==="ArrowLeft"||event.key.toLowerCase()==="a")move(-1);};window.addEventListener("keydown",keydown);
  panel.querySelectorAll("[data-move]").forEach(button=>{button.addEventListener("click",()=>move(Number(button.dataset.move)));button.addEventListener("pointerdown",()=>{button.dataset.timer=String(window.setInterval(()=>move(Number(button.dataset.move)),130));});["pointerup","pointerleave","pointercancel"].forEach(name=>button.addEventListener(name,()=>{if(button.dataset.timer)window.clearInterval(Number(button.dataset.timer));}));});
  panel.querySelector("#restart-route").addEventListener("click",()=>{window.removeEventListener("keydown",keydown);startWalkScene(code,start);});draw();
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
