[out:json][timeout:90];
(
  way["highway"~"^(footway|path|pedestrian|steps|track|bridleway|service|residential|unclassified)$"](60.1720,29.7890,60.1830,29.8060);
  relation["route"="hiking"](60.1720,29.7890,60.1830,29.8060);
  node["entrance"](60.1720,29.7890,60.1830,29.8060);
);
out geom;
