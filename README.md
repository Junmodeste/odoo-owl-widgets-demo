# Odoo OWL Widgets Demo

[![tests](https://github.com/Junmodeste/odoo-owl-widgets-demo/actions/workflows/tests.yml/badge.svg?branch=20.0)](https://github.com/Junmodeste/odoo-owl-widgets-demo/actions/workflows/tests.yml)
[![Odoo 20](https://img.shields.io/badge/Odoo-20.0-714B67)](https://www.odoo.com)
[![License: LGPL-3](https://img.shields.io/badge/License-LGPL--3-blue.svg)](LICENSE)

🇫🇷 [Français](#français) · 🇬🇧 [English](#english)

## Français

Le module `odoo_owl_counter_widget` montre, avec un code commenté en français, comment écrire des widgets de champ et un écran complet OWL pour Odoo 20.
Il fournit `counter` (entier avec boutons − / +, sans boutons en lecture seule), `status_badge` (champ selection affiché en badge coloré), `char_counter` (texte avec compteur de caractères), `confirm_toggle` (interrupteur qui demande confirmation), `whatsapp_link` (lien WhatsApp avec le message déjà écrit), une liste avec un bouton « Copier » et un tableau de bord avec un graphique, ainsi qu'un petit modèle de démo pour les essayer.

![Formulaire de démo](odoo_owl_counter_widget/static/description/form.jpg)

![Liste des tâches de démo, deux lignes cochées et le bouton Copier](odoo_owl_counter_widget/static/description/list.jpg)

![Tableau de bord, une carte par état et un graphique](odoo_owl_counter_widget/static/description/dashboard.jpg)

### À lire

| Fichier | Contenu |
|---|---|
| [`counter_field.js`](odoo_owl_counter_widget/static/src/counter_field/counter_field.js) | Composant, `standardFieldProps`, `record.update()`, `extractProps`, enregistrement dans `registry.category("fields")` |
| [`counter_field.xml`](odoo_owl_counter_widget/static/src/counter_field/counter_field.xml) | Template OWL, `props.readonly`, `t-on-click` |
| [`status_badge_field.js`](odoo_owl_counter_widget/static/src/status_badge_field/status_badge_field.js) | Libellé lu dans la définition du champ, couleurs par défaut et option `colors` |
| [`char_counter_field.js`](odoo_owl_counter_widget/static/src/char_counter_field/char_counter_field.js) | Saisie de texte avec `useInputField`, état local : `proxy`, `signal.ref`, `useEffect` |
| [`confirm_toggle_field.js`](odoo_owl_counter_widget/static/src/confirm_toggle_field/confirm_toggle_field.js) | Hériter d'un widget d'Odoo, `useService("dialog")`, `ConfirmationDialog` |
| [`dashboard.js`](odoo_owl_counter_widget/static/src/dashboard/dashboard.js) | Écran entier (action client) : `Layout`, services `orm` et `action`, `onWillStart` |
| [`task_chart.js`](odoo_owl_counter_widget/static/src/dashboard/task_chart.js) | Graphique Chart.js chargé à la demande : `useChart` |
| [`copy_list_view.js`](odoo_owl_counter_widget/static/src/copy_list/copy_list_view.js) | Étendre une vue liste (`js_class`) : contrôleur, boutons, lignes cochées, presse-papiers |
| [`whatsapp_link.js`](odoo_owl_counter_widget/static/src/whatsapp_link/whatsapp_link.js) | Widget de vue `<widget>` : `standardWidgetProps`, `fieldDependencies`, `registry.category("view_widgets")` |
| [`__manifest__.py`](odoo_owl_counter_widget/__manifest__.py) | Déclaration des assets `web.assets_backend` et `web.assets_unit_tests` |
| [`owl_widgets.test.js`](odoo_owl_counter_widget/static/tests/owl_widgets.test.js) | Tests JS hoot (`mountView`, `click`, `expect`) |

Utilisation dans une vue :

```xml
<field name="quantity" widget="counter" options="{'step': 5}" readonly="state == 'done'"/>
<field name="state" widget="status_badge" options="{'colors': {'done': 'success'}}"/>
<field name="message" widget="char_counter" options="{'max': 80}"/>
<field name="invoiced" widget="confirm_toggle"/>
<widget name="whatsapp_link" options="{'field': 'message'}"/>
<list js_class="owl_demo_copy_list">...</list>
```

Le bouton « Copier » a besoin d'une adresse https (ou de `localhost`) : sans elle, le navigateur refuse l'accès au presse-papiers et un message le dit. Le lien WhatsApp ouvre `wa.me` dans un nouvel onglet ; c'est l'utilisateur qui choisit le contact et envoie.

*The "Copy" button needs an https address (or `localhost`): without it the browser refuses access to the clipboard, and a message says so. The WhatsApp link opens `wa.me` in a new tab; the user picks the contact and sends the message.*

### Prérequis

- Odoo 20 (Community ou Enterprise) ; seul le module `web` est requis

### Installation

1. Copiez `odoo_owl_counter_widget` dans votre chemin d'addons.
2. Mettez à jour la liste des applications puis installez **OWL Widgets Demo**.
3. Ouvrez le menu **OWL Widgets Demo** et créez une tâche. Sur une base avec données de démonstration (option `--with-demo` en Odoo 20), quatre tâches, une par état, sont déjà présentes.

Tests JS : connecté en administrateur, ouvrez `/web/tests?filter=odoo_owl_counter_widget`. Le test Python `tests/test_js.py` les lance aussi dans Chrome headless (il est ignoré si Chrome n'est pas installé).

### Versions supportées

Une branche par version d'Odoo : [`20.0`](https://github.com/Junmodeste/odoo-owl-widgets-demo/tree/20.0) (cette branche), [`19.0`](https://github.com/Junmodeste/odoo-owl-widgets-demo/tree/19.0), [`18.0`](https://github.com/Junmodeste/odoo-owl-widgets-demo/tree/18.0), [`17.0`](https://github.com/Junmodeste/odoo-owl-widgets-demo/tree/17.0). Odoo 20 : les droits d'accès sont dans `security/ir.access.csv` (modèle `ir.access`, qui remplace `ir.model.access`) ; OWL passe en version 3 : les props se déclarent avec `props = useProps({...})` et les types `t.*` (plus de `static props` ni `defaultProps`), et les templates lisent le composant par `this` (`this.props.readonly`, `this.value`). Testé sur Odoo 20 Community (image `odoo:20` 20.0-20261112), à chaque push par GitHub Actions. La CI lance les tests Python et les tests JS hoot (Chrome headless ajouté à l'image `odoo:20`).

### Licence

[LGPL-3](LICENSE)

### Auteur

Modeste Junior Koffi — [@Junmodeste](https://github.com/Junmodeste)

## English

The `odoo_owl_counter_widget` module shows, with code commented in French, how to write OWL field widgets and a full screen for Odoo 20.
It ships `counter` (integer with − / + buttons, no buttons when read-only), `status_badge` (selection field shown as a colored badge), `char_counter` (text with a character counter), `confirm_toggle` (toggle that asks for confirmation), `whatsapp_link` (WhatsApp link with the message already written), a list with a "Copy" button and a dashboard with a chart, plus a small demo model to try them.

### What to read

| File | Topic |
|---|---|
| [`counter_field.js`](odoo_owl_counter_widget/static/src/counter_field/counter_field.js) | Component, `standardFieldProps`, `record.update()`, `extractProps`, registration in `registry.category("fields")` |
| [`counter_field.xml`](odoo_owl_counter_widget/static/src/counter_field/counter_field.xml) | OWL template, `props.readonly`, `t-on-click` |
| [`status_badge_field.js`](odoo_owl_counter_widget/static/src/status_badge_field/status_badge_field.js) | Label read from the field definition, default colors and `colors` option |
| [`char_counter_field.js`](odoo_owl_counter_widget/static/src/char_counter_field/char_counter_field.js) | Text input with `useInputField`, local state: `proxy`, `signal.ref`, `useEffect` |
| [`confirm_toggle_field.js`](odoo_owl_counter_widget/static/src/confirm_toggle_field/confirm_toggle_field.js) | Extending an Odoo widget, `useService("dialog")`, `ConfirmationDialog` |
| [`dashboard.js`](odoo_owl_counter_widget/static/src/dashboard/dashboard.js) | Full screen (client action): `Layout`, `orm` and `action` services, `onWillStart` |
| [`task_chart.js`](odoo_owl_counter_widget/static/src/dashboard/task_chart.js) | Chart.js chart loaded on demand: `useChart` |
| [`copy_list_view.js`](odoo_owl_counter_widget/static/src/copy_list/copy_list_view.js) | Extending a list view (`js_class`): controller, buttons, selected rows, clipboard |
| [`whatsapp_link.js`](odoo_owl_counter_widget/static/src/whatsapp_link/whatsapp_link.js) | `<widget>` view widget: `standardWidgetProps`, `fieldDependencies`, `registry.category("view_widgets")` |
| [`__manifest__.py`](odoo_owl_counter_widget/__manifest__.py) | `web.assets_backend` and `web.assets_unit_tests` asset declarations |
| [`owl_widgets.test.js`](odoo_owl_counter_widget/static/tests/owl_widgets.test.js) | Hoot JS tests (`mountView`, `click`, `expect`) |

### Requirements

- Odoo 20 (Community or Enterprise); only the `web` module is required

### Installation

1. Copy `odoo_owl_counter_widget` into your addons path.
2. Update the apps list and install **OWL Widgets Demo**.
3. Open the **OWL Widgets Demo** menu and create a task. On a database with demo data (`--with-demo` option in Odoo 20), four tasks, one per state, are already there.

JS tests: logged in as administrator, open `/web/tests?filter=odoo_owl_counter_widget`. The Python test `tests/test_js.py` also runs them in headless Chrome (skipped when Chrome is not installed).

### Supported versions

One branch per Odoo version: [`20.0`](https://github.com/Junmodeste/odoo-owl-widgets-demo/tree/20.0) (this branch), [`19.0`](https://github.com/Junmodeste/odoo-owl-widgets-demo/tree/19.0), [`18.0`](https://github.com/Junmodeste/odoo-owl-widgets-demo/tree/18.0), [`17.0`](https://github.com/Junmodeste/odoo-owl-widgets-demo/tree/17.0). Odoo 20: access rights live in `security/ir.access.csv` (`ir.access` model, replacing `ir.model.access`); OWL moves to version 3: props are declared with `props = useProps({...})` and `t.*` types (no more `static props` or `defaultProps`), and templates read the component through `this` (`this.props.readonly`, `this.value`). Tested on Odoo 20 Community (`odoo:20` image 20.0-20261112) on every push by GitHub Actions. CI runs the Python tests and the hoot JS tests (headless Chrome added to the `odoo:20` image).

### License

[LGPL-3](LICENSE)

### Author

Modeste Junior Koffi — [@Junmodeste](https://github.com/Junmodeste)
