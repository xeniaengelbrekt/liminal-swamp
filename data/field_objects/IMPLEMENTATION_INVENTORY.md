# Field objects: implementation inventory

Status: technical inventory of the current code, not an approved content catalogue.

This file records what is already present in `app.js` so future work does not confuse implemented prototypes with decisions approved in the Project Bible. No new objects, lore, creatures, or interactions are authorized by this inventory.

## Current free-roam observations

### 001 — Осиновая роща
- `osinovayaFreeWalk`: Северная котловина; Камовый рельеф; Несколько отдельных водоёмов; Усадебный слой; Южные участки.
- `osinovayaWetland`: Влажная котловина.
- `osinovayaKames`: Камовый гребень.
- `osinovayaLakes`: Озёра в отдельных понижениях.
- `osinovayaEstate`: Старый парк.
- `osinovayaSouth`: Южная равнина.

### 893 — Шуваловский парк
- `shuvalovskyFreeWalk`: Центральное отражение; Туфовая арка; Новый Парнас; Два пруда; Старожиловка.
- `shuvalovskyOldParnassus`: Старый Парнас.
- `shuvalovskyNewParnassus`: Новый Парнас; Два пруда.
- `shuvalovskyTufa`: Туфовая арка.
- `shuvalovskyPalace`: Дворцовый район.
- `shuvalovskyStarozhilovka`: Старожиловка.

### 052 — Комаровский берег
- `komarovoFreeWalk`: Отражение в пруду; Город под хвоей; Берег древнего моря; Жизнь на песке.
- `komarovoVillaFree`: Пруд в парке виллы Рено; Старые деревья.
- `komarovoForestFree`: Старый ельник; Лесная дорога.
- `komarovoLittorinaFree`: Литориновый уступ.
- `komarovoDunesFree`: Растительность дюн.
- `komarovoShoreFree`: Финский залив.

## Legacy / transit-scene objects still present in app.js

The following objects belong to earlier city, station, transit, or linear-scene implementations. Their presence in code does not mean they should be added to the free-roam parks:
- Москва/город и транспорт: Часы, которые ждут; Слои старых объявлений; Схема маршрута; Отражение в окне; Неправильная плитка; Объявление об эвакуации; Выцветшее расписание; Билет на полу.
- Подходы к паркам и железной дороге: Доска объявлений; Ржавый указатель; Табло отправления; Пустая скамейка; Протёртое окно; Озёрный берег; Между домами; Край леса; Автобусное расписание.
- Старые сцены Комарово: Старый почтовый ящик; Указатель тропы; Что-то, оставленное у воды; Следы на снегу; Отражение в пруду; Город под хвоей; Берег древнего моря; Жизнь на песке.

## Interaction constraints

- Free-roam observations are optional. A player may pass them without inspection.
- Do not turn them into a mandatory route, checklist, inventory, collection, score, achievement, or progress system.
- Do not add a counter or persistent visit history.
- Keep the existing distinction between code prototypes and content approved by the user.
- Do not add creatures here; the bestiary is tracked separately and is not approved for implementation yet.

## Missing source material

A separate, user-approved catalogue of new items/finds with canonical wording, IDs, location assignments, interaction types, and seasonality has not been recovered from prior project discussions or found in the repository at the time of writing. Do not invent such a catalogue or silently treat the current code observations as that catalogue.

Next content step: recover the user's approved item/find texts from project discussions, then map only those recovered entries to existing free-roam zones. If none are recoverable, ask for the source rather than fabricate canon.
