# Changelog

## 1.9.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.8.1 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 1.8.0 - 2026-12-25

### Features
- **Cards**: with the sidebar panel in the configuration, a round button at the top right of the header opens it, on the list shown.

## 1.7.0 - 2026-12-22

### Features
- Add `phone_header: tall` to the panel's configuration: a 118 px header on phones, with the scene under the title and the buttons.
- Draw the header, the tabs and the folded bar up to the edges of the screen on phones with a status bar, a camera or a status capsule, their content staying clear of it.

## 1.6.0 - 2026-12-22

### Features
- Add detail to the shopping scene in the illustrated header.

## 1.5.9 - 2026-12-10

### Fixes
- Translations: a card built before its language file had loaded, and not yet on the page (the masonry view adds its cards one by one, a cached view keeps them detached, the iOS app's cold start), stayed in English. Every card given a config is now redrawn once the file is in, attached or not. A file that fails to load is fetched again after 1, 2, 4, 8 then 16 s, and the language picked in Home Assistant is fetched at once along with the page's.
- Buttons follow the ha-* charter: outlined on a see-through face instead of a smoked or tinted fill, the main action (Add, Save, Create a list) with an accent outline and its icon in the accent colour, Delete the same in red, 18 px radius; the duration presets and the panel's order chips the same, the picked one with an accent outline. The card's list tabs are text tabs, the active one underlined, as in the panel. The panel's summary tiles have a 10 px radius.
- Folded top bar: the tab pills and the round buttons look as in the other ha-* panels — a thin grey outline at rest, the selected tab and the active button outlined in the accent (1.5 px) with the icon in the accent, without a tinted fill.

## 1.5.8 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.

## 1.5.7 - 2026-12-09

### Fixes
- The page background a theme sets behind every page (`ha-panel-background`, e.g. the ha-christmas scenery) now really shows behind the panel: Home Assistant paints the custom panel's wrapper with the page color, which hid it; the panel makes that wrapper transparent.

## 1.5.6 - 2026-12-09

### Fixes
- The panel page is transparent, so the background a theme sets behind every page (`ha-panel-background`, Home Assistant 2026.12+, e.g. the ha-christmas scenery) shows behind the panel instead of being hidden by a flat color. Unchanged with themes that set no such background.

## 1.5.5 - 2026-11-29

### Fixes
- Contrast: the panel's cards stand out from the page with a deeper soft shadow (raised cards with a thin edge in a dark theme) and their rows from the cards, as in the other ha-* panels.

## 1.5.4 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.

## 1.5.3 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/todo-card/` (entry `src/todo-card/index.js`), `src/todo-panel/` (entry `src/todo-panel/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.5.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.5.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.5.0 - 2026-11-21

### Features
- Panel: past 24 px of scroll the top bar folds into one sticky bar, as on the dashboards' illustrated headers (ha-dashboard-header) — the icon, title and line, the tabs as round icon pills with their counts, the status pill and the round buttons; back at the top it unfolds. The content does not move. On a narrow panel the pills get a row of their own under the bar, the status turns to a dot and only the first round button is kept.

## 1.4.0 - 2026-11-20

### Features
- Sidebar panel: a **count badge** on its sidebar entry, like Home Assistant's notifications count — the number of items to do in the panel's lists (`config.entities`, else every to-do list), kept up to date as the lists change and put back when the sidebar rebuilds its items. Shown on every page that loads the bundle (the dashboards' resource or the panel itself); `config: {badge: false}` turns it off.

### Fixes
- The page no longer jumps by itself: a change of the list (an item added, ticked or renamed, its entity updated) rebuilt the card's whole shadow DOM (168 nodes replaced on the full card, 107 on the mini card); the markup is now patched in place (0 replaced), so nothing shows anew for a frame and the focus, hover and animations are kept.

### Performance
- Dead code removed: the per-second countdown machinery (and its `left` string) and the unused `today_at` / `tomorrow_at` / `yesterday_at` strings, left over from the card template — every update no longer searches the card for countdowns, and the bundle and language files are smaller.

## 1.3.0 - 2026-11-19

### Features
- Optional sidebar panel (`todo-panel`, declared with `panel_custom`, loaded from the same file): Home Assistant's To-do page in the look of the other panels. The cards' illustrated banner across the top (kitchen or supermarket, night with a dark theme) with the list's status pill and round buttons (information, create a list, delete a Local To-do list — administrators only), one text tab per list under it (the list in the address, `?entity_id=`), summary tiles (to do, overdue, due today, completed), the add field and the order chips (remembered in the browser), the items to do — tick, edit (name, description on several lines, due date, delete), reorder by dragging the handle or with the arrow keys — and the completed items with a delete button each and *Clear completed*. Options: `entities`, `entity`, `sort`, `hide_header` (`true` or `non_admin`: the tabs stay, with the menu and the buttons), `illustration_theme`, `language`.

## 1.2.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.2.0 - 2026-11-17

### Features
- Illustrated, animated header (90 px) on the full and the mini card: the title on the left, a scene on the right over a 10 px tiled floor strip. A to-do list is stuck on a kitchen fridge (the pencil writes while items are left, a red note swings on the freezer when something is overdue, a green tick magnet and sparkles once all is done); a shopping list is at the end of a supermarket aisle with a trolley rolling along the shelves (parked and full once all is bought).
- The header icon's colour follows the list's state: accent with items to do, red when something is overdue, green once all is done, grey while loading.
- Night version after sunset (`sun.sun`) or with the dark theme; new options `illustration` (`false`: the classic header) and `illustration_theme` (`auto`, `day`, `night`), in the visual editors of both cards.
- The status pill, in the icon's colour, is placed by measurement in every header (illustrated or classic, full and mini card) and every language: on the title row right after the title only when the whole title and its whole label fit there, otherwise on its own line under the subtitle (cut to one line); only its dot when the banner has no room left above its ground strip, and on a card of 200 px or less. The mini card's detail button sits in the banner's top-right corner, in the frosted style of the other cards, the picture stepping aside for it.
- On a wide mini card, the scene steps a little further left: its top shelf no longer touches the corner expand / collapse button.
- Night picture with the dark theme even while the sun is up (a day picture would glare on a dark dashboard); `illustration_theme: day | night` still forces one.

### Fixes
- The body no longer repeats the header pill: the pill says how the list stands ("2 overdue", "1 due today", "Up to date", "All done") and the hero keeps the count still to do; a hero line saying word for word what the pill says comes back only when the pill keeps just its dot. The mini card gives the count at the head of its items line. On a narrow card the add field's placeholder ends in an ellipsis instead of a cut letter.

## 1.1.0 - 2026-11-16

### Features
- New look, shared with the other cards: a summary at the top beside an illustration (a clipboard, with a cart for a shopping list) with how many items are left to do and what is overdue, due today and done; due dates under each item in red or orange; a short detail (a quantity) as a pill on the right; a rounded field to add items.
- Mini card: the illustration, what is overdue and due today, the next items and the add button.
- New option `show_hero` to hide the summary.
- Due dates set, changed and cleared from the card, for the lists that take one: a date (or date and time) field in the edit popup and in the add popup, opened by a calendar button beside the add field.

### Fixes
- Lists that can't update items (a Picnic cart): the checkboxes are greyed out and nothing calls a service the list refuses.
- Items without an id are ticked, edited and deleted by their name.
- Shopping lists of AnyList (custom `anylist`) and KitchenOwl get the cart icon and illustration; Alexa and Grocy lists only when their name says they are shopping lists.
- The summary lines put the status first ("Overdue: …", "Due today: …"), so it stays visible when the item's name is cut.
- Mini card: items without an id show in the line of the next items.
- An empty list says "Nothing to do" once; while the items load, no count is shown.
- Dark theme: the date picker's icon follows the dashboard theme and stays visible.
- The add dialog opens empty.

## 1.0.0 - 2026-11-16

First release.

### Features
- **To-do Card** (`custom:todo-card`): tabs between to-do lists, items ticked off with a tap, a field to add items, due dates (overdue, today, later), details, editing (rename, details, delete) in a popup, and the completed items folded away with *Clear completed*.
- **To-do Mini Card** (`custom:todo-mini-card`): compact view with the first items to tick off and a button to add one; the detail button switches to the full card.
- Every to-do integration (Local To-do, Shopping list, Bring!, Todoist, Google Tasks, CalDAV, Mealie, OurGroceries, AnyList, Picnic, Cookidoo, Habitica, Remember The Milk, iCloud, Alexa…), items read live through Home Assistant's to-do subscription; only the buttons a list supports.
- Animation of an item ticked off (box filling, tick drawing, line striking it).
- Visual editor for both cards; light and dark themes; 22 languages, English in the bundle and every other language in its own file loaded on demand.
