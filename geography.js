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
    vegetationZones:[
      {id:"north-natural-complex",label:"Северная природная часть",dominant:"естественные лесные, болотные и луговые сообщества",confidence:"source-described"},
      {id:"central-historic-park",label:"Центральный исторический парк",dominant:"старые посадки широколиственных и хвойных пород, смешанные древостои",confidence:"source-described"},
      {id:"south-introduced-woods",label:"Южные участки парка",dominant:"преимущественно широколиственные интродуцированные лесные сообщества",confidence:"source-described"}
    ],
    gameMapConcept:{
      status:"art-direction-ready-not-a-navigation-map",
      purpose:"Художественная карта Осиновой рощи, сохраняющая контраст природной котловины, камового центра и исторического парка.",
      composition:"Не изображать всю территорию как однородный сосновый лес. Собрать пространство из трёх крупных ландшафтных поясов и цепочки озёр; центральный усадебный парк должен читаться как культурный слой внутри более крупного природного массива.",
      zones:[
        {id:"north-wet-basin",label:"Северная Охтинская котловина",visual:"плоские влажные низины, заболоченные просветы, луговые окна и тёмные участки леса",anchors:["north-okhta-basin","north-natural-complex"]},
        {id:"central-kame-park",label:"Центральные камовые холмы и усадебный парк",visual:"неровные холмы, замкнутые понижения, старые смешанные посадки и следы регулярного парка",anchors:["central-kame-hills","estate-park","central-historic-park"]},
        {id:"lake-chain",label:"Озёрная система",visual:"несколько водоёмов в понижениях, каждый с собственным просветом и береговой линией; не сводить их к одному озеру",anchors:["big-lake","glukhoe","small-lake","middle-lake"]},
        {id:"south-sandy-woods",label:"Южная песчаная равнина",visual:"более ровный светлый рельеф, широколиственные и смешанные лесные участки, более открытые переходы",anchors:["south-sandy-plain","south-introduced-woods"]}
      ],
      layoutRules:[
        "Сохранить последовательность крупных форм: северная низина — центральные холмы — южная песчаная равнина.",
        "Показать озёра как отдельные водные ориентиры в понижениях, не переставлять их произвольно относительно ландшафтных поясов.",
        "Исторический парк должен быть заметен как отдельный культурный слой, но не занимать всю природную территорию.",
        "Можно сокращать расстояния и объединять близкие участки; не нужно воспроизводить все дороги и дренажные каналы.",
        "Не изображать северную котловину как холмистую, а центральные камы — как ровную равнину."
      ],
      visualPriority:["contrast-wet-north-and-hilly-center","separate-lake-basins","old-park-within-woodland","sandy-southern-plain"],
      sourceBasis:"Картографическая и геоботаническая модель в этом файле; точная топология троп пока не подтверждена."
    },
    terrainModel:{
      mappedAreaHa:163,
      sourceMapScaleOriginal:"1:5000",
      publishedMapScale:"1:7400",
      relief:[
        {id:"north-okhta-basin",label:"Северная часть — Охтинская котловина",elevationM:[38,40],surface:"flat-wetland-plain",confidence:"source-described"},
        {id:"central-kame-hills",label:"Центральная часть — камовый рельеф",hilltopsM:[50,55],depressionsM:[40,45],surface:"irregular-hills-and-closed-depressions",confidence:"source-described"},
        {id:"south-sandy-plain",label:"Южная часть — слабоволнистая песчаная равнина",elevationM:[53,55],surface:"gently-undulating-sandy-plain",confidence:"source-described"}
      ],
      hydrology:["four-named-lakes-in-depressions","drainage-channels","wet-depressions","boggy-hollows"],
      mapLayers:["vegetation-polygons","park-roads","drainage-channels","water-bodies","proposed-oopt-boundary","administrative-boundary"]
    },
    pathNetwork:{
      status:"mapped-path-layer-awaiting-georeferencing",
      nodes:["main-park","big-lake","glukhoe","small-lake","middle-lake","woodland","north-okhta-basin","central-kame-hills","south-sandy-plain"],
      edges:[],
      note:"The BIN RAS vegetation map includes park roads and drainage channels, but the article text does not provide their exact graph topology. Trace those line geometries from the map before connecting game zones."
    },
    documentedRoadContext:{
      status:"map-interpreted-no-coordinate-tracing-yet",
      roads:[
        {id:"pesochnoe-highway",label:"Песочное шоссе",relation:"западная и северо-западная сторона исторической территории",confidence:"heritage-plan-described"},
        {id:"yasenyevyy-lane",label:"Ясеневый переулок",relation:"западная сторона",confidence:"heritage-plan-described"},
        {id:"birch-alley",label:"Берёзовая аллея",relation:"западная сторона",confidence:"heritage-plan-described"},
        {id:"vokzalnoe-highway",label:"Вокзальное шоссе",relation:"западная и юго-западная сторона",confidence:"heritage-plan-described"},
        {id:"vyazemskaya-road",label:"Вяземская дорога",relation:"юго-западная сторона",confidence:"heritage-plan-described"},
        {id:"prospektskoe-highway",label:"Проспектское шоссе",relation:"восточная сторона",confidence:"heritage-plan-described"},
        {id:"yukovskoe-highway",label:"Юкковское шоссе",relation:"юго-восточная сторона",confidence:"heritage-plan-described"},
        {id:"bukhvostovskaya-street",label:"Бухвостовская улица",relation:"юго-восточная сторона",confidence:"heritage-plan-described"},
        {id:"krepostnoy-passage",label:"Крепостной проезд",relation:"южная часть картографической схемы",confidence:"heritage-plan-described"},
        {id:"school-lane",label:"Школьный переулок",relation:"южная часть исторического парка",confidence:"heritage-plan-described"},
        {id:"lesnoy-lane",label:"Лесной переулок",relation:"западная часть исторического парка",confidence:"heritage-plan-described"},
        {id:"mezhозernaya-street",label:"Межозёрная улица",relation:"рядом с исторической усадебной территорией",confidence:"heritage-plan-described"}
      ],
      note:"Road positions are transcribed from the heritage-plan description. They are contextual anchors only; no road centerlines or walking edges are asserted until traced from the map."
    },
    mapEvidence:{
      vegetationMap:{authors:["Е. А. Волкова","В. Н. Храмцов"],year:2022,fieldSurveyYear:2021,printedScale:"1:7400",originalScale:"1:5000",topographicBaseScale:"1:2000",methods:["GPS field descriptions","high-resolution satellite imagery","recent orthophotos","field verification"],mappedAreaHa:163,includes:"historic landscape park and northern adjacent natural territory"},
      heritagePlan:{scale:"1:6000",features:["historic ensemble boundary","park boundary","four named lakes","contours","roads","paths","buildings","surrounding urban fabric"]},
      officialBoundaryCoordinates:{
        source:"KGIOP order 431-rp dated 2023-06-07, Appendix 1; coordinate register for the regional cultural-heritage site boundary",
        coordinateSystem:"СК-1964",
        units:"metres",
        determinationMethod:"geodetic method",
        statedMeanSquareErrorM:0.10,
        coordinateFields:["X","Y"],
        availability:"official coordinate register published in Appendix 1; search-indexed copy exposes points 1-50 and 102-118, while points 51-101 are not present in the retrieved excerpt",
        retrievedPointRanges:[{from:1,to:50},{from:102,to:118}],
        missingPointRange:{from:51,to:101,status:"not retrieved; do not interpolate or synthesize"},
        completeness:"partial; no polygon may be constructed from the extracted excerpt",
        sourceContext:"The judicial review record identifies the 2022 historical-cultural study by ООО «Росскарта» (27.10.2022, reg. 01-43-28378/22-0-0) as the basis for the boundary project. The 2023 order superseded the 2004 boundary plan.",

        georeferencingStatus:"official projected coordinates identified; transformation to WGS84 is not yet established",
        use:"Use these points for the heritage-ensemble boundary only. Do not substitute this polygon for the 163 ha vegetation-study extent or the 159.6 ha ecological-survey area.",
        restriction:"Do not infer the CRS transformation from the coordinate magnitudes or the vegetation-map grid labels. Identify the exact SK-1964 realization/parameters and validate against independent control points before conversion."
      },
      boundaryWarning:"The 163 ha vegetation-survey area is not the legal or heritage boundary of the historic park. Keep research extent, heritage ensemble boundary and park polygon as separate layers.",
      cartographicContent:{
        mappedFeatures:[
          {id:"park-roads",label:"Парковые дороги",geometry:"line",mapSymbol:"brown-line",confidence:"visible-on-source-map"},
          {id:"drainage-channels",label:"Дренажные каналы",geometry:"line",mapSymbol:"blue-line",confidence:"visible-on-source-map"},
          {id:"water-bodies",label:"Акватории",geometry:"polygon",mapSymbol:"light-blue-fill",confidence:"visible-on-source-map"},
          {id:"vegetation-communities",label:"Контуры растительных сообществ",geometry:"polygon",confidence:"visible-on-source-map"},
          {id:"proposed-oopt-boundary",label:"Граница предлагаемой ООПТ",geometry:"line",mapSymbol:"red-line",confidence:"visible-on-source-map"},
          {id:"spb-leningrad-boundary",label:"Граница Санкт-Петербурга и Ленинградской области",geometry:"line",mapSymbol:"pink-dashed-line",confidence:"visible-on-source-map"}
        ],
        namedMapLabels:["оз. Большое","оз. Глухое","оз. Среднее","оз. Малое","Приморское шоссе","Выборгское шоссе","пос. Парголово"],
        coordinateGridLabels:["114000","115000"],
        scaleBarMeters:250,
        offScaleSymbols:{count:10,meaning:["отдельные парковые группы","отдельные деревья","местонахождения редких видов сосудистых растений"],confidence:"article-described"},
        fieldSurvey:{year:2021,geobotanicalDescriptionsApprox:250,locationBinding:"GPS navigator",boundaryDelineation:["high-resolution satellite imagery","recent orthophotos","field verification"]},
        mapScale:{fieldOriginal:"1:5000",published:"1:7400",topographicBase:"1:2000"},

        mapProduction:{software:"MapInfo",coordinateReference:"local coordinate system; exact CRS definition not specified in article",baseLayers:["Yandex satellite imagery","topographic map raster"],topographicBaseScale:"1:2000"},
        georeferencingConstraint:"Do not interpret the printed grid labels as WGS84 coordinates. Obtain the original MapInfo dataset or identify its local coordinate-system definition and control points before coordinate transformation."
      },
      areaAccounting:{
        vegetationMapStudyAreaHa:163,
        comprehensiveEcologicalSurveyAreaHa:159.6,
        sources:[
          {valueHa:163,source:"Volkova & Khramtsov, 2022 vegetation-map article",scope:"mapped vegetation-study area; includes the landscape park and northern adjacent territory"},
          {valueHa:159.6,source:"Saint Petersburg 2022 city passport",scope:"area of the comprehensive ecological survey of the Park Osinovaya Roshcha site"}
        ],
        discrepancyHa:3.4,
        interpretation:"The sources give two figures for differently worded scopes and do not explain the 3.4 ha difference. Do not silently replace one with the other or treat either as the confirmed legal park boundary."
      },
      archivalSource:{
        title:"Материалы комплексного экологического обследования участка территории «Парк Осиновая роща»",
        year:2022,
        repository:"Архив ГКУ «Дирекция особо охраняемых природных территорий Санкт-Петербурга»",
        extent:"203 страницы, 15 таблиц, 137 рисунков",
        relationship:"The published vegetation map and field materials are part of this comprehensive ecological survey.",
        accessStatus:"archive reference identified; digital copy not located in public web sources",
        priorityRequest:"Request the full 2022 survey, especially original MapInfo workspace/layers, map export at full resolution, coordinate-system definition, GPS field descriptions, and appendices containing the OOPT survey boundary."
      },
      vegetationLegend:{
        groups:[
          {id:"А",label:"Естественная растительность",classes:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]},
          {id:"Б",label:"Сообщества, образованные аборигенными и интродуцированными видами",classes:[31,32,33,34,35,36]},
          {id:"В",label:"Сообщества интродуцированных видов",classes:[37,38,39,40,41,42,43,44,45,46,47,48]}
        ],
        mappedUnits:75,
        principalNumbers:48,
        offScaleSymbols:10,
        aggregateMapClasses:[
          {id:"I",label:"Еловые леса"},
          {id:"II",label:"Сосновые леса"},
          {id:"III",label:"Берёзовые леса"},
          {id:"IV",label:"Мелколиственные леса смешанного состава"},
          {id:"V",label:"Низинные болота"},
          {id:"VI",label:"Переходные болота"},
          {id:"VII",label:"Верховые болота"},
          {id:"VIII",label:"Луговая растительность"},
          {id:"IX",label:"Водная растительность"},
          {id:"X",label:"Хвойные и хвойно-широколиственные леса"},
          {id:"XI",label:"Мелколиственные леса с лиственницей и широколиственными видами"},
          {id:"XII",label:"Лиственничные леса"},
          {id:"XIII",label:"Широколиственные леса"},
          {id:"XIV",label:"Кустарниковая растительность"},
          {id:"XV",label:"Травяная растительность"}
        ],
        communityDescriptions:{
          note:"Detailed vegetation types transcribed from Volkova & Khramtsov (2022). Semantic field guide only; not georeferenced game zones.",
          forestCommunities:[
            {legend:"1",group:"А",label:"Еловые чернично-зеленомошные",indicators:["черника","зелёные мхи"],latin:["Vaccinium myrtillus","Dicranum scoparium","Pleurozium schreberi"]},
            {legend:"2",group:"А",label:"Еловые и берёзово-еловые кисличные и чернично-кисличные",indicators:["кислица","черника"],latin:["Oxalis acetosella","Vaccinium myrtillus","Maianthemum bifolium","Luzula pilosa"]},
            {legend:"3",group:"А",label:"Еловые и берёзово-еловые черничные и чернично-травяные",indicators:["черника","злаково-разнотравный покров"],latin:["Vaccinium myrtillus","Calamagrostis arundinacea","Solidago virgaurea","Rubus saxatilis"]},
            {legend:"4",group:"А",label:"Еловые и берёзово-еловые папоротниковые",indicators:["папоротники"],latin:["Dryopteris expansa","Athyrium filix-femina"]},
            {legend:"5",group:"А",label:"Еловые чернично-сфагновые и местами папоротниково-сфагновые",indicators:["сфагнум","черника","папоротники"],latin:["Sphagnum girgensohnii","Vaccinium myrtillus","Dryopteris expansa"]},
            {legend:"7-9",group:"А",label:"Сосновые сообщества с чернично-зеленомошно-сфагновым или кустарничково-сфагновым покровом",indicators:["сфагнум","черника","болотные кустарнички"],latin:["Sphagnum girgensohnii","Pleurozium schreberi","Vaccinium uliginosum","Ledum palustre"]},
            {legend:"10-11",group:"А",label:"Берёзовые травяные и берёзовые с сосной и елью орляковые",indicators:["травяной покров","орляк"],latin:["Calamagrostis arundinacea","Agrostis capillaris","Pteridium aquilinum"]},
            {legend:"31-36",group:"Б",label:"Смешанные хвойно-широколиственные и мелколиственные леса",indicators:["ель, сосна, берёза в сочетании с дубом, клёном, липой, ясенем или лиственницей"],latin:["Picea abies","Pinus sylvestris","Betula pendula","Quercus robur","Acer platanoides","Tilia cordata","Fraxinus excelsior","Larix sibirica"]},
            {legend:"37-48",group:"В",label:"Интродуцированные лиственничные и широколиственные леса",indicators:["лиственничные","липовые","кленовые","вязовые","смешанные широколиственные"],latin:["Larix sibirica","Tilia platyphyllos","Tilia cordata","Acer platanoides","Ulmus laevis"]}
          ],
          mireCommunities:[
            {legend:"14-18",group:"А",label:"Низинные болота",subtypes:["сосново-берёзово-белокрыльниково-сфагновые","травяно-моховые","травяные и травяно-сфагновые","рогозовые и осоковые","белокрыльниковые"],indicators:["белокрыльник","осоки","рогоз","сфагнум"],latin:["Calla palustris","Carex rostrata","Typha latifolia","Sphagnum squarrosum"]},
            {legend:"19-21",group:"А",label:"Переходные болота",subtypes:["осоково-сфагновые","белокрыльниково-сфагновые","пушицево-сфагновые","ряды сообществ на сплавинах"],indicators:["осока","сфагнум","пушица","вахта","шейхцерия"],latin:["Carex rostrata","Sphagnum fallax","Eriophorum vaginatum","Menyanthes trifoliata","Scheuchzeria palustris"]},
            {legend:"22-24",group:"А",label:"Верховые болота",subtypes:["сосново-кустарничково-пушицево-сфагновые","кустарничково-пушицево-сфагновые","пушицево-сфагновые"],indicators:["пушица","сфагнум","болотная сосна","кустарнички"],latin:["Eriophorum vaginatum","Sphagnum divinum","Chamaedaphne calyculata","Ledum palustre","Pinus sylvestris"]}
          ],
          openAndAquaticCommunities:[
            {legend:"25-28",group:"А",label:"Луговая растительность",subtypes:["щучковые","разнотравно-злаковые","иван-чаевые","рудеральные сочетания на газопроводе"],indicators:["щучка","злаки","иван-чай"],latin:["Deschampsia cespitosa","Dactylis glomerata","Chamaenerion angustifolium","Urtica dioica"]},
            {legend:"29-30",group:"А",label:"Водная растительность",subtypes:["сообщества кубышки","сообщества ряски"],indicators:["кубышка","ряска"],latin:["Nuphar lutea","Lemna minor"]}
          ],
          landscapeInterpretation:[
            {id:"north-drained-raised-bog",label:"Осушенное верховое болото с заболоченным кустарничково-сфагновым сосняком",relation:"северная Охтинская котловина",confidence:"article-described"},
            {id:"kame-hill-forest-mosaic",label:"Мозаика лесных сообществ на камовых холмах и в понижениях",relation:"центральная часть территории",confidence:"article-described"},
            {id:"southern-sandy-plain-woods",label:"Лесные сообщества на слабоволнистой песчаной равнине",relation:"самая южная часть территории",confidence:"article-described"}
          ]
        },
        offScaleSymbolTypes:["отдельные парковые группы","отдельные деревья","местонахождения редких сосудистых растений"],
        symbology:{naturalAndConditionallyNative:"сплошная цветная заливка",derivativeCommunities:"диагональная штриховка поверх фонового цвета доминирующей древесной породы",mixedNativeAndIntroduced:"вертикальная тёмно-зелёная штриховка",introducedCommunities:"сплошная заливка",drainageChannels:"синие линии",parkRoads:"коричневые линии",waterBodies:"светло-голубые полигоны"},

        note:"The original Cyrillic section marks are А (natural), Б (native and introduced species together), В (introduced). 48 principal legend numbers, with letter and numeric indices, produce 75 mapped units. The map legend is a vegetation classification, not a game-zone list."
      },
      digitizationStatus:"map layers and symbol classes identified; exact source coordinate system and original vector data required for reliable georeferencing and path tracing"
    },
    heritageProtectionModel:{
      source:"KGIOP order 576-rp dated 2022-12-09; boundaries and use regime updated by order 431-rp dated 2023-06-07; protection subject described in appellate ruling dated 2025-05-22",
      protectedSpatialFeatures:[
        {id:"park-boundary",label:"Граница территории исторического парка",kind:"protected-boundary",confidence:"legal-description"},
        {id:"historic-relief",label:"Исторический рельеф",kind:"terrain-feature",confidence:"protection-subject"},
        {id:"central-meadow",label:"Центральная поляна с дорожками",kind:"historic-open-space",confidence:"protection-subject"},
        {id:"north-central-avenue",label:"Северная центральная аллея",kind:"historic-avenue",confidence:"protection-subject"},
        {id:"spruce-rampart",label:"Исторический вал с еловыми посадками",kind:"earthwork-and-planting",relation:"вдоль трассы Приозерского шоссе",confidence:"protection-subject"},
        {id:"roadside-ditch",label:"Исторический ров",kind:"ditch",relation:"вдоль трассы Приозерского шоссе",confidence:"protection-subject"},
        {id:"lake-connecting-channel",label:"Канал между Большим и Глухим озёрами",kind:"historic-water-channel",confidence:"protection-subject"},
        {id:"historic-path-network",label:"Историческая трассировка дорожек",kind:"historic-path-network",surface:"щебёночно-набивное покрытие",confidence:"protection-subject"},
        {id:"alley-plantings",label:"Аллейные посадки и ландшафтные группы",kind:"historic-planting-composition",confidence:"protection-subject"},
        {id:"old-growth-trees",label:"Ценные старовозрастные деревья",kind:"old-growth-trees",confidence:"protection-subject"}
      ],
      hydrology:[
        {from:"big-lake",to:"glukhoe",kind:"historic-connecting-channel",confidence:"protection-subject"},
        {id:"four-lakes-system",members:["big-lake","glukhoe","small-lake","middle-lake"],kind:"historic-hydrological-system",confidence:"protection-subject"}
      ],
      pathNetworkRequirements:[
        "Trace the central meadow paths as a distinct historical composition.",
        "Trace the north-central avenue separately from general park roads.",
        "Preserve the historical path alignments and their gravel-and-rolled surface where shown in the approved plan.",
        "Do not infer connections between the four lakes except the documented channel from Big Lake to Glukhoye Lake."
      ],
      boundaryStatus:"The heritage boundary and the park polygon are distinct from the 163 ha vegetation-survey extent. Use the current 2023 boundary plan for the protected-ensemble perimeter; the 2004 boundary plan has been superseded.",
      digitizationStatus:"protected features identified from legal protection description; exact geometry still requires georeferencing the current approved boundary and protection plans"
    },
    sourceIds:["binran-vegetation-map-2022","heritage-plan-2022"],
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
      {id:"round-pond",label:"Круглый пруд района «Звезда»",kind:"pond",confidence:"verified"},
      {id:"upper-napoleon-pond",label:"Верхний пруд «Шапка Наполеона»",kind:"pond",confidence:"verified"},
      {id:"lower-napoleon-pond",label:"Нижний пруд «Рубаха Наполеона»",kind:"pond",confidence:"verified"},
      {id:"figured-ponds",label:"Фигурные пруды",kind:"pond-group",confidence:"verified"},
      {id:"palace-area",label:"Дворцовый / Придворцовый район",kind:"historic-park",confidence:"verified"},
      {id:"starozhilovka",label:"Река Старожиловка и прилегающие берега",kind:"river",confidence:"verified"}
    ],
    pathNetwork:{
      status:"topology-partially-documented",
      nodes:["star","round-pond","old-parnassus","new-parnassus","small-parnassus","tufa-arch","pond-system","upper-napoleon-pond","lower-napoleon-pond","figured-ponds","palace-area","starozhilovka"],
      edges:[
        {from:"star",to:"old-parnassus",kind:"historic-radial-avenue",confidence:"verified"},
        {from:"star",to:"new-parnassus",kind:"historic-radial-avenue",confidence:"verified"},
        {from:"star",to:"tufa-arch",kind:"historic-central-avenue",confidence:"verified"},
        {from:"old-parnassus",to:"new-parnassus",kind:"connecting-avenue",confidence:"verified"},
        {from:"star",to:"round-pond",kind:"radial-composition",confidence:"verified"}
      ],
      composition:{starArea:{center:"round-pond",surroundingHills:8,radialAvenues:10,confidence:"official-heritage-description"},newParnassus:{axis:["upper-napoleon-pond","lower-napoleon-pond","new-parnassus"],summitHistoricalElevationM:62,confidence:"official-heritage-description"},northAvenues:["toward-old-parnassus","toward-new-parnassus","through-tufa-arch"]},
      note:"The approved heritage description documents the star-shaped radial avenues and the named hills. It describes ten radial avenues from the round pond, eight surrounding hills, and the New Parnassus composition with two named ponds and a historical summit elevation of 62 m. Exact polylines still require tracing from the plan."
    },
    sourceIds:["kgioop-heritage-order-472rp","kgioop-boundary-2024"],
    sourceNotes:[
      "The park plan has a radial star junction; three northern avenues lead toward Old and New Parnassus and the Tufa Arch.",
      "Old and New Parnassus face each other and are connected by a straight avenue.",
      "The protected heritage description lists twelve ponds and hydraulic structures. It also specifies the round pond with eight surrounding hills and ten radial avenues in the Star district.",
      "The New Parnassus composition includes the Upper Pond (Shapka Napoleona) and Lower Pond (Rubakha Napoleona); the historical summit height is specified as 62 m.",
      "The topographic reference gives a broad park elevation range of 16–60 m; treat this as secondary terrain context, not a substitute for contour digitization."
    ],
    gameMapConcept:{
      status:"art-direction-ready-not-a-navigation-map",
      purpose:"Художественная карта Шуваловского парка, в которой читаются историческая радиальная композиция, холмы и система прудов.",
      composition:"Построить пространство вокруг района «Звезды» и его круглого пруда. От него расходятся аллеи к холмам и историческим ориентирам; отдельным выразительным ансамблем становится ось Нового Парнаса с двумя прудами. Не превращать парк в произвольный лес с разбросанными водоёмами.",
      zones:[
        {id:"star-junction",label:"Район «Звезды»",visual:"круглый пруд и расходящиеся от него лучевые аллеи; восемь окружающих холмов задают ритм пространства",anchors:["star","round-pond"]},
        {id:"parnassus-hills",label:"Холмы Старого и Нового Парнаса",visual:"крупные подъёмы и спуски, дальние виды между двумя холмами, соединяющая их прямая аллея",anchors:["old-parnassus","new-parnassus","small-parnassus"]},
        {id:"napoleon-pond-axis",label:"Ось прудов Нового Парнаса",visual:"два последовательно расположенных водоёма на подходе к возвышению; верхний и нижний пруды должны различаться по положению",anchors:["upper-napoleon-pond","lower-napoleon-pond"]},
        {id:"tufa-avenue",label:"Аллея Туфовой арки",visual:"историческая аллея с каменной аркой как самостоятельным архитектурным ориентиром",anchors:["tufa-arch"]},
        {id:"palace-and-river",label:"Дворцовый район и Старожиловка",visual:"более спокойная парковая часть с историческими следами и природной линией реки",anchors:["palace-area","starozhilovka","figured-ponds"]}
      ],
      layoutRules:[
        "Сохранить центральность района «Звезды», круглого пруда и радиальных направлений.",
        "Сохранить взаимное положение Старого и Нового Парнаса и соединяющую их аллею.",
        "Два пруда Наполеона должны образовывать отдельную пространственную ось Нового Парнаса.",
        "Туфовая арка — архитектурный ориентир на исторической аллее, а не случайный объект в лесу.",
        "Можно упрощать мелкие ответвления и расстояния, но нельзя разрушать крупную историческую композицию."
      ],
      visualPriority:["radial-star-composition","round-pond-and-hills","parnassus-relief-and-pond-axis","tufa-arch","historic-park-and-river"],
      sourceBasis:"Описание предмета охраны и топографические сведения, перечисленные в sourceNotes; точные линии аллей ещё не оцифрованы."
    }
  },
  "052": {
    id:"052", name:"Комаровский берег",
    mapStatus:"official-ecotrail-reference",
    boundary:{type:"natural-monument-oopt",precision:"official-boundary-available",note:"Use the official OOPT polygon and its multiple marked entrances. The playable trail is not the whole protected-area polygon."},
    entrances:[
      {id:"morskaya-main",label:"Главный вход с улицы Морской",lat:60.179593,lon:29.800190,coordinateConfidence:"secondary-map-and-visitor-coordinate",arrivalKeys:["finlandsky","bus211","bus211e","bus211Begovaya","bus211eBegovaya","k305","k400","k680","bus680","bus827"],confidence:"official"},
      {id:"rail-komarovo",label:"Подход от станции Комарово к району экотропы",arrivalKeys:["rail"],confidence:"official-access-route-not-trail-entrance"},
      {id:"other-marked-entrances",label:"Дополнительные входы, отмеченные на официальной схеме",arrivalKeys:[],confidence:"official-map-needs-digitizing",note:"Exact positions and access routes are not assigned until the map is georeferenced."}
    ],
    terrain:[
      {id:"villa-renault",label:"Парк бывшей виллы Рено",kind:"historic-park",confidence:"verified"},
      {id:"villa-ponds",label:"Система прудов парка виллы Рено",kind:"pond-system",confidence:"verified"},
      {id:"big-pond",label:"Большой пруд",kind:"pond",confidence:"verified"},
      {id:"old-spruce",label:"Старовозрастный еловый лес",kind:"old-growth-spruce",confidence:"verified"},
      {id:"mixed-small-leaved",label:"Мелколиственный лес",kind:"mixed-small-leaved-forest",confidence:"verified"},
      {id:"pine-forest",label:"Сосновый лес",kind:"pine-forest",confidence:"verified"},
      {id:"littorina-terrace",label:"Литориновая терраса и уступ",kind:"geological-relief",confidence:"verified"},
      {id:"dunes",label:"Песчаные дюны",kind:"dunes",confidence:"verified"},
      {id:"beach",label:"Песчаный пляж и берег Финского залива",kind:"shoreline",confidence:"verified"},
      {id:"wetland-plants",label:"Влажные понижения и гигрофитные растения",kind:"wet-ground",confidence:"verified"}
    ],
    accessAnchors:[
      {id:"komarovo-rail-station",label:"Ж/д станция «Комарово»",relation:"около 800 м до территории экотропы по официальному буклету",role:"external-arrival"},
      {id:"zelenogorsk-highway",label:"Зеленогорское шоссе",relation:"около 600 м до территории экотропы по официальному буклету",role:"external-arrival"},
      {id:"morskaya-parking-1",label:"Парковка у Приморского шоссе № 1",lat:60.177130,lon:29.794426,precision:"official-parking-coordinate",role:"access-anchor"},
      {id:"morskaya-parking-2",label:"Парковка у Приморского шоссе № 2",lat:60.175782,lon:29.797259,precision:"official-parking-coordinate",role:"access-anchor"},
      {id:"morskaya-parking-3",label:"Парковка у Приморского шоссе № 3",lat:60.176761,lon:29.793445,precision:"official-parking-coordinate",role:"access-anchor"},
      {id:"morskaya-parking-brochure",label:"Парковка у главного входа (буклет)",lat:60.177291,lon:29.794306,precision:"official-brochure-coordinate",role:"access-anchor",note:"Different nearby parking point; retain separately rather than merge coordinates."},
      {id:"bus-stop-komarovskiy-bereg",label:"Остановка «Комаровский берег»",role:"external-arrival"}
    ],
    routeOptions:[
      {id:"full-ecotrail",label:"Полный маршрут экотропы",lengthKm:2.8,confidence:"official"},
      {id:"shortened-ecotrail",label:"Сокращённый вариант экотропы",lengthKm:null,confidence:"official-existence-length-not-specified"}
    ],
    transportApproaches:[
      {id:"rail-komarovo-to-morskaya",from:"Ж/д станция «Комарово»",via:"улица Морская",to:"morskaya-main",mode:"walk",confidence:"official",note:"Official brochure instructs visitors to walk from Komarovo station along Morskaya Street toward the Gulf."},
      {id:"bus-morskaya-ulitsa",from:"Остановки у метро «Чёрная речка», «Старая Деревня», «Беговая», «Проспект Просвещения»",to:"bus-stop-morskaya-ulitsa",mode:"bus",confidence:"official",note:"Official brochure names the stop «Морская улица». Do not substitute a similarly named stop without checking the route variant."},
      {id:"bus-komarovskiy-bereg",from:"Остановка «Комаровский берег»",to:"bus-stop-komarovskiy-bereg",mode:"bus",confidence:"map-marked-access-point",note:"The official route map marks this stop separately; its exact walking connection to the trail must be digitized from the map."}
    ],
    landscapeSequence:[
      {id:"sandy-beach",label:"Песчаный пляж с единичной растительностью",next:"dunes",confidence:"official-described-transition"},
      {id:"dunes",label:"Дюны со злаками и шиповником",next:"sparse-coastal-pine",confidence:"official-described-transition"},
      {id:"sparse-pine-and-spruce",label:"Разреженные сосняки и ельники",next:"spruce-and-pine-forest",confidence:"official-described-transition"},
      {id:"spruce-and-pine-forest",label:"Еловые и сосновые леса",next:null,confidence:"official-described-transition"}
    ],

    gameMapConcept:{
      status:"art-direction-ready-not-a-navigation-map",
      purpose:"Узнаваемая художественная интерпретация Комаровского берега; не навигационная схема.",
      composition:"Собрать несколько крупных природных зон в компактную исследуемую территорию. Сохранить характер побережья, дюн, леса, влажных участков и исторического парка; второстепенные тропы можно опустить.",
      zones:[
        {id:"coast-and-beach",label:"Песчаный берег",visual:"широкая светлая полоса песка, редкая приморская растительность, открытый горизонт",anchors:["beach"]},
        {id:"dune-belt",label:"Дюны",visual:"мягкие песчаные возвышения, злаки и шиповник, местами низкие сосны",anchors:["dunes"]},
        {id:"littorina-edge",label:"Литориновый уступ",visual:"заметный перепад высоты и смена обзора; выразительная граница между береговой и лесной частью",anchors:["littorina-terrace"]},
        {id:"old-forest",label:"Старый ельник",visual:"плотный высокий лес, более тёмное и замкнутое пространство",anchors:["old-spruce"]},
        {id:"villa-park",label:"Парк виллы Рено",visual:"более организованная парковая структура, пруды и старые посадки",anchors:["villa-renault","villa-ponds","big-pond"]},
        {id:"wet-forest",label:"Влажные лесные участки",visual:"мягкие понижения, влажная почва, мелколиственный лес и растительность у воды",anchors:["wetland-plants","mixed-small-leaved"]}
      ],
      layoutRules:[
        "Зоны — художественные игровые участки, а не утверждение об их точных границах или последовательности.",
        "Сохранить узнаваемые крупные отношения берега, дюн, уступа, леса и парковых водоёмов.",
        "Допускается сокращать расстояния, упрощать тропы и объединять близкие участки ради игрового темпа.",
        "Переход через Приморское шоссе оставить отдельным сюжетно-пространственным узлом.",
        "Не требуется отображать все ответвления официальной экотропы."
      ],
      visualPriority:["silhouette-of-coastline","dune-relief","contrast-open-beach-and-dark-forest","old-spruce-atmosphere","villa-ponds"],
      sourceBasis:"Официальное описание и буклет ООПТ; зоны обобщены для игрового прототипа."
    },
    pathNetwork:{
      status:"official-map-identified-awaiting-georeferencing",
      trailLengthKm:2.8,
      nodes:["morskaya-main","old-spruce","villa-renault","villa-ponds","big-pond","mixed-small-leaved","wetland-plants","pine-forest","littorina-terrace","dunes","beach","bus-stop-komarovskiy-bereg","bus-stop-morskaya-ulitsa","primorskoe-highway"],
      edges:[],
      branches:"The official scheme depicts side branches and multiple trail entrances. Preserve them as separate paths when tracing the map; do not collapse the route into one line.",
      crossings:[{id:"primorskoe-highway",kind:"road-crossing",confidence:"official",note:"The official OOPT description explicitly states that the ecological trail crosses Primorskoye Highway. Represent this as a crossing node, never as a walk-through terrain edge."}],
      note:"The official brochure map legend distinguishes the trail route, OOPT boundary, entrances, old spruce forest, small-leaved forest, pine forest, ant hills, hygrophyte plants, bus stop and service objects. The official text confirms a full 2.8 km route and that it can be shortened. Exact node coordinates and branch polylines still require georeferencing from the map image."
    },
    sourceIds:["oopt-komarovskiy-ecotrail","oopt-komarovskiy-booklet","oopt-official-route-map"],
    sourceNotes:[
      "Official OOPT description: 2.8 km trail; main entrance on Morskaya Street; additional entrances are marked on the official map.",
      "The official booklet states that the old spruce forest has been preserved since the late 19th century and that the protected area contains more than 1,000 northern forest ant hills.",
      "The Littorina escarpment reaches up to 30 m in height; the dunes support psammophytic plants and low, old coastal pines, some up to 150 years old.",
      "The trail crosses old spruce forest, the former Villa Renault park and ponds, the Littorina terrace, dunes and sandy beach.",
      "The trail crosses Primorskoye Highway; this crossing must be represented as a real crossing, not as a walk-through connection.",
      "The official brochure map legend separately marks the trail, OOPT boundary, multiple entrances, habitat zones, ant hills, hygrophyte plants, bus stop and visitor infrastructure.",
      "The brochure gives approximate access distances: Komarovo rail station 800 m; Zelenogorskoye Highway 600 m. The parking coordinate in the brochure is not the entrance gate coordinate.",
      "The current official OOPT page lists three separate parking coordinates: 60.177130, 29.794426; 60.175782, 29.797259; 60.176761, 29.793445. The earlier brochure parking coordinate 60.177291, 29.794306 is retained as a distinct point.",
      "A secondary visitor source places the main Morskaya Street entrance at 60.179593, 29.800190. This is a working georeferencing anchor, not an official surveyed gate coordinate.",
      "Official visitor directions: from Komarovo station walk along Morskaya Street toward the Gulf; bus access is described from Chyornaya Rechka, Staraya Derevnya, Begovaya and Prospekt Prosveshcheniya to the stop Morskaya Street.",
      "The official route description gives the habitat transition from sandy beach to dunes with grasses and rosehip, then sparse pine stands and spruce woods, followed by spruce and pine forests. This describes landscape succession along the route, not a precise polyline order."
    ]
  }
};
