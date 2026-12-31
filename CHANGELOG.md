# TechColonies Mega v2.0.0 — «Арбузная Эпоха» (2026-12-20)

> **Важно:** для полноценного прохождения v2.0 рекомендуем создать **новый мир** (новые измерения The Aether, Otherside, руды и структуры боссов не появятся в уже прогруженных чанках).
> **Совет по FPS:** перед игрой запусти прегенерацию мира: `/chunky radius 3000` → `/chunky start`.

## Главная новинка — «7 Эпох Арбуза» (Expert-lite на KubeJS)
- **I. Выживание** → Ключ: `Арбузный компас` (открывает Механический пресс и Мешалку Create)
- **II. Механика** → Ключ: `Кинетический механизм` (Sequenced Assembly → открывает Powah, Immersive Engineering, ArbuzTech)
- **III. Электрификация** → Ключ: `Арбузная катушка` (открывает Mekanism, AE2, Industrial Foregoing, Oritech)
- **IV. Индустрия** → Ключ: `Индустриальная плата` (открывает Ad Astra, Occultism, F&A, Flux Networks и карьеры)
- **V. Тайное знание** → Ключ: `Печать Мистика` (открывает эндгейм-броню: MekaSuit, Tyr, ArbuzTech с полётом)
- **VI. Звёзды** → Ключ: `Звёздный навигатор` (открывает Термоядерный реактор, Квантовый компьютер AE2, Квантовый реактор)
- **VII. Сингулярность** → **10 кросс-модовых Ядер** + стол 9×9 + настоящее Яйцо Дракона + зарядка на 100 000 000 FE + Сердце Арбузного Титана → **✦ Арбузная Звезда ✦**!

