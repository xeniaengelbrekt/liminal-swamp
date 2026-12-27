# LIMINAL SWAMP — Bestiary research checkpoint

## Status: superseded by Bestiary v2.1

The research-only checkpoint below is retained as a record of earlier research, but it is no longer the current production status.

The current canonical design reference is **LIMINAL SWAMP POSTAL SERVICE — Бестиарий и атлас обитателей, редакция 2.1** (user-provided project document).

### Current decisions

- The first local game set is conceptually fixed at ten characters: two for Osinovaya Roshcha, two for Shuvalovsky Park, two for Komarovsky Bereg, two for panel-building surroundings, and two CRT monitor passengers for metro and suburban trains.
- The Frog and Mushroom remain central characters and are outside the ten-character local roster.
- The CRT monitors are full characters seated on ordinary passenger seats. Their presence is treated as normal by other passengers.
- The fungal layer is a required independent part of the world, distinct from the central Mushroom. It includes individual authorial concepts, groups/communities, spatial systems, and phenomena; these are not all separate NPCs.
- Folklore, biological evidence, authorial design, and gameplay decisions must remain explicitly distinguished.
- No additional creatures are to be invented or added merely to increase population.
- Encounters remain rare, optional, non-combat, and non-collectible. No creature may become a mandatory quest gate, resource source, or ecological punishment mechanic.

### Former research candidates — do not auto-promote

Vetehinen and Haltija, including the previously discussed domestic dog / spotted-cat appearance, remain research material only unless separately reviewed and approved. They are not part of the ten-character roster in Bestiary v2.1.

The earlier notes about regional caution remain valid: broader Finnish/Karelian evidence does not establish a specific Komarovsky tradition. The domestic dog / spotted-cat appearance is not established by the cited sources.

### Production order from Bestiary v2.1

**First priority:** Auntie from the Berry Sleeve; Mother of Shallow Water (Vesi-emä); CRT passenger “Snow”.

**Second priority:** Dry Altias; Singing Stump; Folded Guide.

**Third priority:** Shoreline Collector; Entrance Resident; Window Neighbor; CRT passenger “Delayed Frame”.

For the fungal layer, first clarify the central Mushroom design and prepare a silhouette sheet for ordinary mushrooms, Listeners, Mushroom Gathering, and White Host. Do not produce full animation sets before silhouettes and concepts are approved.

### Implementation boundary

Do not add creatures to `app.js`, spawn tables, route scenes, dialogue, or seasonal systems solely on the basis of this checkpoint. Implement only from Bestiary v2.1 and after the relevant concept art / silhouette has been approved. Encounter locations and seasonal variants remain production decisions to be assigned without changing the approved roster.

### Historical research notes

The former candidate notes for Vetehinen and Haltija are preserved below as historical research. They do not override Bestiary v2.1.

---

This note preserves the current boundary between folklore research and game decisions. Do not add these candidates to scenes, spawn tables, dialogue, art, or seasonal systems until their cards are reviewed against the Project Bible.

## Existing candidates

### Vetehinen
Status: `RESEARCH CANDIDATE`

- Finnish/Karelian water-being terminology is not uniform across regions and sources.
- A scholarly chapter on the eastern shore of Lake Ladoga records Vetehinen / Vedeneukko as a water being in local invocations. The described figure is long-armed, dark, and has hair like long water plants; in the cited local account, the being could appear before an accident.
- Other sources associate the name with fish, fishing luck, and protective or giving functions. This is not a single stable monster profile.
- Geographic caution: Lake Ladoga / Karelia material is relevant regional context, but it does not establish a specific Vetehinen tradition at Komarovsky Bereg or on the Gulf of Finland coast.
- Game caution: do not turn this into an attacking water monster or a drowning hazard. The player character explores; there is no hunting or combat.

Sources:
- Finnish Literature Society Open Book, *Beloved Lady Ladoga: A Multisensory History*, chapter section on water beings and Vetehinen: https://oa.finlit.fi/fi/books/125/files/98aa8955-a822-4830-8a8d-4ee4adce170b.pdf
- National Museum of Finland, contextual note on the name Vetehinen (museum object interpretation, not a folklore source collection): https://suomenkansallismuseo.fi/en/exhibit/kaksi-merenneitoa-4/

### Haltija (including a possible domestic/animal-associated form)
Status: `RESEARCH CANDIDATE`

- Haltija is a broad Finnish folkloric category/name for a keeper, holder, or spirit associated with a place or domain; it is not one fixed creature design.
- Scholarly research on Southwest Finnish folklore describes local spirits associated with revered sites and notes the use of haltija as a generic term.
- A separate academic overview describes forest, water, earth, and place spirits as haltija, often invisible and sometimes appearing in animal or insect form.
- The previously discussed domestic dog / spotted-cat idea is not established by these sources. Treat that appearance as unverified, not as traditional canon.

Sources:
- John Björkman, *Healing Springs and Haunted Woods*, discussion of local spirits in Southwest Finnish folklore: https://www.doria.fi/bitstream/handle/10024/190033/bjorkman_john.pdf
- Aalto University repository, academic thesis section on Finnish myths and worldview: https://aaltodoc.aalto.fi/server/api/core/bitstreams/331dffa9-cf75-4668-9a7a-1fa16202650b/content

## Current editorial decision

- No new creature is added to the game by this checkpoint.
- Vetehinen and Haltija remain research candidates, not approved inhabitants.
- The domestic dog / spotted cat appearance remains an unverified visual hypothesis.
- Do not infer a local Komarovsky tradition from a broader Finnish or Karelian folklore reference.
- Existing northern forest ants and anthills in the Komarovsky scene are already part of the location material; they are not a newly invented folklore creature.

## Required card fields before implementation

For each approved entry, preserve the project's agreed fields:
source; appearance; behaviour; encounter location; interaction; seasonality; game role.

Use explicit evidence labels:
`[SOURCE]`, `[HYPOTHESIS]`, `[AUTHORIAL]`, `[GAMEPLAY]`.

A research source can support a folklore motif without determining the final game design.

