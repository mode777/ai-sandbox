# ai-sandbox

A small zero-dependency browser todo app used as the worked example for the **[ai-factory](https://github.com/mode777/ai-factory)** template. Live demo at **https://mode777.github.io/ai-sandbox/**.

The AI factory framework (workflows, OpenSpec skills, agent roles, and scope checks) now lives in its own template repository: **[mode777/ai-factory](https://github.com/mode777/ai-factory)**.

## Try the app

Requires Node.js 24 for tests.

```bash
npm test       # node --test: unit tests for todo-store.js
npm run lint   # syntax checks for app.js, todo-store.js, tests
python3 -m http.server 8000
# open http://localhost:8000
```

The app supports adding, toggling, and deleting todos; filtering all/active/completed; clearing completed todos; a remaining count; and browser `localStorage` persistence.

## Deployment

The public demo is deployed at **https://mode777.github.io/ai-sandbox/** by `.github/workflows/deploy-todo-pages.yml` on every push/merge to `main` (and manual dispatch). It copies only the four static app files into a Pages artifact.

## Blumen für Katia

Am Morgen öffnet sich die Blüte sacht,
von Sonnenstrahlen zart und mild geweckt.
Sie trägt die Farben, die der Frühling macht,
und hat dein Lächeln längst in sich entdeckt.

So wie die Blume ihre Schönheit teilt,
mit jedem Hauch des Windes, still und frei,
ist meine Liebe, Katia, dir geweiht,
und blüht für dich in jedem Jahr aufs Neu'