## Новые моды (160 → 203 публичных мода, NeoForge 1.21.1)
- **Стабильность и FPS:** ModernFix, ImmediatelyFast, FastSuite, Spark, Chunky, Clumps, Neruina, Configurable.
- **Прогрессия и унификация:** KubeJS, Rhino, Almost Unified (единые слитки/руды/пыль, скрытие дубликатов), LootJS, Extended Crafting, KubeJS Create.
- **Логистика и строительство:** Flux Networks, LaserIO, Building Gadgets 2, Mining Gadgets, Supplementaries + Amendments (+ Moonlight), Just Enough Resources (JER).
- **Новые техно-ветки:** Immersive Engineering, Oritech (+ Athena), Productive Bees, Hostile Neural Networks.
- **Приключения, измерения и 25+ боссов:** L_Ender's Cataclysm (+ Lionfish API), The Aether (+ owo-lib), Deeper and Darker, Mowzie's Mobs, Born in Chaos, Apotheosis + Apothic Spawners.
- **Боевая магия и экономика:** Iron's Spells 'n Spellbooks (+ Iron's Lib), Lightman's Currency, FancyMenu (+ Konkrete, Melody).

## Квесты, Лутбоксы и Экономика
- **488 → 1 125 оригинальных квестов на русском** в **38 главах** (8 групп). Все 488 старых ID сохранены.
- **6 таблиц наград (лутбоксов):** Обычный, Необычный, Редкий, Эпический, Легендарный и «Арбузный сюрприз».
- **20 повторяемых контрактов колонии** с наградами монетами Lightman's Currency.
- **Стартовый набор:** книга «Путеводитель по Эпохам» (Patchouli) и стартовый лутбокс при первом входе.

## Авторские моды
- **ArbuzTech 4.0.0:** Арбузный Компрессор Сингулярности, 5×5×5 Арбузный Коллайдер с 3D-голограммой (50k FE/t → Арбузная Материя), 9 модулей улучшений (Скорость/Энергия/Удача I–III), мини-босс Тира 2 Король Мимиков (2% шанс), Арбузный Алтарь и 3-фазный босс Тира 5 **Арбузный Титан** (900 HP → Сердце Титана).
- **Арбуз-ИИ 1.3.0:** обновлённые знания под все 7 Эпох и 10 Ядер, команды `/arbuz epoch` и `/arbuz status`, реакции на вход в Эфир/Otherside, приближение боссов, ключи эпох, лутбоксы и Арбузную Звезду.

## Исправления
- Исправлены сломанные рецепты (`createdeco:placard`, 3× `industrialupgrade`, `ad_astra_giselle_addon`) и 2 loot-модификатора `mynethersdelight`.
- Оптимизированы веса биомов BOP, лимит форс-чанков FTB Chunks (25), G1GC 10 ГБ в Prism и `renderDistance=12` (решает проблему кика «Сервер закрыт»).
- Валидация: `0 missing_item`, `0` битых зависимостей квестов, `0` ошибок в KubeJS ID.

### Обновление v2.0.1 — Аддоны IE & Oritech + оптимизация ОЗУ
- **+11 аддонов (214 публичных модов):** `Oritech Things`, `Oritech Black Hole Dislocator`, `Immersive Petroleum`, `Immersive Technology` (+`Immersive Convergence`), `More Immersive Wires` (МЭ-провода AE2 по ЛЭП), `JEI Multiblocks`, `Immersive Posts`, `Engineer's Delight`, `AU: Immersive Engineering`, `Engineered Compatibility`.
- **+19 квестов (1 144 квеста в 38 главах):** расширены главы Immersive Engineering (47 квестов) и Oritech (37 квестов).
- **Стабильность ОЗУ:** в `instance.cfg` выставлены безопасные `4096–8192 МБ` + оптимизированный G1GC с возвратом памяти ОС и `simulationDistance: 8`.

### Обновление v2.0.2 — Аддоны для Productive Bees
- **+4 аддона для пчёл (218 публичных модов):** `Mystian Apiary` (многоблочные пасеки T1–T3 со встроенной центрифугой и МЭ-интерфейсом AE2), `Centrifuge Tiers: Reproduced` (центрифуги T1–T4), `Bee Visualizer` (3D-иконка пчелы на клетке), `Neo Bee Fix` (фикс ИИ пчёл).
- **+8 квестов (1 152 квеста в 38 главах):** расширена глава «Пчёлы и Нейросети» (`11d_bees_data`, 38 квестов).

### Обновление v2.0.3 — Sprez's Realistic Terrain Generator
- **+1 мод генерации (219 публичных модов):** `Sprez's Realistic Terrain Generator 1.0.2` — отдельный настраиваемый тип мира с континентами 2–20 км, эрозией, водными системами и тематическими пещерами.

### Обновление v2.0.4 — Редизайн и глубокие гайды мид- и эндгейма (главы 14–36)
- **+27 новых мостовых квестов (1 179 квестов в 38 главах):** закрыты все резкие скачки прогрессии (лазерный поджиг Термояда на 400 MFE, Натриевый бойлер, Монитор крафта AE2, Wither Builder и Mycelial Reactor IF, Трансформаторы EU IU, кольцо Ускорителя частиц Oritech, апгрейды пчёл Productivity IV, чеклисты арен Cataclysm и Титана, Космический чемодан Ad Astra, Альтернаторы Extended Crafting и др.).
- **709 подробных русских гайдов с цветной разметкой и `{@pagebreak}`:** в 23 главах от Mekanism до Сингулярности и Престижа переписаны описания — пошаговые чертежи мультиблоков и реакторов, тактики и фазы всех боссов (с учётом ×1.5 HP), точные рецепты 10 Ядер и 100M FE зарядки Арбузной Звезды, тематические награды и лутбоксы.
- **Авторские раскладки и 6 кастомных артов на холстах (`images:`):** 10-лучевая Звёздная Мандала вокруг Арбузной Звезды в главе 35, 8 чистых горизонтальных арен в Cataclysm, 5-тировая лестница боссов, иерархия форм/размеров узлов (`hexagon`, `diamond`, `octagon`, `gear`, `rsquare`, `pentagon`), `0` наложений, `0` пересечений узлов линиями, `0 missing_item` (исправлен `industrialforegoing:black_hole_controller` → `simulated_hydroponic_bed`).
