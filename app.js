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
    <p class="eyebrow">ЗАПИСЬ № ${code} // ДОСТУП ОТКРЫТ</p>
    <h2>С ЧЕГО<br><em>НАЧНЁТСЯ ПУТЕШЕСТВИЕ?</em></h2>
    <p class="journey-copy">Место назначения пока скрыто. Выберите, откуда начнётся ваш путь.</p>
    <div class="choice-list">
      <button class="choice" data-start="local"><span>01</span><b>Я ЖИВУ В САНКТ-ПЕТЕРБУРГЕ</b><small>Начать от станции метро</small></button>
      <button class="choice" data-start="visitor"><span>02</span><b>Я ПРИЕХАЛ(А) ИЗ ДРУГОГО ГОРОДА</b><small>Начать от Московского вокзала</small></button>
    </div>
    <button class="choice" data-start="ground-parnas" ${code==="001"||code==="893"?"":"hidden"}><span>03</span><b>Я НАХОЖУСЬ В РАЙОНЕ ПАРНАСА</b><small>Без метро · начать с ближайшей дороги</small></button>
    <p class="hint">АРХИВ ПОМНИТ НЕ ВСЕ ДОРОГИ. НЕКОТОРЫЕ НАЧИНАЮТСЯ ПРЯМО У ДОМА.</p>`;
  entry.append(panel);
  panel.querySelector('[data-start="local"]').addEventListener("click", () => showStationChoice(code));
  const groundParnas=panel.querySelector('[data-start="ground-parnas"]');
  if(groundParnas) groundParnas.addEventListener("click",()=>{
    selectedRouteAccess="parnas";
    showRouteIntro(code,"РАЙОН ПАРНАСА",[]);
  });
  panel.querySelector('[data-start="visitor"]').addEventListener("click", () => {
    if(code==="052"){
      selectedOriginStation="МОСКОВСКИЙ ВОКЗАЛ";
      showRailAccessChoice(code,"1","Ploshchad Vosstaniya",true);
      return;
    }
    const hub=nearestRouteHub(code,"1","Ploshchad Vosstaniya");
    if(!hub){showFeedback("ПУТЬ НЕ ЗАПИСАН","Архив не помнит, как отсюда начинается путь.","Вернитесь к списку мест отправления.",true);return;}
    selectedRouteAccess=hub.id;
    showRouteIntro(code,"МОСКОВСКИЙ ВОКЗАЛ",buildMetroItinerary(hub.path));
  });
}



const stationNamesRu={"Devyatkino":"Девяткино","Grazhdansky Prospekt":"Гражданский проспект","Akademicheskaya":"Академическая","Polytekhnicheskaya":"Политехническая","Ploshchad Muzhestva":"Площадь Мужества","Lesnaya":"Лесная","Vyborgskaya":"Выборгская","Ploshchad Lenina":"Площадь Ленина","Chernyshevskaya":"Чернышевская","Ploshchad Vosstaniya":"Площадь Восстания","Vladimirskaya":"Владимирская","Pushkinskaya":"Пушкинская","Tekhnologichesky Institut":"Технологический институт","Baltiyskaya":"Балтийская","Narvskaya":"Нарвская","Kirovsky Zavod":"Кировский завод","Avtovo":"Автово","Leninsky Prospekt":"Ленинский проспект","Prospekt Veteranov":"Проспект Ветеранов","Parnas":"Парнас","Prospekt Prosveshcheniya":"Проспект Просвещения","Ozerki":"Озерки","Udelnaya":"Удельная","Pionerskaya":"Пионерская","Chyornaya Rechka":"Чёрная речка","Petrogradskaya":"Петроградская","Gorkovskaya":"Горьковская","Nevsky Prospekt":"Невский проспект","Sennaya Ploshchad":"Сенная площадь","Frunzenskaya":"Фрунзенская","Moskovskie Vorota":"Московские ворота","Elektrosila":"Электросила","Park Pobedy":"Парк Победы","Moskovskaya":"Московская","Zvezdnaya":"Звёздная","Kupchino":"Купчино","Begovaya":"Беговая","Zenit":"Зенит","Primorskaya":"Приморская","Vasileostrovskaya":"Василеостровская","Gostiny Dvor":"Гостиный двор","Mayakovskaya":"Маяковская","Ploshchad Aleksandra Nevskogo":"Площадь Александра Невского","Yelizarovskaya":"Елизаровская","Lomonosovskaya":"Ломоносовская","Proletarskaya":"Пролетарская","Obukhovo":"Обухово","Rybatskoye":"Рыбацкое","Gorny Institut":"Горный институт","Spasskaya":"Спасская","Dostoyevskaya":"Достоевская","Ligovsky Prospekt":"Лиговский проспект","Novocherkasskaya":"Новочеркасская","Ladozhskaya":"Ладожская","Prospekt Bolshevikov":"Проспект Большевиков","Ulitsa Dybenko":"Улица Дыбенко","Komendantsky Prospekt":"Комендантский проспект","Staraya Derevnya":"Старая Деревня","Krestovsky Ostrov":"Крестовский остров","Chkalovskaya":"Чкаловская","Sportivnaya":"Спортивная","Admiralteyskaya":"Адмиралтейская","Sadovaya":"Садовая","Zvenigorodskaya":"Звенигородская","Obvodny Kanal":"Обводный канал","Volkovskaya":"Волковская","Bukharestskaya":"Бухарестская","Mezhdunarodnaya":"Международная","Prospekt Slavy":"Проспект Славы","Dunayskaya":"Дунайская","Shushary":"Шушары","Putilovskaya":"Путиловская","Yugo-Zapadnaya":"Юго-Западная"};
function displayStation(name){return stationNamesRu[name]||name||"";}

const metroEscalatorStations=new Set([
  "Ploshchad Vosstaniya","Ploshchad Lenina","Nevsky Prospekt","Chernyshevskaya","Gorny Institut","Vasileostrovskaya",
  "Gostiny Dvor","Mayakovskaya","Ploshchad Aleksandra Nevskogo","Vyborgskaya",
  "Lesnaya","Ploshchad Muzhestva","Polytekhnicheskaya","Akademicheskaya",
  "Yelizarovskaya","Lomonosovskaya","Petrogradskaya","Gorkovskaya",
  "Sennaya Ploshchad","Moskovskaya","Zvezdnaya","Frunzenskaya",
  "Moskovskie Vorota","Elektrosila","Park Pobedy","Grazhdansky Prospekt",
  "Chyornaya Rechka","Pionerskaya","Udelnaya","Ozerki","Primorskaya",
  "Proletarskaya","Obukhovo","Novocherkasskaya","Ladozhskaya",
  "Prospekt Bolshevikov","Prospekt Prosveshcheniya","Sadovaya",
  "Ligovsky Prospekt","Ulitsa Dybenko","Chkalovskaya","Dostoyevskaya",
  "Sportivnaya","Krestovsky Ostrov","Staraya Derevnya","Admiralteyskaya",
  "Vladimirskaya","Volkovskaya","Zvenigorodskaya","Obvodny Kanal",
  "Spasskaya","Komendantsky Prospekt","Mezhdunarodnaya","Bukharestskaya",
  "Prospekt Slavy","Pushkinskaya","Tekhnologichesky Institut","Zenit",
  "Begovaya","Dunayskaya","Putilovskaya","Yugo-Zapadnaya"
]);
function stationHasEscalator(station){return metroEscalatorStations.has(station);}

const metroLines = [
 {id:"1",name:"КРАСНАЯ ЛИНИЯ",color:"#d85f5f",stations:["Devyatkino","Grazhdansky Prospekt","Akademicheskaya","Polytekhnicheskaya","Ploshchad Muzhestva","Lesnaya","Vyborgskaya","Ploshchad Lenina","Chernyshevskaya","Ploshchad Vosstaniya","Vladimirskaya","Pushkinskaya","Tekhnologichesky Institut","Baltiyskaya","Narvskaya","Kirovsky Zavod","Avtovo","Leninsky Prospekt","Prospekt Veteranov"]},
 {id:"2",name:"СИНЯЯ ЛИНИЯ",color:"#4c91c9",stations:["Parnas","Prospekt Prosveshcheniya","Ozerki","Udelnaya","Pionerskaya","Chyornaya Rechka","Petrogradskaya","Gorkovskaya","Nevsky Prospekt","Sennaya Ploshchad","Tekhnologichesky Institut","Frunzenskaya","Moskovskie Vorota","Elektrosila","Park Pobedy","Moskovskaya","Zvezdnaya","Kupchino"]},
 {id:"3",name:"ЗЕЛЁНАЯ ЛИНИЯ",color:"#55a77b",stations:["Begovaya","Zenit","Primorskaya","Vasileostrovskaya","Gostiny Dvor","Mayakovskaya","Ploshchad Aleksandra Nevskogo","Yelizarovskaya","Lomonosovskaya","Proletarskaya","Obukhovo","Rybatskoye"]},
 {id:"4",name:"ОРАНЖЕВАЯ ЛИНИЯ",color:"#d9954e",stations:["Gorny Institut","Spasskaya","Dostoyevskaya","Ligovsky Prospekt","Ploshchad Aleksandra Nevskogo","Novocherkasskaya","Ladozhskaya","Prospekt Bolshevikov","Ulitsa Dybenko"]},
 {id:"5",name:"ФИОЛЕТОВАЯ ЛИНИЯ",color:"#9a78bd",stations:["Komendantsky Prospekt","Staraya Derevnya","Krestovsky Ostrov","Chkalovskaya","Sportivnaya","Admiralteyskaya","Sadovaya","Zvenigorodskaya","Obvodny Kanal","Volkovskaya","Bukharestskaya","Mezhdunarodnaya","Prospekt Slavy","Dunayskaya","Shushary"]},
 {id:"6",name:"КОРИЧНЕВАЯ ЛИНИЯ",color:"#a98262",stations:["Putilovskaya","Yugo-Zapadnaya"]}
];

const metroInterchanges = [
 [["1","Ploshchad Vosstaniya"],["3","Mayakovskaya"]],
 [["2","Nevsky Prospekt"],["3","Gostiny Dvor"]],
 [["2","Sennaya Ploshchad"],["4","Spasskaya"]],
 [["2","Sennaya Ploshchad"],["5","Sadovaya"]],
 [["4","Spasskaya"],["5","Sadovaya"]],
 [["1","Vladimirskaya"],["4","Dostoyevskaya"]],
 [["1","Pushkinskaya"],["5","Zvenigorodskaya"]],
 [["3","Ploshchad Aleksandra Nevskogo"],["4","Ploshchad Aleksandra Nevskogo"]],
 [["1","Tekhnologichesky Institut"],["2","Tekhnologichesky Institut"]],
 [["1","Kirovsky Zavod"],["6","Putilovskaya"]]
];


const locationRoutes = {
  "001": { metroTarget:{lineId:"2",station:"Prospekt Prosveshcheniya"}, afterMetro:"bus148" },
  "893": { metroTarget:{lineId:"2",station:"Parnas"}, afterMetro:"walk" },
  "052": { metroTarget:{lineId:"1",station:"Ploshchad Lenina"}, afterMetro:"finlandsky" }
};
let selectedRailAccess="finlandsky";
let selectedOriginStation="";
let selectedRouteAccess="";
function locationRoute(code){
  if(code==="052"){
    const routes={
      finlandsky:{metroTarget:{lineId:"1",station:"Ploshchad Lenina"},afterMetro:"finlandsky"},
      lanskaya:{metroTarget:{lineId:"2",station:"Chyornaya Rechka"},afterMetro:"lanskaya"},
      udelnaya:{metroTarget:{lineId:"2",station:"Udelnaya"},afterMetro:"udelnaya"},
      ozerki:{metroTarget:{lineId:"2",station:"Ozerki"},afterMetro:"ozerki"},
      shuvalovo:{metroTarget:{lineId:"2",station:"Ozerki"},afterMetro:"shuvalovo"},
      pargolovoBus:{metroTarget:{lineId:"2",station:"Prospekt Prosveshcheniya"},afterMetro:"pargolovoBus"},
      pargolovoParnas:{metroTarget:{lineId:"2",station:"Parnas"},afterMetro:"pargolovoParnas"},
      bus211:{metroTarget:{lineId:"2",station:"Chyornaya Rechka"},afterMetro:"bus211"},
      bus211e:{metroTarget:{lineId:"2",station:"Chyornaya Rechka"},afterMetro:"bus211e"},
      bus211Begovaya:{metroTarget:{lineId:"3",station:"Begovaya"},afterMetro:"bus211Begovaya"},
      bus211eBegovaya:{metroTarget:{lineId:"3",station:"Begovaya"},afterMetro:"bus211eBegovaya"},
      bus680:{metroTarget:{lineId:"2",station:"Prospekt Prosveshcheniya"},afterMetro:"bus680"},
      k680:{metroTarget:{lineId:"2",station:"Prospekt Prosveshcheniya"},afterMetro:"k680"},
      k305:{metroTarget:{lineId:"2",station:"Staraya Derevnya"},afterMetro:"k305"},
      k400:{metroTarget:{lineId:"1",station:"Ploshchad Lenina"},afterMetro:"k400"},
      bus827:{metroTarget:{lineId:"1",station:"Grazhdansky Prospekt"},afterMetro:"bus827"}
    };
    return routes[selectedRailAccess]||routes.finlandsky;
  }
  if(code==="001"||code==="893"){
    const hubs={
      parnas:{groundStart:true,afterMetro:code==="893"?"walk":"busstop"},
      prosveshcheniya:{metroTarget:{lineId:"2",station:"Prospekt Prosveshcheniya"},afterMetro:"busstop"},
      ozerki:{metroTarget:{lineId:"2",station:"Ozerki"},afterMetro:"busstop"}
    };
    return hubs[selectedRouteAccess]||hubs[code==="893"?"parnas":"prosveshcheniya"];
  }
  return locationRoutes[code]||locationRoutes["001"];
}


function getRouteHubs(code){
  if(code==="001") return [
    {id:"parnas",lineId:"2",station:"Parnas"},
    {id:"prosveshcheniya",lineId:"2",station:"Prospekt Prosveshcheniya"},
    {id:"ozerki",lineId:"2",station:"Ozerki"}
  ];
  if(code==="893") return [
    {id:"parnas",lineId:"2",station:"Parnas"},
    {id:"prosveshcheniya",lineId:"2",station:"Prospekt Prosveshcheniya"},
    {id:"ozerki",lineId:"2",station:"Ozerki"}
  ];
  return [];
}

function nearestRouteHub(code,originLine,originStation){
  const candidates=getRouteHubs(code).map(hub=>{
    const path=metroPath(originLine,originStation,hub.lineId,hub.station);
    return {...hub,path,cost:path.length?path.length-1:originLine==="2"&&originStation===hub.station?0:Infinity};
  }).filter(item=>Number.isFinite(item.cost));
  candidates.sort((a,b)=>a.cost-b.cost);
  return candidates[0]||null;
}

function metroNode(lineId,station){ return lineId+"|"+station; }
function metroLine(lineId){ return metroLines.find(line=>line.id===lineId); }

function metroPath(fromLine,fromStation,targetLineId="2",targetStation="Prospekt Prosveshcheniya") {
  const graph=new Map();
  const add=(a,b,kind)=>{
    if(!graph.has(a)) graph.set(a,[]);
    graph.get(a).push({to:b,kind:kind});
  };
  metroLines.forEach(line=>{
    line.stations.forEach((station,index)=>{
      const node=metroNode(line.id,station);
      if(index>0) add(node,metroNode(line.id,line.stations[index-1]),"ride");
      if(index<line.stations.length-1) add(node,metroNode(line.id,line.stations[index+1]),"ride");
    });
  });
  metroInterchanges.forEach(pair=>{
    const a=metroNode(pair[0][0],pair[0][1]);
    const b=metroNode(pair[1][0],pair[1][1]);
    add(a,b,"transfer");
    add(b,a,"transfer");
  });

  const start=metroNode(fromLine,fromStation);
  const target=metroNode(targetLineId,targetStation);
  if(!graph.has(start)) return [];
  const dist=new Map([[start,0]]);
  const previous=new Map();
  const visited=new Set();

  while(true){
    let current=null,best=Infinity;
    for(const entry of dist){
      if(!visited.has(entry[0])&&entry[1]<best){current=entry[0];best=entry[1];}
    }
    if(current===null||current===target) break;
    visited.add(current);
    (graph.get(current)||[]).forEach(edge=>{
      const cost=best+(edge.kind==="transfer"?2.5:1);
      if(cost<(dist.get(edge.to)??Infinity)){
        dist.set(edge.to,cost);
        previous.set(edge.to,{from:current,kind:edge.kind});
      }
    });
  }
  if(!dist.has(target)) return [];

  const keys=[target];
  let cursor=target;
  while(cursor!==start){
    const link=previous.get(cursor);
    if(!link) return [];
    cursor=link.from;
    keys.unshift(cursor);
  }
  return keys.map((key,index)=>{
    const parts=key.split("|");
    const link=previous.get(key);
    return {lineId:parts[0],station:parts.slice(1).join("|"),via:index===0?"start":link.kind};
  });
}

function buildMetroItinerary(path) {
  if(!path.length) return [];
  const legs=[];
  let ride={type:"ride",lineId:path[0].lineId,from:path[0].station,stops:[]};
  for(let i=1;i<path.length;i++){
    const current=path[i];
    const previous=path[i-1];
    if(current.via==="transfer"){
      ride.to=previous.station;
      legs.push(ride);
      legs.push({
        type:"transfer",
        fromStation:previous.station,
        toStation:current.station,
        fromLine:previous.lineId,
        toLine:current.lineId
      });
      ride={type:"ride",lineId:current.lineId,from:current.station,stops:[]};
    } else {
      ride.stops.push(current.station);
    }
  }
  ride.to=ride.stops.length?ride.stops[ride.stops.length-1]:ride.from;
  if(ride.stops.length) legs.push(ride);
  return legs;
}

function showStationChoice(code) {
  const panel=document.querySelector(".journey-panel");
  const groups=metroLines.map(line=>
    '<optgroup label="'+line.name+'">'+
    line.stations.map(station=>
      '<option value="'+line.id+'|'+station+'" '+(line.id==="2"&&station===(code==="001"?"Prospekt Prosveshcheniya":"Parnas")?"selected":"")+'>'+displayStation(station)+'</option>'
    ).join("")+'</optgroup>'
  ).join("");
  panel.innerHTML='<p class="eyebrow">МЕСТНЫЙ СТАРТ // ЗАПИСЬ № '+code+'</p><h2>ОТКУДА<br><em>НАЧИНАЕМ?</em></h2><p class="journey-copy">Выберите любую станцию метро. Архив подберёт ближайший подходящий транспортный узел; прямые наземные варианты появятся только там, где они действительно есть.</p><label class="station-label" for="metro-station">СТАНЦИЯ МЕТРО</label><select id="metro-station" class="station-select">'+groups+'</select><p class="station-note">МЕТРО САНКТ-ПЕТЕРБУРГА · ВЫБЕРИТЕ СТАРТОВУЮ СТАНЦИЮ</p><button class="start-button" id="confirm-station">ПОСТРОИТЬ МАРШРУТ ↗</button><button class="text-button" id="back-choice">← НАЗАД</button>';
  panel.querySelector("#confirm-station").addEventListener("click",()=>{
    const choice=panel.querySelector("#metro-station").value.split("|");
    selectedOriginStation=choice.slice(1).join("|");
    if(code==="052"){
      showRailAccessChoice(code,choice[0],selectedOriginStation,false);
      return;
    }
    const hub=nearestRouteHub(code,choice[0],selectedOriginStation);
    if(!hub){showFeedback("СТАНЦИЯ НЕ СОВПАЛА С МАРШРУТОМ","Эта станция не соединяется с выбранным местом.","В списке отправления есть другие точки.",true);return;}
    selectedRouteAccess=hub.id;
    showRouteIntro(code,selectedOriginStation,buildMetroItinerary(hub.path));
  });
  panel.querySelector("#back-choice").addEventListener("click",()=>showDepartureChoice(code));
}

function showRailAccessChoice(code,originLine,originStation,isVisitor) {
  const panel=document.querySelector(".journey-panel");
  const cards=[
    {id:"finlandsky",name:"Финляндский вокзал",desc:"Выборгское направление. Можно сесть на вокзале."},
    {id:"lanskaya",name:"Ланская",desc:"От «Чёрной речки» — трамвай до железнодорожной станции."},
    {id:"udelnaya",name:"Удельная",desc:"Посадка на электричку у станции метро «Удельная»."},
    {id:"ozerki",name:"Озерки",desc:"Промежуточная железнодорожная платформа; не путать с метро."},
    {id:"shuvalovo",name:"Шувалово",desc:"Посадка на электричку после короткого подхода от метро «Озерки»."},
    {id:"pargolovo",name:"Парголово",desc:"Можно подъехать автобусом от Проспекта Просвещения или пройти от Парнаса."},
    {id:"bus211",name:"Автобус № 211",desc:"От «Чёрной речки» через Беговую до Комарово."},
    {id:"bus211e",name:"Автобус № 211Э",desc:"Экспресс от «Чёрной речки» в сторону Зеленогорска; выход у Комарово."},
    {id:"bus211Begovaya",name:"Автобус № 211 от «Беговой»",desc:"Можно сесть на остановке у метро «Беговая»."},
    {id:"bus211eBegovaya",name:"Автобус № 211Э от «Беговой»",desc:"Экспресс в сторону Зеленогорска от остановки у метро «Беговая»."},
    {id:"bus680",name:"Автобус № 680",desc:"От «Проспекта Просвещения» через Комарово в сторону Рощино."},
    {id:"k680",name:"Маршрутка К-680",desc:"От «Проспекта Просвещения» через Парголово, Осиновую Рощу и Комарово."},
    {id:"k305",name:"Маршрутка К-305",desc:"От «Старой Деревни» через Комарово."},
    {id:"k400",name:"Маршрутка К-400",desc:"От «Площади Ленина» и Финляндского вокзала через Комарово."},
    {id:"bus827",name:"Автобус № 827",desc:"От «Гражданского проспекта» через Комарово в сторону Каменки."}
  ];
  panel.innerHTML='<p class="eyebrow">ПРИГОРОДНЫЙ МАРШРУТ // ЗАПИСЬ № '+code+'</p><h2>КАК ДОБРАТЬСЯ<br><em>ДО КОМАРОВО?</em></h2><p class="journey-copy">Выберите реальный способ добраться до Комаровского берега. Для электрички доступны промежуточные станции Выборгского направления; автобусные варианты тоже можно выбрать отдельно.</p><div class="choice-list">'+cards.map((card,index)=>'<button class="choice rail-choice" data-rail="'+card.id+'"><span>'+String(index+1).padStart(2,"0")+'</span><b>'+card.name+'</b><small>'+card.desc+'</small></button>').join("")+'</div><p class="route-note">Расписание и остановки могут меняться. Перед поездкой проверьте актуальный маршрут.</p><button class="text-button" id="back-rail-choice">← НАЗАД</button>';
  panel.querySelectorAll("[data-rail]").forEach(button=>{
    button.addEventListener("click",()=>{
      const choice=button.dataset.rail;
      if(choice==="pargolovo") selectedRailAccess=originStation==="Parnas"?"pargolovoParnas":"pargolovoBus";
      else selectedRailAccess=choice;
      const route=locationRoute(code);
      const path=metroPath(originLine,originStation,route.metroTarget.lineId,route.metroTarget.station);
      if(!path.length){showFeedback("СВЯЗЬ МЕЖДУ ТОЧКАМИ НЕ НАЙДЕНА","Между этими местами не обнаружено общей линии.","Эта линия обрывается в архиве. Попробуйте другую точку отправления.",true);return;}
      showRouteIntro(code,isVisitor?"МОСКОВСКИЙ ВОКЗАЛ":originStation,buildMetroItinerary(path));
    });
  });
  panel.querySelector("#back-rail-choice").addEventListener("click",()=>isVisitor?showDepartureChoice(code):showStationChoice(code));
}


function showRouteIntro(code,start,itinerary) {
  beginJourneyClock(code);
  journeyStage=0;
  worldColorUnlocked=false;
  const panel=document.querySelector(".journey-panel");
  const firstRide=code==="893"&&selectedRouteAccess==="prosveshcheniya"?null:itinerary.find(segment=>segment.type==="ride"&&segment.stops.length);
  const line=firstRide?metroLine(firstRide.lineId):null;
  const route=locationRoute(code);
  const railNames={
    finlandsky:"ФИНЛЯНДСКИЙ ВОКЗАЛ",
    lanskaya:"СТАНЦИЯ «ЛАНСКАЯ»",
    udelnaya:"СТАНЦИЯ «УДЕЛЬНАЯ»",
    ozerki:"ЖЕЛЕЗНОДОРОЖНАЯ ПЛАТФОРМА «ОЗЕРКИ»",
    shuvalovo:"ПЕШКОМ К СТАНЦИИ «ШУВАЛОВО»",
    pargolovoBus:"АВТОБУС ДО ПАРГОЛОВО",
    pargolovoParnas:"ПЕШКОМ И АВТОБУСОМ ДО ПАРГОЛОВО",
    bus211:"АВТОБУС № 211 · ЧЁРНАЯ РЕЧКА",
    bus211e:"АВТОБУС № 211Э · ЧЁРНАЯ РЕЧКА",
    bus211Begovaya:"АВТОБУС № 211 · БЕГОВАЯ",
    bus211eBegovaya:"АВТОБУС № 211Э · БЕГОВАЯ",
    bus680:"АВТОБУС № 680",
    k680:"МАРШРУТКА К-680",
    k305:"МАРШРУТКА К-305",
    k400:"МАРШРУТКА К-400",
    bus827:"АВТОБУС № 827",
    walk:"ПЕШКОМ ОТ СТАНЦИИ"
  };
  const hubNames={
    parnas:"НАЗЕМНЫЙ ПУТЬ · РАЙОН ПАРНАСА",
    prosveshcheniya:"АВТОБУСЫ · ПРОСПЕКТ ПРОСВЕЩЕНИЯ",
    ozerki:"АВТОБУСЫ И ТРАМВАЙ · ОЗЕРКИ"
  };
  const firstConnection=firstRide?displayStation(firstRide.stops[0]):(hubNames[selectedRouteAccess]||railNames[selectedRailAccess]||railNames[route.afterMetro]||"ПЕШИЙ МАРШРУТ");
  const routeDetails=firstRide
    ? '<span>ЛИНИЯ</span><b>'+line.name+'</b><span>БЛИЖАЙШАЯ ОСТАНОВКА</span><b>'+firstConnection+'</b>'
    : '<span>СЛЕДУЮЩИЙ ЭТАП</span><b>'+firstConnection+'</b>';
  const startLabel=start==="МОСКОВСКИЙ ВОКЗАЛ"?"МОСКОВСКИЙ ВОКЗАЛ":displayStation(start);
  const startAction=code==="893"&&selectedRouteAccess==="parnas"?"НАЧАТЬ ПЕШИЙ ПУТЬ ↗":code==="893"&&selectedRouteAccess==="prosveshcheniya"?"ИДТИ К АВТОБУСНОЙ ОСТАНОВКЕ ↗":route.afterMetro==="walk"?"ИДТИ ПЕШКОМ В ПАРК ↗":route.groundStart?"ИДТИ К ОСТАНОВКЕ ↗":firstRide?"ВОЙТИ В МЕТРО ↗":"ОТКРЫТЬ ПУТЬ ↗";
  panel.innerHTML='<p class="eyebrow">МАРШРУТ ГОТОВ // ЗАПИСЬ № '+code+'</p><h2>ИДИТЕ ПО<br><em>МАРШРУТУ.</em></h2><p class="journey-copy">Место назначения останется скрытым до финала. Подсказки будут появляться по мере движения.</p><div class="route-ticket"><span>ТОЧКА СТАРТА</span><b>'+startLabel+'</b>'+routeDetails+'<p class="route-note">На пересадках появятся отдельные указатели. Промежуточные станции проходите, не выходя из поезда.</p></div><button class="start-button" id="begin-game">'+startAction+'</button>';
  panel.querySelector("#begin-game").addEventListener("click",()=>{
    if(code==="893"&&selectedRouteAccess==="parnas"){
      startShuvalovskyWalk(code,start);
      return;
    }
    if(code==="893"&&selectedRouteAccess==="prosveshcheniya"){
      startBusStopScene(code,start,"prosveshcheniya");
      return;
    }
    startMetroEntrance(code,start,itinerary);
  });
}



let journeyStage=0;
let worldColorUnlocked=false;

const journeyClock = { code:"001", offsetMs:0, lastWallMs:Date.now(), cachedDateKey:"", cachedSolar:null, lastHudSecond:-1 };
const journeyCoordinates = {
  "001": { lat:60.080, lon:30.230, name:"ОСИНОВАЯ РОЩА" },
  "893": { lat:60.080, lon:30.280, name:"ШУВАЛОВСКИЙ ПАРК" },
  "052": { lat:60.180, lon:29.800, name:"КОМАРОВО" }
};
const SPB_TIME_ZONE = "Europe/Moscow";

function beginJourneyClock(code) {
  journeyClock.code = code;
  journeyClock.offsetMs = 0;
  journeyClock.lastWallMs = Date.now();
}
function journeyNow() {
  return Date.now() + journeyClock.offsetMs;
}
function solarEventUtc(year, month, day, latitude, longitude, sunrise) {
  const date = new Date(Date.UTC(year, month-1, day));
  const start = new Date(Date.UTC(year,0,1));
  const dayOfYear = Math.floor((date-start)/86400000)+1;
  const longitudeHour = longitude/15;
  const t = dayOfYear + (((sunrise?6:18)-longitudeHour)/24);
  const meanAnomaly = 0.9856*t - 3.289;
  let trueLongitude = meanAnomaly + 1.916*Math.sin(meanAnomaly*Math.PI/180) + 0.020*Math.sin(2*meanAnomaly*Math.PI/180) + 282.634;
  trueLongitude = (trueLongitude+360)%360;
  let rightAscension = Math.atan(0.91764*Math.tan(trueLongitude*Math.PI/180))*180/Math.PI;
  rightAscension = (rightAscension+360)%360;
  rightAscension += Math.floor(trueLongitude/90)*90 - Math.floor(rightAscension/90)*90;
  rightAscension /= 15;
  const sinDeclination = 0.39782*Math.sin(trueLongitude*Math.PI/180);
  const cosDeclination = Math.cos(Math.asin(sinDeclination));
  const cosHourAngle = (Math.cos(90.833*Math.PI/180)-sinDeclination*Math.sin(latitude*Math.PI/180))/(cosDeclination*Math.cos(latitude*Math.PI/180));
  if (cosHourAngle>1 || cosHourAngle< -1) return null;
  let hourAngle = sunrise ? 360-Math.acos(cosHourAngle)*180/Math.PI : Math.acos(cosHourAngle)*180/Math.PI;
  hourAngle /= 15;
  const localMeanTime = hourAngle + rightAscension - 0.06571*t - 6.622;
  let utcHour = (localMeanTime-longitudeHour+24)%24;
  return Date.UTC(year,month-1,day) + utcHour*3600000;
}
function localCalendarParts(timestamp) {
  const parts = new Intl.DateTimeFormat("en-CA",{
    timeZone:SPB_TIME_ZONE,year:"numeric",month:"2-digit",day:"2-digit"
  }).formatToParts(new Date(timestamp));
  const values = Object.fromEntries(parts.map(part=>[part.type,part.value]));
  return {year:Number(values.year),month:Number(values.month),day:Number(values.day)};
}
function getSolarTimes(timestamp) {
  const point=journeyCoordinates[journeyClock.code]||journeyCoordinates["001"];
  const date=localCalendarParts(timestamp);
  const key=date.year+"-"+date.month+"-"+date.day+"-"+journeyClock.code;
  if(journeyClock.cachedDateKey===key && journeyClock.cachedSolar) return journeyClock.cachedSolar;
  const solar={
    sunrise:solarEventUtc(date.year,date.month,date.day,point.lat,point.lon,true),
    sunset:solarEventUtc(date.year,date.month,date.day,point.lat,point.lon,false)
  };
  journeyClock.cachedDateKey=key;
  journeyClock.cachedSolar=solar;
  return solar;
}
function formatClock(timestamp) {
  return new Intl.DateTimeFormat("ru-RU",{
    timeZone:SPB_TIME_ZONE,hour:"2-digit",minute:"2-digit"
  }).format(new Date(timestamp));
}
function updateJourneyClock() {
  const now=journeyNow();
  const solar=getSolarTimes(now);
  const month=localCalendarParts(now).month;
  journeyClock.season=month===12||month<=2?"winter":month<=5?"spring":month<=8?"summer":"autumn";
  const currentSecond=Math.floor(now/1000);
  if(currentSecond===journeyClock.lastHudSecond) return {now,solar};
  journeyClock.lastHudSecond=currentSecond;
  const local=document.querySelector("#journey-local-time");
  const sunset=document.querySelector("#journey-sunset-countdown");
  if(local) local.textContent="МЕСТНОЕ ВРЕМЯ · "+formatClock(now);
  if(sunset) {
    if(solar.sunset===null) sunset.textContent="ПОЛЯРНЫЙ ДЕНЬ / НОЧЬ";
    else if((solar.sunrise!==null&&now<solar.sunrise)||now>=solar.sunset) sunset.textContent="ЗАКАТ УЖЕ НАСТУПИЛ";
    else {
      const remaining=Math.max(0,Math.floor((solar.sunset-now)/1000));
      const hours=String(Math.floor(remaining/3600)).padStart(2,"0");
      const minutes=String(Math.floor((remaining%3600)/60)).padStart(2,"0");
      const seconds=String(remaining%60).padStart(2,"0");
      sunset.textContent="ДО ЗАКАТА · "+hours+":"+minutes+":"+seconds;
    }
  }
  return {now,solar};
}
function applyTimeOfDayTint(ctx) {
  const state=updateJourneyClock();
  const {now,solar}=state;
  const month=localCalendarParts(now).month;
  // Seasonal grading follows the real date at the destination, not the player's device location.
  const seasonTint=month===12||month<=2
    ? "rgba(105,145,194,.13)"
    : month>=3&&month<=5
      ? "rgba(151,183,137,.055)"
      : month>=6&&month<=8
        ? "rgba(231,190,115,.055)"
        : "rgba(188,128,83,.095)";
  ctx.fillStyle=seasonTint;
  ctx.fillRect(0,0,960,540);
  if(solar.sunset===null) return;
  if(now>solar.sunset || (solar.sunrise!==null && now<solar.sunrise)) {
    const darkness=now < solar.sunrise ? 0.32 :Math.min(.38,.12+((now-solar.sunset)/3600000)*.045);
    ctx.fillStyle="rgba(17,29,57,"+darkness.toFixed(3)+")";
    ctx.fillRect(0,0,960,540);
  } else {
    const minutes=(solar.sunset-now)/60000;
    if(minutes<110) {
      const warmth=(1-minutes/110)*.15;
      ctx.fillStyle="rgba(231,155,111,"+warmth.toFixed(3)+")";
      ctx.fillRect(0,0,960,540);
    }
  }
}
function awakenForest(){worldColorUnlocked=true;}
const fieldNotes=[];
function sceneShell(panel,eyebrow,title,copy,canvasId,hud,buttonText) {
  journeyStage+=1;
  const stageLabel="ЭТАП "+String(journeyStage).padStart(2,"0");
  panel.innerHTML='<p class="eyebrow">'+eyebrow+'</p><h2>'+title+'</h2><p class="journey-copy">'+copy+'</p><div class="journey-clock"><span id="journey-local-time">МЕСТНОЕ ВРЕМЯ</span><strong id="journey-sunset-countdown">ДО ЗАКАТА</strong></div><div class="game-frame"><canvas id="'+canvasId+'" width="960" height="540"></canvas><div class="game-hud"><span>'+hud+'</span><span>'+stageLabel+' · ЗАПИСЬ СОБИРАЕТСЯ</span></div></div><div class="scene-actions"><button class="start-button" id="scene-next" disabled>'+buttonText+'</button></div>';
  const ctx=panel.querySelector("#"+canvasId).getContext("2d");
  ctx.imageSmoothingEnabled=false;
  return ctx;
}


function drawPixelScene(ctx,type,label) {
  const w=960,h=540;
  const rect=(x,y,a,b,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b));};
  const poly=(points,color)=>{
    ctx.fillStyle=color;ctx.beginPath();
    points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
    ctx.closePath();ctx.fill();
  };
  const txt=(value,x,y,size,color,align)=>{
    ctx.fillStyle=color;ctx.font="bold "+size+"px monospace";ctx.textAlign=align||"left";ctx.fillText(value,x,y);ctx.textAlign="left";
  };
  const line=(x1,y1,x2,y2,color,width)=>{
    ctx.strokeStyle=color;ctx.lineWidth=width||4;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  };
  const tree=(x,base,scale,color)=>{
    // Unified 16-bit stepped canopy
    scale=scale||1;
    const px=(v)=>Math.max(1,Math.round(v*scale));
    const c0=color||"#2a4a38";
    rect(x-px(3),base-px(4),px(6),px(22),"#4a3a28");
    rect(x-px(2),base-px(2),px(4),px(18),"#6a5a40");
    rect(x-px(16),base-px(16),px(32),px(9),c0);
    rect(x-px(20),base-px(26),px(40),px(9),c0);
    rect(x-px(18),base-px(36),px(36),px(9),"#355a42");
    rect(x-px(12),base-px(46),px(24),px(8),"#456b4b");
    rect(x-px(8),base-px(54),px(16),px(6),"#5a8a58");
    rect(x-px(14),base-px(28),px(5),px(3),"#7a9a68");
    rect(x+px(6),base-px(20),px(4),px(3),"#5a8a58");
  };
  const sign=(x,y,width,heading,detail,accent)=>{
    rect(x+4,y+4,width,56,"#0e1612");
    rect(x,y,width,56,"#1c2a22");
    rect(x,y,width,5,accent||"#b7f34b");
    txt(heading,x+12,y+24,13,"#e8eee1");
    txt(detail,x+12,y+42,10,accent||"#b7f34b");
    rect(x+width-14,y+14,5,5,accent||"#b7f34b");
  };

  rect(0,0,w,h,"#17231d");
  if(type==="entrance"){
    rect(0,0,w,540,"#293a32");
    rect(0,0,w,190,"#34473e");
    for(let i=0;i<8;i++){
      const x=i*132-18;
      rect(x,28,112,150,"#26352e");
      for(let j=0;j<3;j++){
        rect(x+14+j*31,48,20,34,"#a2b3a0");
        rect(x+14+j*31,52,14,26,"#34483c");
      }
      rect(x+8,177,96,10,"#1b281f");
    }
    rect(0,190,w,350,"#697b70");
    rect(0,190,w,12,"#d1d9cb");
    rect(120,215,720,260,"#202e26");
    rect(137,231,686,244,"#82958a");
    rect(157,248,646,220,"#293a31");
    rect(183,270,594,190,"#18251d");
    rect(204,292,552,168,"#354a3c");
    rect(227,315,506,145,"#18271e");
    rect(247,337,466,123,"#8da092");
    rect(258,348,444,112,"#202e26");
    rect(280,370,400,90,"#101a14");
    rect(303,392,354,68,"#b7f34b");
    txt("M",480,440,48,"#17231d","center");
    sign(344,202,272,"ВХОД В МЕТРО",displayStation(label).toUpperCase(),"#4c91c9");
    rect(0,488,w,52,"#38483e");
    for(let i=0;i<20;i++) rect(i*52,488,2,52,"#829187");
    tree(80,480,1.08,"#294b39");tree(880,480,1.08,"#294b39");
    for(let i=0;i<30;i++) rect((i*97)%960,(i*61)%180,3,3,"#e4eadc");
  } else if(type==="moscowstation"){
    rect(0,0,w,h,"#9eafa3");
    rect(0,0,w,245,"#bdc9bd");
    rect(0,245,w,295,"#586b60");
    rect(0,232,w,18,"#dce4d8");
    // Long historic terminal facade with a central clock tower.
    rect(95,65,770,190,"#687b70");
    rect(108,78,744,177,"#a4b3a5");
    rect(126,97,708,158,"#6f8276");
    for(let i=0;i<9;i++){
      const x=150+i*82;
      rect(x,128,48,105,"#273c31");
      rect(x+7,135,34,90,"#a9b8a9");
      rect(x+12,140,24,80,"#405b49");
      rect(x-5,118,58,8,"#d8e0d4");
      rect(x-5,230,58,10,"#344b3b");
    }
    rect(390,35,180,220,"#4d6255");
    poly([[390,58],[480,15],[570,58]],"#344b3b");
    rect(420,65,120,190,"#aab8a9");
    rect(435,80,90,175,"#263b30");
    rect(450,95,60,160,"#718678");
    rect(458,102,44,138,"#304b3b");
    rect(465,110,30,30,"#d7e0d2");
    txt("МОСКОВСКИЙ",480,167,13,"#b7f34b","center");
    txt("ВОКЗАЛ",480,186,13,"#b7f34b","center");
    rect(458,202,44,53,"#18271e");
    rect(450,212,60,8,"#d6e0d1");
    // Square, lamp posts and a pedestrian route toward the metro.
    rect(0,340,w,200,"#44564b");
    poly([[270,540],[395,270],[565,270],[710,540]],"#9ea99b");
    poly([[370,540],[455,280],[505,280],[600,540]],"#d4dbce");
    for(let i=0;i<5;i++){
      const x=65+i*210;
      rect(x,270,5,125,"#1b2b21");
      rect(x-10,258,25,15,"#263c30");
      rect(x-5,261,15,7,"#b7f34b");
    }
    for(let i=0;i<7;i++){
      const x=24+i*150;
      tree(x+20,380,.52+(i%3)*.1,i%2?"#31533e":"#466a4b");
    }
    // A legible metro sign marks the actual next objective.
    sign(680,292,210,"UNDERGROUND","ВХОД В МЕТРО","#4c91c9");
    rect(780,354,8,105,"#18251d");
    rect(754,340,60,28,"#b7f34b");
    txt("M",784,360,18,"#17231d","center");
    for(let i=0;i<26;i++) rect((i*71)%960,18+(i*53)%210,2,2,"#e8ede3");
  } else if(type==="platform"){
    rect(0,0,w,h,"#202d29");
    rect(0,0,w,85,"#293b34");
    for(let i=0;i<12;i++){
      rect(i*88+8,18,54,10,"#52675a");
      rect(i*88+18,18,34,4,"#d9e3ce");
    }
    rect(0,88,w,28,"#111c17");
    const parts=(label||"").split("|");
    const platformLine=metroLine(parts[0]);
    const platformDestination=parts.length>1?parts.slice(1).join("|"):label;
    const platformAccent=platformLine?platformLine.color:"#4c91c9";
    sign(55,24,430,platformLine?platformLine.name:"СЛЕДУЮЩИЙ ПОЕЗД",String(displayStation(platformDestination)||"").toUpperCase(),platformAccent);
    rect(0,120,w,265,"#3d5147");
    for(let i=0;i<10;i++){
      const x=18+i*103;
      rect(x,132,22,244,"#a6b1a2");
      rect(x+5,132,12,244,"#617267");
      rect(x-4,132,4,244,"#d0d8c8");
    }
    rect(0,155,w,25,"#b7c5b5");
    rect(0,186,w,170,"#17231e");
    for(let i=0;i<14;i++){
      rect(i*74+5,203,54,124,"#30463b");
      rect(i*74+12,211,40,108,"#182a21");
    }
    rect(0,365,w,175,"#56675d");
    rect(0,366,w,13,"#d9dfd1");
    rect(0,379,w,7,"#b7f34b");
    rect(0,402,w,138,"#303f36");
    for(let i=0;i<16;i++) rect(i*64,415,2,125,"#718277");
    rect(685,380,230,8,"#dce4d6");
    sign(690,245,210,"ПОСАДКА","ДВЕРИ ПОЕЗДА","#4c91c9");
    for(let i=0;i<8;i++) rect(90+i*105,510,48,8,"#9aa99b");
  } else if(type==="train"){
    // Metro car interior — seats, CRT passengers, quiet fungi
    rect(0,0,w,h,"#1a2420");
    rect(0,0,w,58,"#0e1612");
    rect(0,58,w,18,"#b7f34b");
    for(let i=0;i<7;i++){
      const x=30+i*130;
      rect(x,90,110,160,"#2a3a32");
      rect(x+6,96,98,148,"#4a6a58");
      rect(x+12,102,86,136,"#1e2e26");
      tree(x+40,230,.45,i%2?"#2a4a38":"#1e3a2c");
    }
    rect(0,300,w,240,"#24322a");
    rect(0,300,w,8,"#b7f34b");
    rect(420,308,40,200,"#1a221c");
    for(let i=0;i<5;i++){
      const x=50+i*150;
      rect(x,340,120,28,"#2e3e34");
      rect(x+4,344,112,20,"#3a4e42");
      rect(x,400,120,28,"#2e3e34");
      rect(x+4,404,112,20,"#3a4e42");
    }
    const trainParts=(label||"").split("|");
    const trainLine=metroLine(trainParts[0]);
    const trainDestination=trainParts.length>1?trainParts.slice(1).join("|"):label;
    sign(280,8,400,trainLine?trainLine.name:"В ПОЕЗДЕ","ДАЛЕЕ: "+String(displayStation(trainDestination)||"").toUpperCase(),trainLine?trainLine.color:"#4c91c9");
    rect(820,110,110,190,"#111c17");
    rect(832,122,86,166,"#a8b8aa");
    rect(842,134,66,142,"#2a3e32");
    txt("ДВЕРИ",875,180,12,"#e8eee1","center");
    rect(820,300,110,8,"#b7f34b");
    if(window.LIMINAL_BESTIARY) window.LIMINAL_BESTIARY.drawTransportPassengers(ctx,"train",performance.now()/16);
  } else if(type==="transfer"){
    rect(0,0,w,h,"#17231d");
    rect(0,0,w,540,"#33483d");
    rect(0,0,w,95,"#1b2921");
    for(let i=0;i<12;i++){
      rect(i*82,112,56,285,"#9baa9c");
      rect(i*82+8,120,40,265,"#536b5c");
    }
    rect(0,398,w,142,"#52665a");
    rect(0,390,w,10,"#b7f34b");
    sign(90,35,360,"TRANSFER","СЛЕДУЙТЕ УКАЗАТЕЛЯМ","#b7f34b");
    const transferParts=(label||"").split("|");
    const transferLine=metroLine(transferParts[0]);
    const transferDestination=transferParts.length>1?transferParts.slice(1).join("|"):label;
    sign(585,35,280,"СМЕНИТЬ ЛИНИЮ",(transferLine?transferLine.name+" / ":"")+String(transferDestination||"").toUpperCase(),transferLine?transferLine.color:"#d9954e");
    rect(695,170,170,230,"#18261e");
    rect(715,190,130,210,"#9bac9c");
    rect(730,205,100,195,"#17241b");
    rect(746,220,68,175,"#b7c7b7");
    rect(752,226,56,169,"#25392e");
    txt("→",780,315,48,"#b7f34b","center");
    for(let i=0;i<18;i++) rect(40+i*49,505,24,5,"#98a99a");
  } else if(type==="escalator"){
    // 16-bit side-view escalator: a raised, bounded moving ramp with a blocked service pit beneath.
    rect(0,0,w,h,"#18231d");rect(0,0,w,540,"#2c3d32");
    for(let i=0;i<12;i++){const x=i*84+18;rect(x,18,48,9,"#718579");rect(x+4,20,36,4,"#dce6d7");rect(x+10,29,25,3,"#42584a");}
    for(let i=0;i<10;i++){const x=i*102-20;rect(x,75,82,110,i%2?"#344a3c":"#3b5142");rect(x+9,86,64,87,"#536b5b");rect(x+15,92,52,75,"#465e4f");}
    // Dark machinery void below the ramp is not a walkable route.
    poly([[185,448],[730,95],[900,95],[355,448]],"#111a15");
    poly([[225,438],[735,112],[865,112],[355,438]],"#1a2920");
    for(let i=0;i<16;i++){const x=260+i*34,y=422-i*19;rect(x,y,18,5,"#293a2e");rect(x+3,y+7,18,4,"#101a14");}
    // The only traversable surface: broad steps between two raised handrails.
    poly([[205,438],[744,92],[820,92],[281,438]],"#aab8a9");
    poly([[220,426],[748,98],[804,98],[276,426]],"#647b6c");
    poly([[240,420],[735,130],[780,130],[285,420]],"#25392d");
    poly([[247,411],[731,139],[766,139],[282,411]],"#9eaf9f");
    for(let i=0;i<19;i++){const x=252+i*25.2,y=405-i*14.8;poly([[x,y],[x+31,y-18],[x+31,y-10],[x,y+8]],i%2?"#d1dbce":"#819789");poly([[x,y+8],[x+31,y-10],[x+31,y-3],[x,y+15]],"#354c3d");rect(x+7,y-3,13,2,"#edf1e8");}
    line(205,438,744,92,"#dce5d8",15);line(205,438,744,92,"#52695a",7);line(215,451,754,105,"#101a14",7);
    line(285,500,825,155,"#dce5d8",15);line(285,500,825,155,"#52695a",7);line(295,512,835,167,"#101a14",7);
    for(let i=0;i<10;i++){const x=230+i*58,y=420-i*37;rect(x,y,5,16,"#d5dfd1");rect(x+5,y+2,4,13,"#394f40");}
    poly([[170,430],[240,385],[300,420],[230,465]],"#c4d0c1");poly([[680,105],[750,60],[820,95],[750,140]],"#c4d0c1");
    sign(55,58,250,label==="down"?"СПУСК НА ПЛАТФОРМУ":"ПОДЪЁМ К ГОРОДУ","ТОЛЬКО ПО ЭСКАЛАТОРУ","#b7f34b");
    rect(770,40,145,44,"#111a15");txt(label==="down"?"ВНИЗ ↓":"ВВЕРХ ↑",842,68,16,"#e7eadf","center");
  } else if(type==="villa"){
    rect(0,0,w,h,"#9eafa2");
    rect(0,0,w,540,"#c4d2c5");
    rect(0,355,w,185,"#526b58");
    for(let i=0;i<13;i++) tree(i*82+20,390+(i%3)*15,.85+(i%3)*.1,i%2?"#31563e":"#466a4b");
    poly([[120,540],[290,350],[650,350],[850,540]],"#c6b995");
    rect(520,175,250,145,"#7da1a1");
    rect(535,188,220,122,"#5b8281");
    rect(548,200,194,10,"#b6c8b7");
    rect(560,310,175,10,"#d4ddce");
    rect(585,280,8,32,"#735e42");
    rect(690,280,8,32,"#735e42");
    rect(575,270,135,8,"#d4c6a5");
    rect(605,246,85,5,"#dce4d6");
    sign(95,85,270,"ПРУД","ПАРК ВИЛЛЫ РЕНО","#b7f34b");
    for(let i=0;i<12;i++) rect((i*71)%960,30+(i*53)%220,2,2,"#e8eee1");
  } else if(type==="antforest"){
    rect(0,0,w,h,"#24382d");
    rect(0,0,w,540,"#314e3b");
    for(let i=0;i<18;i++) tree(i*56-5,440+(i%4)*18,.95+(i%3)*.16,i%2?"#203e2e":"#31563d");
    rect(0,450,w,90,"#594c3c");
    for(let i=0;i<7;i++){
      const x=95+i*118, y=385+(i%3)*19;
      poly([[x-40,y+35],[x-28,y-8],[x-5,y-37],[x+20,y-12],[x+38,y+35]],"#76543b");
      poly([[x-25,y+25],[x-12,y-5],[x+5,y-22],[x+21,y+25]],"#9a704a");
      for(let j=0;j<7;j++) rect(x-22+(j*13)%45,y+7+(j%3)*6,3,3,"#342a21");
    }
    sign(645,72,235,"МУРАВЕЙНИКИ","НЕ СХОДИТЕ С ТРОПЫ","#b7f34b");
    for(let i=0;i<22;i++) rect((i*73)%960,18+(i*61)%300,2,2,"#e2eadc");
  } else if(type==="litorin"){
    rect(0,0,w,h,"#91a89b");
    rect(0,0,w,540,"#c2d0c3");
    poly([[0,130],[310,170],[540,240],[740,330],[960,350],[960,540],[0,540]],"#6d5943");
    poly([[0,185],[280,225],[540,300],[740,385],[960,405],[960,540],[0,540]],"#9a8060");
    poly([[0,245],[300,285],[560,355],[780,430],[960,455],[960,540],[0,540]],"#c4aa82");
    poly([[0,500],[260,450],[470,470],[700,435],[960,470],[960,540],[0,540]],"#d2c29e");
    for(let i=0;i<9;i++) tree(i*112+24,330+(i%3)*35,.65+(i%3)*.12,"#31563e");
    poly([[120,540],[310,390],[520,355],[745,430],[880,540]],"#b8a27a");
    line(170,465,470,380,"#dfd4bd",8);
    sign(620,78,265,"ЛИТОРИНОВЫЙ УСТУП","ДРЕВНЯЯ ТЕРРАСА","#b7f34b");
  } else if(type==="dunes"){
    rect(0,0,w,h,"#aebfba");
    rect(0,0,w,540,"#d3c8a9");
    poly([[0,405],[180,300],[370,360],[560,260],[760,340],[960,280],[960,540],[0,540]],"#c1ae86");
    poly([[0,455],[220,355],[420,415],[620,330],[820,390],[960,350],[960,540],[0,540]],"#dfd1af");
    for(let i=0;i<12;i++){
      const x=i*82+20,y=330+(i%4)*25;
      tree(x,y+100,.52+(i%3)*.12,i%2?"#31563e":"#466a4b");
    }
    for(let i=0;i<40;i++){
      const x=(i*89)%960,y=390+(i*41)%130;
      line(x,y,x-5-(i%4)*2,y-22-(i%3)*5,"#718052",2);
    }
    rect(0,500,w,40,"#b8a17e");
    sign(82,65,300,"ПЕСЧАНЫЕ ДЮНЫ","ПРИМОРСКИЕ РАСТЕНИЯ","#b7f34b");
  } else if(type==="shuvalovo"){
    // Top-down route from Ozerki through residential streets and past the lake.
    rect(0,0,w,h,"#748477");
    rect(0,0,w,540,"#748477");
    rect(0,0,960,540,"#778a7b");
    rect(0,65,960,76,"#4e6255");
    rect(0,65,960,7,"#c1cbbb"); rect(0,134,960,7,"#c1cbbb");
    rect(0,270,960,66,"#4c6256");
    rect(0,270,960,6,"#c4cec0"); rect(0,330,960,6,"#c4cec0");
    // Lake on the upper side of the route.
    poly([[560,0],[960,0],[960,250],[865,244],[790,226],[720,234],[650,205],[600,160]],"#668f91");
    poly([[585,0],[960,0],[960,28],[620,28]],"#a8c0b7");
    for(let i=0;i<8;i++){const x=620+i*43;rect(x,70+(i%3)*26,28,3,"#b8d0c3");}
    // Apartment blocks and courtyards.
    const blocks=[[45,165,190,85],[285,155,190,95],[60,365,220,105],[330,370,180,100],[650,370,245,105]];
    blocks.forEach(([x,y,bw,bh],i)=>{rect(x,y,bw,bh,"#a8b5a6");rect(x+10,y+10,bw-20,bh-20,i%2?"#63796a":"#718575");for(let xx=x+22;xx<x+bw-20;xx+=34)for(let yy=y+20;yy<y+bh-15;yy+=28){rect(xx,yy,17,15,"#263c31");rect(xx+3,yy+3,11,9,"#bdc9b9");}});
    // Walkway to the railway station runs between blocks.
    poly([[0,405],[960,405],[960,465],[0,465]],"#c4c9b8");
    poly([[0,425],[960,425],[960,447],[0,447]],"#d7d9c9");
    for(let i=0;i<11;i++){const x=40+i*86;rect(x,475,6,25,"#2b4534");rect(x-9,465,24,16,"#315b3c");}
    sign(700,20,220,"К СТАНЦИИ","ШУВАЛОВО","#b7f34b");
  } else if(type==="parnaswalk"){
    // Top-down walk from Parnas through panel blocks toward Shuvalovo Park.
    rect(0,0,w,h,"#748477");
    rect(0,0,w,540,"#748477");
    rect(0,65,960,76,"#4c6053");
    rect(0,65,960,7,"#c5cdbf");rect(0,134,960,7,"#c5cdbf");
    rect(0,390,960,78,"#53675a");
    rect(0,390,960,7,"#c7d0c1");rect(0,461,960,7,"#c7d0c1");
    const blocks=[[25,170,210,165],[270,165,205,170],[520,160,190,175],[755,165,180,170]];
    blocks.forEach(([x,y,bw,bh],i)=>{rect(x,y,bw,bh,"#aab6a8");rect(x+9,y+9,bw-18,bh-18,i%2?"#667b6d":"#748879");for(let xx=x+22;xx<x+bw-18;xx+=34)for(let yy=y+22;yy<y+bh-16;yy+=34){rect(xx,yy,18,18,"#263b31");rect(xx+3,yy+3,12,12,"#c0cbbb");}});
    // The path threads between courtyards, ponds and tree strips.
    poly([[0,265],[960,265],[960,325],[0,325]],"#c4c9b8");
    poly([[0,284],[960,284],[960,306],[0,306]],"#d8dacb");
    poly([[0,410],[960,410],[960,448],[0,448]],"#c5cbb9");
    for(let i=0;i<16;i++){const x=28+i*61;rect(x,350,27,24,"#315a3b");rect(x+5,342,17,11,"#426d49");}
    sign(690,20,230,"ПЕШКОМ К ПАРКУ","ШУВАЛОВО","#b7f34b");
  } else if(type==="parnasforest"){
    rect(0,0,w,h,"#9eb3a4");
    rect(0,0,w,540,"#334f3b");
    for(let i=0;i<20;i++) tree(i*54-5,445+(i%3)*14,.9+(i%3)*.14,i%2?"#284b36":"#3c6847");
    poly([[0,540],[250,350],[430,330],[650,385],[960,540]],"#c4b995");
    rect(0,495,w,45,"#51644f");
    sign(640,85,245,"МЕСТО ОЖИДАНИЯ","ДАЛЬШЕ НА АВТОБУСЕ","#b7f34b");
  } else if(type==="pargolovostop"){
    rect(0,0,w,h,"#9eb0a4");
    rect(0,0,w,300,"#c2cec1");
    rect(0,300,w,240,"#65786c");
    for(let i=0;i<5;i++){
      const x=i*195-20;
      rect(x,95,170,205,"#6b8173");
      rect(x+12,108,146,192,"#91a295");
      for(let j=0;j<3;j++)for(let k=0;k<3;k++) rect(x+25+k*39,130+j*49,18,27,"#354b3d");
    }
    rect(620,180,210,10,"#d4dfd1");
    rect(650,190,12,180,"#273c30");
    rect(630,150,55,48,"#b7f34b");
    txt("АВТОБУС · НАЗЕМНЫЙ ПЕРЕХОД",655,181,11,"#17231d","center");
    poly([[0,455],[220,420],[470,450],[720,415],[960,440],[960,540],[0,540]],"#4b5c4d");
  } else if(type==="stairs"){
    rect(0,0,w,h,"#17231d");
    rect(0,0,w,540,"#26372d");
    if(label==="down"){
      // Descending station stairwell: upper landing at the far end, steps descend toward the foreground.
      rect(0,0,w,78,"#1a281f");
      rect(0,78,w,8,"#839487");
      poly([[560,78],[845,78],[420,500],[135,500]],"#101914");
      poly([[585,92],[820,92],[425,465],[190,465]],"#53695a");
      poly([[610,105],[790,105],[425,430],[245,430]],"#aebdaf");
      for(let i=0;i<17;i++){
        const t=i/16;
        const x=620-t*350,y=112+t*310;
        const width=170-t*4;
        poly([[x,y],[x+width,y],[x+width-20,y+13],[x-20,y+13]],i%2?"#d2ddcf":"#879b8c");
        poly([[x-20,y+13],[x+width-20,y+13],[x+width-20,y+21],[x-20,y+21]],"#354b3c");
        line(x-12,y+2,x+width-12,y+2,"#eef2e8",2);
      }
      // Solid side walls and handrails close the underside and keep the playable route on the steps.
      poly([[555,85],[605,85],[205,480],[145,480]],"#344b3c");
      poly([[795,85],[850,85],[450,480],[395,480]],"#344b3c");
      line(575,82,175,475,"#dce5d8",13);line(575,82,175,475,"#52695a",7);
      line(820,82,420,475,"#dce5d8",13);line(820,82,420,475,"#52695a",7);
      rect(135,480,330,24,"#111a15");
      sign(55,35,245,"СПУСК НА ПЛАТФОРМУ","ВНИЗ ПО ЛЕСТНИЦЕ","#b7f34b");
      txt("↓",480,65,26,"#b7f34b","center");
    } else {
      poly([[185,475],[575,95],[850,95],[460,475]],"#a4b3a5");
      poly([[220,458],[590,105],[806,105],[435,458]],"#53695a");
      for(let i=0;i<15;i++){
        const x=238+i*23,y=438-i*22;
        poly([[x,y],[x+36,y-20],[x+36,y-10],[x,y+10]],i%2?"#c3d0c3":"#7f9184");
        poly([[x,y+10],[x+36,y-10],[x+36,y-2],[x,y+18]],"#344b3b");
      }
      line(205,455,585,82,"#d4dfd1",12);
      line(216,467,596,94,"#17231d",5);
      line(450,485,830,112,"#d4dfd1",12);
      line(461,497,841,124,"#17231d",5);
      sign(655,40,230,"ВЫХОД НА УЛИЦУ","ЛЕСТНИЦА","#aebdb0");
    }
    for(let i=0;i<20;i++) rect((i*73)%960,18+(i*61)%180,2,2,"#e8eee1");
  } else if(type==="street"){

  } else if(type==="street"){
    rect(0,0,w,h,"#9eafa3");
    rect(0,0,w,300,"#b9c9bd");
    rect(0,300,w,240,"#66776d");
    rect(0,294,w,14,"#e0e6dc");
    for(let i=0;i<5;i++){
      const x=i*202-12;
      rect(x,88,174,214,"#60766a");
      rect(x+12,100,150,202,"#82968a");
      rect(x+22,112,130,178,"#71867a");
      for(let j=0;j<4;j++){
        rect(x+29+j*31,135,19,32,"#283e32");
        rect(x+32+j*31,138,13,26,"#9caea0");
        rect(x+29+j*31,190,19,32,"#283e32");
        rect(x+32+j*31,193,13,26,"#9caea0");
      }
      rect(x+5,290,164,12,"#384a40");
    }
    rect(0,410,w,130,"#405047");
    rect(0,410,w,8,"#aebdb0");
    for(let i=0;i<12;i++) rect(i*84,420,2,120,"#5e7165");
    tree(65,412,1.05,"#345943");tree(145,410,.78,"#466c50");
    tree(858,414,1.12,"#345943");tree(925,413,.8,"#466c50");
    sign(665,135,185,"АВТОБУСНАЯ ОСТАНОВКА","ЖДАТЬ ЗДЕСЬ","#b7f34b");
    rect(745,204,8,207,"#18251d");
    rect(690,184,122,53,"#b7f34b");
    txt("АВТОБУС",751,218,19,"#142018","center");
    txt("148",751,233,10,"#142018","center");
    for(let i=0;i<32;i++) rect((i*83)%960,(i*59)%285,3,3,"#e7ece2");
  } else if(type==="bus"){
    // Bus interior with seats, CRT passengers, mushrooms
    rect(0,0,w,h,"#142019");
    rect(0,0,w,50,"#0e1612");
    rect(0,50,w,14,"#b7f34b");
    // side windows
    for(let i=0;i<8;i++){
      const x=40+i*110;
      rect(x,78,95,140,"#2a3a32");
      rect(x+5,84,85,128,"#4a6a58");
      rect(x+10,90,75,116,"#1e2e26");
      tree(x+35,200,.5,i%2?"#2a4a38":"#1e3a2c");
    }
    rect(0,250,w,290,"#1c2a21");
    rect(0,250,w,10,"#b7f34b");
    // aisle
    rect(440,260,40,200,"#16201a");
    // seats
    for(let i=0;i<6;i++){
      const x=55+i*140;
      rect(x,300,110,26,"#2e3e34");
      rect(x+3,304,104,18,"#3a4e42");
      rect(x,380,110,26,"#2e3e34");
      rect(x+3,384,104,18,"#3a4e42");
    }
    sign(300,8,360,"В ПУТИ","СЛЕДУЮЩАЯ ОСТАНОВКА","#b7f34b");
    // exit doors
    rect(850,90,90,160,"#111c17");
    rect(858,100,74,140,"#a8b8aa");
    txt("ВЫХОД",895,150,11,"#e8eee1","center");
    if(window.LIMINAL_BESTIARY) window.LIMINAL_BESTIARY.drawTransportPassengers(ctx,"bus",performance.now()/16);
  } else if(type==="courtyard"){
    // Top-down residential blocks and courtyard paths.
    rect(0,0,w,h,"#68796d");
    rect(0,0,w,540,"#778779");
    rect(0,0,960,92,"#4b5c51");
    rect(0,92,960,12,"#c4cdbf");
    rect(0,435,960,105,"#4b5c51");
    rect(0,435,960,10,"#c4cdbf");
    rect(35,25,240,155,"#a3afa1"); rect(47,37,216,131,"#63766a");
    rect(315,22,260,158,"#aab6a7"); rect(327,34,236,134,"#697b6d");
    rect(650,18,270,168,"#aab6a7"); rect(662,30,246,144,"#63766a");
    for(let x=58;x<260;x+=42) for(let y=52;y<155;y+=42){rect(x,y,22,22,"#263b31");rect(x+4,y+4,14,14,"#b7c5b5");}
    for(let x=340;x<555;x+=43) for(let y=50;y<155;y+=42){rect(x,y,23,22,"#263b31");rect(x+4,y+4,15,14,"#c1cbbd");}
    for(let x=685;x<900;x+=43) for(let y=48;y<160;y+=42){rect(x,y,23,22,"#263b31");rect(x+4,y+4,15,14,"#b7c5b5");}
    // Courtyard lanes connect the blocks; the route runs east.
    poly([[0,260],[960,260],[960,355],[0,355]],"#b5bba9");
    poly([[0,286],[960,286],[960,325],[0,325]],"#d0d2bd");
    rect(0,205,960,12,"#56685a"); rect(0,390,960,12,"#56685a");
    for(let i=0;i<15;i++){
      const x=35+i*65;
      ctx.fillStyle="#315b3c";ctx.fillRect(x,225,28,28);ctx.fillRect(x+5,216,18,12);
      ctx.fillStyle="#4a6e4a";ctx.fillRect(x+5,232,18,16);
    }
    for(let i=0;i<12;i++){
      const x=45+i*78;
      ctx.fillStyle="#315b3c";ctx.fillRect(x,365,25,27);ctx.fillRect(x+4,356,17,12);
    }
    rect(0,475,960,3,"#a9b5a5");
  } else if(type==="parkedge"){
    // Side view: road edge → fence with open gate → path into forest
    rect(0,0,w,h,"#8a9a88");
    // Sky / open air above tree line
    rect(0,0,w,160,"#b8c4b0");
    for(let i=0;i<30;i++) rect((i*53)%960,20+(i*37)%120,2,2,"#d8e0d0");
    // Distant forest mass
    for(let i=0;i<14;i++) tree(i*72-10,200+(i%3)*12,.9+(i%3)*.15,i%2?"#2a4a38":"#355a42");
    for(let i=0;i<12;i++) tree(30+i*80,175+(i%2)*10,.7+(i%4)*.1,i%2?"#3a5a40":"#2e4e36");
    // Mid ground grass
    rect(0,280,w,100,"#6a8068");
    rect(0,300,w,20,"#7a9078");
    // Path from bottom center into the gate (perspective wedge)
    poly([[360,540],[430,310],[530,310],[600,540]],"#c8b890");
    poly([[400,540],[450,320],[510,320],[560,540]],"#d8c8a0");
    // Path continues beyond gate into forest
    poly([[430,310],[455,200],[505,200],[530,310]],"#b8a878");
    // Fence line left of gate
    for(let i=0;i<8;i++){
      const x=20+i*48;
      rect(x,250,6,90,"#4a4030");
      rect(x+2,255,2,80,"#6a6050");
      if(i<7){rect(x+6,268,42,4,"#5a5040");rect(x+6,300,42,4,"#5a5040");}
    }
    // Fence line right of gate
    for(let i=0;i<8;i++){
      const x=560+i*50;
      rect(x,250,6,90,"#4a4030");
      rect(x+2,255,2,80,"#6a6050");
      if(i<7){rect(x+6,268,44,4,"#5a5040");rect(x+6,300,44,4,"#5a5040");}
    }
    // Gate posts
    rect(415,220,18,120,"#3a3228");
    rect(527,220,18,120,"#3a3228");
    rect(417,222,14,8,"#6a6050");
    rect(529,222,14,8,"#6a6050");
    // Open gate leaves (swung inward)
    rect(300,245,110,8,"#5a5040"); // left leaf horizontal-ish open
    rect(300,248,8,70,"#4a4030");
    rect(550,245,110,8,"#5a5040");
    rect(652,248,8,70,"#4a4030");
    // Sign above gate
    rect(430,195,100,28,"#1a2218");
    rect(435,200,90,18,"#b7f34b");
    txt("ВХОД",480,214,14,"#17231d","center");
    // Small info board left
    rect(80,320,70,50,"#3a4a38");
    rect(85,325,60,40,"#2a3a28");
    rect(90,330,50,4,"#8a9a80");
    rect(90,338,40,3,"#6a7a60");
    rect(90,345,45,3,"#6a7a60");
    // Foreground trees framing
    tree(50,420,1.2,"#2a4a38");
    tree(120,400,1.0,"#355a42");
    tree(850,410,1.15,"#2a4a38");
    tree(920,390,0.95,"#355a42");
    // Ground near player
    rect(0,480,w,60,"#5a6a58");
    for(let i=0;i<20;i++) rect(i*50,500+(i%2)*4,30,3,"#6a7a68");
  } else if(type==="railstation"){
    // TRUE TOP-DOWN RAILWAY STATION PLAN: roofs, platforms and tracks seen from above.
    rect(0,0,w,h,"#778779");
    // Surrounding ground and tree belts.
    rect(0,0,w,540,"#718273");
    for(let i=0;i<18;i++){
      const x=(i*57+18)%950;
      const y=i%2?18:505;
      rect(x,y,24,18,"#31543a");
      rect(x+5,y-5,14,9,"#426b49");
      rect(x+9,y+13,5,12,"#4c6347");
    }
    // Station building footprint, shown as a roof from above.
    rect(55,45,300,150,"#aab6a8");
    rect(66,56,278,128,"#53695b");
    rect(80,70,250,100,"#829487");
    rect(94,83,222,74,"#657a6b");
    // Roof details and entrance apron.
    rect(150,96,60,46,"#344b3b");
    rect(218,96,60,46,"#344b3b");
    rect(0,205,410,40,"#c1c8b7");
    rect(0,220,410,10,"#e0e3d4");
    // Pedestrian passage to the island platform.
    rect(390,190,90,245,"#c7cbb9");
    rect(425,190,20,245,"#e2e2d3");
    for(let y=205;y<430;y+=34) rect(414,y,42,3,"#a0a997");
    // Two tracks and a central island platform, all in plan view.
    rect(0,300,960,38,"#4b514c");
    rect(0,309,960,4,"#aeb6aa");
    rect(0,325,960,4,"#aeb6aa");
    rect(0,435,960,38,"#4b514c");
    rect(0,444,960,4,"#aeb6aa");
    rect(0,460,960,4,"#aeb6aa");
    // Platform island.
    rect(485,250,420,245,"#aab5a5");
    rect(500,264,390,216,"#7e9080");
    rect(500,264,390,10,"#d4ddce");
    rect(500,470,390,10,"#d4ddce");
    rect(500,286,390,5,"#b7f34b");
    // Benches, shelter roof and platform markings seen from above.
    rect(575,310,78,25,"#354b3c");
    rect(585,316,58,13,"#9ba99a");
    rect(710,310,78,25,"#354b3c");
    rect(720,316,58,13,"#9ba99a");
    rect(560,365,260,65,"#9ba99a");
    rect(570,375,240,45,"#607568");
    for(let x=585;x<800;x+=42) rect(x,383,18,26,"#b9c5b7");
    // Station label and direction arrow.
    sign(565,62,310,"СТАНЦИЯ","ШУВАЛОВО","#b7f34b");
    rect(825,190,90,38,"#18251d");
    txt("К ПЛАТФОРМЕ",870,214,10,"#b7f34b","center");
    poly([[850,235],[890,235],[870,255]],"#b7f34b");
  } else if(type==="railplatform"){
    rect(0,0,w,h,"#82968a");
    rect(0,0,w,330,"#9eafa2");
    rect(0,330,w,210,"#26382d");
    rect(0,320,w,18,"#d4ddce");
    rect(0,338,w,7,"#b7f34b");
    for(let i=0;i<7;i++){
      const x=i*165-30;
      rect(x,20,7,310,"#293c30");
      line(x,22,x+120,170,"#394e40",4);
      line(x+120,170,x+240,22,"#394e40",4);
    }
    rect(0,375,w,165,"#485a4f");
    rect(0,396,w,144,"#17231c");
    for(let i=0;i<12;i++){
      rect(i*86,410,70,6,"#8d9c8d");
      rect(i*86,436,70,4,"#5a6d60");
    }
    rect(70,170,820,170,"#293d32");
    rect(85,184,790,148,"#b6c4b7");
    rect(110,200,740,130,"#405c49");
    for(let i=0;i<9;i++){
      rect(125+i*81,210,65,112,"#d3ddce");
      rect(132+i*81,217,51,98,"#6e8978");
    }
    rect(0,340,w,8,"#dce4d6");
    sign(80,48,330,"ВЫБОРГСКОЕ НАПРАВЛЕНИЕ",displayStation(label).toUpperCase(),"#a98262");
    rect(740,165,10,170,"#17231d");
    rect(715,139,65,35,"#b7f34b");
    txt("ПУТЬ",747,162,10,"#17231d","center");
  } else if(type==="suburbantrain"){
    // Electric train interior
    rect(0,0,w,h,"#18251d");
    rect(0,0,w,52,"#101a14");
    rect(0,52,w,16,"#a98262");
    for(let i=0;i<6;i++){
      const x=40+i*150;
      rect(x,85,130,160,"#2a3a32");
      rect(x+6,91,118,148,"#4a6a58");
      rect(x+12,97,106,136,"#1e2e26");
      tree(x+50,220,.5,i%2?"#426849":"#314f3b");
    }
    rect(0,270,w,270,"#1d2b22");
    rect(0,270,w,10,"#a98262");
    rect(440,280,40,200,"#141c18");
    for(let i=0;i<5;i++){
      const x=55+i*160;
      rect(x,320,120,28,"#2e3e34");
      rect(x+4,324,112,20,"#3a4e42");
      rect(x,400,120,28,"#2e3e34");
      rect(x+4,404,112,20,"#3a4e42");
    }
    sign(280,6,400,"ВЫБОРГСКОЕ НАПРАВЛЕНИЕ",displayStation(label).toUpperCase(),"#a98262");
    rect(850,90,90,170,"#111c17");
    rect(858,100,74,150,"#a8b8aa");
    txt("ДВЕРИ",895,155,11,"#e8eee1","center");
    if(window.LIMINAL_BESTIARY) window.LIMINAL_BESTIARY.drawTransportPassengers(ctx,"suburbantrain",performance.now()/16);
  } else if(type==="komarovo"){
    // Top-down arrival: Komarovo station, Morskaya Street, main eco-trail entrance.
    rect(0,0,w,h,"#718477");
    rect(0,0,w,540,"#718477");
    rect(0,20,960,95,"#4d6255");
    rect(0,20,960,7,"#c5d0c1");rect(0,108,960,7,"#c5d0c1");
    // Station building and platform at the western edge.
    rect(40,150,210,125,"#aab8a9");rect(52,162,186,101,"#5e7668");
    rect(74,180,58,55,"#263e32");rect(148,180,58,55,"#263e32");
    sign(52,125,190,"СТАНЦИЯ","КОМАРОВО","#a98262");
    rect(0,300,960,82,"#c1c5b1");rect(0,300,960,7,"#e0e4d7");rect(0,375,960,7,"#e0e4d7");
    rect(0,325,960,26,"#d4d3bf");
    // Morskaya Street leads east; settlement plots and pines border it.
    const houses=[[290,160],[440,175],[610,150],[760,180]];
    houses.forEach(([x,y],i)=>{rect(x,y,92,70,"#a7b5a7");rect(x+8,y+8,76,54,i%2?"#6c8173":"#7d9181");rect(x+30,y+22,30,34,"#354c3d");});
    for(let i=0;i<11;i++){const x=280+i*62;rect(x,410,7,48,"#344b38");rect(x-9,400,25,22,"#315a3c");}
    // The destination is the main trail entrance, not the walk along the trail itself.
    sign(690,235,220,"ГЛАВНЫЙ ВХОД","ЭКОТРОПА","#b7f34b");
    rect(770,325,5,75,"#283e31");rect(745,314,55,18,"#b7f34b");
  } else if(type==="boardwalk"){
    rect(0,0,w,h,"#9eafa2");
    rect(0,0,w,540,"#c4d1c4");
    for(let i=0;i<18;i++){
      const x=i*60-15;
      tree(x+20,435+(i%3)*12,.95+(i%4)*.1,i%3?"#31563e":"#426c4d");
    }
    poly([[365,540],[420,260],[540,260],[690,540]],"#51463c");
    poly([[390,540],[438,270],[520,270],[650,540]],"#b79d76");
    poly([[416,540],[457,284],[505,284],[612,540]],"#d4c19b");
    for(let i=0;i<12;i++){
      const y=520-i*22;
      const left=420+i*3;
      const right=610-i*5;
      rect(left,y,right-left,5,i%2?"#9c815b":"#c4aa7e");
      rect(left,y+5,4,12,"#705b43");
      rect(right-4,y+5,4,12,"#705b43");
    }
    line(413,520,454,274,"#ddd8c6",7);
    line(618,520,528,274,"#ddd8c6",7);
    for(let i=0;i<8;i++){
      const x=40+i*128;
      rect(x,430,5,72,"#d9e3d6");
      rect(x-13,420,32,12,"#d3dbcd");
    }
    for(let i=0;i<30;i++) rect((i*61)%960,15+(i*67)%510,2,2,"#f1f3eb");
  } else if(type==="shoreline"){
    rect(0,0,w,h,"#9eafb0");
    rect(0,0,w,190,"#c4d2d3");
    rect(0,190,w,118,"#809d9d");
    rect(0,190,w,10,"#dbe5e1");
    rect(0,308,w,232,"#b5b39a");
    rect(0,324,w,216,"#d1c9a8");
    for(let i=0;i<18;i++){
      const x=i*58-15;
      tree(x+20,440+(i%3)*15,.78+(i%4)*.1,i%3?"#31533e":"#3f6848");
    }
    poly([[315,540],[420,300],[545,300],[715,540]],"#6d5b44");
    poly([[350,540],[438,300],[530,300],[678,540]],"#ad9670");
    poly([[388,540],[458,302],[510,302],[635,540]],"#d5c49f");
    for(let i=0;i<11;i++){
      const y=520-i*22;
      const left=400+i*4;
      const right=625-i*6;
      rect(left,y,right-left,5,i%2?"#9e855e":"#c7ad7d");
      rect(left,y+5,4,12,"#705b43");
      rect(right-4,y+5,4,12,"#705b43");
    }
    rect(0,286,w,5,"#dce5dc");
    for(let i=0;i<14;i++){
      const x=(i*91)%960;
      rect(x,205+(i%4)*15,38,2,"rgba(230,239,231,.45)");
    }
    poly([[0,500],[120,480],[235,494],[350,480],[470,492],[590,478],[715,492],[835,480],[960,496],[960,540],[0,540]],"#c7b995");
    for(let i=0;i<20;i++) rect((i*71)%960,35+(i*53)%460,2,2,"#f1f3eb");
  } else if(type==="forest"){
    rect(0,0,w,h,"#b9cabc");
    rect(0,0,w,540,"#d0dbcf");
    for(let i=0;i<20;i++){
      const x=i*54-10;
      tree(x+20,415+(i%3)*13,.88+(i%4)*.12,i%3?"#31533e":"#3f6848");
    }
    poly([[310,540],[410,240],[550,240],[720,540]],"#e6ebe0");
    poly([[395,540],[455,280],[518,280],[630,540]],"#b7c8b7");
    rect(0,503,w,37,"#273c2e");
    for(let i=0;i<24;i++) rect((i*73)%960,30+(i*91)%420,3,3,"#f1f3eb");
  }
  if(type==="komarovoFreeWalk"){
    // Coastal cross-section: spruce forest → villa ponds → littorina terrace → dunes → beach → gulf
    // Orientation: north (top) = inland forest, south (bottom) = Finnish Gulf
    rect(0,0,w,h,"#6a8570");
    // Dense spruce forest (north / inland)
    rect(0,0,960,220,"#3a5540");
    for(let i=0;i<22;i++){
      const x=15+i*44,y=40+(i%5)*28;
      tree(x,y,.7+(i%4)*.15,i%2?"#274936":"#365c40");
    }
    for(let i=0;i<18;i++){
      const x=30+i*52,y=130+(i%4)*22;
      tree(x,y,.85+(i%3)*.12,i%2?"#1e3a2c":"#2a4a38");
    }
    // Ant hills (characteristic of Komarovo spruce forest)
    for(let i=0;i<6;i++){
      const x=80+i*150,y=160+(i%3)*25;
      poly([[x-18,y+12],[x-12,y-8],[x,y-20],[x+14,y-6],[x+18,y+12]],"#6a5038");
      poly([[x-10,y+8],[x-5,y-2],[x+2,y-10],[x+10,y+8]],"#8a6a48");
    }
    // Villa Reno ponds (west-center) — cascade of small park ponds
    rect(40,230,280,100,"#5a7a68");
    ctx.fillStyle="#4a6e6c";
    ctx.beginPath();ctx.ellipse(100,270,55,28,0,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.ellipse(200,265,45,24,0.1,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.ellipse(280,275,40,22,-0.1,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#6a9490";
    ctx.beginPath();ctx.ellipse(100,265,40,18,0,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.ellipse(200,260,32,15,0.1,0,Math.PI*2);ctx.fill();
    // Boardwalk / eco-trail (wooden path through forest toward shore)
    ctx.strokeStyle="#8a7050";ctx.lineWidth=10;ctx.lineCap="round";
    ctx.beginPath();
    ctx.moveTo(480,30);ctx.quadraticCurveTo(500,120,460,200);
    ctx.quadraticCurveTo(420,280,480,340);ctx.quadraticCurveTo(540,400,500,470);
    ctx.stroke();
    ctx.strokeStyle="#a89068";ctx.lineWidth=4;
    ctx.beginPath();
    ctx.moveTo(480,30);ctx.quadraticCurveTo(500,120,460,200);
    ctx.quadraticCurveTo(420,280,480,340);ctx.quadraticCurveTo(540,400,500,470);
    ctx.stroke();
    // Side trail to villa
    ctx.strokeStyle="#8a7050";ctx.lineWidth=7;
    ctx.beginPath();ctx.moveTo(460,200);ctx.quadraticCurveTo(300,230,180,260);ctx.stroke();
    // Littorina terrace — ancient sea bottom, mixed alder/pine
    rect(0,300,960,80,"#7a9070");
    for(let i=0;i<14;i++){
      const x=40+i*68;
      tree(x,330+(i%3)*12,.5+(i%3)*.08,i%2?"#456b4b":"#3a5a40");
    }
    // Dune belt
    poly([[0,370],[120,355],[280,365],[450,350],[620,360],[780,348],[960,358],[960,420],[0,420]],"#c8b890");
    poly([[0,390],[150,380],[300,392],[480,378],[650,388],[820,375],[960,385],[960,420],[0,420]],"#d4c4a0");
    // Sparse dune pines
    for(let i=0;i<8;i++){
      const x=60+i*115,y=375+(i%2)*8;
      tree(x,y,.4+(i%3)*.08,"#456b4b");
    }
    // Grass tufts on dunes
    for(let i=0;i<20;i++){
      const x=20+i*48,y=380+(i%3)*10;
      rect(x,y,3,10,"#8a9b69");rect(x+4,y-3,3,12,"#9aab76");
    }
    // Beach
    poly([[0,410],[960,410],[960,480],[0,480]],"#e0d4b0");
    poly([[0,440],[960,445],[960,480],[0,480]],"#ebe0c0");
    // Wave line / wet sand
    for(let i=0;i<16;i++) rect(i*62,455+(i%2)*3,40,2,"#c8b890");
    // Finnish Gulf
    rect(0,470,960,70,"#5a8a98");
    rect(0,490,960,50,"#4a7a88");
    for(let i=0;i<12;i++) rect(i*85,478+(i%3)*4,50,2,"rgba(180,210,220,0.35)");
    // Scattered shore stones
    for(let i=0;i<9;i++){
      const x=40+i*105,y=448+(i%2)*6;
      rect(x,y,8,5,"#8a8a80");rect(x+2,y-2,5,3,"#a0a098");
    }
  } else if(type==="osinovayaFreeWalk"){
    // North-to-south landscape sequence: wet basin, kame center, separate lakes, sandy southern woods.
    rect(0,0,w,h,"#9ba995");rect(0,0,w,540,"#c1cbb8");
    // Northern Ohta basin: low, open, wet ground.
    rect(0,0,960,145,"#849f91");
    for(let i=0;i<18;i++){const x=i*58;rect(x,72+(i%4)*13,34,4,"#b5c7ae");rect(x+15,95+(i%3)*9,3,18,"#5c816e");}
    for(let i=0;i<7;i++)tree(35+i*145,142,.52+(i%3)*.08,"#526f5a");
    // Central kame hills rise above the wet north.
    poly([[115,310],[155,220],[235,190],[305,238],[345,330],[300,370],[155,365]],"#657f65");
    poly([[155,305],[190,235],[240,214],[290,250],[315,320]],"#8da17c");
    poly([[360,320],[415,215],[500,205],[565,255],[595,355],[535,385],[400,370]],"#607b61");
    poly([[395,315],[440,240],[495,230],[545,270],[565,340]],"#91a681");
    // Four independent lake basins; none merge into one water mass.
    [[105,405,70,30],[300,445,48,22],[585,425,66,27],[805,350,55,24]].forEach(([x,y,rx,ry])=>{
      ctx.fillStyle="#668f8e";ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#a9c5b7";ctx.beginPath();ctx.ellipse(x-5,y-5,rx*.78,ry*.55,0,0,Math.PI*2);ctx.fill();
    });
    // Historic estate park sits within the larger woodland, not as the whole map.
    for(let i=0;i<10;i++){const x=365+i*38;tree(x,455-(i%3)*15,.75+(i%2)*.12,"#385a43");}
    line(350,400,700,400,"#d6c6a1",17);
    // Southern sandy plain: lighter, more open and broad-leaved.
    rect(0,490,960,50,"#c4b58f");
    for(let i=0;i<13;i++){
      const x=35+i*75;
      rect(x,478-(i%3)*8,25,4,"#9eaa79");
      rect(x+8,466-(i%4)*7,4,18,"#6e8965");
      if(i%3===0)tree(x+34,492,.48,"#58785a");
    }
    for(let i=0;i<22;i++){const x=(i*97)%960,y=155+(i*47)%325;rect(x,y,3,3,"#dce4d1");}
  } else if(type==="komarovoVillaFree"){
    rect(0,0,w,h,"#9cae9c");rect(0,0,w,540,"#c4cfbd");
    rect(0,0,w,540,"#9caf9b");
    ctx.fillStyle="#6b9290";ctx.beginPath();ctx.ellipse(255,285,150,90,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#b4c9b8";ctx.beginPath();ctx.ellipse(255,275,125,65,0,0,Math.PI*2);ctx.fill();
    for(let i=0;i<15;i++){tree(30+i*65,470-(i%4)*25,.65+(i%3)*.1,"#365a43");}
    line(80,450,840,450,"#d4c6a5",24);line(80,450,840,450,"#b8a47f",3);
    for(let i=0;i<7;i++){rect(490+i*48,155+(i%3)*20,28,5,"#c4b58f");tree(510+i*48,220+(i%3)*20,.65,"#496d50");}
  } else if(type==="komarovoForestFree"){
    rect(0,0,w,h,"#718d79");rect(0,0,w,540,"#9caf9b");
    for(let i=0;i<18;i++){const x=i*58;tree(x+15,470-(i%4)*25,.95+(i%3)*.12,i%2?"#294b38":"#365c43");}
    poly([[390,540],[440,310],[520,260],[600,540]],"#c5b995");
    line(0,440,960,440,"#9b9878",12);
    for(let i=0;i<9;i++){rect(i*112+20,390-(i%3)*35,5,28,"#b3c2a8");}
  } else if(type==="komarovoLittorinaFree"){
    rect(0,0,w,h,"#9aa994");rect(0,0,w,540,"#c4cdb9");
    poly([[0,0],[420,0],[520,150],[590,280],[720,540],[0,540]],"#647f68");
    poly([[420,0],[960,0],[960,540],[720,540],[590,280],[520,150]],"#c5b58e");
    line(520,150,720,540,"#887d61",18);
    for(let i=0;i<10;i++){tree(60+i*48,180+(i%4)*35,.85,"#31543e");}
    for(let i=0;i<9;i++){rect(650+i*34,330+(i%3)*22,24,4,"#8d9b6d");}
  } else if(type==="komarovoDunesFree"){
    rect(0,0,w,h,"#c7b995");rect(0,0,w,540,"#d4c5a0");
    poly([[0,390],[130,300],[300,345],[430,260],[590,340],[760,255],[960,330],[960,540],[0,540]],"#b5a27c");
    poly([[0,445],[160,370],[300,410],[470,330],[650,410],[830,330],[960,390],[960,540],[0,540]],"#d6c69d");
    for(let i=0;i<15;i++){const x=i*68;rect(x,300+(i%5)*24,4,36,"#718b62");rect(x-9,300+(i%5)*24,22,3,"#8da16d");}
    for(let i=0;i<7;i++)tree(65+i*135,275+(i%3)*35,.55,"#496d50");
  } else if(type==="komarovoShoreFree"){
    rect(0,0,w,h,"#b7c8bb");rect(0,0,w,300,"#6e9998");
    rect(0,300,w,240,"#d4c49c");
    poly([[0,280],[170,250],[340,290],[520,245],[700,275],[850,240],[960,260],[960,330],[0,330]],"#8eaa9c");
    for(let i=0;i<14;i++){const x=i*72;rect(x,355+(i%4)*28,28,3,"#b9a77f");}
    for(let i=0;i<6;i++)tree(60+i*165,270+(i%2)*18,.58,"#41674b");
  } else if(type==="komarovoFreeWalk"||type==="komarovoVillaFree"||type==="komarovoForestFree"||type==="komarovoLittorinaFree"||type==="komarovoDunesFree"||type==="komarovoShoreFree"){
    // Small-scale coastal details distinguish the forest, old shore terraces and open beach.
    if(type==="komarovoFreeWalk"){
      // A sequence of pine shade, old sandy road and the first open water.
      for(let i=0;i<8;i++){const x=18+i*27;rect(x,305+(i%3)*16,5,28,"#7f8e6d");rect(x-8,312+(i%3)*16,20,3,"#a4a77b");}
      rect(430,0,6,540,"#887d61");rect(438,0,3,540,"#d4c29c");
      for(let i=0;i<10;i++){const x=755+i*19;rect(x,195+(i%4)*19,22,2,"#dce4d1");}
    } else if(type==="komarovoVillaFree"){
      // Villa park boundary, trimmed planting and the pond's stone rim.
      ctx.strokeStyle="#b6ad91";ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(255,285,158,96,0,0,Math.PI*2);ctx.stroke();
      for(let i=0;i<6;i++){rect(475+i*53,170+(i%2)*18,4,66,"#9e9a7b");rect(467+i*53,167+(i%2)*18,18,4,"#c9bd9d");}
      rect(100,470,760,5,"#c8b994");rect(100,478,760,3,"#8c9877");
    } else if(type==="komarovoForestFree"){
      // Dense pine understory, root shadows and a narrow forest track.
      poly([[400,540],[454,340],[493,325],[550,540]],"#b8aa87");
      poly([[0,475],[150,440],[280,468],[420,440],[560,475],[720,445],[960,475],[960,540],[0,540]],"#506b50");
      for(let i=0;i<22;i++){const x=i*45;rect(x,420+(i%4)*17,20,3,i%2?"#718566":"#3f5b43");}
    } else if(type==="komarovoLittorinaFree"){
      // A visible old shoreline terrace and pale shell/sand bands.
      poly([[0,185],[270,205],[475,260],[660,350],[820,430],[960,450],[960,475],[790,455],[640,380],[450,295],[250,235],[0,215]],"#b7aa88");
      for(let i=0;i<12;i++){const x=610+i*27,y=300+i*12;rect(x,y,18,3,"#ded2b1");}
      for(let i=0;i<7;i++){const x=80+i*47;rect(x,120+(i%3)*22,4,28,"#506c4e");}
    } else if(type==="komarovoDunesFree"){
      // Wind-shaped dune crests and separate grass clumps.
      for(let i=0;i<5;i++){const y=320+i*34;poly([[0,y+18],[180,y-8],[360,y+12],[540,y-18],[760,y+8],[960,y-5],[960,y+8],[760,y+25],[540,y],[360,y+30],[180,y+8],[0,y+30]],i%2?"#e2d2aa":"#c3b28b");}
      for(let i=0;i<18;i++){const x=18+i*53,y=280+(i%5)*24;rect(x,y,3,24,"#657e5c");rect(x-6,y-2,14,3,"#87956a");}
    } else if(type==="komarovoShoreFree"){
      // Fine wet-sand bands and a long shallow-water line.
      for(let i=0;i<7;i++){const y=325+i*25;rect(0,y,960,2,i%2?"#b9b08f":"#e0d1ad");}
      rect(0,297,960,4,"#c4d5c9");rect(0,304,960,2,"#547f80");
      for(let i=0;i<11;i++){const x=45+i*88;rect(x,345+(i%3)*21,24,2,"#9f9878");}
    }
  } else if(type==="busstop"){
    rect(0,0,w,h,"#26372d");rect(0,0,w,245,"#35483d");
    for(let i=0;i<8;i++){
      const x=i*128-14;rect(x,48,100,174,i%2?"#41584a":"#3b5144");rect(x+10,60,80,150,"#536b5b");
      for(let row=0;row<3;row++)for(let col=0;col<2;col++){rect(x+18+col*38,76+row*42,24,28,"#263a2e");rect(x+21+col*38,79+row*42,18,22,"#718b78");}
      rect(x+5,220,90,8,"#1b281f");
    }
    rect(0,245,w,80,"#6e8172");rect(0,325,w,215,"#303a34");rect(0,325,w,8,"#c6d1c4");rect(0,365,w,175,"#465149");
    for(let i=0;i<30;i++)rect(i*37,410+(i%3)*36,20,3,"#59645c");
    rect(735,170,7,210,"#d4dfd1");rect(704,174,70,7,"#d4dfd1");rect(696,130,86,58,"#17231d");rect(701,135,76,48,"#a8b8a8");rect(706,140,66,8,"#314b3b");txt("АВТОБУС",739,158,10,"#f0f3e9","center");
    rect(714,194,50,54,"#1a281f");rect(719,199,40,44,"#c2d0c2");for(let i=0;i<4;i++)rect(723,205+i*8,31,2,"#52675a");
    sign(45,34,270,"ОСТАНОВКА","СМОТРИТЕ НА ТАБЛИЧКУ","#b7f34b");rect(620,380,190,4,"#dbe4d8");for(let i=0;i<5;i++)rect(640+i*34,392,18,3,"#87978a");
  }
  // 16-bit finish: restrained tile dithering, clustered highlights and a beveled screen edge.
  ctx.save();
  for(let y=8;y<532;y+=8){
    for(let x=8;x<952;x+=8){
      const seed=(x*17+y*31+(type.length*13))%11;
      if(seed===0||seed===4){
        ctx.fillStyle=seed===0?"rgba(238,244,232,.055)":"rgba(8,15,10,.07)";
        ctx.fillRect(x,y,2,2);ctx.fillRect(x+3,y+2,1,1);
      }
    }
  }
  ctx.fillStyle="rgba(245,248,238,.18)";
  ctx.fillRect(0,0,960,3);ctx.fillRect(0,0,3,540);
  ctx.fillStyle="rgba(7,13,9,.42)";
  ctx.fillRect(0,537,960,3);ctx.fillRect(957,0,3,540);
  ctx.fillStyle="rgba(7,13,9,.12)";
  ctx.fillRect(0,0,960,16);ctx.fillRect(0,524,960,16);
  ctx.restore();
  // The moving frog is rendered by the playable layer; no static duplicate is drawn.
}


function startMetroEntrance(code,start,itinerary){
  if(start==="МОСКОВСКИЙ ВОКЗАЛ"){
    const panel=document.querySelector(".journey-panel");
    const ctx=sceneShell(panel,"ПРИБЫТИЕ // МОСКОВСКИЙ ВОКЗАЛ","ТАМ, ГДЕ<br><em>ГОРОД УХОДИТ ПОД ЗЕМЛЮ.</em>","Вокзал остаётся за спиной. На площади ищите место, где город уходит под землю.","metro-scene","МОСКОВСКИЙ ВОКЗАЛ","ИДТИ К МЕТРО");
    drawPixelScene(ctx,"moscowstation","");
    panel.querySelector("#scene-next").addEventListener("click",()=>startMetroEntrance(code,"Ploshchad Vosstaniya",itinerary));
    return;
  }
  const hasMetroRide=itinerary.some(item=>item.type==="ride"&&item.stops.length>0);
  if(!hasMetroRide){
    const route=locationRoute(code);
    const accessType=route.afterMetro;
    if(route.groundStart||accessType==="walk"||accessType==="pargolovoParnas") startStreet(code,start);
    else startMetroExit(code,start);
    return;
  }
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ВХОД В МЕТРО // 01","СПУСКАЙТЕСЬ<br><em>ПОД ЗЕМЛЮ.</em>","За входом начинается подземная часть пути. Вестибюль приведёт к платформе; способ спуска у каждой станции свой.","metro-scene","СТАНЦИЯ · "+displayStation(start),"ВОЙТИ В МЕТРО");
  drawPixelScene(ctx,"entrance",start);
  panel.querySelector("#scene-next").addEventListener("click",()=>{
    const firstRide=itinerary.findIndex(item=>item.type==="ride"&&item.stops.length>0);
    if(firstRide<0){startMetroExit(code,start);return;}
    startStationAccess(code,start,"down",()=>startPlatform(code,start,itinerary,firstRide));
  });
}


function startPlatform(code,start,itinerary,legIndex){
  const panel=document.querySelector(".journey-panel");
  const leg=itinerary[legIndex];
  const line=metroLine(leg.lineId);
  const next=leg.stops[0]||"Prospekt Prosveshcheniya";
  const ctx=sceneShell(panel,"ПЛАТФОРМА // "+line.id,"ДОЖДИТЕСЬ<br><em>ПОЕЗДА.</em>","Указатели и табло ещё помнят порядок. Сверьте номер линии и направление поезда.","metro-scene",line.name,"ВОЙТИ В ПОЕЗД");
  drawPixelScene(ctx,"platform",line.id+"|"+next);
  panel.querySelector("#scene-next").addEventListener("click",()=>startTrain(code,start,itinerary,legIndex,0));
}


function continueAfterRide(code,start,itinerary,legIndex){
  const next=itinerary[legIndex+1];
  if(next&&next.type==="transfer"){
    startTransfer(code,start,itinerary,legIndex+1);
  } else {
    startMetroExit(code,start);
  }
}


function startTrain(code,start,itinerary,legIndex,stopIndex){
  const panel=document.querySelector(".journey-panel");
  const leg=itinerary[legIndex];
  const line=metroLine(leg.lineId);
  const destination=leg.to||leg.stops[leg.stops.length-1]||leg.from;
  const action="ВЫЙТИ НА СТАНЦИИ «"+displayStation(destination)+"»";
  const ctx=sceneShell(panel,"В ПУТИ // "+line.id,"ГОРОД<br><em>ПРОПЛЫВАЕТ ЗА ОКНОМ.</em>","Промежуточные станции останутся за окном. Выходите только на отмеченной пересадке или конечной станции этого пути.","metro-scene",line.name+" · В ПУТИ",action);
  drawPixelScene(ctx,"train",line.id+"|"+destination);
  panel.querySelector("#scene-next").addEventListener("click",()=>continueAfterRide(code,start,itinerary,legIndex));
}


function startTransfer(code,start,itinerary,transferIndex){
  const panel=document.querySelector(".journey-panel");
  const transfer=itinerary[transferIndex];
  const fromLine=metroLine(transfer.fromLine);
  const toLine=metroLine(transfer.toLine);
  const sameStation=transfer.fromStation===transfer.toStation;
  const fromName=displayStation(transfer.fromStation);
  const toName=displayStation(transfer.toStation);
  const copy=sameStation
    ? "Вы вышли на станции «"+fromName+"». Не покидая станцию, ориентируйтесь по указателям на "+toLine.name+"."
    : "Вы вышли на станции «"+fromName+"». Пройдите по переходу к станции «"+toName+"» и пересядьте на "+toLine.name+".";
  const ctx=sceneShell(panel,"ПЕРЕСАДКА // "+fromName.toUpperCase(),"МЕНЯЕМ<br><em>ЛИНИЮ МЕТРО.</em>",copy,"metro-scene",fromLine.name+" → "+toLine.name,"ПЕРЕЙТИ НА ДРУГУЮ ЛИНИЮ");
  drawPixelScene(ctx,"transfer",toLine.id+"|"+transfer.toStation);
  panel.querySelector("#scene-next").addEventListener("click",()=>{
    const nextRide=itinerary[transferIndex+1];
    if(nextRide&&nextRide.type==="ride") startPlatform(code,start,itinerary,transferIndex+1);
    else startMetroExit(code,start);
  });
}

function startStationAccess(code,station,direction,onComplete){
  if(stationHasEscalator(station)){
    startEscalator(code,station,direction,onComplete);
  } else {
    startMetroStairs(code,station,direction,onComplete);
  }
}

function startMetroExit(code,start){
  const target=locationRoute(code).metroTarget.station;
  startStationAccess(code,target,"up",()=>startStreet(code,start));
}

function startEscalator(code,station,direction="up",onComplete=null){
  const panel=document.querySelector(".journey-panel");
  const descending=direction==="down";
  const title=descending?"ВНИЗ<br><em>ПО ЭСКАЛАТОРУ.</em>":"НАВЕРХ<br><em>К ГОРОДУ.</em>";
  const copy=descending
    ?"Здесь платформа ниже городского уровня. Эскалатор уже ждёт; спускайтесь по его ступеням."
    :"Город остался далеко наверху. Встаньте на ступени эскалатора и поднимайтесь к выходу.";
  const goal=descending?"ДОБРАТЬСЯ ДО ПЛАТФОРМЫ":"ДОБРАТЬСЯ ДО ВЕРХА";
  const ctx=sceneShell(panel,descending?"СПУСК НА ПЛАТФОРМУ":"ВЫХОД ИЗ МЕТРО",title,copy,"metro-scene",displayStation(station),goal);
  drawPixelScene(ctx,"escalator",direction);
  panel.querySelector("#scene-next").addEventListener("click",()=>{
    if(onComplete) onComplete();
    else startStreet(code,station);
  });
}

function startMetroStairs(code,station,direction,onComplete){
  const panel=document.querySelector(".journey-panel");
  const descending=direction==="down";
  const title=descending?"СПУСКАЕМСЯ<br><em>ПО ЛЕСТНИЦЕ.</em>":"ПОДНИМАЕМСЯ<br><em>ПО ЛЕСТНИЦЕ.</em>";
  const copy=descending
    ?"Эскалатора здесь нет. К платформе ведёт лестница; Лягушка спускается по ступеням."
    :"Здесь город начинается с лестницы. Поднимитесь на поверхность.";
  const goal=descending?"СПУСТИТЬСЯ К ПОЕЗДУ":"ВЫЙТИ НА УЛИЦУ";
  const ctx=sceneShell(panel,"ЛЕСТНИЧНЫЙ ПЕРЕХОД · "+displayStation(station),title,copy,"metro-scene",displayStation(station),goal);
  drawPixelScene(ctx,"stairs",direction);
  panel.querySelector("#scene-next").addEventListener("click",()=>{
    if(onComplete) onComplete();
    else startStreet(code,station);
  });
}


function startStreet(code,start){
  const route=locationRoute(code);
  if(route.afterMetro==="walk"){startShuvalovskyWalk(code,start);return;}
  if(route.afterMetro==="finlandsky"||route.afterMetro==="rail"){startFinlandskyStation(code,start);return;}
  if(route.afterMetro==="lanskaya"){startBusStopScene(code,start,"lanskaya");return;}
  if(route.afterMetro==="udelnaya"){startUdelnayaStation(code,start);return;}
  if(route.afterMetro==="ozerki"){startOzerkiRailStation(code,start);return;}
  if(route.afterMetro==="shuvalovo"){startShuvalovoWalk(code,start);return;}
  if(route.afterMetro==="pargolovoBus"){startPargolovoBusStop(code,start);return;}
  if(route.afterMetro==="pargolovoParnas"){startPargolovoWalk(code,start);return;}
  if(route.afterMetro==="busstop"||route.afterMetro==="bus211"||route.afterMetro==="bus211e"||route.afterMetro==="bus680"||route.afterMetro==="k305"||route.afterMetro==="k400"||route.afterMetro==="bus827"||route.afterMetro==="k680"||route.afterMetro==="bus211Begovaya"||route.afterMetro==="bus211eBegovaya"){
    startBusStopScene(code,start,code==="052"?selectedRailAccess:selectedRouteAccess);return;
  }
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"НА УЛИЦЕ // 04","У ДОРОГИ<br><em>ОСТАЛАСЬ ОСТАНОВКА.</em>","Город здесь становится реже. У дороги должна быть остановка — от неё путь продолжится за жилыми кварталами.","metro-scene","АВТОБУСНАЯ ОСТАНОВКА","ОСТАВИТЬ ЭТО МЕСТО ПОЗАДИ");
  drawPixelScene(ctx,"street","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startBusStopScene(code,start,"prosveshcheniya"));
}


function startLanskayaStation(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЖЕЛЕЗНОДОРОЖНАЯ СТАНЦИЯ // 04","ПРОМЕЖУТОЧНАЯ<br><em>ПОСАДКА.</em>","Платформы Ланской находятся за выходом со станции. На табло ищите Выборгское направление.","metro-scene","СТАНЦИЯ «ЛАНСКАЯ»","СВЕРИТЬСЯ С ТАБЛО");
  drawPixelScene(ctx,"railstation","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startSuburbanPlatform(code,start,"Ланская"));
}


function startOzerkiRailStation(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЖЕЛЕЗНОДОРОЖНАЯ ПЛАТФОРМА // 04","НЕ ТО<br><em>ЖЕ САМОЕ, ЧТО МЕТРО.</em>","За районом Озерков проходит железная дорога. На платформе Выборгского направления сверьтесь с табло: не каждый поезд здесь останавливается.","metro-scene","ЖЕЛЕЗНОДОРОЖНАЯ ПЛАТФОРМА «ОЗЕРКИ»","НАЙТИ ЭЛЕКТРИЧКУ");
  drawPixelScene(ctx,"railstation","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startSuburbanPlatform(code,start,"Озерки"));
}


function busStopConfig(code,access){
  const routes={
    "001":{
      parnas:{stop:"РАЙОН ПАРНАСА · ОСТАНОВКА У ЖИЛЫХ КВАРТАЛОВ",buses:[
        {kind:"АВТОБУС",number:"148",destination:"ОСИНОВАЯ РОЩА",valid:true,reason:"Этот маршрут проходит через нужную остановку."},
        {kind:"АВТОБУС",number:"148",destination:"В ОБРАТНУЮ СТОРОНУ",valid:false,reason:"Автобус уходит обратно к городской конечной."},
        {kind:"АВТОБУС",number:"104",destination:"УЛИЦА ЖЕНИ ЕГОРОВОЙ",valid:false,reason:"Этот рейс не довезёт до выбранной точки."}
      ]},
      prosveshcheniya:{stop:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",buses:[
        {kind:"АВТОБУС",number:"104",destination:"ПАРНАС",valid:false,reason:"Этот рейс уходит обратно к городской конечной."},
        {kind:"АВТОБУС",number:"555А",destination:"СЕРТОЛОВО",valid:true,reason:"Маршрут проходит через Осиновую Рощу."},
        {kind:"АВТОБУС",number:"148",destination:"ОСИНОВАЯ РОЩА",valid:true,reason:"Маршрут проходит через Осиновую Рощу."},
        {kind:"АВТОБУС",number:"433",destination:"АГАЛАТОВО",valid:true,reason:"Можно выйти у Осиновой Рощи."},
        {kind:"АВТОБУС",number:"680",destination:"РОЩИНО",valid:true,reason:"Маршрут проходит через Осиновую Рощу."},
        {kind:"МАРШРУТКА",number:"К-680",destination:"РОЩИНО / РАЙВОЛА",valid:true,reason:"Проходит через Осиновую Рощу."}
      ]},
      ozerki:{stop:"МЕТРО «ОЗЕРКИ»",buses:[
        {kind:"АВТОБУС",number:"104",destination:"ПАРНАС",valid:false,reason:"Этот автобус не проходит через Осиновую Рощу."},
        {kind:"АВТОБУС",number:"109",destination:"ПЛАТФОРМА ПЕСОЧНАЯ",valid:true,reason:"Маршрут идёт от Озерков через район Осиновой Рощи."},
        {kind:"АВТОБУС",number:"109Б",destination:"ЗАПАДНАЯ ЛИЦА",valid:true,reason:"Маршрут идёт от Озерков через район Осиновой Рощи."},
        {kind:"АВТОБУС",number:"110",destination:"ТАНКОВЫЙ ВОЕННЫЙ ГОРОДОК",valid:true,reason:"Маршрут проходит через остановку Осиновая Роща."},
        {kind:"АВТОБУС",number:"259",destination:"ПЛАТФОРМА ДИБУНЫ",valid:true,reason:"Маршрут идёт от Озерков через район Осиновой Рощи."}
      ]}
    },
    "893":{
      parnas:{stop:"МЕТРО «ПАРНАС»",buses:[
        {kind:"АВТОБУС",number:"104",destination:"УЛИЦА ЖЕНИ ЕГОРОВОЙ",valid:false,reason:"Этот рейс не нужен: к парку отсюда удобнее пройти пешком."},
        {kind:"АВТОБУС",number:"148",destination:"ШУВАЛОВСКИЙ ПАРК",valid:true,reason:"Маршрут проходит у парка."}
      ]},
      prosveshcheniya:{stop:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ · НАЗЕМНАЯ ОСТАНОВКА",buses:[
        {kind:"АВТОБУС",number:"71",destination:"ШУВАЛОВСКИЙ ПАРК",valid:true,reason:"Рейс выбран для прибытия к парку со стороны Парнаса."},
        {kind:"АВТОБУС",number:"93",destination:"ШУВАЛОВСКИЙ ПАРК",valid:true,reason:"Рейс выбран для прибытия к парку."},
        {kind:"АВТОБУС",number:"104",destination:"ПАРНАС",valid:false,reason:"Этот рейс не довезёт до нужной остановки."},
        {kind:"АВТОБУС",number:"148",destination:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",valid:false,reason:"Это обратное направление."},
        {kind:"АВТОБУС",number:"148",destination:"ЗАРЕЧНАЯ УЛИЦА",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"173",destination:"КАМЕНКА",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"397",destination:"ТИХООКЕАНСКАЯ УЛИЦА, 5",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"433",destination:"АГАЛАТОВО — ШИРОКАЯ УЛИЦА",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"434",destination:"ВЫБОРГСКОЕ ШОССЕ — 41-Й КМ",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"444",destination:"СЕРТОЛОВО-2",valid:true,reason:"Остановка у парка."},
        {kind:"АВТОБУС",number:"555А",destination:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",valid:false,reason:"Это обратное направление."},
        {kind:"АВТОБУС",number:"555А",destination:"ЖК «ЧИСТЫЙ РУЧЕЙ»",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"676",destination:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",valid:false,reason:"Этот рейс идёт обратно к метро."},
        {kind:"АВТОБУС",number:"2МБ",destination:"УЛИЦА ТИМУРА СИРАЗЕТДИНОВА",valid:true,reason:"Маршрут проходит через остановку у парка."},
        {kind:"МАРШРУТКА",number:"448",destination:"ЮККИ",valid:true,reason:"Маршрут проходит через Шуваловский парк."},
        {kind:"АВТОБУС",number:"109",destination:"ОЗЕРКИ",valid:false,reason:"Это направление возвращается к метро."},
        {kind:"АВТОБУС",number:"109",destination:"ПЛАТФОРМА ПЕСОЧНАЯ",valid:true,reason:"Маршрут проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"109Б",destination:"ОЗЕРКИ",valid:false,reason:"Это направление возвращается к метро."},
        {kind:"АВТОБУС",number:"109Б",destination:"ЗАПАДНАЯ ЛИЦА",valid:true,reason:"Маршрут проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"110",destination:"ОЗЕРКИ",valid:false,reason:"Это направление возвращается к метро."},
        {kind:"АВТОБУС",number:"110",destination:"ТАНКОВЫЙ ВОЕННЫЙ ГОРОДОК",valid:true,reason:"Маршрут проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"259",destination:"ОЗЕРКИ",valid:false,reason:"Это направление возвращается к метро."},
        {kind:"АВТОБУС",number:"259",destination:"ПЛАТФОРМА ДИБУНЫ",valid:true,reason:"Маршрут проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"435",destination:"ЕЛИЗАВЕТИНКА",valid:true,reason:"Маршрут обслуживает остановку у парка."},
        {kind:"АВТОБУС",number:"436",destination:"ГРУЗИНО",valid:true,reason:"Маршрут обслуживает остановку у парка."},
        {kind:"АВТОБУС",number:"439",destination:"НОВОЕ СЕРТОЛОВО",valid:true,reason:"Маршрут обслуживает остановку у парка."},
        {kind:"АВТОБУС",number:"557",destination:"БЕЛООСТРОВ",valid:true,reason:"Маршрут обслуживает остановку у парка."},
        {kind:"АВТОБУС",number:"567",destination:"ЕЛИЗАВЕТИНКА",valid:true,reason:"Автобус проходит через Шуваловский парк."},
        {kind:"АВТОБУС",number:"673",destination:"СЕРТОЛОВО — ЦЕНТРАЛЬНАЯ УЛИЦА",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"75",destination:"НОВОСЁЛКИ — КАРЬЕР",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"680",destination:"ПАНСИОНАТ «РАЙВОЛА»",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"АВТОБУС",number:"690",destination:"ЛЕСНОЕ",valid:true,reason:"Автобус проходит через остановку у парка."},
        {kind:"МАРШРУТКА",number:"К-680",destination:"ПАНСИОНАТ «РАЙВОЛА»",valid:true,reason:"Проходит через Шуваловский парк."}
      ]},
      ozerki:{stop:"МЕТРО «ОЗЕРКИ»",buses:[
        {kind:"ТРАМВАЙ",number:"58",destination:"УНИВЕРСАМ «ПЕРЕКРЁСТОК»",valid:true,reason:"Подойдёт с коротким пешим участком до парка."},
        {kind:"АВТОБУС",number:"109",destination:"ПЛАТФОРМА ПЕСОЧНАЯ",valid:true,reason:"Маршрут проходит через остановку «Шуваловский парк»."},
        {kind:"АВТОБУС",number:"109Б",destination:"ЗАПАДНАЯ ЛИЦА",valid:true,reason:"Маршрут проходит через остановку «Шуваловский парк»."},
        {kind:"АВТОБУС",number:"110",destination:"ТАНКОВЫЙ ВОЕННЫЙ ГОРОДОК",valid:true,reason:"Маршрут проходит через остановку «Шуваловский парк»."},
        {kind:"АВТОБУС",number:"259",destination:"ПЛАТФОРМА ДИБУНЫ",valid:true,reason:"Маршрут проходит через остановку «Шуваловский парк»."},
        {kind:"АВТОБУС",number:"104",destination:"ПАРНАС",valid:false,reason:"Этот автобус не довезёт до выбранной точки."}
      ]}
    },
    "052":{
      lanskaya:{stop:"ОСТАНОВКА «НАБЕРЕЖНАЯ ЧЁРНОЙ РЕЧКИ»",buses:[
        {kind:"ТРАМВАЙ",number:"40",destination:"ТИХОРЕЦКИЙ ПРОСПЕКТ",valid:false,reason:"Этот трамвай не проходит через станцию Ланская."},
        {kind:"ТРАМВАЙ",number:"21",destination:"ПРИДОРОЖНАЯ АЛЛЕЯ",valid:true,reason:"Трамвай проходит через железнодорожную станцию Ланская."},
        {kind:"ТРАМВАЙ",number:"48",destination:"ЛАХТИНСКИЙ РАЗЛИВ",valid:true,reason:"Трамвай проходит через железнодорожную станцию Ланская."}
      ]},
      bus211:{stop:"МЕТРО «ЧЁРНАЯ РЕЧКА»",buses:[
        {kind:"АВТОБУС",number:"211",destination:"ЧЁРНАЯ РЕЧКА",valid:false,reason:"Это обратное направление. Нужен автобус в сторону Зеленогорска."},
        {kind:"АВТОБУС",number:"211Э",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Экспресс проходит через Комарово."},
        {kind:"АВТОБУС",number:"211",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Маршрут проходит через остановку Комаровский берег."}
      ]},
      bus211Begovaya:{stop:"МЕТРО «БЕГОВАЯ»",buses:[
        {kind:"АВТОБУС",number:"211",destination:"БЕГОВАЯ",valid:false,reason:"Это обратное направление."},
        {kind:"АВТОБУС",number:"211Э",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Экспресс проходит через Комарово."},
        {kind:"АВТОБУС",number:"211",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Маршрут проходит через Комаровский берег."}
      ]},
      bus211eBegovaya:{stop:"МЕТРО «БЕГОВАЯ»",buses:[
        {kind:"АВТОБУС",number:"211Э",destination:"БЕГОВАЯ",valid:false,reason:"Это обратное направление."},
        {kind:"АВТОБУС",number:"211",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Маршрут проходит через Комарово."},
        {kind:"АВТОБУС",number:"211Э",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Экспресс проходит через Комарово."}
      ]},
      bus211e:{stop:"МЕТРО «ЧЁРНАЯ РЕЧКА»",buses:[
        {kind:"АВТОБУС",number:"211",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Маршрут проходит через Комарово."},
        {kind:"АВТОБУС",number:"211Э",destination:"ЧЁРНАЯ РЕЧКА",valid:false,reason:"Это обратное направление."},
        {kind:"АВТОБУС",number:"211Э",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Экспресс проходит через Комарово."}
      ]},
      bus680:{stop:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",buses:[
        {kind:"АВТОБУС",number:"148",destination:"ПАРНАС",valid:false,reason:"Этот рейс не идёт к Комаровскому берегу."},
        {kind:"АВТОБУС",number:"680",destination:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",valid:false,reason:"Это обратное направление."},
        {kind:"АВТОБУС",number:"680",destination:"РОЩИНО / РАЙВОЛА",valid:true,reason:"Маршрут проходит через Комаровский берег."}
      ]},
      pargolovoBus:{stop:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",buses:[
        {kind:"АВТОБУС",number:"148",destination:"ПАРНАС",valid:false,reason:"Этот рейс не подходит к железнодорожной станции Парголово."},
        {kind:"АВТОБУС",number:"433",destination:"АГАЛАТОВО",valid:true,reason:"Маршрут идёт через Парголово; выходите у выбранной остановки."},
        {kind:"АВТОБУС",number:"444",destination:"СЕРТОЛОВО-2",valid:true,reason:"Маршрут проходит через Парголово."},
        {kind:"АВТОБУС",number:"680",destination:"РОЩИНО / РАЙВОЛА",valid:true,reason:"Маршрут проходит через Парголово."}
      ]},
      k680:{stop:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",buses:[
        {kind:"МАРШРУТКА",number:"К-680",destination:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",valid:false,reason:"Это обратное направление."},
        {kind:"АВТОБУС",number:"680",destination:"ПРОСПЕКТ ПРОСВЕЩЕНИЯ",valid:false,reason:"Это обратное направление."},
        {kind:"МАРШРУТКА",number:"К-680",destination:"РОЩИНО / РАЙВОЛА",valid:true,reason:"Маршрут проходит через Комарово и останавливается у Комаровского берега."},
        {kind:"АВТОБУС",number:"680",destination:"РОЩИНО / РАЙВОЛА",valid:true,reason:"Маршрут проходит через Комарово."}
      ]},
      k305:{stop:"СТАРАЯ ДЕРЕВНЯ",buses:[
        {kind:"МАРШРУТКА",number:"К-305",destination:"СТАРАЯ ДЕРЕВНЯ",valid:false,reason:"Это обратное направление."},
        {kind:"МАРШРУТКА",number:"К-305",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Маршрут проходит через Комарово."}
      ]},
      k400:{stop:"ПЛОЩАДЬ ЛЕНИНА / ФИНЛЯНДСКИЙ ВОКЗАЛ",buses:[
        {kind:"МАРШРУТКА",number:"К-400",destination:"ПЛОЩАДЬ ЛЕНИНА",valid:false,reason:"Это обратное направление."},
        {kind:"МАРШРУТКА",number:"К-400",destination:"ЗЕЛЕНОГОРСК",valid:true,reason:"Маршрут проходит через Комарово."}
      ]},
      bus827:{stop:"ГРАЖДАНСКИЙ ПРОСПЕКТ",buses:[
        {kind:"АВТОБУС",number:"827",destination:"ГРАЖДАНСКИЙ ПРОСПЕКТ",valid:false,reason:"Это обратное направление."},
        {kind:"АВТОБУС",number:"827",destination:"КАМЕНКА",valid:true,reason:"Маршрут проходит через Комарово."}
      ]},
      pargolovoParnas:{stop:"ОСТАНОВКА У ПАРГОЛОВО",buses:[
        {kind:"АВТОБУС",number:"104",destination:"ПАРНАС",valid:false,reason:"Этот рейс возвращается в город."},
        {kind:"АВТОБУС",number:"433",destination:"АГАЛАТОВО",valid:true,reason:"Подходит к железнодорожной станции Парголово."},
        {kind:"АВТОБУС",number:"444",destination:"СЕРТОЛОВО-2",valid:true,reason:"Проходит через Парголово."},
        {kind:"АВТОБУС",number:"680",destination:"РОЩИНО / РАЙВОЛА",valid:true,reason:"Проходит через Парголово."}
      ]}
    }
  };
  return routes[code]?.[access]||{
    stop:"НЕИЗВЕСТНАЯ ОСТАНОВКА",
    buses:[{kind:"ТРАНСПОРТ",number:"—",destination:"МАРШРУТ НЕ НАЙДЕН",valid:false,reason:"Для этой точки отправления ещё не настроено расписание. Вернитесь к выбору маршрута."}]
  };
}


function startBusStopScene(code,start,access){
  if(activeSceneCleanup){activeSceneCleanup();activeSceneCleanup=null;}
  const config=busStopConfig(code,access);
  const panel=document.querySelector(".journey-panel");
  const title="ОЖИДАНИЕ<br><em>ТРАНСПОРТА.</em>";
  const copy="Остановка осталась позади города. Автобусы будут подъезжать один за другим: один знает дорогу, другой увезёт туда, где этой записи нет.";
  const ctx=sceneShell(panel,"ОЖИДАНИЕ ТРАНСПОРТА // "+config.stop,title,copy,"metro-scene",config.stop,"СЕСТЬ В ПОДХОДЯЩИЙ ТРАНСПОРТ");
  drawPixelScene(ctx,"busstop",JSON.stringify(config.buses));
  const frame=panel.querySelector(".game-frame");
  const status=document.createElement("p");
  status.className="bus-stop-status";
  status.setAttribute("aria-live","polite");
  status.textContent="ЛЯГУШКА ЖДЁТ // НЕ КАЖДЫЙ АВТОБУС ЗНАЕТ, КУДА ВАМ НУЖНО.";
  frame.querySelector(".game-hud").after(status);
  if(code==="893"&&access==="parnas"){
    const walk=document.createElement("button");
    walk.type="button";walk.className="text-button";walk.textContent="ПРОЙТИ ПЕШКОМ ОТ ПАРНАСА";
    panel.querySelector(".scene-actions").append(walk);
    walk.addEventListener("click",()=>startShuvalovskyWalk(code,start));
  }
  panel.querySelector("#scene-next").addEventListener("click",()=>{
    const bus=JSON.parse(ctx.canvas.dataset.busStopCurrent||"null");
    if(!bus||!bus.valid)return;
    const label=bus.valid?"АВТОБУС · ЭТА ДОРОГА":"АВТОБУС · NO WAY";
    const after=code==="001"
      ?()=>startOsinovayaArrival(code,start)
      :code==="893"
        ?()=>startParkApproach(code,start)
        :access==="lanskaya"
          ?()=>startLanskayaStation(code,start)
          :access==="pargolovoBus"||access==="pargolovoParnas"
            ?()=>startPargolovoBus(code,start)
            :()=>startKomarovoWalk(code,start);
    startBusScene(code,start,after,label);
  });
}


function startBusScene(code,start,onComplete=null,routeLabel="АВТОБУС · В ПУТИ"){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"В ПУТИ // 05","ГОРОД<br><em>ОСТАЁТСЯ ПОЗАДИ.</em>","Автобус проходит жилые кварталы и постепенно выходит к окраине. Двери откроются на нужном участке маршрута.","metro-scene",routeLabel,"ОСТАВИТЬ АВТОБУС");
  drawPixelScene(ctx,"bus","");
  panel.querySelector("#scene-next").addEventListener("click",()=>onComplete?onComplete():startForestScene(code,start));
}


function startShuvalovskyWalk(code,start){
  if(activeSceneCleanup){activeSceneCleanup();activeSceneCleanup=null;}
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ПАРНАС // ПЕШКОМ К ПАРКУ","ДВОРЫ<br><em>НЕ ЗАКАНЧИВАЮТСЯ СРАЗУ.</em>","От района Парнаса начинается длинная прогулка. Можно идти вдоль панельных домов, сворачивать во дворы и возвращаться к улице. Впереди постепенно появляется зелёная полоса парка.","metro-scene","ПЕШКОМ · ПАРНАС → ШУВАЛОВСКИЙ ПАРК","");
  drawPixelScene(ctx,"courtyard","");
  const leave=document.createElement("button");
  leave.type="button";leave.className="text-button";leave.textContent="ЗАВЕРШИТЬ ПУТЬ";
  panel.querySelector(".game-frame").after(leave);
  leave.addEventListener("click",()=>{
    if(activeSceneCleanup){activeSceneCleanup();activeSceneCleanup=null;}
    panel.innerHTML='<p class="eyebrow">ПАРНАС // ВЫХОД</p><h2>ДОРОГА<br><em>ОСТАЛАСЬ ЗДЕСЬ.</em></h2><p class="journey-copy">Прогулку можно закончить в любой момент.</p><button class="start-button" id="return-home">ВЕРНУТЬСЯ К ОТКРЫТКАМ</button>';
    panel.querySelector("#return-home").addEventListener("click",()=>location.reload());
  });
}

function showLocationFinale(code){
  const panel=document.querySelector(".journey-panel");
  if(activeSceneCleanup){activeSceneCleanup();activeSceneCleanup=null;}
  const finale=(window.LIMINAL_BESTIARY&&window.LIMINAL_BESTIARY.LOCATION_FINALE[code])||{title:"МЕСТО",lines:["Запись сохранена."]};
  const lines=finale.lines.map(l=>"<p class=\"journey-copy\">"+l+"</p>").join("");
  panel.innerHTML='<p class="eyebrow">ЗАПИСЬ № '+code+' // ЗАКРЫТА</p><h2>'+finale.title.split(" ").map((w,i)=>i===0?w:"<em>"+w+"</em>").join("<br>")+'</h2>'+lines+'<button class="start-button" id="return-home">ВЕРНУТЬСЯ К ОТКРЫТКАМ</button>';
  panel.querySelector("#return-home").addEventListener("click",()=>location.reload());
}

function startOsinovayaFreeWalk(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ОСИНОВАЯ РОЩА // СВОБОДНАЯ ПРОГУЛКА","НИЗИНА<br><em>ПЕРЕХОДИТ В ХОЛМЫ.</em>","Северная влажная котловина остаётся позади, впереди — неровные холмы, отдельные озёра и более светлая южная часть. Можно идти в любом направлении и возвращаться.","metro-scene","ОСИНОВАЯ РОЩА · СВОБОДНОЕ ПЕРЕМЕЩЕНИЕ","ЗАКРЫТЬ ЗАПИСЬ О МЕСТЕ");
  drawPixelScene(ctx,"osinovayaFreeWalk","");
  drawOsinovayaZone(ctx,"osinovayaFreeWalk");
  panel.querySelector("#scene-next").addEventListener("click",()=>showLocationFinale(code||"001"));
}

function startOsinovayaArrival(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ОСИНОВАЯ РОЩА // ПРИБЫТИЕ","ЗА<br><em>ГОРОДСКОЙ ОКРАИНОЙ.</em>","Дорога выводит к лесному массиву. За входом пространство раскрывается: впереди низина, холмы и цепочка отдельных озёр.","metro-scene","ОСИНОВАЯ РОЩА · ВХОД","ВОЙТИ В ЭТО МЕСТО");
  drawPixelScene(ctx,"parkedge","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startOsinovayaFreeWalk(code,start));
}



function drawOsinovayaZone(ctx,type){
  const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
  const poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill();};
  const lake=(x,y,rx,ry,rot=0)=>{
    ctx.fillStyle="#4a6e6c";ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#6a9490";ctx.beginPath();ctx.ellipse(x-rx*.12,y-ry*.18,rx*.72,ry*.55,rot,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="rgba(180,210,200,0.25)";ctx.beginPath();ctx.ellipse(x-rx*.2,y-ry*.3,rx*.35,ry*.22,rot,0,Math.PI*2);ctx.fill();
  };
  const tree=(x,y,scale=1)=>{
    const s=scale||1; const px=v=>Math.max(1,Math.round(v*s));
    r(Math.round(x-px(3)),Math.round(y-px(4)),px(6),px(22),"#4a3a28");
    r(Math.round(x-px(2)),Math.round(y-px(2)),px(4),px(18),"#6a5a40");
    r(Math.round(x-px(16)),Math.round(y-px(16)),px(32),px(9),"#2a4a38");
    r(Math.round(x-px(20)),Math.round(y-px(26)),px(40),px(9),"#2a4a38");
    r(Math.round(x-px(18)),Math.round(y-px(36)),px(36),px(9),"#355a42");
    r(Math.round(x-px(12)),Math.round(y-px(46)),px(24),px(8),"#456b4b");
    r(Math.round(x-px(8)),Math.round(y-px(54)),px(16),px(6),"#5a8a58");
  };
  // Base: muted kame-plain ground
  r(0,0,960,540,"#9aab90");
  // Subtle ground noise
  for(let i=0;i<40;i++){
    r((i*97)%960,(i*53)%540,18+(i%5),2,"#8a9b80");
  }

  if(type==="osinovayaFreeWalk"){
    // === Real structure (simplified): N wetland hollow, center kames + 4 lakes, S sandy edge ===
    // Northern wetland / Okhta-like hollow
    poly([[0,0],[960,0],[960,130],[720,155],[480,140],[220,160],[0,145]],"#7a9280");
    for(let i=0;i<10;i++){
      const x=40+i*95,y=50+(i%3)*18;
      r(x,y,50,3,"#5a7a6a");
      r(x+12,y+6,3,14,"#4a6a58");
      r(x+22,y+4,3,18,"#5a7a62");
    }
    // Kame hills — scattered, not two giant blobs (glacial hills)
    // West cluster
    poly([[80,200],[130,155],[200,145],[250,180],[240,250],[180,280],[100,260]],"#6a8568");
    poly([[100,210],[150,175],[210,170],[230,210],[200,255],[130,250]],"#7a9675");
    // Center-north hill
    poly([[320,175],[380,140],[460,150],[500,195],[470,250],[380,265],[330,230]],"#658060");
    poly([[350,185],[400,160],[460,170],[480,210],[440,245],[370,250]],"#759670");
    // East hills
    poly([[580,160],[650,130],[740,140],[800,185],[780,250],[700,275],[600,240]],"#6a8568");
    poly([[620,175],[680,150],[750,160],[770,205],[730,245],[640,240]],"#7a9675");
    // South-center smaller kames
    poly([[280,300],[340,275],[400,290],[410,340],[360,365],[290,350]],"#708a68");
    poly([[500,310],[560,285],[630,300],[640,350],[580,375],[510,360]],"#6a8560");
    poly([[720,300],[780,280],[850,300],[860,350],[800,370],[730,355]],"#708a68");

    // Four lakes (inspired by Bolshoe, Bannoye, Dvortsovoye, Glukhoye)
    // Bolshoe Osinovoye — largest, slight NE, with two tiny islands
    lake(200,380,78,36,0.15);
    r(185,375,10,6,"#6a8568");r(215,382,8,5,"#6a8568"); // islands
    // Bannoye — smaller, deeper-looking, more central-west
    lake(380,420,42,22,-0.2);
    // Dvortsovoye / Srednee — mid
    lake(560,400,55,28,0.1);
    // Glukhoye — east, elongated
    lake(780,360,60,26,-0.25);

    // Winding trails (not a perfect cross) — pale sand paths through saddles
    ctx.strokeStyle="#c8b890";ctx.lineWidth=14;ctx.lineCap="round";ctx.lineJoin="round";
    ctx.beginPath();
    // main N–S through saddle
    ctx.moveTo(470,50);ctx.quadraticCurveTo(490,160,455,260);ctx.quadraticCurveTo(430,340,470,500);
    ctx.stroke();
    ctx.beginPath();
    // branch to west lakes
    ctx.moveTo(455,260);ctx.quadraticCurveTo(350,300,220,360);
    ctx.stroke();
    ctx.beginPath();
    // branch to east hills / Glukhoye
    ctx.moveTo(470,250);ctx.quadraticCurveTo(600,240,760,330);
    ctx.stroke();
    ctx.beginPath();
    // soft path south-east
    ctx.moveTo(470,400);ctx.quadraticCurveTo(580,430,700,450);
    ctx.stroke();
    // path edge highlight
    ctx.strokeStyle="rgba(232,220,180,0.35)";ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(470,50);ctx.quadraticCurveTo(490,160,455,260);ctx.quadraticCurveTo(430,340,470,500);ctx.stroke();

    // Forest cover — denser on hills, sparser in hollows
    const treeSpots=[
      [50,220,.55],[90,190,.7],[140,230,.5],[200,200,.65],
      [280,160,.7],[340,145,.55],[420,130,.75],[480,155,.5],
      [560,140,.7],[640,120,.6],[720,145,.75],[800,170,.55],[880,200,.65],
      [60,300,.5],[150,320,.6],[300,280,.55],[450,280,.45],
      [620,270,.6],[750,260,.55],[880,280,.7],
      [40,460,.65],[100,480,.5],[160,450,.7],[250,470,.55],
      [320,490,.6],[420,480,.5],[520,470,.65],[650,490,.55],
      [740,470,.7],[840,450,.5],[900,480,.6],
      [30,100,.45],[180,90,.5],[350,70,.55],[550,80,.45],[700,70,.5],[860,90,.55]
    ];
    treeSpots.forEach(([x,y,s])=>tree(x,y,s));

    // Reed clumps near northern wetland
    for(let i=0;i<8;i++){
      const x=60+i*110,y=100+(i%2)*12;
      r(x,y,3,16,"#4a6a50");r(x+6,y-4,3,18,"#5a7a58");r(x+12,y,3,14,"#4a6a50");
    }
    // Soft sign of estate direction (SE) — pale ruin hint, not a full building
    r(620,320,28,18,"#8a9a7a");r(625,315,18,6,"#a8b090");

  } else if(type==="osinovayaWetland"){
    r(0,0,960,540,"#91aa9b");
    for(let i=0;i<9;i++){r(i*112,180+(i%3)*34,70,5,"#b8c9ad");r(i*112+24,215+(i%4)*20,4,30,"#64836e");}
    for(let i=0;i<12;i++)tree(30+i*82,465,.65+(i%3)*.08);
    poly([[0,410],[180,360],[350,390],[520,350],[700,400],[960,360],[960,540],[0,540]],"#9eae91");
    ctx.strokeStyle="#d6c6a1";ctx.lineWidth=18;ctx.lineCap="round";ctx.beginPath();
    ctx.moveTo(480,540);ctx.lineTo(480,260);ctx.lineTo(220,120);ctx.stroke();
  } else if(type==="osinovayaKames"){
    poly([[70,440],[160,160],[290,105],[420,210],[470,440]],"#657f65");
    poly([[130,430],[210,190],[290,150],[370,240],[410,430]],"#91a681");
    poly([[480,450],[590,170],[730,125],[890,260],[940,450]],"#607b61");
    poly([[560,430],[640,205],[720,170],[835,285],[875,430]],"#8da17c");
    for(let i=0;i<10;i++)tree(30+i*95,500,.7);
    ctx.strokeStyle="#d6c6a1";ctx.lineWidth=18;ctx.lineCap="round";ctx.beginPath();
    ctx.moveTo(70,460);ctx.lineTo(450,270);ctx.lineTo(880,100);ctx.stroke();
  } else if(type==="osinovayaLakes"){
    [[160,190,100,42],[420,300,75,32],[690,180,90,38],[780,420,65,27]].forEach(([x,y,rx,ry])=>{ctx.fillStyle="#668f8e";ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#a9c5b7";ctx.beginPath();ctx.ellipse(x-5,y-6,rx*.75,ry*.5,0,0,Math.PI*2);ctx.fill();});
    for(let i=0;i<13;i++)tree(30+i*72,490-(i%3)*25,.72);
    ctx.strokeStyle="#d6c6a1";ctx.lineWidth=18;ctx.lineCap="round";ctx.beginPath();
    ctx.moveTo(70,270);ctx.lineTo(480,270);ctx.lineTo(880,270);ctx.stroke();
  } else if(type==="osinovayaEstate"){
    for(let i=0;i<13;i++){const x=90+i*64;tree(x,455-(i%3)*25,.85);}
    r(270,175,410,8,"#d4c6a4");r(470,110,8,310,"#d4c6a4");
    r(390,190,180,110,"#778c75");r(410,170,140,20,"#c6b99b");
    for(let i=0;i<5;i++)r(410+i*30,215,12,65,"#394f3d");
    ctx.strokeStyle="#d6c6a1";ctx.lineWidth=18;ctx.lineCap="round";ctx.beginPath();
    ctx.moveTo(480,540);ctx.lineTo(480,270);ctx.lineTo(820,120);ctx.stroke();
  } else if(type==="osinovayaSouth"){
    r(0,0,960,540,"#c8bb98");
    for(let i=0;i<20;i++){const x=20+i*48;r(x,390-(i%4)*20,26,4,"#9eaa79");r(x+8,365-(i%3)*15,4,30,"#6e8965");if(i%3===0)tree(x+34,440,.65);}
    poly([[0,480],[170,420],[330,455],[510,410],[720,450],[960,400],[960,540],[0,540]],"#b6aa89");
    ctx.strokeStyle="#d6c6a1";ctx.lineWidth=18;ctx.lineCap="round";ctx.beginPath();
    ctx.moveTo(480,0);ctx.lineTo(480,540);ctx.stroke();
  }
  // Local details for sub-zones (freeWalk is fully drawn above).
  if(type==="osinovayaWetland"){
    // Shallow pools, reed beds and saturated peat patches.
    for(let i=0;i<7;i++){
      const x=55+i*133,y=265+(i%3)*28;
      r(x,y,78,7,"#6e9388");r(x+8,y+8,55,3,"#b7c9ae");
      for(let j=0;j<4;j++){r(x+12+j*15,y-20-(j%2)*6,3,24,"#647f63");r(x+8+j*15,y-22-(j%2)*6,10,3,"#a5ad7d");}
    }
    poly([[0,448],[120,425],[240,444],[360,416],[510,445],[660,420],[810,448],[960,425],[960,540],[0,540]],"#788f79");
    for(let i=0;i<9;i++){const x=35+i*112;r(x,465+(i%3)*9,50,5,"#697e6b");}
  } else if(type==="osinovayaKames"){
    // Exposed sandy cuts and layered moraine on the hill faces.
    for(let i=0;i<5;i++){
      const y=275+i*28;
      r(170-i*7,y,130+i*12,3,i%2?"#a8b18b":"#c0b994");
      r(620+i*5,y-35,115-i*5,3,i%2?"#9aaa82":"#c0b994");
    }
    poly([[430,430],[470,345],[515,320],[555,350],[585,440]],"#b6a987");
    for(let i=0;i<8;i++){const x=150+i*91;r(x,445+(i%2)*9,22,4,"#71866b");}
  } else if(type==="osinovayaLakes"){
    // Separate shorelines and narrow wet margins around the lake basins.
    [[160,190,108,48],[420,300,82,38],[690,180,99,44],[780,420,72,32]].forEach(([x,y,rx,ry])=>{
      ctx.strokeStyle="#b8b28e";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.stroke();
    });
    for(let i=0;i<14;i++){const x=30+i*68;r(x,440+(i%3)*13,3,22,"#6d8767");r(x-4,438+(i%3)*13,11,3,"#a3ad7d");}
    r(520,360,68,4,"#c6b995");
  } else if(type==="osinovayaEstate"){
    // Old regular planting pattern and the remains of a formal garden axis.
    r(265,162,425,5,"#b9ad8e");r(270,168,5,220,"#8d9479");r(680,168,5,220,"#8d9479");
    for(let i=0;i<7;i++){const x=300+i*54;r(x,205,3,135,"#596e51");r(x-8,238,18,3,"#b2b18c");}
    r(380,320,200,5,"#c9bd9e");r(450,305,55,4,"#d8ceb2");
    for(let i=0;i<6;i++)r(335+i*49,370+(i%2)*9,20,3,"#9c9b79");
  } else if(type==="osinovayaSouth"){
    // Dry sandy clearing, heather-like low growth and scattered young pines.
    poly([[0,450],[170,425],[330,455],[500,430],[680,458],[820,430],[960,448],[960,540],[0,540]],"#cbbb96");
    for(let i=0;i<18;i++){
      const x=18+i*54,y=390+(i%4)*19;
      r(x,y,24,4,i%2?"#8e9a70":"#a6a47b");
      r(x+7,y-12,3,14,"#71866a");
    }
    for(let i=0;i<8;i++){const x=65+i*121;r(x,465+(i%3)*8,5,24,"#6e7657");r(x-9,458+(i%3)*8,18,4,"#87936c");}
  }
  for(let i=0;i<18;i++)r((i*83)%950,35+(i*61)%470,2,2,"#e8eee1");
}

function drawParnasApproachZone(ctx,type){
  const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
  const poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill();};
  r(0,0,960,540,"#c9d8d1");
  r(0,0,960,185,"#9fc3d0");
  // bright winter afternoon; snow-covered yards, warm apartment windows
  r(0,185,960,355,"#dce4d9");
  for(let i=0;i<5;i++){
    const x=18+i*205-(type==="parnaswalk2"?40:0), y=type==="courtyard"?90+(i%2)*18:65+(i%2)*22;
    r(x+8,y+12,176,220,"#7f918b");r(x,y,188,220,"#b7c4bd");
    r(x+4,y+4,180,7,"#e3e5d8");r(x+8,y+16,172,8,"#7d8f8b");
    for(let row=0;row<5;row++)for(let col=0;col<6;col++){
      const wx=x+16+col*27, wy=y+34+row*34;
      r(wx,wy,17,22,"#526e72");r(wx+3,wy+3,11,15,(row+col+i)%5===0?"#e6c58e":"#9eb9bd");
      r(wx,wy+19,17,3,"#e7e9dc");
    }
    r(x-5,y+220,198,12,"#e9eee5");
    r(x+2,y+232,188,7,"#8d9d96");
  }
  // yard drives, parked cars, paths and small domestic details
  r(0,430,960,110,"#c2d0c8");
  for(let i=0;i<7;i++){
    const x=35+i*140;
    r(x,390,56,18,"#667c78");r(x+7,384,40,9,"#879c98");
    r(x+9,405,12,7,"#354c50");r(x+38,405,12,7,"#354c50");
    r(x+5,409,8,4,"#e4e6d9");r(x+44,409,8,4,"#e4e6d9");
  }
  // continuous sidewalk / street axis
  poly([[0,315],[960,315],[960,385],[0,385]],"#8d9b96");
  r(0,348,960,3,"#d8d7c6");
  for(let x=18;x<960;x+=76)r(x,365,34,3,"#e6e2ce");
  poly([[0,430],[960,430],[960,540],[0,540]],"#edf0e7");
  // yards have snow mounds, bare trees, spruce and playground fragments
  for(let i=0;i<10;i++){
    const x=(i*103+37)%950, y=250+(i%4)*48;
    r(x,y,4,36,"#725c49");r(x-10,y+6,24,4,"#725c49");r(x-17,y+15,18,3,"#725c49");r(x+4,y+17,18,3,"#725c49");
    r(x-18,y+28,40,5,"#f7f5e9");
  }
  for(let i=0;i<8;i++){
    const x=35+i*126;
    r(x,260,5,28,"#654d3c");r(x-13,258,31,7,"#315f45");r(x-9,248,23,9,"#477a50");r(x-5,239,15,9,"#315f45");r(x-2,231,9,8,"#477a50");
  }
  if(type==="parnaswalk2"){
    // buildings thin out; green belt and park-side footpath become dominant
    r(0,185,960,355,"#b9d1c0");
    for(let i=0;i<3;i++){const x=20+i*310;r(x,75,210,155,"#b6c4bd");r(x+10,90,190,135,"#829791");for(let c=0;c<5;c++)for(let row=0;row<3;row++)r(x+24+c*35,105+row*35,18,22,"#b7c9c4");}
    r(0,310,960,230,"#dfe8dc");
    poly([[0,430],[960,365],[960,540],[0,540]],"#eef0e7");
    for(let i=0;i<16;i++){const x=15+i*62;r(x,290+(i%3)*22,5,45,"#5c4938");r(x-16,295+(i%3)*22,36,8,"#2f6948");r(x-12,283+(i%3)*22,28,8,"#438254");r(x-7,272+(i%3)*22,18,8,"#2f6948");}
  }
  if(type==="courtyard"){
    // long residential canyon, several visible yard openings
    r(0,0,960,80,"#91b6c5");
    r(0,185,960,355,"#d4dfd5");
    for(let i=0;i<3;i++){const x=15+i*330;r(x,60,270,240,"#aab9b2");r(x+8,68,254,12,"#e2e5d9");for(let c=0;c<7;c++)for(let row=0;row<5;row++){r(x+18+c*34,96+row*36,22,25,"#536d71");r(x+21+c*34,99+row*36,16,18,(c+row)%6===0?"#e6c88e":"#a6c1c3");}}
    r(0,315,960,70,"#879892");
    for(let i=0;i<5;i++){const x=85+i*185;r(x,404,58,18,"#718783");r(x+9,398,39,9,"#9bb2ad");}
  }
  // graphic accents: snow sparkle and tiny street furniture
  for(let i=0;i<24;i++){const x=(i*137)%950,y=(i*83)%520;r(x,y,3,2,"#f7fbf4");}
}
function drawShuvalovskyZone(ctx,type){
  const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
  const path=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill();};
  r(0,0,960,540,"#c7d1c4");
  r(0,0,960,80,"#9eafa2");
  r(0,440,960,100,"#829b87");
  // Path stubs for sub-zones (freeWalk draws its own radial alleys).
  if(type!=="shuvalovskyFreeWalk"){
    ctx.strokeStyle="#d8c9a8";ctx.lineWidth=22;ctx.lineCap="round";ctx.beginPath();
    if(type==="shuvalovskyArrival"){ctx.moveTo(480,270);ctx.lineTo(480,35);ctx.moveTo(480,270);ctx.lineTo(850,270);ctx.moveTo(480,270);ctx.lineTo(170,470);ctx.moveTo(480,270);ctx.lineTo(760,470);}
    if(type==="shuvalovskyOldParnassus"){ctx.moveTo(480,540);ctx.lineTo(480,310);ctx.moveTo(480,310);ctx.lineTo(220,120);}
    if(type==="shuvalovskyNewParnassus"){ctx.moveTo(80,400);ctx.lineTo(420,270);ctx.lineTo(760,160);ctx.moveTo(760,160);ctx.lineTo(820,410);}
    if(type==="shuvalovskyTufa"){ctx.moveTo(60,300);ctx.lineTo(900,300);}
    if(type==="shuvalovskyPalace"){ctx.moveTo(480,540);ctx.lineTo(480,260);ctx.lineTo(720,100);}
    if(type==="shuvalovskyStarozhilovka"){ctx.moveTo(60,210);ctx.lineTo(900,210);}
    ctx.stroke();
  }
  const tree=(x,y,s=1)=>{
    const px=v=>Math.max(1,Math.round(v*(s||1)));
    r(Math.round(x-px(3)),Math.round(y-px(4)),px(6),px(22),"#4a3a28");
    r(Math.round(x-px(2)),Math.round(y-px(2)),px(4),px(18),"#6a5a40");
    r(Math.round(x-px(16)),Math.round(y-px(16)),px(32),px(9),"#2a4a38");
    r(Math.round(x-px(20)),Math.round(y-px(26)),px(40),px(9),"#2a4a38");
    r(Math.round(x-px(18)),Math.round(y-px(36)),px(36),px(9),"#355a42");
    r(Math.round(x-px(12)),Math.round(y-px(46)),px(24),px(8),"#456b4b");
    r(Math.round(x-px(8)),Math.round(y-px(54)),px(16),px(6),"#5a8a58");
  };
  if(type==="shuvalovskyArrival"){
    // Readable park gates: fence, open passage, path, name plate
    r(0,0,960,540,"#7a9078");
    r(0,0,960,180,"#a8b8a8");
    // Forest behind fence
    for(let i=0;i<16;i++)tree(20+i*60,160+(i%3)*15,.85+(i%3)*.12);
    for(let i=0;i<10;i++)tree(40+i*95,120+(i%2)*10,.6+(i%3)*.1);
    // Grass strip
    r(0,280,960,80,"#6a8068");
    // Path into park
    path([[380,540],[430,300],[530,300],[580,540]],"#c8b890");
    path([[420,540],[455,310],[505,310],[540,540]],"#d8c8a0");
    path([[430,300],[450,180],[510,180],[530,300]],"#b8a878");
    // Fence left
    for(let i=0;i<9;i++){
      const x=30+i*42;
      r(x,240,5,80,"#4a4030");
      if(i<8){r(x+5,255,37,3,"#5a5040");r(x+5,285,37,3,"#5a5040");}
    }
    // Fence right
    for(let i=0;i<9;i++){
      const x=560+i*44;
      r(x,240,5,80,"#4a4030");
      if(i<8){r(x+5,255,39,3,"#5a5040");r(x+5,285,39,3,"#5a5040");}
    }
    // Gate posts
    r(410,215,20,110,"#3a3228");r(530,215,20,110,"#3a3228");
    r(412,218,16,6,"#6a6050");r(532,218,16,6,"#6a6050");
    // Name plate
    r(420,188,120,30,"#1a2218");
    r(425,193,110,20,"#b7f34b");
    txt("ШУВАЛОВСКИЙ",480,207,9,"#17231d","center");
    // Open gate leaves
    r(300,250,100,6,"#5a5040");r(300,253,6,60,"#4a4030");
    r(560,250,100,6,"#5a5040");r(654,253,6,60,"#4a4030");
    // Foreground trees
    tree(70,400,1.1);tree(140,380,0.95);tree(820,390,1.05);tree(900,370,0.9);
    // Ground
    r(0,460,960,80,"#5a6a58");
  } else if(type==="shuvalovskyFreeWalk"){
    // Ground: mixed park woodland
    r(0,0,960,540,"#8fa090");
    for(let i=0;i<35;i++) r((i*89)%960,(i*47)%540,22,2,"#7e907f");
    // Hills: Old Parnassus (W) and New Parnassus (E) — artificial kames
    path([[40,380],[120,140],[220,110],[300,200],[280,400],[150,420]],"#6a8568");
    path([[80,360],[140,180],[210,160],[260,230],[240,380]],"#7a9675");
    path([[660,400],[740,130],[860,120],[930,220],[900,400],[760,420]],"#658060");
    path([[700,370],[780,170],[860,165],[900,250],[870,370]],"#759670");
    // Napoleon ponds — irregular "shirt" and "hat" silhouettes near SE of hills
    // Rubakha (shirt) — elongated with arms
    ctx.fillStyle="#4a6e6c";
    ctx.beginPath();
    ctx.moveTo(300,300);ctx.lineTo(280,340);ctx.lineTo(300,400);ctx.lineTo(380,420);
    ctx.lineTo(450,390);ctx.lineTo(440,340);ctx.lineTo(400,310);ctx.lineTo(340,300);
    ctx.closePath();ctx.fill();
    ctx.fillStyle="#6a9490";ctx.beginPath();
    ctx.moveTo(320,320);ctx.lineTo(310,350);ctx.lineTo(330,390);ctx.lineTo(390,400);
    ctx.lineTo(420,360);ctx.lineTo(400,330);ctx.closePath();ctx.fill();
    // Shapka (hat) — more compact, odd outline
    ctx.fillStyle="#4a6e6c";
    ctx.beginPath();
    ctx.moveTo(520,300);ctx.lineTo(500,350);ctx.lineTo(530,410);ctx.lineTo(600,400);
    ctx.lineTo(630,340);ctx.lineTo(600,290);ctx.lineTo(550,280);ctx.closePath();ctx.fill();
    ctx.fillStyle="#6a9490";ctx.beginPath();
    ctx.moveTo(540,310);ctx.lineTo(525,350);ctx.lineTo(545,390);ctx.lineTo(590,380);
    ctx.lineTo(605,340);ctx.lineTo(580,305);ctx.closePath();ctx.fill();
    // Central round pond (historic focus of radial alleys)
    ctx.fillStyle="#4a6e6c";ctx.beginPath();ctx.ellipse(480,250,70,48,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#6a9490";ctx.beginPath();ctx.ellipse(475,242,52,34,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="rgba(180,210,200,0.3)";ctx.beginPath();ctx.ellipse(468,235,28,16,0,0,Math.PI*2);ctx.fill();
    // Smaller side ponds
    ctx.fillStyle="#4a6e6c";ctx.beginPath();ctx.ellipse(180,280,35,20,0.3,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#4a6e6c";ctx.beginPath();ctx.ellipse(780,280,40,22,-0.2,0,Math.PI*2);ctx.fill();
    // Radial alleys from round pond (soft, not rigid cross) — pale sand
    ctx.strokeStyle="#c8b890";ctx.lineWidth=12;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(480,200);ctx.quadraticCurveTo(485,120,480,40);ctx.stroke(); // N to Tufa
    ctx.beginPath();ctx.moveTo(410,250);ctx.quadraticCurveTo(280,260,100,300);ctx.stroke(); // W Old Parnassus
    ctx.beginPath();ctx.moveTo(550,250);ctx.quadraticCurveTo(680,240,880,200);ctx.stroke(); // E New Parnassus
    ctx.beginPath();ctx.moveTo(450,290);ctx.quadraticCurveTo(350,380,180,480);ctx.stroke(); // SW
    ctx.beginPath();ctx.moveTo(520,290);ctx.quadraticCurveTo(650,380,820,480);ctx.stroke(); // SE
    ctx.beginPath();ctx.moveTo(480,300);ctx.quadraticCurveTo(480,400,480,520);ctx.stroke(); // S to gate
    // Dense park trees
    [[60,200,.6],[100,160,.7],[160,120,.55],[220,180,.65],[280,140,.5],
     [320,100,.7],[400,80,.55],[460,70,.6],[520,75,.55],[600,90,.7],
     [680,100,.6],[760,130,.65],[840,150,.55],[900,180,.7],
     [50,320,.55],[120,350,.65],[200,380,.5],[280,360,.6],
     [360,400,.55],[440,420,.7],[560,410,.5],[640,390,.65],
     [720,370,.55],[800,350,.7],[880,340,.5],[920,380,.6],
     [80,450,.65],[160,470,.5],[240,490,.7],[320,480,.55],
     [400,500,.6],[500,490,.5],[600,500,.65],[700,480,.55],
     [780,490,.7],[860,470,.5],[40,100,.45],[900,100,.5]
    ].forEach(([x,y,s])=>tree(x,y,s));
    // Small landing / jetty on round pond
    r(452,288,56,8,"#8d8775");r(460,296,40,4,"#d4c6a1");
  } else if(type==="shuvalovskyOldParnassus"){
    path([[150,420],[235,125],[340,110],[455,420]],"#627d68");path([[205,385],[260,165],[325,160],[400,385]],"#91a583");
    for(let i=0;i<12;i++)tree(80+i*68,450,.85);
  } else if(type==="shuvalovskyNewParnassus"){
    path([[360,390],[560,105],[740,95],[900,390]],"#607b66");path([[470,360],[610,150],[725,145],[820,360]],"#91a583");
    [[650,405,78,28],[790,465,58,22]].forEach(([x,y,rx,ry])=>{ctx.fillStyle="#6f9693";ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();});
  } else if(type==="shuvalovskyTufa"){
    for(let i=0;i<16;i++)tree(30+i*60,440,.75);
    r(410,180,28,150,"#8d8775");r(525,180,28,150,"#8d8775");r(410,170,143,20,"#b4aa91");r(440,205,83,125,"#c7d1c4");
  } else if(type==="shuvalovskyPalace"){
    for(let i=0;i<14;i++)tree(50+i*65,430,.8);
    r(340,170,280,190,"#687b70");r(365,145,230,25,"#b4aa91");r(375,200,210,160,"#a4b3a5");
    for(let i=0;i<5;i++)r(390+i*42,225,22,95,"#344b3b");
  } else if(type==="shuvalovskyStarozhilovka"){
    r(0,320,960,100,"#799895");r(0,332,960,8,"#b5cbc0");
    for(let i=0;i<18;i++)tree(25+i*54,285,.75);
  }
  // Distinctive landmarks and foreground layers make each park sector readable at a glance.
  if(type==="shuvalovskyOldParnassus"){
    // Exposed layered slopes and a narrow worn path across the old hill.
    for(let i=0;i<5;i++){
      const y=300+i*22;
      r(220-i*7,y,150+i*14,3,i%2?"#718b70":"#a1ad89");
    }
    path([[265,430],[285,355],[305,292],[320,228],[338,170]],"#c9bd9e");
    r(178,418,34,8,"#526d55");r(365,412,42,7,"#526d55");
  } else if(type==="shuvalovskyNewParnassus"){
    // Two separate pond edges and the open saddle between the newer hills.
    r(602,398,96,5,"#b6c9bb");r(754,458,72,5,"#b6c9bb");
    for(let i=0;i<8;i++){
      const x=430+i*42;
      r(x,355-(i%3)*15,18,3,"#a4b18e");
      r(x+7,347-(i%3)*15,3,9,"#71886a");
    }
    path([[490,390],[545,325],[590,278],[642,245]],"#d0c3a5");
  } else if(type==="shuvalovskyTufa"){
    // Tufa arch is framed by pale mineral layers and darker recessed stone.
    r(399,162,165,11,"#c0b49a");r(405,173,153,5,"#6e7466");
    r(421,188,12,133,"#746f61");r(530,188,12,133,"#746f61");
    r(438,215,82,107,"#71877b");
    for(let i=0;i<6;i++)r(390+i*28,338+(i%2)*6,16,4,"#b9b29a");
    for(let i=0;i<5;i++)r(445+i*17,145+(i%2)*5,4,18,"#8b927c");
  } else if(type==="shuvalovskyPalace"){
    // A formal approach axis, facade rhythm and a low reflecting basin.
    r(474,360,12,92,"#d2c5a5");r(438,442,84,7,"#d2c5a5");
    r(420,354,120,7,"#566f5f");
    for(let i=0;i<5;i++){r(382+i*43,210,7,118,"#d0c5a9");r(386+i*43,214,2,110,"#879787");}
    r(400,337,160,6,"#c5b99c");r(430,345,100,4,"#e0d9c2");
    r(470,155,20,7,"#d9d0b8");
  } else if(type==="shuvalovskyStarozhilovka"){
    // The watercourse is edged with reeds and crossed by a modest footbridge.
    r(0,314,960,5,"#b8cfbf");r(0,425,960,5,"#566f66");
    r(390,306,180,8,"#8e8067");r(405,298,150,5,"#d4c6a1");
    for(let i=0;i<16;i++){
      const x=20+i*59;
      r(x,285+(i%3)*9,3,22,"#6f8965");r(x-4,283+(i%3)*9,11,3,"#a2ad7b");
    }
    for(let i=0;i<8;i++)r(405+i*20,315,2,15,"#5b756c");
  }
  for(let i=0;i<18;i++)r((i*83)%950,90+(i*61)%350,2,2,"#e8eee1");
}


/* Top-down winter map: layout follows the documented historic park plan.
   Star district and round pond are west of Parnassus; Tufa avenue runs north;
   Old and New Parnassus face each other; Napoleon ponds form the New Parnassus axis. */
drawShuvalovskyZone = function(ctx,type){
  const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
  const ellipse=(x,y,rx,ry,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();};
  const poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();};
  const line=(pts,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();};
  r(0,0,960,540,"#b8d2bb");
  // Snow-covered woodland is mottled, not a flat green or monochrome field.
  for(let i=0;i<34;i++){const x=(i*173+31)%960,y=(i*97+21)%540;r(x,y,18+(i%4)*8,10+(i%3)*5,i%3===0?"#c8d9c6":i%3===1?"#a8c5aa":"#b5ceb2");}
  // Park edge and surrounding urban fabric, kept separate from the playable green.
  r(0,0,960,28,"#91aeb5");r(0,512,960,28,"#91aeb5");
  for(let i=0;i<10;i++){r(i*101+8,4,58,18,"#c6cfc2");r(i*101+8,518,64,16,"#c6cfc2");}
  // Star district: central round pond, eight low hills and ten radial avenues.
  const cx=365,cy=302;
  for(let i=0;i<8;i++){const a=i*Math.PI/4;ellipse(cx+Math.cos(a)*170,cy+Math.sin(a)*135,42,30,"#8eae88");ellipse(cx+Math.cos(a)*170,cy+Math.sin(a)*135,30,18,"#a9c5a1");}
  for(let i=0;i<10;i++){const a=i*Math.PI/5;line([[cx+Math.cos(a)*47,cy+Math.sin(a)*35],[cx+Math.cos(a)*195,cy+Math.sin(a)*153]],"#e8dfc7",14);line([[cx+Math.cos(a)*47,cy+Math.sin(a)*35],[cx+Math.cos(a)*195,cy+Math.sin(a)*153]],"#f4efdf",5);}
  ellipse(cx,cy,57,45,"#607f85");ellipse(cx,cy,48,36,"#78a9ad");ellipse(cx-10,cy-7,17,5,"#b5d7d0");
  // The northern central avenue passes through the Tufa Arch.
  line([[365,257],[365,205],[365,160],[365,116]],"#e8dfc7",18);
  line([[365,257],[365,205],[365,160],[365,116]],"#f4efdf",6);
  // Tufa arch, as a small stone crossing on the north axis.
  r(330,112,12,34,"#8d8874");r(388,112,12,34,"#8d8874");r(330,106,70,10,"#c1b69b");r(347,120,36,26,"#b8d2bb");
  // Old and New Parnassus face one another and connect by a straight avenue.
  ellipse(165,180,76,48,"#789a78");ellipse(165,180,59,34,"#a6c39b");
  ellipse(570,160,82,54,"#739675");ellipse(570,160,62,38,"#a7c39d");
  line([[241,180],[365,170],[488,160]],"#e8dfc7",17);line([[241,180],[365,170],[488,160]],"#f4efdf",5);
  // Napoleon pond axis: two distinct ponds below New Parnassus.
  ellipse(575,260,43,23,"#5d858b");ellipse(575,260,35,16,"#80b3b5");
  ellipse(635,350,55,31,"#557f86");ellipse(635,350,46,23,"#79a9ad");
  line([[570,214],[575,237],[575,283],[605,318],[635,319]],"#e8dfc7",13);
  // Palace district and the historic river are on the southern/eastern side.
  poly([[700,385],[740,365],[790,375],[825,410],[810,470],[755,480],[710,445]],"#9ab58f");
  r(730,400,86,42,"#b7c4b1");r(741,390,64,12,"#d7d4c0");r(746,411,8,25,"#627d6d");r(767,411,8,25,"#627d6d");r(788,411,8,25,"#627d6d");
  line([[860,35],[830,105],[850,170],[820,235],[850,300],[820,370],[855,510]],"#6c9da0",18);
  line([[860,35],[830,105],[850,170],[820,235],[850,300],[820,370],[855,510]],"#9bc5bd",7);
  // Tree groups are irregular pixel clusters; no repeated triangle silhouettes.
  const tree=(x,y,scale=1,tone=0)=>{const w=Math.round(24*scale),h=Math.round(19*scale);r(x-w/2+3,y-h/2+3,w,h,"#536f4f");r(x-w/2,y-h/2,w-5,h-5,tone?"#315f43":"#3c7049");r(x-w/2+4,y-h/2+2,w-13,h-11,"#65915c");r(x-w/2+7,y-h/2+1,5,4,"#9fbd83");r(x-2,y+h/2-2,4,7,"#725d48");};
  for(let i=0;i<110;i++){const x=(i*83+19)%830,y=(i*137+41)%500;if((x-cx)*(x-cx)/26000+(y-cy)*(y-cy)/17000>1 && !(x>530&&x<690&&y>220&&y<385))tree(x,y,.75+(i%4)*.12,i%3===0?1:0);}
  // Snow banks and small path-side glints.
  for(let i=0;i<75;i++){const x=(i*127+11)%950,y=(i*71+13)%530;r(x,y,3+(i%3),2,"#f4f6e9");}
  // The active view is a region of the same geography, not a different invented park.
  if(type==="shuvalovskyOldParnassus"){r(0,0,960,540,"#b6d0b8");ellipse(260,240,240,170,"#789b78");ellipse(260,240,190,130,"#a7c59d");line([[0,460],[230,300],[440,175],[660,90]],"#e8dfc7",22);for(let i=0;i<35;i++)tree((i*91)%950,(i*67)%520,.85);}
  if(type==="shuvalovskyNewParnassus"){r(0,0,960,540,"#b6d0b8");ellipse(400,190,260,120,"#789b78");ellipse(400,190,215,85,"#a7c59d");ellipse(565,340,112,53,"#5d858b");ellipse(565,340,96,39,"#80b3b5");ellipse(750,445,130,65,"#557f86");ellipse(750,445,112,50,"#79a9ad");line([[90,410],[400,190],[565,340],[750,445]],"#e8dfc7",20);for(let i=0;i<30;i++)tree((i*101)%950,(i*79)%520,.8);}
  if(type==="shuvalovskyTufa"){r(0,0,960,540,"#b6d0b8");line([[80,490],[300,330],[480,230],[720,95]],"#e8dfc7",28);r(430,175,25,120,"#8d8874");r(520,175,25,120,"#8d8874");r(430,164,115,15,"#c1b69b");r(455,190,65,104,"#b6d0b8");for(let i=0;i<50;i++)tree((i*79)%950,(i*97)%520,.82);}
  if(type==="shuvalovskyPalace"){r(0,0,960,540,"#b6d0b8");line([[480,540],[480,320],[480,150]],"#e8dfc7",26);r(310,130,340,185,"#b7c4b1");r(335,110,290,25,"#d7d4c0");for(let i=0;i<7;i++){r(350+i*39,175,16,112,"#657e70");}for(let i=0;i<48;i++)tree((i*91)%950,(i*73)%520,.8);}
  if(type==="shuvalovskyStarozhilovka"){r(0,0,960,540,"#b6d0b8");line([[0,270],[960,270]],"#6c9da0",44);line([[0,270],[960,270]],"#9bc5bd",26);line([[0,420],[960,420]],"#e8dfc7",18);for(let i=0;i<65;i++)tree((i*83)%950,(i*71)%520,.8);}
  if(type==="shuvalovskyGate"){
    r(0,0,960,540,"#7a9078");
    r(0,0,960,160,"#a8b8a8");
    for(let i=0;i<18;i++)tree((i*55)%950,120+(i%4)*20,.8+(i%3)*.15);
    // Path
    line([[200,540],[430,320],[530,320],[760,540]],"#c8b890",40);
    line([[280,540],[450,330],[510,330],[680,540]],"#d8c8a0",22);
    // Gate structure centered
    r(420,200,20,140,"#3a3228");r(520,200,20,140,"#3a3228");
    r(420,190,120,18,"#c1b69b");
    r(435,195,90,10,"#b7f34b");
    // Open passage
    r(440,218,80,120,"#6a8068");
    // Fence wings
    for(let i=0;i<6;i++){r(80+i*50,250,5,90,"#4a4030");r(560+i*55,250,5,90,"#4a4030");}
    for(let i=0;i<5;i++){r(85+i*50,270,45,3,"#5a5040");r(565+i*55,270,50,3,"#5a5040");}
    tree(60,400,1.1);tree(900,380,1.0);
  }
  // Interactive landmarks are placed on the corresponding real compositional features.
  if(type==="shuvalovskyFreeWalk"){ctx.fillStyle="rgba(183,243,75,.22)";ctx.fillRect(351,286,28,5);}
};

function startShuvalovskyFreeWalk(code,start){
  if(activeSceneCleanup){activeSceneCleanup();activeSceneCleanup=null;}
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ШУВАЛОВСКИЙ ПАРК // СВОБОДНАЯ ПРОГУЛКА","ЛУЧИ<br><em>РАСХОДЯТСЯ.</em>","Круглый пруд остаётся в центре. От него расходятся аллеи к холмам, арке и двум прудам Нового Парнаса. Можно выбрать любое направление и вернуться.","metro-scene","ШУВАЛОВСКИЙ ПАРК · СВОБОДНОЕ ПЕРЕМЕЩЕНИЕ","ЗАКРЫТЬ ЗАПИСЬ О МЕСТЕ");
  drawPixelScene(ctx,"shuvalovskyFreeWalk","");
  const exit=document.createElement("button");
  exit.type="button";exit.className="text-button park-exit";exit.textContent="ЗАВЕРШИТЬ ПРОГУЛКУ";
  panel.querySelector(".game-frame").after(exit);
  exit.addEventListener("click",()=>{
    exit.remove();
    showLocationFinale(code||"893");
  });
  panel.querySelector("#scene-next").addEventListener("click",()=>showLocationFinale(code||"893"));
}
function startParkApproach(code,start){
  startShuvalovskyFreeWalk(code,start);
}

function startFinlandskyStation(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЖЕЛЕЗНОДОРОЖНЫЙ УЗЕЛ // 04","ДРУГАЯ<br><em>ПЛАТФОРМА.</em>","Снова открытый воздух. До Финляндского вокзала путь лежит по городу; пригородные платформы находятся за его дверями.","metro-scene","ФИНЛЯНДСКИЙ ВОКЗАЛ","НАЙТИ НУЖНУЮ ПЛАТФОРМУ");
  drawPixelScene(ctx,"railstation","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startSuburbanPlatform(code,start,"Финляндский вокзал"));
}

function startUdelnayaStation(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЖЕЛЕЗНОДОРОЖНАЯ СТАНЦИЯ // 04","ВЫХОДИМ<br><em>К ПЛАТФОРМЕ.</em>","Это Удельная. За выходом к станции начинаются пригородные платформы; направление проверьте по табло.","metro-scene","СТАНЦИЯ «УДЕЛЬНАЯ»","К ПРИГОРОДНОЙ ЭЛЕКТРИЧКЕ");
  drawPixelScene(ctx,"railstation","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startSuburbanPlatform(code,start,"Удельная"));
}

function startShuvalovoWalk(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ПЕШИЙ ПЕРЕХОД // 04","МЕЖДУ<br><em>КВАРТАЛАМИ И ОЗЕРОМ.</em>","От метро «Озерки» идите через жилые кварталы к озеру, а затем — к железнодорожной станции «Шувалово».","metro-scene","ПЕШКОМ · ОЗЕРКИ → ШУВАЛОВО","ДОЙТИ ДО СТАНЦИИ");
  drawPixelScene(ctx,"shuvalovo","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startShuvalovoStation(code,start));
}

function startShuvalovoStation(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЖЕЛЕЗНОДОРОЖНАЯ СТАНЦИЯ // 05","ПОСЛЕДНИЙ<br><em>ГОРОДСКОЙ ПЕРРОН.</em>","На платформе ищите поезд, уходящий на север. Табло здесь важнее памяти.","metro-scene","СТАНЦИЯ «ШУВАЛОВО»","НАЙТИ ЭЛЕКТРИЧКУ");
  drawPixelScene(ctx,"railstation","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startSuburbanPlatform(code,start,"Шувалово"));
}

function startPargolovoWalk(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ПЕШИЙ ПЕРЕХОД // 04","ЗА<br><em>ПАНЕЛЬНЫМИ ДОМАМИ.</em>","От Парнаса идите через жилые кварталы. За последними домами начинается полоса деревьев и более тихая дорога.","metro-scene","ПЕШКОМ · ПАРНАС","ОСТАВИТЬ ЭТО МЕСТО ПОЗАДИ");
  drawPixelScene(ctx,"parnaswalk","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startPargolovoForest(code,start));
}

function startPargolovoForest(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"КРАЙ ПОСЁЛКА // 05","МЕЖДУ<br><em>ЛЕСОМ И ДОРОГОЙ.</em>","Тропа выводит к остановке. Дальше путь до железнодорожной станции продолжится на автобусе.","metro-scene","ПЕШКОМ · ПАРНАС","НАЙТИ ОСТАНОВКУ У ДОРОГИ");
  drawPixelScene(ctx,"parnasforest","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startBusStopScene(code,start,"pargolovoParnas"));
}

function startPargolovoBusStop(code,start){
  startBusStopScene(code,start,"pargolovoBus");
}

function startPargolovoBus(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"АВТОБУСНЫЙ УЧАСТОК // 05","ЖИЛЫЕ КВАРТАЛЫ<br><em>ОСТАЮТСЯ ПОЗАДИ.</em>","Автобус проходит между домами и дорогами северной окраины. Выйдите у железнодорожной станции.","metro-scene","АВТОБУС · ПАРГОЛОВО","ВЫЙТИ У СТАНЦИИ");
  drawPixelScene(ctx,"bus","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startPargolovoStation(code,start));
}

function startPargolovoStation(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЖЕЛЕЗНОДОРОЖНАЯ СТАНЦИЯ // 06","ПРИГОРОД<br><em>НАЧИНАЕТСЯ ЗДЕСЬ.</em>","Платформа Выборгского направления уже рядом. Уточните остановки: некоторые поезда проходят мимо нужного места.","metro-scene","СТАНЦИЯ «ПАРГОЛОВО»","НАЙТИ ЭЛЕКТРИЧКУ");
  drawPixelScene(ctx,"railstation","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startSuburbanPlatform(code,start,"Парголово"));
}


function startSuburbanPlatform(code,start,fromStation="Финляндский вокзал"){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ВЫБОРГСКОЕ НАПРАВЛЕНИЕ // 05","ЖДЁМ<br><em>ПРИГОРОДНУЮ ЭЛЕКТРИЧКУ.</em>","Табло хранит несколько вариантов одного направления. Сверьте остановки до посадки: не каждая электричка делает одну и ту же запись в расписании.","metro-scene",fromStation+" · ПРИГОРОДНЫЕ ПОЕЗДА","ВОЙТИ В ЭЛЕКТРИЧКУ");
  drawPixelScene(ctx,"railplatform","СЕВЕРНОЕ НАПРАВЛЕНИЕ");
  panel.querySelector("#scene-next").addEventListener("click",()=>startSuburbanTrain(code,start,fromStation));
}


function startSuburbanTrain(code,start,fromStation="Финляндский вокзал"){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"В ПУТИ // 06","ГОРОД<br><em>ОСТАЁТСЯ ПОЗАДИ.</em>","Сначала мелькают окраины, затем дома сменяются лесом. Двери откроются, когда поезд прибудет на нужную станцию.","metro-scene","ЭЛЕКТРИЧКА · ВЫБОРГСКОЕ НАПРАВЛЕНИЕ","ВЫЙТИ НА СЛЕДУЮЩИЙ УЧАСТОК");
  drawPixelScene(ctx,"suburbantrain","СЛЕДУЮЩАЯ ОСТАНОВКА");
  panel.querySelector("#scene-next").addEventListener("click",()=>startKomarovoWalk(code,start));
}


function startKomarovoWalk(code,start){
  const panel=document.querySelector(".journey-panel");
  const busAccess=["bus211","bus211e","bus211Begovaya","bus211eBegovaya","bus680","k680","k305","k400","bus827"].includes(selectedRailAccess);
  const copy=busAccess
    ?"От автобусной остановки в Комарово продолжите путь пешком к выбранному входу на экотропу. Разные маршруты приводят к разным точкам прибытия."
    :"От станции Комарово пройдите по Морской улице к главному входу на экотропу. Здесь заканчивается дорога к месту на открытке.";
  const ctx=sceneShell(panel,"КОМАРОВО // ПОСЛЕДНИЙ ПЕШИЙ УЧАСТОК","ПО МОРСКОЙ<br><em>УЛИЦЕ К БЕРЕГУ.</em>",copy,"metro-scene","КОМАРОВО · ПОСЛЕДНИЙ ПЕШИЙ УЧАСТОК","ПРИЙТИ К МЕСТУ");
  drawPixelScene(ctx,"komarovo","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startKomarovskyFreeWalk(code,start));
}

function startKomarovskyFreeWalk(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"КОМАРОВСКИЙ БЕРЕГ // СВОБОДНАЯ ПРОГУЛКА","МЕЖДУ<br><em>ЛЕСОМ И ВОДОЙ.</em>","Экотропа осталась позади как одна из возможных линий. Здесь можно гулять в своём темпе, возвращаться, останавливаться у воды или идти дальше. Ничего не нужно собирать и никуда обязательно приходить.","metro-scene","КОМАРОВСКИЙ БЕРЕГ · СВОБОДНОЕ ПЕРЕМЕЩЕНИЕ","ЗАКРЫТЬ ЗАПИСЬ О МЕСТЕ");
  drawPixelScene(ctx,"komarovoFreeWalk","");
  panel.querySelector("#scene-next").addEventListener("click",()=>showLocationFinale(code||"052"));
}

function startKomarovskyVilla(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЭКОТРОПА · 2,8 КМ // 08","СТАРЫЙ ПАРК<br><em>И ПРУДЫ.</em>","Тропа входит в старый усадебный парк. Среди деревьев сохранились пруды, дорожки и следы прежнего ландшафта.","metro-scene","СТАРЫЙ ПАРК И ПРУДЫ","ПРОЙТИ ДАЛЬШЕ");
  drawPixelScene(ctx,"villa","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startKomarovskyAntForest(code,start));
}


function startKomarovskyAntForest(code,start){
  awakenForest();
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"СТАРОВОЗРАСТНЫЙ ЛЕС // 09","ЕЛЬНИК<br><em>И МУРАВЕЙНИКИ.</em>","Вы вошли в старый еловый лес. Здесь особенно много гнёзд северного лесного муравья — они образуют целые группы, похожие на маленькие города.","metro-scene","СЕВЕРНЫЙ ЛЕСНОЙ МУРАВЕЙ","ОСТАТЬСЯ СРЕДИ ЕЛЕЙ");
  drawPixelScene(ctx,"antforest","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startKomarovoBoardwalk(code,start));
}

function startKomarovoBoardwalk(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЛЕСНАЯ ЧАСТЬ // 10","ПО ДЕРЕВЯННОМУ<br><em>НАСТИЛУ.</em>","Настил помогает пройти по влажному лесному грунту, не повреждая почву. Следуйте по дорожке между елями.","metro-scene","ДЕРЕВЯННЫЙ НАСТИЛ","ОСТАТЬСЯ НА ТРОПЕ");
  drawPixelScene(ctx,"boardwalk","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startKomarovskyLitorin(code,start));
}

function startKomarovskyLitorin(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ЛАНДШАФТ // 11","ЛИТОРИНОВЫЙ<br><em>УСТУП.</em>","Вы идёте по краю древней морской террасы. Её склон напоминает о береговой линии Литоринового моря, существовавшего здесь тысячи лет назад.","metro-scene","ЛИТОРИНОВЫЙ УСТУП","СПУСТИТЬСЯ К БЕРЕГУ");
  drawPixelScene(ctx,"litorin","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startKomarovskyDunes(code,start));
}

function startKomarovskyDunes(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ПРИМОРСКИЕ ДЮНЫ // 12","ПЕСОК И<br><em>НИЗКИЕ СОСНЫ.</em>","Лес становится реже. На песчаных дюнах растут невысокие сосны, злаки и другие растения, приспособленные к жизни на песке.","metro-scene","ПРИМОРСКИЕ ДЮНЫ","ДОЙТИ ДО БЕРЕГА");
  drawPixelScene(ctx,"dunes","");
  panel.querySelector("#scene-next").addEventListener("click",()=>startKomarovskyShore(code,start));
}

function startKomarovskyShore(code,start){
  const panel=document.querySelector(".journey-panel");
  const ctx=sceneShell(panel,"ФИНСКИЙ ЗАЛИВ // 13","ЛЕС ВСТРЕЧАЕТСЯ<br><em>С ВОДОЙ.</em>","Тропа выходит к песчаному побережью Финского залива. Вы прошли разные ландшафты одной небольшой природной территории.","metro-scene","ПЕСЧАНЫЙ ПЛЯЖ · ФИНСКИЙ ЗАЛИВ","ЗАКРЫТЬ ЗАПИСЬ О МЕСТЕ");
  drawPixelScene(ctx,"shoreline","");
  panel.querySelector("#scene-next").addEventListener("click",()=>revealLocation(code));
}


function startForestScene(code,start){
  awakenForest();
  const coastal=code==="052";
  const copy=coastal
    ?"Сосны расступаются, впереди появляются песок и вода. Архив готов открыть это место."
    :"Дорога заканчивается здесь. Снег задерживается на ветвях. Архив готов открыть это место.";
  const ctx=sceneShell(document.querySelector(".journey-panel"),"ПОЛЕВАЯ ЗАПИСЬ // ПОСЛЕДНИЙ ЭТАП",coastal?"ГДЕ ЛЕС<br><em>ВСТРЕЧАЕТСЯ С ВОДОЙ.</em>":"ВЫ<br><em>ПРИБЫЛИ.</em>",copy,"metro-scene","ЗАПИСЬ О МЕСТЕ · "+code,"ОТКРЫТЬ МЕСТО");
  drawPixelScene(ctx,coastal?"shoreline":"forest","");
  document.querySelector(".journey-panel #scene-next").addEventListener("click",()=>revealLocation(code));
}


function revealLocation(code){
  if (activeSceneCleanup) {
    activeSceneCleanup();
    activeSceneCleanup = null;
  }
  const panel=document.querySelector(".journey-panel");
  const archive={
    "001":{
      name:"ОСИНОВАЯ РОЩА",
      note:"Тихий сосновый лес за северной окраиной города.",
      terrain:"СОСНОВЫЙ ЛЕС · ЗИМНЯЯ ДОРОГА · СНЕГ"
    },
    "893":{
      name:"ШУВАЛОВСКИЙ ПАРК",
      note:"Старинный парк, спрятанный за новыми жилыми кварталами.",
      terrain:"СТАРЫЕ ДЕРЕВЬЯ · ХОЛМЫ · ГОРОДСКАЯ ОКРАИНА"
    },
    "052":{
      name:"КОМАРОВСКИЙ БЕРЕГ",
      note:"Сосновый лес у Финского залива, деревянные настилы, дюны и песчаный берег.",
      terrain:"СОСНЫ · ЭКОТРОПА · БЕРЕГ ЗАЛИВА"
    }
  };
  const record=archive[code]||{name:"НЕИЗВЕСТНОЕ МЕСТО",note:"Для этой записи пока нет полевых заметок.",terrain:"НЕ КЛАССИФИЦИРОВАНО"};
  panel.innerHTML='<p class="eyebrow">АРХИВНАЯ ЗАПИСЬ // '+code+' // RECOVERED</p><h2>ВЫ НАШЛИ<br><em>'+record.name+'.</em></h2><div class="archive-card"><div class="archive-stamp">ПОЛЕВОЙ<br>АРХИВ</div><span class="archive-label">ПОЛЕВЫЕ ЗАМЕТКИ</span><p>'+record.note+'</p><span class="archive-label">ЛАНДШАФТ</span><b>'+record.terrain+'</b><div class="archive-notes">'+(fieldNotes.length?'<span class="archive-label">НАЙДЕНО ПОЛЕВЫХ ЗАМЕТОК · '+fieldNotes.length+'</span>'+fieldNotes.map(note=>'<div class="archive-note-entry"><b>'+note.title+'</b><p>'+note.text+'</p></div>').join(""):'<span class="archive-label">ДОПОЛНИТЕЛЬНЫЕ ЗАМЕТКИ НЕ НАЙДЕНЫ</span>')+'</div><div class="archive-bottom"><span>ЗАПИСЬ О МЕСТЕ № '+code+'</span><span>СТАТУС · ПОСЕЩЕНО</span></div></div><p class="journey-copy">Путешествие завершено. Это место стало частью вашего архива.</p><button class="start-button" id="return-home">ВЕРНУТЬСЯ В АРХИВ ↗</button>';
  panel.querySelector("#return-home").addEventListener("click",()=>location.reload());
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const code=input.value.trim();
  if(!/^\d{3}$/.test(code)){showFeedback("ЗАПИСЬ НЕ ЧИТАЕТСЯ","На открытке должно быть три цифры. Архив ждёт номер.","ФОРМАТ: ТРИ ЦИФРЫ. ДРУГИЕ ЗНАКИ НЕ ПРИНЯТЫ.",true);input.focus();return;}
  if(code==="404"){showFeedback("ЗАПИСЬ АНОМАЛИИ РАСПОЗНАНА","ЛЕС НЕ СОВПАЛ С ОПИСАНИЕМ.","Эта запись уже известна архиву. Место назначения пока засекречено.",true);return;}
  if(!records.has(code)){showFeedback("404 // В КАРТОТЕКЕ ПУСТО","Под этим номером пока ничего не хранится.","Сверьте номер с открыткой. Иногда цифры меняются местами.",true);return;}
  if(!["001","893","052"].includes(code)){showFeedback("ЗАПИСЬ СОВПАЛА // "+code,"Это место уже оставляло здесь свою запись.","ПЕРЕХОД НЕ СОСТАВЛЕН // МЕСТО ЕЩЁ НАНОСЯТ НА КАРТУ.");return;}
  showDepartureChoice(code);
});


// --- Playable traveller layer ------------------------------------------------
// The original scenes remain the backdrop; the frog can now be moved inside
// every scene with the keyboard or the on-screen controls.

let activeSceneCleanup = null;
const baseDrawPixelScene = drawPixelScene;

drawPixelScene = function(ctx,type,label) {
  if(activeSceneCleanup) activeSceneCleanup();
  baseDrawPixelScene(ctx,type,label);

  const canvas=ctx.canvas;
  const frame=canvas.parentElement;
  const busStopBuses=type==="busstop"?JSON.parse(label||"[]"):[];
  const freeRoam=["komarovoFreeWalk","shuvalovskyFreeWalk","osinovayaFreeWalk","courtyard","parnaswalk","parnaswalk2","shuvalovskyGate","osinovayaWetland","osinovayaKames","osinovayaLakes","osinovayaEstate","osinovayaSouth","shuvalovskyOldParnassus","shuvalovskyNewParnassus","shuvalovskyTufa","shuvalovskyPalace","shuvalovskyStarozhilovka","komarovoShoreFree","komarovoDunesFree","komarovoForestFree","komarovoVillaFree","komarovoLittorinaFree"].includes(type);
  const panel=canvas.closest(".journey-panel");
  if(freeRoam){const actions=panel.querySelector(".scene-actions");if(actions)actions.hidden=true;}
  frame.classList.toggle("forest-awake",worldColorUnlocked||freeRoam);
  if(type.startsWith("shuvalovsky")) drawShuvalovskyZone(ctx,type);
  if(type.startsWith("osinovaya")) drawOsinovayaZone(ctx,type);
  if(type==="courtyard"||type==="parnaswalk"||type==="parnaswalk2") drawParnasApproachZone(ctx,type);
  let background=ctx.getImageData(0,0,canvas.width,canvas.height);
  const goals={
    entrance:{x:480,y:405,marker:"ВХОД",hint:"Подойдите к подсвеченному входу в метро."},
    moscowstation:{x:784,y:390,marker:"МЕТРО",hint:"Пересеките площадь и найдите подсвеченный вход в метро."},
    platform:{x:795,y:378,marker:"ПОСАДКА",hint:"Идите по платформе к дверям поезда, сверяясь с табло направления."},
    train:{x:820,y:370,marker:"ДВЕРИ",hint:"Подойдите к дверям вагона."},
    transfer:{x:780,y:365,marker:"ПЕРЕСАДКА",hint:"Следуйте указателям к нужной линии метро."},
    escalator:{x:766,y:125,marker:"ВЫХОД",hint:"Оставайтесь на ступенях эскалатора и двигайтесь по его полотну."},
    busstop:{x:735,y:405,marker:"ОСТАНОВКА",hint:"Подойдите к остановке и следите за номерами подъезжающего транспорта."},
    stairs:{x:790,y:140,marker:"ЛЕСТНИЦА",hint:"Идите по ступеням к нужному уровню."},
    street:{x:750,y:215,marker:"ОСТАНОВКА",hint:"Подойдите к автобусной остановке."},
    bus:{x:842,y:365,marker:"ВЫХОД",hint:"Оставайтесь в автобусе, пока город не сменится лесом. Двери откроются на нужной остановке."},
    courtyard:{x:-1000,y:-1000,marker:"",hint:"Идите вдоль длинного жилого квартала. Дворы и улица продолжаются дальше."},
    parnaswalk:{x:-1000,y:-1000,marker:"",hint:"За панельными домами начинается более открытая улица; продолжайте к зелёной полосе."},
    parnaswalk2:{x:-1000,y:-1000,marker:"",hint:"Город постепенно отступает. Впереди видны деревья и вход в парк."},
    parkedge:{x:480,y:280,marker:"ВХОД",hint:"Идите по тропе к открытым воротам. За ними начинается лес."},
    shuvalovskyArrival:{x:480,y:320,marker:"ВХОД",hint:"Пройдите через открытые ворота в парк."},
    railstation:{x:780,y:410,marker:"ПЛАТФОРМА",hint:"Следуйте указателям к пригородным платформам."},
    railplatform:{x:795,y:370,marker:"ПОСАДКА",hint:"Найдите платформу пригородных поездов северного направления."},
    suburbantrain:{x:842,y:365,marker:"ВЫХОД",hint:"Поезд ещё в пути. Следите за окнами: двери откроются по прибытии."},
    komarovo:{x:770,y:340,marker:"ВХОД",hint:"Идите по Морской улице к главному входу на экотропу."},
    boardwalk:{x:520,y:470,marker:"ТРОПА",hint:"Идите по деревянному настилу между соснами."},
    forest:{x:500,y:468,marker:"ТРОПА",hint:"Идите по светлой тропе между деревьями."},
    shoreline:{x:500,y:270,marker:"БЕРЕГ",hint:"Идите по настилу к песчаному берегу."},
    villa:{x:780,y:420,marker:"ПРУД",hint:"Осмотрите старый парк и подойдите к прудам."},
    antforest:{x:780,y:410,marker:"ЛЕС",hint:"Продолжайте путь по старому ельнику."},
    litorin:{x:780,y:400,marker:"УСТУП",hint:"Найдите спуск к прибрежной части маршрута."},
    dunes:{x:780,y:435,marker:"ДЮНЫ",hint:"Пройдите по песчаной тропе между соснами."},
    shuvalovo:{x:780,y:410,marker:"СТАНЦИЯ",hint:"Пройдите от озера к железнодорожной станции."},
    parnaswalk:{x:780,y:440,marker:"ЛЕС",hint:"Идите между кварталами к зелёной полосе."},
    parnasforest:{x:780,y:430,marker:"ОСТАНОВКА",hint:"Выйдите к дороге и найдите автобусную остановку."},
    pargolovostop:{x:780,y:360,marker:"АВТОБУС",hint:"Подойдите к автобусной остановке."},
    komarovoFreeWalk:{x:-1000,y:-1000,marker:"",hint:"Вы в парке. Можно идти куда угодно, задерживаться у воды или просто смотреть по сторонам."},
    shuvalovskyFreeWalk:{x:-1000,y:-1000,marker:"",hint:"Вы в парке. Лучевые аллеи расходятся от круглого пруда; можно выбрать любое направление."},
    osinovayaFreeWalk:{x:-1000,y:-1000,marker:"",hint:"Вы в Осиновой роще. Северная низина, холмы и отдельные озёра остаются открытыми направлениями прогулки."}
  };
  const goal=type==="komarovoFreeWalk"?goals.komarovoFreeWalk:type==="shuvalovskyFreeWalk"?goals.shuvalovskyFreeWalk:type==="osinovayaFreeWalk"?goals.osinovayaFreeWalk:type==="escalator"&&label==="down"
    ? {x:265,y:372,marker:"НИЗ",hint:"Двигайтесь по полотну эскалатора вниз к платформе."}
    : type==="stairs"&&label==="down"
      ? {x:320,y:430,marker:"ПЛАТФОРМА",hint:"Спускайтесь по ступеням до нижней площадки."}
      : type==="escalator"
        ? {x:749,y:110,marker:"ВЫХОД",hint:"Оставайтесь на ступенях эскалатора и двигайтесь по его полотну."}
        : goals[type]||goals.forest;

  const inspectables = {
    moscowstation:[
      {id:"clock",x:480,y:260,marker:"ЧАСЫ",title:"ЧАСЫ, КОТОРЫЕ ЖДУТ",text:"Минутная стрелка движется, но секундная каждый раз замирает на одном месте. Похоже, на площади никто этого не замечает."}
    ],
    entrance:[
      {id:"poster",x:235,y:255,marker:"АФИША",title:"СЛОИ СТАРЫХ ОБЪЯВЛЕНИЙ",text:"Несколько бумажных объявлений лежат одно поверх другого. Верхний лист аккуратно сняли — остался только светлый прямоугольник."}
    ],
    platform:[
      {id:"diagram",x:145,y:160,marker:"СХЕМА",title:"СХЕМА МАРШРУТА",text:"Поверх напечатанной схемы проведена тонкая линия. Она обрывается раньше, чем заканчивается бумага."}
    ],
    train:[
      {id:"reflection",x:625,y:250,marker:"СТЕКЛО",title:"ОТРАЖЕНИЕ В ОКНЕ",text:"На мгновение в окне отражается пустой вагон. Потом появляется ваш маленький зелёный силуэт — с задержкой в полсекунды."}
    ],
    transfer:[
      {id:"tile",x:310,y:430,marker:"ПЛИТКА",title:"НЕПРАВИЛЬНАЯ ПЛИТКА",text:"Одна плитка теплее остальных. Под ней тонкая полоса продолжается туда, куда указатели не ведут."}
    ],
    escalator:[
      {id:"notice",x:165,y:315,marker:"ОБЪЯВЛЕНИЕ",title:"ОБЪЯВЛЕНИЕ ОБ ЭВАКУАЦИИ",text:"Бумага выцвела на солнце. На схеме нарисована дополнительная площадка, которой, кажется, нет на этой станции."}
    ],
    street:[
      {id:"timetable",x:650,y:170,marker:"БУМАГА",title:"ВЫЦВЕВШЕЕ РАСПИСАНИЕ",text:"Напечатанное время расплылось от сырости. Кто-то нарисовал от руки стрелку, указывающую прочь от города."}
    ],
    bus:[
      {id:"ticket",x:180,y:370,marker:"БИЛЕТ",title:"БИЛЕТ НА ПОЛУ",text:"На билете нет ни слова. В бумагу вдавлена крошечная сосновая иголка, словно закладка."}
    ],
    courtyard:[
      {id:"noticeboard",x:155,y:275,marker:"ОБЪЯВЛЕНИЯ",title:"ДОСКА ОБЪЯВЛЕНИЙ",text:"На доске объявления о ремонте, потерянных ключах и собрании, которое состоится завтра."}
    ],
    parkedge:[
      {id:"fence",x:270,y:285,marker:"ЗНАК",title:"РЖАВЫЙ УКАЗАТЕЛЬ",text:"Краска облупилась. Остались только три слова: «НЕ СХОДИТЕ С ТРОПЫ»."}
    ],
    railstation:[
      {id:"departures",x:480,y:135,marker:"ПОСАДКА",title:"ТАБЛО ОТПРАВЛЕНИЯ",text:"Все строки можно прочитать, кроме одной. В поле назначения медленно мигает курсор."}
    ],
    railplatform:[
      {id:"bench",x:235,y:390,marker:"СКАМЕЙКА",title:"ПУСТАЯ СКАМЕЙКА",text:"На скамейке аккуратно сложен шарф. Он сухой, хотя снег вокруг мокрый."}
    ],
    suburbantrain:[
      {id:"frost",x:270,y:240,marker:"СТЕКЛО",title:"ПРОТЁРТОЕ ОКНО",text:"Кто-то протёр на стекле маленький круг. За ним деревья словно повторяются в одном и том же порядке."}
    ],
    komarovo:[
      {id:"mailbox",x:205,y:345,marker:"ЯЩИК",title:"СТАРЫЙ ПОЧТОВЫЙ ЯЩИК",text:"В ящике лежит только открытка без адреса и марка страны, которой не существует."}
    ],
    boardwalk:[
      {id:"marker",x:330,y:350,marker:"СТОЛБИК",title:"УКАЗАТЕЛЬ ТРОПЫ",text:"Деревянный указатель накренился к воде. Номер стёрт, но стрелка выглядит совсем новой."}
    ],
    shoreline:[
      {id:"float",x:215,y:275,marker:"НАХОДКА",title:"ЧТО-ТО, ОСТАВЛЕННОЕ У ВОДЫ",text:"Между камнями лежит маленький стеклянный поплавок. Внутри только сухой воздух, а от самого стекла едва пахнет сосной."}
    ],
    forest:[
      {id:"prints",x:240,y:360,marker:"СЛЕДЫ",title:"СЛЕДЫ НА СНЕГУ",text:"Следы выходят из леса, один раз обходят кругом и обрываются. Обратной дорожки нет."}
    ],
    villa:[{id:"pond",x:500,y:235,marker:"ПРУД",title:"ОТРАЖЕНИЕ В ПРУДУ",text:"Вода неподвижна, хотя ветер шевелит кроны. В отражении деревья стоят чуть ближе друг к другу, чем на берегу."}],
    antforest:[{id:"anthill",x:355,y:390,marker:"МУРАВЕЙНИК",title:"ГОРОД ПОД ХВОЕЙ",text:"Муравейник сложен из иголок и мелких веточек. Рядом заметны ещё несколько гнёзд — часть большой лесной колонии."}],
    litorin:[{id:"cliff",x:600,y:300,marker:"УСТУП",title:"БЕРЕГ ДРЕВНЕГО МОРЯ",text:"Литориновый уступ — старый берег моря, которое существовало здесь тысячи лет назад. Сейчас по его склону проходит лесная терраса."}],
    dunes:[{id:"grass",x:345,y:405,marker:"РАСТЕНИЯ",title:"ЖИЗНЬ НА ПЕСКЕ",text:"Невысокие травы и кустарники удерживают песок. Между ними растут низкие приморские сосны."}],
    shuvalovo:[{id:"lake",x:430,y:375,marker:"ОЗЕРО",title:"ОЗЁРНЫЙ БЕРЕГ",text:"Городские кварталы остаются позади. За деревьями видна вода, а дорога постепенно выводит к железнодорожной платформе."}],
    parnaswalk:[{id:"yard",x:245,y:260,marker:"ДВОР",title:"МЕЖДУ ДОМАМИ",text:"Одинаковые фасады постепенно редеют. За последним двором начинается полоса деревьев и более тихая дорога."}],
    parnasforest:[{id:"edge",x:330,y:365,marker:"ЛЕС",title:"КРАЙ ЛЕСА",text:"Шум жилого района почти исчез. Впереди снова появляется дорога, по которой можно продолжить путь на автобусе."}],
    pargolovostop:[{id:"route",x:460,y:210,marker:"ТАБЛО",title:"АВТОБУСНОЕ РАСПИСАНИЕ",text:"Номера маршрутов меняются, а на табло видна только часть строки. Перед поездкой проверьте актуальную остановку."}],
    komarovoFreeWalk:[
      {id:"052-01",x:205,y:345,kind:"mailbox",marker:"ПОЧТОВЫЙ ЯЩИК",title:"Почтовый ящик у берега",text:"«Письма для прилива. Отправления принимаются до наступления отлива»."}
    ],
    osinovayaWetland:[
      {id:"001-02",x:460,y:330,kind:"jar",marker:"БАНКА",title:"Банка с осенними листьями",text:"На этикетке: «Листья на случай отсутствия осени. Открывать при необходимости»."}
    ],
    osinovayaKames:[
      {id:"001-03",x:650,y:220,kind:"folder",marker:"ПАПКА",title:"Старая папка с документами",text:"На обложке: «Согласование падения ветки». Внутри — незаполненные бланки, подписанные разными годами."}
    ],
    osinovayaLakes:[
      {id:"001-04",x:420,y:300,kind:"calendar",marker:"КАЛЕНДАРЬ",title:"Календарь на дереве",text:"«Октябрь. Дополнительный». Все остальные страницы пустые."}
    ],
    osinovayaEstate:[
      {id:"001-05",x:480,y:260,kind:"sign",marker:"ТАБЛИЧКА",title:"Табличка на пне",text:"«Дерево временно отсутствует. Просьба обращаться к ближайшему заместителю»."}
    ],
    osinovayaSouth:[
      {id:"001-06",x:520,y:410,kind:"bench",marker:"СКАМЕЙКА",title:"Скамейка с инвентарным номером",text:"«Место для ожидания того, что уже прошло»."}
    ],
    osinovayaFreeWalk:[
      {id:"001-01",x:475,y:285,kind:"mailbox",marker:"ПОЧТОВЫЙ ЯЩИК",title:"Почтовый ящик для деревьев",text:"Письма деревьям доставляются по мере отрастания ветвей"}
    ],
    komarovoVillaFree:[
      {id:"052-02",x:255,y:285,kind:"sign",marker:"ТАБЛИЧКА",title:"Табличка на песке",text:"«Пожалуйста, возвращайте волны после использования»."}
    ],
    komarovoForestFree:[
      {id:"052-03",x:280,y:230,kind:"crate",marker:"ЗАКРЫТЫЙ ЯЩИК",title:"Небольшой закрытый ящик",text:"«Запасное море. Не открывать при наличии основного»."}
    ],
    komarovoLittorinaFree:[
      {id:"052-04",x:540,y:170,kind:"journal",marker:"ПОЛЕВОЙ ЖУРНАЛ",title:"Полевой журнал",text:"«За сегодняшний день береговая линия переместилась на три воспоминания»."}
    ],
    komarovoDunesFree:[
      {id:"052-05",x:300,y:350,kind:"post",marker:"УКАЗАТЕЛЬ",title:"Указатель",text:"«До моря — 200 метров. До вчерашнего моря — расстояние не установлено»."}
    ],
    komarovoShoreFree:[
      {id:"052-06",x:520,y:160,kind:"bench",marker:"СКАМЕЙКА",title:"Скамейка с инвентарной табличкой",text:"«Для временного размещения ожидающих прилива»."}
    ],
    shuvalovskyOldParnassus:[
      {id:"893-02",x:300,y:250,kind:"sign",marker:"ТАБЛИЧКА",title:"Табличка на газоне",text:"«Газон временно находится в другом месте. Благодарим за понимание»."}
    ],
    shuvalovskyNewParnassus:[
      {id:"893-03",x:650,y:200,kind:"plinth",marker:"КАМЕННАЯ ТУМБА",title:"Каменная тумба с табличкой",text:"«Памятник отсутствию памятника. Объект охраняется»."}
    ],
    shuvalovskyTufa:[
      {id:"893-04",x:480,y:260,kind:"map",marker:"СХЕМА ПАРКА",title:"Схема парка",text:"«Вы находитесь здесь». Отметка «здесь» расположена за пределами схемы."}
    ],
    shuvalovskyPalace:[
      {id:"893-05",x:480,y:260,kind:"frame",marker:"СПИСОК",title:"Список в рамке",text:"«Список правильных углов. Страница 1 из 0»."}
    ],
    shuvalovskyStarozhilovka:[
      {id:"893-06",x:480,y:360,kind:"sign",marker:"ТАБЛИЧКА У ВОДЫ",title:"Табличка у воды",text:"«Вода расположена ниже воды. Просьба соблюдать установленный порядок»."}
    ],
    shuvalovskyFreeWalk:[
      {id:"893-01",x:475,y:285,kind:"board",marker:"ИНФОРМАЦИОННЫЙ СТЕНД",title:"Информационный стенд",text:"«Уважаемые посетители! Пожалуйста, не кормите вторники»."}
    ]
  };
  let sceneObjects=inspectables[type]||[];
  const discoveredHere=new Set();
  let activeObject=null;
  // Bestiary entities for free-roam forest/park/shore scenes
  const sceneEntities=(window.LIMINAL_BESTIARY&&freeRoam)?window.LIMINAL_BESTIARY.getEntitiesForScene(type):[];
  const seenEntities=new Set();
  let activeEntity=null;

  const descendingAccess=(type==="escalator"||type==="stairs")&&label==="down";
  const stairsPath=type==="stairs"&&label==="down"?{a:{x:700,y:135},b:{x:320,y:430}}:null;
  const actor={
    x:type==="escalator"?(descendingAccess?749:265):type==="stairs"?(descendingAccess?700:250):125,
    y:type==="escalator"?(descendingAccess?110:372):type==="stairs"?(descendingAccess?135:450):type==="courtyard"?300:405,
    facing:"right"
  };

  const escalatorPath=type==="escalator"?{a:{x:265,y:372},b:{x:749,y:110}}:null;
  const nextButton=panel.querySelector("#scene-next");
  const originalButtonText=nextButton.textContent.trim();
  const pressed=new Set();
  let raf=0,last=0,walking=0,ambience=0,nearGoal=false,doorProgress=0,busDoorProgress=0,railDoorProgress=0;

  const controls=document.createElement("div");
  controls.className="touch-controls";
  controls.setAttribute("aria-label","Перемещение по пространству");
  controls.innerHTML='<button type="button" data-dir="up" aria-label="Вверх">↑</button><button type="button" data-dir="left" aria-label="Влево">←</button><button type="button" data-dir="down" aria-label="Вниз">↓</button><button type="button" data-dir="right" aria-label="Вправо">→</button>';
  frame.append(controls);

  const hint=document.createElement("p");
  hint.className="control-hint";
  hint.textContent="ПЕРЕМЕЩЕНИЕ: WASD / СТРЕЛКИ · ОСМОТР: E · ЗАКРЫТЬ ЗАПИСЬ: ESC";
  frame.append(hint);

  const message=document.createElement("p");
  message.className="game-message";
  message.setAttribute("aria-live","polite");
  message.textContent=goal.hint;
  frame.append(message);

  const inspectButton=document.createElement("button");
  inspectButton.type="button";
  inspectButton.className="inspect-button";
  inspectButton.textContent="ПОДОЙДИТЕ К ОБЪЕКТУ";
  inspectButton.disabled=true;
  frame.insertBefore(inspectButton,controls);

  const notePanel=document.createElement("div");
  notePanel.className="field-note";
  notePanel.hidden=true;
  notePanel.setAttribute("aria-live","polite");
  notePanel.innerHTML='<span class="field-note-label">'+(freeRoam?"НАБЛЮДЕНИЕ // ПО ЖЕЛАНИЮ":"ПОЛЕВАЯ ЗАМЕТКА // НАЙДЕНА")+'</span><strong></strong><p></p><button type="button" class="field-note-close">ЗАКРЫТЬ</button>';
  frame.append(notePanel);
  const noteTitle=notePanel.querySelector("strong");
  const noteText=notePanel.querySelector("p");
  notePanel.querySelector(".field-note-close").addEventListener("click",()=>notePanel.hidden=true);

  // No collection counter: the walk is intentionally unscored and non-collectible.

  const clampActor=()=>{
    actor.x=Math.max(16,Math.min(canvas.width-48,actor.x));
    actor.y=Math.max(78,Math.min(canvas.height-48,actor.y));
    const constrainedPath=escalatorPath||stairsPath;
    if(constrainedPath){
      const {a,b}=constrainedPath;
      const dx=b.x-a.x,dy=b.y-a.y,len2=dx*dx+dy*dy,len=Math.sqrt(len2);
      const t=Math.max(0,Math.min(1,((actor.x-a.x)*dx+(actor.y-a.y)*dy)/len2));
      const px=a.x+t*dx,py=a.y+t*dy;
      const nx=-dy/len,ny=dx/len;
      const corridor=stairsPath?22:7;
      const offset=Math.max(-corridor,Math.min(corridor,(actor.x-px)*nx+(actor.y-py)*ny));
      actor.x=px+nx*offset;
      actor.y=py+ny*offset;
    }
  };
  const freeZoneLinks={
    courtyard:{right:"parnaswalk"},
    parnaswalk:{left:"courtyard",right:"parnaswalk2"},
    parnaswalk2:{left:"parnaswalk",right:"shuvalovskyGate"},
    shuvalovskyGate:{left:"parnaswalk2",up:"shuvalovskyFreeWalk"},
    shuvalovskyFreeWalk:{left:"shuvalovskyOldParnassus",right:"shuvalovskyNewParnassus",up:"shuvalovskyTufa",down:"shuvalovskyGate"},
    shuvalovskyOldParnassus:{right:"shuvalovskyFreeWalk",down:"shuvalovskyStarozhilovka"},
    shuvalovskyNewParnassus:{left:"shuvalovskyFreeWalk"},
    shuvalovskyTufa:{down:"shuvalovskyFreeWalk",right:"shuvalovskyPalace"},
    shuvalovskyPalace:{left:"shuvalovskyTufa",right:"shuvalovskyStarozhilovka"},
    shuvalovskyStarozhilovka:{up:"shuvalovskyOldParnassus",left:"shuvalovskyPalace"},
    osinovayaFreeWalk:{up:"osinovayaWetland",right:"osinovayaKames",down:"osinovayaLakes",left:"osinovayaEstate"},
    osinovayaWetland:{down:"osinovayaFreeWalk"},
    osinovayaKames:{left:"osinovayaFreeWalk"},
    osinovayaLakes:{up:"osinovayaFreeWalk",right:"osinovayaSouth"},
    osinovayaEstate:{right:"osinovayaFreeWalk"},
    osinovayaSouth:{left:"osinovayaLakes"},
    komarovoFreeWalk:{left:"komarovoVillaFree",right:"komarovoForestFree",up:"komarovoDunesFree",down:"komarovoLittorinaFree"},
    komarovoVillaFree:{right:"komarovoFreeWalk"},
    komarovoForestFree:{left:"komarovoFreeWalk",right:"komarovoLittorinaFree"},
    komarovoLittorinaFree:{up:"komarovoFreeWalk",right:"komarovoDunesFree",left:"komarovoForestFree",down:"komarovoShoreFree"},
    komarovoDunesFree:{down:"komarovoFreeWalk",left:"komarovoLittorinaFree"},
    komarovoShoreFree:{up:"komarovoLittorinaFree"}
  };
  const enterFreeZone=(next,from)=>{
    type=next;
    drawPixelScene(ctx,type,"");
    if(type.startsWith("shuvalovsky")) drawShuvalovskyZone(ctx,type);
    if(type.startsWith("osinovaya")) drawOsinovayaZone(ctx,type);
    if(type==="courtyard"||type==="parnaswalk"||type==="parnaswalk2") drawParnasApproachZone(ctx,type);
    background=ctx.getImageData(0,0,canvas.width,canvas.height);
    sceneObjects=inspectables[type]||[];
    discoveredHere.clear();
    activeObject=null;
    pressed.clear();
    notePanel.hidden=true;
    actor.x=from==="left"?canvas.width-90:from==="right"?55:480;
    actor.y=from==="up"?canvas.height-90:from==="down"?100:360;
    clampActor();
    message.textContent=type.startsWith("shuvalovsky")?"Парк сменил свой участок. Аллеи расходятся дальше, но ни одна из них не требует продолжения.":type.startsWith("osinovaya")?"Роща сменила очертания. Можно задержаться, вернуться или позволить тропе продолжиться.":"Берег оказался по другую сторону прежнего вида. Можно остаться у воды или вернуться.";
  };
  const moveStep=dir=>{
    const amount=52;
    if(dir==="left"){actor.x-=amount;actor.facing="left";}
    if(dir==="right"){actor.x+=amount;actor.facing="right";}
    if(dir==="up"){actor.y-=amount;actor.facing="up";}
    if(dir==="down"){actor.y+=amount;actor.facing="down";}
    if(freeRoam&&freeZoneLinks[type]&&freeZoneLinks[type][dir]){
      const crossed=(dir==="left"&&actor.x<24)||(dir==="right"&&actor.x>canvas.width-60)||(dir==="up"&&actor.y<86)||(dir==="down"&&actor.y>canvas.height-60);
      if(crossed){enterFreeZone(freeZoneLinks[type][dir],dir);return;}
    }
    clampActor();
  };

  const onKeyDown=event=>{
    const target=event.target;
    if(target&&(["INPUT","TEXTAREA","SELECT"].includes(target.tagName)||target.isContentEditable)) return;
    const key=event.key.toLowerCase();
    const map={arrowup:"up",w:"up",arrowdown:"down",s:"down",arrowleft:"left",a:"left",arrowright:"right",d:"right"};
    if(map[key]){event.preventDefault();pressed.add(map[key]);}
    if(key==="escape"&&!notePanel.hidden){
      event.preventDefault();
      notePanel.hidden=true;
      return;
    }
    if(key==="e"&&!event.repeat){
      event.preventDefault();
      if(!notePanel.hidden){notePanel.hidden=true;return;}
      if(type==="busstop"){
        const current=JSON.parse(canvas.dataset.busStopCurrent||"null");
        if(!nearGoal){message.textContent="ПОДОЙДИТЕ К ОСТАНОВКЕ И ДОЖДИТЕСЬ АВТОБУСА.";return;}
        if(canvas.dataset.busStopReady!=="1"){message.textContent="АВТОБУС ЕЩЁ НЕ ОСТАНОВИЛСЯ. ДОЖДИТЕСЬ СЛЕДУЮЩЕГО МОМЕНТА.";return;}
        if(!current||!current.valid){
          message.textContent=current?"ЭТОТ РЕЙС НЕ ПОДХОДИТ. ДОЖДИТЕСЬ СЛЕДУЮЩЕГО.":"ПУТЬ НЕ СОВПАЛ С ЗАПИСЬЮ.";
          const status=frame.querySelector(".bus-stop-status");if(status)status.textContent="НЕ СОВПАЛО НАПРАВЛЕНИЕ · № "+(current?.number||"?")+" · СЛЕДУЮЩИЙ РЕЙС БУДЕТ ДРУГИМ.";
          return;
        }
        if(!nextButton.disabled)nextButton.click();
        return;
      }
      if(activeEntity){inspectEntity(activeEntity);}
      else if(activeObject){inspectObject(activeObject);}
      else if(!nextButton.disabled){nextButton.click();}
    }
  };
  const onKeyUp=event=>{
    const key=event.key.toLowerCase();
    const map={arrowup:"up",w:"up",arrowdown:"down",s:"down",arrowleft:"left",a:"left",arrowright:"right",d:"right"};
    if(map[key]) pressed.delete(map[key]);
  };
  const onBlur=()=>pressed.clear();
  window.addEventListener("keydown",onKeyDown);
  window.addEventListener("keyup",onKeyUp);
  window.addEventListener("blur",onBlur);

  controls.querySelectorAll("button").forEach(button=>{
    const dir=button.dataset.dir;
    button.addEventListener("pointerdown",event=>{
      event.preventDefault();
      if(button.setPointerCapture&&event.pointerId!==undefined){try{button.setPointerCapture(event.pointerId);}catch(_){}}
      pressed.add(dir);
      moveStep(dir);
    });
    const stop=event=>{event.preventDefault();if(dir)pressed.delete(dir);};
    button.addEventListener("pointerup",stop);
    button.addEventListener("pointercancel",stop);
    button.addEventListener("lostpointercapture",stop);
  });

  function inspectEntity(ent){
    if(!ent) return;
    seenEntities.add(ent.id);
    noteTitle.textContent=ent.def.title;
    noteText.textContent=ent.def.note;
    notePanel.hidden=false;
    message.textContent="НАБЛЮДЕНИЕ // "+ent.def.title;
    message.classList.add("is-active");
    inspectButton.textContent="НАБЛЮДАТЬ";
  }
  function inspectObject(object){
    if(!object) return;
    if(!freeRoam&&!discoveredHere.has(object.id)){
      discoveredHere.add(object.id);
      fieldNotes.push({title:object.title,text:object.text,scene:type});
      traceCounter.textContent="ЗАПИСИ ЭТОГО МЕСТА // "+discoveredHere.size+" ОСТАЛОСЬ В АРХИВЕ";
    }
    noteTitle.textContent=object.title;
    noteText.textContent=object.text;
    notePanel.hidden=false;
    message.textContent="ОБЪЕКТ ОСТАВИЛ ЗАПИСЬ // "+object.title;
    message.classList.add("is-active");
    inspectButton.textContent="ПРОЧИТАТЬ ОСТАВЛЕННОЕ";
  }
  inspectButton.addEventListener("click",()=>{
    if(activeEntity) inspectEntity(activeEntity);
    else inspectObject(activeObject);
  });

  // Objects can be inspected directly by clicking their visible pixel-art sprite.
  // This avoids making the player guess that a disabled proximity button is the only interaction.
  canvas.addEventListener("click",event=>{
    const bounds=canvas.getBoundingClientRect();
    const x=(event.clientX-bounds.left)*(canvas.width/bounds.width);
    const y=(event.clientY-bounds.top)*(canvas.height/bounds.height);
    let closest=null,closestDistance=Infinity;
    sceneObjects.forEach(object=>{
      if(discoveredHere.has(object.id)) return;
      const distance=Math.hypot(x-object.x,y-object.y);
      if(distance<52&&distance<closestDistance){closest=object;closestDistance=distance;}
    });
    if(closest) inspectObject(closest);
  });

  function drawGoal() {
    sceneObjects.forEach((object,index)=>{
      if(discoveredHere.has(object.id)) return;
      const pulse=.5+Math.sin(ambience*.08+index)*.5;
      ctx.save();ctx.translate(Math.round(object.x),Math.round(object.y));
      // Interactive objects get a quiet ground shadow; glitches belong to anomalies, not every UI target.
      ctx.fillStyle="rgba(12,20,15,"+(.18+pulse*.08)+")";ctx.fillRect(-18,15,36,5);
      ctx.fillStyle="rgba(226,232,218,.32)";ctx.fillRect(-17,-18,34,2);
      const kind=object.kind||"sign";
      if(kind==="mailbox"){ctx.fillStyle="#26392d";ctx.fillRect(-13,-12,26,22);ctx.fillStyle="#a5b99c";ctx.fillRect(-10,-9,20,4);ctx.fillStyle="#b7f34b";ctx.fillRect(-3,-17,6,5);ctx.fillRect(7,-3,3,3);}
      else if(kind==="jar"){ctx.fillStyle="#9db49a";ctx.fillRect(-9,-14,18,23);ctx.fillStyle="#d4d8b3";ctx.fillRect(-8,-18,16,5);ctx.fillStyle="#b7f34b";ctx.fillRect(-5,-7,10,7);}
      else if(kind==="folder"||kind==="journal"){ctx.fillStyle="#a58d63";ctx.fillRect(-14,-14,28,25);ctx.fillStyle="#e0d4ad";ctx.fillRect(-10,-9,20,15);ctx.fillStyle="#53664b";ctx.fillRect(-7,-6,14,2);ctx.fillRect(-7,-1,11,2);ctx.fillRect(-7,4,14,2);}
      else if(["calendar","frame","map","board"].includes(kind)){ctx.fillStyle=kind==="board"?"#9b8b68":"#b9b69a";ctx.fillRect(-16,-17,32,27);ctx.fillStyle="#354b3a";ctx.fillRect(-12,-13,24,19);ctx.fillStyle="#d5d9b8";ctx.fillRect(-8,-9,16,2);ctx.fillRect(-8,-4,12,2);ctx.fillRect(-8,1,16,2);if(kind==="calendar"){ctx.fillStyle="#b7f34b";ctx.fillRect(-4,5,8,3);}}
      else if(kind==="bench"){ctx.fillStyle="#9a7650";ctx.fillRect(-17,-5,34,6);ctx.fillRect(-14,2,4,9);ctx.fillRect(10,2,4,9);ctx.fillStyle="#c6a477";ctx.fillRect(-17,-10,34,4);}
      else if(kind==="plinth"){ctx.fillStyle="#9ca99a";ctx.fillRect(-13,-8,26,17);ctx.fillRect(-17,-12,34,5);ctx.fillStyle="#d7ddc9";ctx.fillRect(-7,-20,14,7);}
      else if(kind==="crate"){ctx.fillStyle="#9a7951";ctx.fillRect(-14,-12,28,22);ctx.strokeStyle="#d2bb8a";ctx.strokeRect(-14,-12,28,22);ctx.fillRect(-2,-12,4,22);ctx.fillRect(-14,-2,28,4);}
      else if(kind==="post"){ctx.fillStyle="#9b805b";ctx.fillRect(-3,-18,6,31);ctx.fillRect(-15,-17,30,9);ctx.fillStyle="#d5d0ae";ctx.fillRect(-11,-14,22,3);}
      else{ctx.fillStyle="#9b805b";ctx.fillRect(-15,-12,30,20);ctx.fillStyle="#e0d6b8";ctx.fillRect(-11,-8,22,10);}
      ctx.fillStyle="rgba(183,243,75,.8)";ctx.fillRect(-1,12,2,5);ctx.restore();
    });
    // Bestiary creatures
    if(window.LIMINAL_BESTIARY&&sceneEntities.length){
      sceneEntities.forEach(ent=>{
        window.LIMINAL_BESTIARY.drawEntity(ctx,ent,ambience);
      });
    }
    if(freeRoam) return;
    if(type==="bus"&&busDoorProgress<1) return;
    if(type==="suburbantrain"&&railDoorProgress<1) return;
    const pulse=.5+Math.sin(ambience*.07)*.5;
    ctx.fillStyle="rgba(183,243,75,"+(.10+pulse*.13)+")";
    ctx.fillRect(goal.x-42,goal.y-46,84,38);
    ctx.fillStyle="#b7f34b";
    ctx.fillRect(goal.x-38,goal.y-42,76,30);
    ctx.fillStyle="#17231d";
    ctx.font="bold 11px monospace";
    ctx.textAlign="center";
    ctx.fillText(goal.marker,goal.x,goal.y-22);
    ctx.textAlign="left";
    ctx.fillStyle="#d8edaa";
    ctx.fillRect(goal.x-3,goal.y-12,6,25);
  }

  function drawFrog() {
    ctx.putImageData(background,0,0);
    ambience++;
    if(type==="street"||type==="forest"||type==="busstop"||type==="courtyard"||type==="parnaswalk"||type==="parnaswalk2"||type.startsWith("shuvalovsky")){
      const season=journeyClock.season||"winter";
      if(season==="winter"){
        ctx.fillStyle="rgba(239,246,250,.78)";
        for(let i=0;i<24;i++){
          const x=(i*137+ambience*.18)%canvas.width;
          const y=(i*83+ambience*(.45+(i%4)*.12))%canvas.height;
          ctx.fillRect(x,y,i%5===0?3:2,i%5===0?3:2);
        }
      } else if(season==="autumn"){
        for(let i=0;i<13;i++){
          const x=(i*173+ambience*.22)%canvas.width;
          const y=(i*67+ambience*(.25+(i%3)*.1))%canvas.height;
          ctx.fillStyle=i%2?"rgba(191,139,82,.68)":"rgba(208,170,105,.72)";
          ctx.fillRect(x,y,4,2);ctx.fillRect(x+1,y+2,2,2);
        }
      } else if(season==="summer"){
        ctx.fillStyle="rgba(242,211,142,.12)";
        for(let i=0;i<8;i++){
          const x=(i*131+ambience*.35)%canvas.width;
          const y=320+(i%3)*24;
          ctx.fillRect(x,y,34,2);
        }
      } else {
        ctx.fillStyle="rgba(221,238,218,.35)";
        for(let i=0;i<12;i++){
          const x=(i*149+ambience*.2)%canvas.width;
          const y=(i*73+ambience*.22)%canvas.height;
          ctx.fillRect(x,y,2,2);
        }
      }
    }
    if(type==="platform"){
      const arrival=Math.min(1,ambience/165);
      const trainX=980-Math.round(arrival*930);
      ctx.fillStyle="#6f8376";
      ctx.fillRect(trainX,175,960-trainX,184);
      ctx.fillStyle="#253a30";
      ctx.fillRect(trainX,175,960-trainX,13);
      ctx.fillStyle="#b7f34b";
      ctx.fillRect(trainX,188,960-trainX,6);
      for(let x=trainX+18;x<930;x+=112){
        ctx.fillStyle="#b4c4b5";
        ctx.fillRect(x,212,86,116);
        ctx.fillStyle="#314d3d";
        ctx.fillRect(x+7,219,72,102);
      }
      if(arrival>=1){
        ctx.fillStyle="#111b15";
        ctx.fillRect(744,207,104,151);
        ctx.fillStyle="#8ea294";
        ctx.fillRect(751,214,44,136);
        ctx.fillRect(797,214,44,136);
        ctx.fillStyle="#263a2e";
        ctx.fillRect(795,214,4,136);
        ctx.fillStyle="#b7f34b";
        ctx.fillRect(791,275,8,4);
      }
    }
    if(type==="train"&&doorProgress>0){
      const slide=Math.round(doorProgress*30);
      ctx.fillStyle="#111c17";
      ctx.fillRect(740,116,140,240);
      ctx.fillStyle="#b5c5b7";
      ctx.fillRect(754,128,112,205);
      ctx.fillStyle="#314d3d";
      ctx.fillRect(764,140,92,181);
      ctx.fillStyle="#18251d";
      ctx.fillRect(764-slide,140,46,181);
      ctx.fillRect(810+slide,140,46,181);
      ctx.fillStyle="#101a14";
      ctx.fillRect(810-slide,140,slide*2,181);
      ctx.fillStyle="#b7f34b";
      ctx.fillRect(786-slide,156,3,10);
      ctx.fillRect(834+slide-3,156,3,10);
    }
    if(type==="train"||type==="bus"||type==="suburbantrain"){
      ctx.fillStyle="rgba(183,243,75,.22)";
      for(let i=0;i<12;i++){
        const x=(i*113+ambience*(type==="train"?5:3))%(canvas.width+100)-50;
        ctx.fillRect(x,280+(i%4)*22,46+(i%3)*16,2);
      }
    }

    // Moving scenery outside the bus windows: blocks, low houses, then pine forest.
    if(type==="busstop"){
      const buses=busStopBuses,cycle=360,phase=ambience%cycle;
      const index=buses.length?Math.floor(ambience/cycle)%buses.length:0;
      const bus=buses[index]||{kind:"АВТОБУС",number:"?",destination:"ЛИНИЯ СЛЕДОВАНИЯ"};
      const ready=phase>=110&&phase<250;
      const busX=phase<110?960-(phase/110)*370:phase<250?590:590+((phase-250)/110)*370;
      canvas.dataset.busStopIndex=String(index);canvas.dataset.busStopReady=ready?"1":"0";canvas.dataset.busStopCurrent=JSON.stringify(bus);
      ctx.fillStyle="#101a14";ctx.fillRect(busX+6,289,258,104);
      if(bus.kind==="ТРАМВАЙ"){
        ctx.fillStyle="#111a14";ctx.fillRect(busX-12,392,282,4);ctx.fillRect(busX-12,400,282,4);
        ctx.fillStyle="#d8d1b2";ctx.fillRect(busX,282,258,104);
        ctx.fillStyle="#8d7652";ctx.fillRect(busX+5,285,248,8);
        ctx.fillStyle="#657e6c";ctx.fillRect(busX+25,271,4,15);ctx.fillRect(busX+205,271,4,15);
        ctx.fillStyle="#657e6c";ctx.fillRect(busX+113,259,5,14);ctx.fillRect(busX+95,258,42,3);
      } else {ctx.fillStyle="#b9c9b8";ctx.fillRect(busX,282,258,104);}
      ctx.fillStyle=bus.kind==="ТРАМВАЙ"?"#a88a5b":"#dce6d8";ctx.fillRect(busX+8,289,242,14);
      ctx.fillStyle="#263b30";ctx.fillRect(busX+15,309,172,46);
      for(let i=0;i<4;i++){ctx.fillStyle="#a9c2b1";ctx.fillRect(busX+21+i*40,315,31,31);}
      ctx.fillStyle="#17231d";ctx.fillRect(busX+195,309,48,69);
      ctx.fillStyle=bus.valid?"#b7f34b":"#b98d87";ctx.fillRect(busX+201,315,36,22);
      ctx.fillStyle="#17231d";ctx.font="bold 10px monospace";ctx.textAlign="center";ctx.fillText(bus.valid?"THIS WAY":"NO WAY",busX+219,330);
      ctx.fillStyle="#18231d";ctx.font="bold 9px monospace";ctx.fillText("БЕЗ НОМЕРА",busX+129,302);ctx.textAlign="left";
      ctx.fillStyle="#111a14";ctx.fillRect(busX+29,377,42,18);ctx.fillRect(busX+190,377,42,18);
      ctx.fillStyle="#8a9b8e";ctx.fillRect(busX+34,380,32,12);ctx.fillRect(busX+195,380,32,12);
      if(ready){ctx.fillStyle="#b7f34b";ctx.fillRect(busX+195,350,48,4);ctx.fillStyle="#f1f3e8";ctx.font="bold 10px monospace";ctx.fillText("ОСТАНОВКА",busX+130,270);}
    }

    if(type==="bus"){
      const phase=Math.min(3,Math.floor(ambience/90));
      ctx.save();
      ctx.beginPath();ctx.rect(76,68,808,235);ctx.clip();
      ctx.fillStyle=phase===0?"#9fb5aa":phase===1?"#b2c2b1":"#a8bbae";
      ctx.fillRect(76,68,808,235);
      ctx.fillStyle="#d4dfd1";ctx.fillRect(76,70,808,20);
      ctx.fillStyle=phase===0?"#71877b":"#829786";
      ctx.fillRect(76,228,808,75);
      for(let i=0;i<9;i++){
        const raw=(i*151-ambience*.72)%1000;
        const x=76+((raw+1000)%1000)-80;
        const bw=62+(i%3)*23;
        if(phase<2){
          const bh=(phase===0?94:60)+(i%3)*13;
          ctx.fillStyle=phase===0?"#657a6e":"#7b907f";
          ctx.fillRect(x,228-bh,bw,bh);
          ctx.fillStyle="#c2d0c2";
          for(let row=0;row<3;row++)for(let col=0;col<3;col++){
            ctx.fillRect(x+8+col*18,240-bh+row*23,8,11);
          }
          ctx.fillStyle="#40584a";ctx.fillRect(x-4,225-bh,bw+8,5);
        } else {
          const base=260;
          ctx.fillStyle="#765f49";ctx.fillRect(x+bw*.42,base-22,8,25);
          ctx.fillStyle=i%2?"#31533e":"#3f6848";
          ctx.beginPath();ctx.moveTo(x+bw*.46,base-106-(i%3)*10);ctx.lineTo(x,base-18);ctx.lineTo(x+bw,base-18);ctx.closePath();ctx.fill();
          ctx.fillStyle="#557c59";
          ctx.beginPath();ctx.moveTo(x+bw*.46,base-75-(i%3)*7);ctx.lineTo(x+8,base-8);ctx.lineTo(x+bw-8,base-8);ctx.closePath();ctx.fill();
        }
      }
      // Roadside poles create a second, faster parallax layer.
      for(let i=0;i<7;i++){
        const x=76+((i*177-ambience*2.1+1200)%900);
        ctx.fillStyle="#e1e8dc";ctx.fillRect(x,100,5,170);
        ctx.fillStyle="#4a6254";ctx.fillRect(x-14,115,34,5);
      }
      ctx.restore();

      // The bus exit door stays shut while the landscape is moving.
      const slide=Math.round(busDoorProgress*38);
      ctx.fillStyle="#111c17";ctx.fillRect(788,94,104,250);
      ctx.fillStyle="#9fb4a6";ctx.fillRect(795,101,90,236);
      ctx.fillStyle="#283e32";
      ctx.fillRect(802-slide,108,41,222);
      ctx.fillRect(843+slide,108,41,222);
      ctx.fillStyle="#b7f34b";
      ctx.fillRect(837-slide,177,4,16);
      ctx.fillRect(846+slide,177,4,16);
      if(busDoorProgress>=1){
        ctx.fillStyle="#c4d2c3";
        ctx.fillRect(839,110,7,215);
      }
    }

    // The commuter train has a longer view through six separate windows.
    if(type==="suburbantrain"){
      const phase=Math.min(3,Math.floor(ambience/90));
      const windows=[51,201,351,501,651,801];
      windows.forEach((left,index)=>{
        ctx.save();
        ctx.beginPath();ctx.rect(left,137,96,185);ctx.clip();
        ctx.fillStyle=phase===0?"#b8c8c0":phase===1?"#c5d1c4":"#aebfb2";
        ctx.fillRect(left,137,96,185);
        ctx.fillStyle="#dbe4d9";ctx.fillRect(left,137,96,13);
        ctx.fillStyle=phase===2?"#415f49":"#708879";
        ctx.fillRect(left,252,96,70);
        for(let i=0;i<4;i++){
          const x=left+((i*44-ambience*(phase===0?1.1:2.4)+480)%150)-25;
          if(phase===0){
            ctx.fillStyle="#72877b";ctx.fillRect(x,205-(i%2)*18,25,48+(i%2)*18);
            ctx.fillStyle="#d0dacc";ctx.fillRect(x+5,213-(i%2)*18,6,9);
            ctx.fillRect(x+14,213-(i%2)*18,6,9);
          } else if(phase===1){
            ctx.fillStyle="#6a4f3c";ctx.fillRect(x+10,235,5,27);
            ctx.fillStyle="#526d52";ctx.fillRect(x,204,27,34);
            ctx.fillStyle="#d8dfd1";ctx.fillRect(x+5,215,7,8);
            ctx.fillRect(x+16,215,7,8);
          } else {
            ctx.fillStyle="#715940";ctx.fillRect(x+10,252,5,28);
            ctx.fillStyle=i%2?"#294b38":"#3f6648";
            ctx.beginPath();ctx.moveTo(x+12,164-(i%2)*9);ctx.lineTo(x-7,255);ctx.lineTo(x+31,255);ctx.closePath();ctx.fill();
            ctx.fillStyle="#557b58";
            ctx.beginPath();ctx.moveTo(x+12,190);ctx.lineTo(x-2,250);ctx.lineTo(x+26,250);ctx.closePath();ctx.fill();
          }
        }
        ctx.fillStyle="rgba(231,239,229,.18)";
        ctx.fillRect(left+7,139,8,181);
        ctx.restore();
      });
      const slide=Math.round(railDoorProgress*38);
      ctx.fillStyle="#111c17";ctx.fillRect(788,112,102,238);
      ctx.fillStyle="#9fb4a6";ctx.fillRect(795,119,88,224);
      ctx.fillStyle="#283e32";
      ctx.fillRect(802-slide,126,40,210);
      ctx.fillRect(843+slide,126,40,210);
      ctx.fillStyle="#b7f34b";
      ctx.fillRect(837-slide,186,4,16);
      ctx.fillRect(846+slide,186,4,16);
      if(railDoorProgress>=1){
        ctx.fillStyle="#c4d2c3";ctx.fillRect(839,128,7,205);
      }
    }
    if(type==="escalator"){
      ctx.fillStyle="rgba(183,243,75,.42)";
      const offset=(ambience*2)%34;
      for(let i=0;i<18;i++){
        const x=260+i*27+offset;
        const y=420-i*16;
        ctx.fillRect(x,y,5,4);
      }
    }
    // Quiet environmental motion in the three free-walk regions.
    // These are ambience layers only: they never affect movement or interaction.
    const waterZones={
      osinovayaWetland:[[0,180,960,250]],
      osinovayaLakes:[[60,145,200,90],[320,245,190,110],[620,130,210,100],[710,365,160,90]],
      shuvalovskyFreeWalk:[[398,205,165,125]],
      shuvalovskyStarozhilovka:[[0,320,960,110]],
      komarovoFreeWalk:[[735,0,225,325]],
      komarovoLittorinaFree:[[0,345,960,195]],
      komarovoDunesFree:[[570,250,390,290]],
      komarovoShoreFree:[[0,280,960,260]]
    };
    const pools=waterZones[type]||[];
    pools.forEach((area,areaIndex)=>{
      const [x,y,w,h]=area;
      for(let i=0;i<5;i++){
        const phase=ambience*.035+i*1.71+areaIndex*.83;
        const rx=x+((i*79+ambience*.42)%Math.max(1,w-42));
        const ry=y+h*.25+Math.sin(phase)*h*.22+(i%2)*h*.18;
        const width=12+((i*7)%19);
        ctx.fillStyle=i%2?"rgba(218,231,214,.19)":"rgba(232,226,199,.16)";
        ctx.fillRect(Math.round(rx),Math.round(ry),width,2);
        if(i%2===0)ctx.fillRect(Math.round(rx+5),Math.round(ry+3),Math.max(5,width-12),1);
      }
    });
    const woodedZones=["osinovayaFreeWalk","osinovayaWetland","osinovayaKames","osinovayaEstate","shuvalovskyFreeWalk","shuvalovskyOldParnassus","shuvalovskyNewParnassus","shuvalovskyTufa","shuvalovskyPalace","komarovoFreeWalk","komarovoForestFree"];
    if(woodedZones.includes(type)){
      for(let i=0;i<9;i++){
        const drift=(ambience*.24+i*107)%(canvas.width+24)-12;
        const y=95+(i*53)%330+Math.sin(ambience*.025+i)*5;
        ctx.fillStyle=i%3===0?"rgba(191,169,126,.48)":"rgba(173,190,139,.38)";
        ctx.fillRect(Math.round(drift),Math.round(y),3,2);
        if(i%3===0)ctx.fillRect(Math.round(drift+1),Math.round(y+2),1,2);
      }
    }
    drawGoal();
    applyTimeOfDayTint(ctx);

    const happy=worldColorUnlocked;
    const coldWait=type==="busstop"&&(journeyClock.season||"winter")==="winter";
    const shiver=coldWait?Math.round(Math.sin(ambience*.42)*2):0;
    const bob=(pressed.size&&Math.sin(walking)>.2?2:0)+shiver;
    const frogY=actor.y-(happy?2:0)+(happy?0:2)+shiver;
    ctx.fillStyle="rgba(8,18,12,.42)";
    ctx.fillRect(actor.x+2,actor.y+31,34,7);
    // Layered 16-bit frog sprite with a small travel pack and clustered highlights.
    ctx.fillStyle="#314c34";ctx.fillRect(actor.x-1,frogY+7+bob,37,23);
    ctx.fillStyle="#527b3d";ctx.fillRect(actor.x+1,frogY+5+bob,33,22);
    ctx.fillStyle="#79a94b";ctx.fillRect(actor.x+4,frogY+3+bob,26,17);
    ctx.fillStyle="#a5ce69";ctx.fillRect(actor.x+5,frogY+4+bob,8,5);ctx.fillRect(actor.x+22,frogY+4+bob,7,5);
    // Backpack and shoulder strap.
    ctx.fillStyle="#493e32";ctx.fillRect(actor.x+24,frogY+14+bob,11,13);
    ctx.fillStyle="#8d7250";ctx.fillRect(actor.x+26,frogY+16+bob,7,8);
    ctx.fillStyle="#c2a16a";ctx.fillRect(actor.x+27,frogY+17+bob,4,2);
    ctx.fillStyle="#315237";ctx.fillRect(actor.x+3,frogY+17+bob,7,8);
    // Raised eye domes with directional pupils.
    ctx.fillStyle="#527b3d";ctx.fillRect(actor.x+3,frogY-5+bob,12,13);ctx.fillRect(actor.x+21,frogY-5+bob,12,13);
    ctx.fillStyle="#c5e58a";ctx.fillRect(actor.x+5,frogY-3+bob,8,8);ctx.fillRect(actor.x+23,frogY-3+bob,8,8);
    ctx.fillStyle="#111a13";
    const pupilX=actor.facing==="left"?6:actor.facing==="right"?10:8;
    const pupilX2=actor.facing==="left"?24:actor.facing==="right"?28:26;
    const pupilY=actor.facing==="up"?-1:actor.facing==="down"?3:1;
    ctx.fillRect(actor.x+pupilX,frogY+pupilY+bob,4,5);ctx.fillRect(actor.x+pupilX2,frogY+pupilY+bob,4,5);
    // Belly, smile and pixel feet.
    ctx.fillStyle=happy?"#d2e69b":"#b9c3ae";ctx.fillRect(actor.x+10,frogY+15+bob,14,7);
    ctx.fillStyle=happy?"#25402b":"#343a37";ctx.fillRect(actor.x+13,frogY+19+bob,3,2);ctx.fillRect(actor.x+16,frogY+20+bob,7,2);ctx.fillRect(actor.x+23,frogY+19+bob,3,2);
    ctx.fillStyle="#91c34a";ctx.fillRect(actor.x-2,frogY+23+bob,10,7);ctx.fillRect(actor.x+28,frogY+23+bob,10,7);
    ctx.fillStyle="#c2e17b";ctx.fillRect(actor.x,frogY+24+bob,5,2);ctx.fillRect(actor.x+31,frogY+24+bob,5,2);
    if(happy){ctx.fillStyle="rgba(211,244,153,.82)";ctx.fillRect(actor.x+3,frogY+17+bob,4,3);ctx.fillRect(actor.x+29,frogY+17+bob,4,3);}
    if(coldWait){
      ctx.fillStyle="#b8cbd0";ctx.fillRect(actor.x+8,frogY+13+bob,22,4);ctx.fillRect(actor.x+24,frogY+16+bob,5,8);
      ctx.fillStyle="#e4edf0";ctx.fillRect(actor.x+3,frogY-7+bob,3,3);ctx.fillRect(actor.x+28,frogY-8+bob,3,3);
      if(Math.sin(ambience*.19)>0.72){ctx.fillStyle="#e4edf0";ctx.fillRect(actor.x+38,frogY+4+bob,3,3);}
    }

  }

  function tick(time){
    const dt=Math.min((time-(last||time))/16.67,2);
    last=time;
    const frameMs=dt*16.67;
    const transportScale=type==="suburbantrain"?480:type==="bus"?180:type==="train"?90:1;
    const transportInMotion=(type==="bus"||type==="suburbantrain"||type==="train")&&ambience<270;
    if(transportScale>1&&transportInMotion) journeyClock.offsetMs += frameMs*(transportScale-1);
    updateJourneyClock();
    const horizontal=(pressed.has("right")?1:0)-(pressed.has("left")?1:0);
    const vertical=(pressed.has("down")?1:0)-(pressed.has("up")?1:0);
    const diagonal=horizontal!==0&&vertical!==0?Math.SQRT1_2:1;
    const speed=3.0*dt*diagonal;
    actor.x+=horizontal*speed;
    actor.y+=vertical*speed;
    if(horizontal) actor.facing=horizontal<0?"left":"right";
    else if(vertical) actor.facing=vertical<0?"up":"down";
    if(freeRoam&&freeZoneLinks[type]){
      const direction=actor.x<24&&freeZoneLinks[type].left?"left"
        :actor.x>canvas.width-60&&freeZoneLinks[type].right?"right"
        :actor.y<86&&freeZoneLinks[type].up?"up"
        :actor.y>canvas.height-60&&freeZoneLinks[type].down?"down":null;
      if(direction) enterFreeZone(freeZoneLinks[type][direction],direction);
    }
    clampActor();
    const reached=freeRoam?false:Math.hypot(actor.x+17-goal.x,actor.y+15-goal.y)<74;
    if(reached!==nearGoal) nearGoal=reached;
    let closest=null,closestDistance=Infinity;
    sceneObjects.forEach(object=>{
      if(discoveredHere.has(object.id)) return;
      const distance=Math.hypot(actor.x+17-object.x,actor.y+15-object.y);
      if(distance<64&&distance<closestDistance){closest=object;closestDistance=distance;}
    });
    activeObject=closest;
    // Entity proximity (creatures)
    let closestEnt=null,closestEntDist=Infinity;
    sceneEntities.forEach(ent=>{
      const distance=Math.hypot(actor.x+17-ent.x,actor.y+15-ent.y);
      if(distance<70&&distance<closestEntDist){closestEnt=ent;closestEntDist=distance;}
    });
    activeEntity=closestEnt;
    inspectButton.disabled=!activeObject&&!activeEntity;
    if(activeEntity){
      inspectButton.textContent="НАБЛЮДАТЬ: "+activeEntity.def.title;
      message.textContent="РЯДОМ КТО-ТО ЕСТЬ // E — НАБЛЮДАТЬ.";
    } else if(activeObject){
      inspectButton.textContent="ОСМОТРЕТЬ: "+activeObject.marker;
      message.textContent="РЯДОМ ЧТО-ТО ОСТАЛОСЬ // E — ОСМОТРЕТЬ ИЛИ КОСНУТЬСЯ КНОПКИ.";
    } else {
      inspectButton.textContent="ОСМОТРЕТЬ РЯДОМ";
    }
    const trainReady=type!=="platform"||ambience>=165;
    if(type==="train"&&nearGoal) doorProgress=Math.min(1,doorProgress+.06);
    else if(!nearGoal) doorProgress=0;

    const busPhase=Math.min(3,Math.floor(ambience/90));
    const railPhase=Math.min(3,Math.floor(ambience/90));
    if(type==="bus"&&busPhase>=3) busDoorProgress=Math.min(1,busDoorProgress+.08);
    if(type==="suburbantrain"&&railPhase>=3) railDoorProgress=Math.min(1,railDoorProgress+.08);

    const metroDoorsReady=type!=="train"||doorProgress>=1;
    const busReady=type!=="bus"||(busPhase>=3&&busDoorProgress>=1);
    const railReady=type!=="suburbantrain"||(railPhase>=3&&railDoorProgress>=1);
    const busStopCurrent=type==="busstop"?JSON.parse(canvas.dataset.busStopCurrent||"null"):null;
    const busStopReady=type!=="busstop"||canvas.dataset.busStopReady==="1";
    const busStopValid=type!=="busstop"||!!(busStopCurrent&&busStopCurrent.valid);
    const canProceed=freeRoam||(nearGoal&&trainReady&&metroDoorsReady&&busReady&&railReady&&busStopReady&&busStopValid);
    nextButton.disabled=!canProceed;
    nextButton.textContent=canProceed?originalButtonText:type==="busstop"?(busStopReady&&busStopCurrent&&!busStopCurrent.valid?"NO WAY // ЭТОТ АВТОБУС УЕДЕТ В ДРУГОЕ МЕСТО":"АВТОБУС ЕЩЁ НЕ ПОДОШЁЛ"):"МЕЖА ЕЩЁ НЕ ДОСТИГНУТА // СДЕЛАЙТЕ ЕЩЁ НЕСКОЛЬКО ШАГОВ.";
    if(type==="busstop"){
      const status=frame.querySelector(".bus-stop-status");
      if(status&&busStopCurrent)status.textContent=busStopReady
        ?(busStopCurrent.valid?"ЭТОТ АВТОБУС ЗНАЕТ ДОРОГУ // E — ВОЙТИ":"NO WAY // ЭТОТ АВТОБУС УЕДЕТ В ДРУГОЕ МЕСТО")
        :"ИЗДАЛЕКА ПОДХОДИТ СЛЕДУЮЩИЙ АВТОБУС // ПОКА НЕЯСНО, КУДА ОН ИДЁТ.";
    }
    if(activeObject){
      message.textContent="РЯДОМ ЕСТЬ ЗАПИСЬ // E — ПРОЧИТАТЬ, ESC — ЗАКРЫТЬ.";
    } else if(!nearGoal){
      message.textContent=goal.hint;
    } else if(type==="platform"&&!trainReady){
      message.textContent="ПОЕЗД ПРИБЫВАЕТ // ОСТАВАЙТЕСЬ НА ПЛАТФОРМЕ.";
    } else if(type==="train"&&!metroDoorsReady){
      message.textContent="ПОЕЗД ОСТАНОВИЛСЯ // ДВЕРИ ОТКРЫВАЮТСЯ.";
    } else if(type==="busstop"&&!nearGoal){
      message.textContent=goal.hint;
    } else if(type==="busstop"&&!busStopReady){
      message.textContent="ТРАНСПОРТ ПОДЪЕЗЖАЕТ // СМОТРИТЕ НА НОМЕР И КОНЕЧНУЮ.";
    } else if(type==="busstop"&&busStopCurrent&&!busStopCurrent.valid){
      message.textContent=busStopCurrent.reason;
    } else if(type==="busstop"&&busStopCurrent){
      message.textContent="ЭТОТ РЕЙС СОВПАЛ С ЗАПИСЬЮ // E — ВОЙТИ.";
    } else if(type==="bus"&&busPhase<3){
      message.textContent=busPhase===0?"АВТОБУС В ПУТИ // ЖИЛЫЕ КВАРТАЛЫ.":busPhase===1?"АВТОБУС В ПУТИ // ОКРАИНА ГОРОДА.":"АВТОБУС В ПУТИ // ЗА ДОРОГОЙ НАЧИНАЕТСЯ ЛЕС.";
    } else if(type==="bus"&&!busReady){
      message.textContent="ОСТАНОВКА // ДВЕРИ ОТКРЫВАЮТСЯ.";
    } else if(type==="suburbantrain"&&railPhase<3){
      message.textContent=railPhase===0?"ЭЛЕКТРИЧКА В ПУТИ // ГОРОД ОСТАЁТСЯ ПОЗАДИ.":railPhase===1?"ЭЛЕКТРИЧКА В ПУТИ // ДОМА И ПОЛЯ.":"ЭЛЕКТРИЧКА В ПУТИ // ПОЯС СОСНОВОГО ЛЕСА.";
    } else if(type==="suburbantrain"&&!railReady){
      message.textContent="ПОЕЗД ПРИБЫЛ // ДВЕРИ ОТКРЫВАЮТСЯ.";
    } else if(freeRoam){
      message.textContent="ЗАПИСЬ ОТКРЫТА // МОЖНО ОСТАТЬСЯ, ВЕРНУТЬСЯ ИЛИ ИДТИ ДАЛЬШЕ.";
    } else {
      message.textContent="ПЕРЕХОД ОТКРЫТ // E ИЛИ КНОПКА НИЖЕ.";
    }
    message.classList.toggle("is-active",canProceed&&!freeRoam);
    if(pressed.size) walking+=.24*dt;
    drawFrog();
    raf=requestAnimationFrame(tick);
  }
  drawFrog();
  raf=requestAnimationFrame(tick);

  activeSceneCleanup=()=>{
    cancelAnimationFrame(raf);
    window.removeEventListener("keydown",onKeyDown);
    window.removeEventListener("keyup",onKeyUp);
    window.removeEventListener("blur",onBlur);
    controls.remove();
    inspectButton.remove();
    notePanel.remove();
    // Collection counter is intentionally absent in free-walk mode.
  };
};


// Enter is a convenient keyboard shortcut for the active primary action.
document.addEventListener("keydown",event=>{
  if(event.key!=="Enter"||event.repeat) return;
  const target=event.target;
  if(target&&["INPUT","TEXTAREA","SELECT","BUTTON"].includes(target.tagName)) return;
  const panel=document.querySelector(".journey-panel");
  if(!panel) return;
  if(panel.querySelector(".field-note:not([hidden])")) return;
  const action=panel.querySelector("#scene-next:not(:disabled), #begin-game, #confirm-station, #return-home");
  if(action){event.preventDefault();action.click();}
});
