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
    <p class="journey-copy">The destination is sealed. Choose where your journey begins.</p>
    <div class="choice-list">
      <button class="choice" data-start="local"><span>01</span><b>I LIVE IN SAINT PETERSBURG</b><small>Start from a metro station</small></button>
      <button class="choice" data-start="visitor"><span>02</span><b>I ARRIVED FROM ANOTHER CITY</b><small>Start at Moskovsky Railway Station</small></button>
    </div>
    <p class="hint">THE ARCHIVE KNOWS THE WAY. YOU ONLY NEED TO FOLLOW IT.</p>`;
  entry.append(panel);
  panel.querySelector('[data-start="local"]').addEventListener("click", () => showStationChoice(code));
  panel.querySelector('[data-start="visitor"]').addEventListener("click", () => showRouteIntro(code, "MOSKOVSKY RAILWAY STATION", ["Arrive at the city", "Find the metro entrance"]));
}

const metroLines = [
 {id:"1",name:"LINE 1 · RED",stations:["Devyatkino","Grazhdansky Prospekt","Akademicheskaya","Polytekhnicheskaya","Ploshchad Muzhestva","Lesnaya","Vyborgskaya","Ploshchad Lenina","Chernyshevskaya","Ploshchad Vosstaniya","Vladimirskaya","Pushkinskaya","Tekhnologichesky Institut","Baltiyskaya","Narvskaya","Kirovsky Zavod","Avtovo","Leninsky Prospekt","Prospekt Veteranov"]},
 {id:"2",name:"LINE 2 · BLUE",stations:["Parnas","Prospekt Prosveshcheniya","Ozerki","Udelnaya","Pionerskaya","Chyornaya Rechka","Petrogradskaya","Gorkovskaya","Nevsky Prospekt","Sennaya Ploshchad","Tekhnologichesky Institut","Frunzenskaya","Moskovskie Vorota","Elektrosila","Park Pobedy","Moskovskaya","Zvezdnaya","Kupchino"]},
 {id:"3",name:"LINE 3 · GREEN",stations:["Begovaya","Zenit","Primorskaya","Vasileostrovskaya","Gostiny Dvor","Mayakovskaya","Ploshchad Aleksandra Nevskogo","Yelizarovskaya","Lomonosovskaya","Proletarskaya","Obukhovo","Rybatskoye"]},
 {id:"4",name:"LINE 4 · ORANGE",stations:["Gorny Institut","Spasskaya","Dostoyevskaya","Ligovsky Prospekt","Ploshchad Aleksandra Nevskogo","Novocherkasskaya","Ladozhskaya","Prospekt Bolshevikov","Ulitsa Dybenko"]},
 {id:"5",name:"LINE 5 · PURPLE",stations:["Komendantsky Prospekt","Staraya Derevnya","Krestovsky Ostrov","Chkalovskaya","Sportivnaya","Admiralteyskaya","Sadovaya","Zvenigorodskaya","Obvodny Kanal","Volkovskaya","Bukharestskaya","Mezhdunarodnaya","Prospekt Slavy","Dunayskaya","Shushary"]},
 {id:"6",name:"LINE 6 · BROWN",stations:["Putilovskaya","Yugo-Zapadnaya"]}
];

function metroPath(from) {
  const graph = new Map();
  const add = (a,b,line) => {
    if(!graph.has(a)) graph.set(a,[]);
    graph.get(a).push({to:b,line});
  };
  metroLines.forEach(line => {
    line.stations.forEach((station,i) => {
      if(i>0) add(station,line.stations[i-1],line.id);
      if(i<line.stations.length-1) add(station,line.stations[i+1],line.id);
    });
  });
  const interchanges = [
    ["Ploshchad Vosstaniya","Mayakovskaya"],
    ["Nevsky Prospekt","Gostiny Dvor"],
    ["Sennaya Ploshchad","Spasskaya"],
    ["Dostoyevskaya","Vladimirskaya"],
    ["Ploshchad Aleksandra Nevskogo","Ploshchad Aleksandra Nevskogo"],
    ["Tekhnologichesky Institut","Tekhnologichesky Institut"],
    ["Sadovaya","Sennaya Ploshchad"],
    ["Sadovaya","Spasskaya"],
    ["Zvenigorodskaya","Pushkinskaya"],
    ["Kirovsky Zavod","Putilovskaya"]
  ];
  interchanges.forEach(([a,b])=>{if(a!==b){add(a,b,"transfer");add(b,a,"transfer");}});
  const target="Prospekt Prosveshcheniya";
  const dist=new Map([[from,0]]), prev=new Map(), visited=new Set();
  while(true){
    let current=null, best=Infinity;
    for(const [node,d] of dist){if(!visited.has(node)&&d<best){best=d;current=node;}}
    if(current===null||current===target)break;
    visited.add(current);
    (graph.get(current)||[]).forEach(edge=>{
      const cost=best+(edge.line==="transfer"?1:1);
      if(cost<(dist.get(edge.to)??Infinity)){dist.set(edge.to,cost);prev.set(edge.to,{from:current,line:edge.line});}
    });
  }
  if(!dist.has(target)) return [from,target];
  const path=[target];let cursor=target;
  while(cursor!==from){const p=prev.get(cursor);if(!p)break;cursor=p.from;path.unshift(cursor);}
  return path;
}

function showStationChoice(code) {
  const panel=document.querySelector(".journey-panel");
  const groups=metroLines.map(line=>'<optgroup label="'+line.name+'">'+line.stations.map(station=>'<option value="'+station+'" '+(station==="Parnas"?"selected":"")+'>'+station+'</option>').join("")+'</optgroup>').join("");
  panel.innerHTML='<p class="eyebrow">LOCAL DEPARTURE // RECORD '+code+'</p><h2>WHERE DO YOU<br><em>GET ON?</em></h2><p class="journey-copy">Choose your starting station. The archive will guide you to the next connection.</p><label class="station-label" for="metro-station">YOUR METRO STATION</label><select id="metro-station" class="station-select">'+groups+'</select><p class="station-note">SAINT PETERSBURG METRO · SELECT A STATION</p><button class="start-button" id="confirm-station">PLAN MY JOURNEY ↗</button><button class="text-button" id="back-choice">← BACK</button>';
  panel.querySelector("#confirm-station").addEventListener("click",()=>{
    const station=panel.querySelector("#metro-station").value;
    const path=metroPath(station);
    const steps=path.length>1?path.slice(1).map((name,i)=>"Stop "+(i+1)+": "+name):["You are already at the required station"];
    showRouteIntro(code,station,steps);
  });
  panel.querySelector("#back-choice").addEventListener("click",()=>showDepartureChoice(code));
}

function showRouteIntro(code,start,steps) {
  const panel=document.querySelector(".journey-panel");
  const firstConnection=steps[0]||"Proceed to the next connection";
  panel.innerHTML='<p class="eyebrow">ROUTE PREPARED // RECORD '+code+'</p><h2>FOLLOW THE<br><em>GREEN SIGNAL.</em></h2><p class="journey-copy">Your destination remains hidden. You will receive directions one step at a time.</p><div class="route-ticket"><span>STARTING POINT</span><b>'+start.toUpperCase()+'</b><span>FIRST CONNECTION</span><b>'+firstConnection+'</b><p class="route-note">Further stations will appear only when they become relevant.</p></div><button class="start-button" id="begin-game">ENTER THE METRO ↗</button>';
  panel.querySelector("#begin-game").addEventListener("click",()=>startMetroEntrance(code,start,steps));
}

function sceneShell(panel,eyebrow,title,copy,canvasId,hud,buttonText,buttonAction) {
  panel.innerHTML='<p class="eyebrow">'+eyebrow+'</p><h2>'+title+'</h2><p class="journey-copy">'+copy+'</p><div class="game-frame"><canvas id="'+canvasId+'" width="960" height="540"></canvas><div class="game-hud"><span>'+hud+'</span><span>RECORD IN PROGRESS</span></div></div><div class="scene-actions"><button class="start-button" id="scene-next">'+buttonText+' ↗</button></div>';
  return panel.querySelector("#"+canvasId).getContext("2d");
}

function drawPixelScene(ctx,type,label) {
  const w=960,h=540;
  const rect=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,a,b);};
  rect(0,0,w,h,"#18221b");
  if(type==="entrance"){
    rect(0,0,w,330,"#27362e");rect(0,330,w,210,"#68766b");
    rect(120,80,720,260,"#111a14");rect(145,105,670,225,"#344b3b");
    rect(180,130,600,185,"#17241b");rect(230,90,500,35,"#b7f34b");
    ctx.fillStyle="#101611";ctx.font="bold 27px monospace";ctx.fillText("METRO",430,117);
    for(let i=0;i<13;i++){rect(175+i*48,340,25,200,i%2?"#7d897c":"#56665a");}
    rect(370,230,220,110,"#101611");rect(390,245,180,95,"#b7f34b");
    ctx.fillStyle="#101611";ctx.font="bold 22px monospace";ctx.fillText("M",465,305);
    ctx.fillStyle="#dce5dc";ctx.font="18px monospace";ctx.fillText("FOLLOW THE SIGNS",355,420);
  } else if(type==="platform"){
    rect(0,0,w,350,"#26352c");rect(0,350,w,190,"#68776b");
    rect(0,70,w,24,"#b7f34b");rect(0,105,w,190,"#17231a");
    for(let i=0;i<12;i++){rect(25+i*80,125,48,140,"#405546");rect(34+i*80,135,30,110,"#1b2b20");}
    rect(0,320,w,12,"#d4d8c8");rect(0,332,w,8,"#b7f34b");
    rect(100,185,170,75,"#101611");ctx.fillStyle="#b7f34b";ctx.font="bold 21px monospace";ctx.fillText(label,116,230);
    rect(700,130,10,180,"#dce5dc");rect(670,110,70,30,"#b7f34b");ctx.fillStyle="#101611";ctx.font="15px monospace";ctx.fillText("EXIT",680,131);
    ctx.fillStyle="#e7eadf";ctx.font="17px monospace";ctx.fillText("PLEASE STAND BEHIND THE LINE",275,480);
  } else if(type==="train"){
    rect(0,0,w,h,"#8a9b8c");rect(0,0,w,90,"#24342a");
    for(let i=0;i<10;i++){const x=i*100;rect(x,105,72,235,"#dce5dc");rect(x+8,113,56,219,i%2?"#728b78":"#526c5a");}
    rect(0,355,w,185,"#1a281e");rect(0,370,w,15,"#b7f34b");
    rect(60,405,840,100,"#344638");rect(70,415,820,20,"#687d6b");
    ctx.fillStyle="#b7f34b";ctx.font="bold 26px monospace";ctx.fillText("NEXT STATION",80,465);
    ctx.fillStyle="#e7eadf";ctx.font="23px monospace";ctx.fillText(label,360,465);
  } else if(type==="escalator"){
    rect(0,0,w,h,"#1b2920");rect(0,0,w,100,"#344a39");
    for(let i=0;i<13;i++){const y=120+i*30;rect(170+i*18,y,620-i*36,18,i%2?"#77877a":"#526557");}
    rect(145,105,15,400,"#b7f34b");rect(800,105,15,400,"#b7f34b");
    ctx.fillStyle="#e7eadf";ctx.font="bold 23px monospace";ctx.fillText("STREET LEVEL ↑",350,75);
  } else if(type==="street"){
    rect(0,0,w,270,"#c7d4ca");rect(0,270,w,270,"#67766b");
    for(let i=0;i<5;i++){rect(i*205+15,80,175,190,"#718477");rect(i*205+28,95,149,175,"#8da092");for(let j=0;j<4;j++)rect(i*205+42+j*32,120,15,28,"#344b3b");}
    rect(0,270,w,16,"#edf0e7");rect(0,390,w,150,"#4d5b52");
    rect(725,185,10,115,"#17251b");rect(695,150,70,42,"#b7f34b");ctx.fillStyle="#101611";ctx.font="bold 18px monospace";ctx.fillText("BUS",705,178);
    ctx.fillStyle="#101611";ctx.font="20px monospace";ctx.fillText("BUS STOP",680,130);
  } else if(type==="bus"){
    rect(0,0,w,h,"#152219");rect(30,35,900,300,"#b7c8b8");rect(55,55,850,260,"#dce5dc");
    for(let i=0;i<13;i++){const x=i*80-20;ctx.fillStyle="#263f30";ctx.beginPath();ctx.moveTo(x,310);ctx.lineTo(x+38,65+(i%3)*25);ctx.lineTo(x+76,310);ctx.fill();}
    rect(0,350,w,190,"#26332a");rect(70,390,820,24,"#b7f34b");rect(70,414,820,100,"#344638");
    ctx.fillStyle="#e7eadf";ctx.font="bold 22px monospace";ctx.fillText("PLEASE MIND THE GAP",95,475);
  } else if(type==="forest"){
    rect(0,0,w,h,"#dce5d8");
    for(let i=0;i<16;i++){const x=i*65-15;rect(x+25,115,13,340,"#263f30");ctx.fillStyle="#263f30";ctx.beginPath();ctx.moveTo(x,300);ctx.lineTo(x+32,35);ctx.lineTo(x+64,300);ctx.fill();}
    ctx.fillStyle="#b8c8ae";ctx.beginPath();ctx.moveTo(300,540);ctx.lineTo(410,180);ctx.lineTo(560,180);ctx.lineTo(720,540);ctx.fill();
    rect(0,500,w,40,"#263f30");
  }
  if(type!=="forest"){
    // The little traveller: a simple pixel frog silhouette, never a destination clue.
    rect(115,410,70,16,"#1e3426");rect(125,360,55,50,"#8ebd48");rect(130,345,17,20,"#8ebd48");rect(160,345,17,20,"#8ebd48");rect(136,350,6,8,"#101611");rect(165,350,6,8,"#101611");
  } else {
    rect(460,430,55,45,"#8ebd48");rect(465,418,17,18,"#8ebd48");rect(493,418,17,18,"#8ebd48");rect(470,423,5,7,"#101611");rect(498,423,5,7,"#101611");
  }
}

function startMetroEntrance(code,start,steps){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"UNDERGROUND ACCESS // 01","DOWN INTO THE<br><em>UNDERGROUND.</em>","Find the entrance and follow the blue line signs. The city is still above you.", "metro-scene","METRO ENTRANCE","GO DOWN",()=>startPlatform(code,start,steps));
  drawPixelScene(ctx,"entrance","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startPlatform(code,start,steps));
}
function startPlatform(code,start,steps){
  const panel=document.querySelector(".journey-panel");
  const first=steps.find(x=>x.startsWith("Stop"))||"Prospekt Prosveshcheniya";
  const target=first.split(": ").slice(1).join(": ");
  const ctx=sceneShell(panel,"BLUE LINE // 02","WAIT FOR THE<br><em>TRAIN.</em>","Find the correct platform. The display will show your next station.", "metro-scene","BLUE LINE · "+target,"BOARD THE TRAIN",()=>startTrain(code,start,steps,0));
  drawPixelScene(ctx,"platform",target.toUpperCase());
  panel.querySelector("#scene-next").addEventListener("click",()=>startTrain(code,start,steps,0));
}
function startTrain(code,start,steps,index){
  const panel=document.querySelector(".journey-panel");
  const stop=steps[index]||"Prospekt Prosveshcheniya";
  const ctx=sceneShell(panel,"IN TRANSIT // BLUE LINE","ONE STOP<br><em>AT A TIME.</em>","The train moves through the tunnel. Watch the station display. Get off at the correct stop.", "metro-scene","NEXT STOP · "+stop.toUpperCase(),"ARRIVE AT STATION",()=>startEscalator(code,start));
  drawPixelScene(ctx,"train",stop.toUpperCase());
  panel.querySelector("#scene-next").addEventListener("click",()=>startEscalator(code,start));
}
function startEscalator(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"STATION EXIT // 03","BACK TO THE<br><em>DAYLIGHT.</em>","Follow the exit signs. The escalator carries you up, away from the platforms.", "metro-scene","EXIT TO STREET LEVEL","GO OUTSIDE",()=>startStreet(code,start));
  drawPixelScene(ctx,"escalator","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startStreet(code,start));
}
function startStreet(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"STREET LEVEL // 04","FIND THE<br><em>BUS STOP.</em>","The air is colder here. Look for the stop sign and wait for the right bus.", "metro-scene","BUS ROUTE · 148","BOARD THE BUS",()=>startBusScene(code,start));
  drawPixelScene(ctx,"street","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startBusScene(code,start));
}
function startBusScene(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"IN TRANSIT // 05","THE CITY<br><em>FADES AWAY.</em>","The bus rattles on. Buildings grow sparse. Dark tree silhouettes begin to fill the windows.", "metro-scene","BUS · 148 · EN ROUTE","GET OFF THE BUS",()=>startForestScene(code,start));
  drawPixelScene(ctx,"bus","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startForestScene(code,start));
}
function startForestScene(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"FIELD RECORD // 06","YOU HAVE<br><em>ARRIVED.</em>","The road ends here. Snow gathers on the branches. The archive can finally reveal this place.", "metro-scene","LOCATION RECORD · "+code,"REVEAL LOCATION",()=>revealLocation(code));
  drawPixelScene(ctx,"forest","");
  panel.querySelector("#scene-next").addEventListener("click",()=>revealLocation(code));
}
function revealLocation(code){
  if (activeSceneCleanup) {
    activeSceneCleanup();
    activeSceneCleanup = null;
  }
  const panel=document.querySelector(".journey-panel");
  const names={"001":"OSINOVAYA ROSHCHA"};
  const name=names[code]||"UNKNOWN LOCATION";
  panel.innerHTML='<p class="eyebrow">ARCHIVE RECORD // '+code+'</p><h2>YOU FOUND<br><em>'+name+'.</em></h2><p class="journey-copy">The journey is complete. This place is now part of your archive.</p><div class="route-ticket"><span>LOCATION RECORD</span><b>'+code+'</b><span>STATUS</span><b>VISITED</b></div><button class="start-button" id="return-home">RETURN TO ARCHIVE ↗</button>';
  panel.querySelector("#return-home").addEventListener("click",()=>location.reload());
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const code=input.value.trim();
  if(!/^\d{3}$/.test(code)){showFeedback("INVALID CODE FORMAT","Enter the three digits printed on your postcard.","LOCATION RECORDS REQUIRE EXACTLY THREE DIGITS.",true);input.focus();return;}
  if(code==="404"){showFeedback("ANOMALY RECORD RECOGNIZED","FOREST NOT FOUND.","This record is known to the archive. Its destination remains classified.",true);return;}
  if(!records.has(code)){showFeedback("ERROR 404 // RECORD NOT FOUND","No location record matches this code.","Check the number on your postcard and try again.",true);return;}
  if(code!=="001"){showFeedback("RECORD FOUND // "+code,"This location is registered in the archive.","ROUTE ACCESS: NOT YET AVAILABLE. The archive is still mapping this destination.");return;}
  showDepartureChoice(code);
});


// --- Playable traveller layer ------------------------------------------------
// The original scenes remain the backdrop; the frog can now be moved inside
// every scene with the keyboard or the on-screen controls.
let activeSceneCleanup = null;
const baseDrawPixelScene = drawPixelScene;
drawPixelScene = function(ctx, type, label, options = {}) {
  if (activeSceneCleanup) activeSceneCleanup();
  baseDrawPixelScene(ctx, type, label);

  const canvas = ctx.canvas;
  const frame = canvas.parentElement;
  const background = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const actor = { x: type === "forest" ? 460 : 125, y: type === "forest" ? 430 : 390 };
  const goals = {
    entrance: { x: 480, y: 300, marker: "ENTER", hint: "Walk to the illuminated metro entrance in the centre of the scene." },
    platform: { x: 700, y: 335, marker: "TRAIN", hint: "Move toward the train boarding point beside the platform edge." },
    train: { x: 820, y: 365, marker: "DOOR", hint: "Move toward the glowing door to leave the train." },
    escalator: { x: 480, y: 145, marker: "EXIT", hint: "Follow the escalator upward to the exit." },
    street: { x: 730, y: 180, marker: "STOP", hint: "Walk to the bus stop sign at the roadside." },
    bus: { x: 820, y: 390, marker: "DOOR", hint: "Move toward the bus door to get off." },
    forest: { x: 520, y: 485, marker: "TRAIL", hint: "Follow the pale path into the trees." }
  };
  const goal = options.goal || goals[type] || goals.forest;
  const nextButton = canvas.closest(".journey-panel").querySelector("#scene-next");
  const nextButtonLabel = nextButton.textContent;
  let nearGoal = false;
  nextButton.disabled = true;
  nextButton.textContent = "FIND THE GREEN MARKER";
  const pressed = new Set();
  let raf = 0;
  let last = 0;
  let walking = 0;

  const controls = document.createElement("div");
  controls.className = "touch-controls";
  controls.setAttribute("aria-label", "Movement controls");
  controls.innerHTML = '<button type="button" data-dir="up" aria-label="Move up">↑</button><button type="button" data-dir="left" aria-label="Move left">←</button><button type="button" data-dir="down" aria-label="Move down">↓</button><button type="button" data-dir="right" aria-label="Move right">→</button>';
  frame.append(controls);
  const controlHint = document.createElement("p");
  controlHint.className = "control-hint";
  controlHint.textContent = "MOVE: ARROWS / WASD · REACH THE GREEN MARKER";
  frame.append(controlHint);
  const gameMessage = document.createElement("p");
  gameMessage.className = "game-message";
  gameMessage.setAttribute("aria-live", "polite");
  gameMessage.textContent = "EXPLORE THE AREA. FIND THE GREEN SIGNAL.";
  frame.append(gameMessage);

  gameMessage.textContent = goal.hint;
  frame.append(gameMessage);


  const onKeyDown = event => {
    const key = event.key.toLowerCase();
    const map = { arrowup:"up", w:"up", arrowdown:"down", s:"down", arrowleft:"left", a:"left", arrowright:"right", d:"right" };
    if (map[key]) { event.preventDefault(); pressed.add(map[key]); }
    if (key === "e" && !event.repeat && !nextButton.disabled) { event.preventDefault(); nextButton.click(); }
  };
  const onKeyUp = event => {
    const key = event.key.toLowerCase();
    const map = { arrowup:"up", w:"up", arrowdown:"down", s:"down", arrowleft:"left", a:"left", arrowright:"right", d:"right" };
    if (map[key]) pressed.delete(map[key]);
  };
  const onBlur = () => pressed.clear();
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onBlur);

  controls.querySelectorAll("button").forEach(button => {
    const dir = button.dataset.dir;
    const start = event => { event.preventDefault(); pressed.add(dir); };
    const stop = event => { event.preventDefault(); pressed.delete(dir); };
    const nudge = () => {
      const step = 58;
      if (dir === "left") actor.x -= step;
      if (dir === "right") actor.x += step;
      if (dir === "up") actor.y -= step;
      if (dir === "down") actor.y += step;
      actor.x = Math.max(12, Math.min(canvas.width - 48, actor.x));
      actor.y = Math.max(90, Math.min(canvas.height - 42, actor.y));
    };
    button.addEventListener("pointerdown", start);
    button.addEventListener("pointerup", stop);
    button.addEventListener("pointerleave", stop);
    button.addEventListener("pointercancel", stop);
    button.addEventListener("click", nudge);
  });

  const particles = Array.from({length: type === "forest" ? 34 : 18}, (_, i) => ({
    x: (i * 137 + 41) % canvas.width,
    y: (i * 83 + 17) % canvas.height,
    speed: 0.35 + (i % 5) * 0.16,
    size: i % 4 === 0 ? 3 : 2
  }));
  let ambienceTick = 0;

  function drawFrog() {
    ctx.putImageData(background, 0, 0);
    ambienceTick += 1;
    if (type === "forest" || type === "street") {
      ctx.fillStyle = "rgba(235,244,229,.72)";
      particles.forEach(p => {
        p.y += p.speed;
        p.x += Math.sin((ambienceTick + p.y) * .012) * .22;
        if (p.y > canvas.height) { p.y = -4; p.x = (p.x + 113) % canvas.width; }
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
    } else if (type === "train" || type === "bus") {
      ctx.fillStyle = "rgba(183,243,75,.22)";
      for (let i = 0; i < 9; i++) {
        const x = (i * 127 + ambienceTick * (type === "train" ? 5 : 2.5)) % (canvas.width + 90) - 45;
        const y = 110 + (i % 5) * 48;
        ctx.fillRect(x, y, 34 + (i % 3) * 18, 2);
      }
    }
    const pulse = .5 + Math.sin(ambienceTick * .055) * .5;
    ctx.fillStyle = "rgba(183,243,75," + (.10 + pulse * .12) + ")";
    ctx.fillRect(goal.x - 39, goal.y - 45, 78, 35);
    ctx.fillStyle = "#b7f34b";
    ctx.fillRect(goal.x - 35, goal.y - 41, 70, 27);
    ctx.fillStyle = "#101611";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(goal.marker, goal.x, goal.y - 24);
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(183,243,75,.85)";
    ctx.fillRect(goal.x - 2, goal.y - 13, 4, 27);
    const bob = Math.sin(walking) > 0 ? 2 : 0;
    ctx.fillStyle = "rgba(12,24,15,.35)";
    ctx.fillRect(actor.x - 3, actor.y + 35, 38, 6);
    ctx.fillStyle = "#8ebd48";
    ctx.fillRect(actor.x + 3, actor.y + bob, 28, 22);
    ctx.fillRect(actor.x, actor.y - 7 + bob, 10, 12);
    ctx.fillRect(actor.x + 23, actor.y - 7 + bob, 10, 12);
    ctx.fillStyle = "#101611";
    ctx.fillRect(actor.x + 3, actor.y - 4 + bob, 4, 5);
    ctx.fillRect(actor.x + 25, actor.y - 4 + bob, 4, 5);
    ctx.fillStyle = "#8ebd48";
    ctx.fillRect(actor.x - 2, actor.y + 17 + bob, 9, 8);
    ctx.fillRect(actor.x + 25, actor.y + 17 + bob, 9, 8);
  }

  function tick(time) {
    const dt = Math.min((time - (last || time)) / 16.67, 2);
    last = time;
    const speed = 3.2 * dt;
    if (pressed.has("left")) actor.x -= speed;
    if (pressed.has("right")) actor.x += speed;
    if (pressed.has("up")) actor.y -= speed;
    if (pressed.has("down")) actor.y += speed;
    actor.x = Math.max(12, Math.min(canvas.width - 48, actor.x));
    actor.y = Math.max(90, Math.min(canvas.height - 42, actor.y));
    const inRange = Math.hypot(actor.x + 17 - goal.x, actor.y + 22 - goal.y) < 72;
    if (inRange !== nearGoal) {
      nearGoal = inRange;
      nextButton.disabled = !nearGoal;
      nextButton.textContent = nearGoal ? nextButtonLabel : "FIND THE GREEN MARKER";
      gameMessage.textContent = nearGoal
        ? "YOU ARE AT THE RIGHT PLACE // PRESS E OR THE BUTTON BELOW."
        : goal.hint;
    }
    if (pressed.size) walking += .22 * dt;
    drawFrog();
    raf = requestAnimationFrame(tick);
  }
  drawFrog();
  raf = requestAnimationFrame(tick);

  activeSceneCleanup = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    window.removeEventListener("blur", onBlur);
    controls.remove();
  };
};
