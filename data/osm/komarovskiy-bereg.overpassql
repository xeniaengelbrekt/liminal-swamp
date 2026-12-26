[out:json][timeout:60];
(
  way["highway"](60.1720,29.7890,60.1830,29.8060);
  relation["route"="hiking"](60.1720,29.7890,60.1830,29.8060);
  way["natural"~"^(water|wood|wetland|scrub|sand)$"](60.1720,29.7890,60.1830,29.8060);
  way["waterway"](60.1720,29.7890,60.1830,29.8060);
  relation["natural"="water"](60.1720,29.7890,60.1830,29.8060);
  way["leisure"~"^(park|nature_reserve)$"](60.1720,29.7890,60.1830,29.8060);
  way["tourism"~"^(information|viewpoint)$"](60.1720,29.7890,60.1830,29.8060);
  node["entrance"](60.1720,29.7890,60.1830,29.8060);
);
out geom;
