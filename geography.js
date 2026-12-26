/*
 * LIMINAL SWAMP — geographic source model
 * This file stores verified landscape facts separately from scene art.
 * Coordinates are intentionally omitted until georeferencing against source maps.
 * Do not turn the schematic connections below into precise walking paths without map verification.
 */
window.LIMINAL_SWAMP_GEOGRAPHY = {
  "001": {
    id:"001", name:"Осиновая роща",
    mapStatus:"research-model",
    boundary:{type:"heritage-park-and-adjacent-woodland", precision:"partial", note:"The protected heritage park boundary and the wider named woodland are not interchangeable."},
    entrances:[
      {id:"main-park",label:"Вход со стороны Рощинского переулка",arrivalKeys:["parnas","prosveshcheniya"],confidence:"candidate"},
      {id:"north-edge",label:"Северная окраина лесного массива",arrivalKeys:["ozerki"],confidence:"candidate"}
    ],
    terrain:[
      {id:"big-lake",label:"Большое (Осинорощинское) озеро",kind:"lake",confidence:"verified"},
      {id:"glukhoe",label:"Глухое озеро",kind:"lake",confidence:"verified"},
      {id:"small-lake",label:"Малое озеро",kind:"lake",confidence:"verified"},
      {id:"middle-lake",label:"Среднее (Дворцовое) озеро",kind:"lake",confidence:"verified"},
      {id:"estate-park",label:"Исторический усадебный парк",kind:"historic-park",confidence:"verified"},
      {id:"woodland",label:"Лесные участки Осинорощинского лесничества",kind:"mixed-woodland",confidence:"verified"},
      {id:"relief",label:"Холмистые и пониженные участки",kind:"relief",confidence:"needs-georeferencing"}
    ],
    pathNetwork:{
      status:"incomplete-georeferencing",
      nodes:["main-park","big-lake","glukhoe","small-lake","middle-lake","woodland"],
      edges:[],
      note:"Lake and park identities are verified; exact shoreline geometry, paths and connections must be traced from the topographic/heritage plan before gameplay links are enabled."
    },
    sourceIds:["heritage-plan-2022","yandex-park-entry"],
    sourceNotes:[
      "The heritage record identifies a park with four named lakes: Big (Osinoroshchinskoye), Glukhoye, Maloye and Sredneye (Dvortsovoye).",
      "A separate map is needed to trace each shoreline and path; no synthetic path geometry is asserted here."
    ]
  },
  "893": {
    id:"893", name:"Шуваловский парк",
    mapStatus:"research-model",
    boundary:{type:"federal-cultural-heritage-boundary",precision:"documented",note:"Use the approved heritage boundary as the playable park perimeter; do not extend it to all surrounding Parголово."},
    entrances:[
      {id:"prosveshcheniya-edge",label:"Вход со стороны проспекта Просвещения",arrivalKeys:["prosveshcheniya"],confidence:"candidate"},
      {id:"parnas-edge",label:"Вход со стороны Парнаса",arrivalKeys:["parnas"],confidence:"candidate"},
      {id:"ozerki-edge",label:"Вход со стороны Озерков / Шуваловского направления",arrivalKeys:["ozerki"],confidence:"candidate"}
    ],
    terrain:[
      {id:"star",label:"Район «Звезды» — узел лучевых аллей",kind:"historic-path-junction",confidence:"verified"},
      {id:"old-parnassus",label:"Старый Парнас",kind:"hill",confidence:"verified"},
      {id:"new-parnassus",label:"Новый Парнас",kind:"hill",confidence:"verified"},
      {id:"small-parnassus",label:"Малый Парнас",kind:"hill",confidence:"verified"},
      {id:"tufa-arch",label:"Туфовая арка",kind:"historic-structure",confidence:"verified"},
      {id:"pond-system",label:"Система исторических прудов (12)",kind:"pond-system",confidence:"verified"},
      {id:"figured-ponds",label:"Фигурные пруды",kind:"pond-group",confidence:"verified"},
      {id:"palace-area",label:"Дворцовый / Придворцовый район",kind:"historic-park",confidence:"verified"},
      {id:"starozhilovka",label:"Река Старожиловка и прилегающие берега",kind:"river",confidence:"verified"}
    ],
    pathNetwork:{
      status:"topology-partially-documented",
      nodes:["star","old-parnassus","new-parnassus","small-parnassus","tufa-arch","pond-system","figured-ponds","palace-area","starozhilovka"],
      edges:[
        {from:"star",to:"old-parnassus",kind:"historic-radial-avenue",confidence:"verified"},
        {from:"star",to:"new-parnassus",kind:"historic-radial-avenue",confidence:"verified"},
        {from:"star",to:"tufa-arch",kind:"historic-central-avenue",confidence:"verified"},
        {from:"old-parnassus",to:"new-parnassus",kind:"connecting-avenue",confidence:"verified"},
        {from:"star",to:"small-parnassus",kind:"park-path",confidence:"verified-location-not-trace"}
      ],
      note:"The approved heritage description documents the star-shaped radial avenues and the named hills. The exact polyline geometry and remaining pond paths still require tracing from the 1:7000 boundary/heritage plan."
    },
    sourceIds:["kgioop-heritage-order-472rp","kgioop-boundary-2024"],
    sourceNotes:[
      "The park plan has a radial star junction; three northern avenues lead toward Old and New Parnassus and the Tufa Arch.",
      "Old and New Parnassus face each other and are connected by a straight avenue.",
      "The protected heritage description lists twelve ponds and hydraulic structures."
    ]
  },
  "052": {
    id:"052", name:"Комаровский берег",
    mapStatus:"official-ecotrail-reference",
    boundary:{type:"natural-monument-oopt",precision:"official-boundary-available",note:"Use the official OOPT polygon and its multiple marked entrances. The playable trail is not the whole protected-area polygon."},
    entrances:[
      {id:"morskaya-main",label:"Главный вход с улицы Морской",arrivalKeys:["finlandsky","bus211","bus211e","bus211Begovaya","bus211eBegovaya","k305","k400","k680","bus680","bus827"],confidence:"official"},
      {id:"rail-komarovo",label:"Подход от станции Комарово",arrivalKeys:["rail"],confidence:"official"},
      {id:"other-marked-entrance",label:"Другие входы, обозначенные на официальной схеме",arrivalKeys:["lanskaya","udelnaya","ozerki","shuvalovo","pargolovoBus","pargolovoParnas"],confidence:"official-map-needs-digitizing"}
    ],
    terrain:[
      {id:"villa-renault",label:"Парк бывшей виллы Рено",kind:"historic-park",confidence:"verified"},
      {id:"villa-ponds",label:"Система прудов парка виллы Рено",kind:"pond-system",confidence:"verified"},
      {id:"old-spruce",label:"Старовозрастный еловый лес",kind:"old-growth-spruce",confidence:"verified"},
      {id:"mixed-small-leaved",label:"Мелколиственный лес",kind:"mixed-small-leaved-forest",confidence:"verified"},
      {id:"pine-forest",label:"Сосновый лес",kind:"pine-forest",confidence:"verified"},
      {id:"littorina-terrace",label:"Литориновая терраса и уступ",kind:"geological-relief",confidence:"verified"},
      {id:"dunes",label:"Песчаные дюны",kind:"dunes",confidence:"verified"},
      {id:"beach",label:"Песчаный пляж и берег Финского залива",kind:"shoreline",confidence:"verified"},
      {id:"wetland-plants",label:"Влажные понижения и гигрофитные растения",kind:"wet-ground",confidence:"verified"}
    ],
    pathNetwork:{
      status:"official-trail-topology-to-digitize",
      trailLengthKm:2.8,
      nodes:["morskaya-main","villa-renault","villa-ponds","old-spruce","mixed-small-leaved","pine-forest","littorina-terrace","dunes","beach"],
      edges:[],
      note:"The official OOPT source confirms a 2.8 km trail, a main entrance on Morskaya Street, additional entrances shown on its map, and the named landscape sequence. Do not assume the order of every internal segment or exact side loops until the official map is digitized."
    },
    sourceIds:["oopt-komarovskiy-ecotrail","oopt-komarovskiy-booklet"],
    sourceNotes:[
      "Official OOPT description: 2.8 km trail; main entrance on Morskaya Street; additional entrances are marked on the official map.",
      "The trail crosses old spruce forest, the former Villa Renault park and ponds, the Littorina terrace, dunes and sandy beach.",
      "The trail crosses Primorskoye Highway; this crossing must be represented as a real crossing, not as a walk-through connection."
    ]
  }
};
