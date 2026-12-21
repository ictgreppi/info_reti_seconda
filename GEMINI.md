# GEMINI.md — Linee Guida del Progetto `info_reti_seconda`

Sito didattico **Astro 6 + Starlight** per il corso di **Scienze e Tecnologie Applicate (STA)** — **Classe 2ª Informatica e Reti (studenti 15–16 anni)**, IISS Alessandro Greppi (Prof. Privitera), pubblicato su GitHub Pages (`https://ictgreppi.github.io/info_reti_seconda`).

Per tutti gli standard editoriali, grafici e tecnici di base fare riferimento anche alla skill `didattica-starlight`.

---

## 1. Scelte Didattiche e Strutturali Vincolanti

* **Target e durata:** lezioni calibrate per **1 ora d'aula** (studenti di 2ª superiore, 15–16 anni), chiare, rigorose, ricche di metafore concrete e ottimizzate per la proiezione alla LIM.
* **Organizzazione dei moduli:** `src/content/docs/lezioni/<modulo>/` contiene `00-overview.md`, le lezioni numerate `<N>.<K>`, il ripasso generale (`<N> Ripasso Generale (Moduli <N>.1 - <N>.<K>)`) e il **sottomodulo `lab/`**.
* **Laboratori come sottomoduli `lab/`:** mantenere sempre i laboratori dentro `lezioni/<modulo>/lab/` (esposti nella sidebar come `🧪 Laboratorio Modulo N` con `collapsed: false`), **non** spostarli in una sezione separata globale. Ogni scheda di laboratorio segue il metodo in **2 fasi**: **Fase 1 — Simulazione su Tinkercad Circuits → Fase 2 — Realizzazione su Breadboard / Arduino Reale**.
* **Nessuna sezione di Educazione Civica:** in 2ª STA non è prevista e non va aggiunta.
* **Zero marchi commerciali di kit:** non citare mai marche di kit (né *Freenove* né *Elegoo*) in lezioni, laboratori, ripassi o widget. Riferirsi sempre ad **Arduino UNO** (o *scheda compatibile UNO R3*) e al *"nostro kit di laboratorio"*.

---

## 2. Standard Editoriali delle Lezioni

* **Struttura obbligatoria nell'ordine:**
  1. `### Introduzione`
  2. `### Sviluppo dell'Argomento` (sottotitoli numerati `#### 1. ...`, tabelle comparative, schemi `.schema-svg` e widget LIM)
  3. Box Starlight: almeno `:::tip[Idea chiave]` e `:::caution[Errore tipico in verifica]` (più `:::tip[Esperienza di Laboratorio]` verso `lab/`)
  4. `### Mettiti alla prova (Domande Flash)` — 3 `<details>` con risposta nascosta
  5. `### Sintesi` (4–6 punti)
  6. `### Glossario`
* **Frontmatter YAML:** racchiudere sempre tra virgolette `"..."` `title` e `description` (obbligatorio se contengono `: `).
* **Niente LaTeX (`$...$`):** usare backtick, Unicode (`²`, `³`, `×`, `≥`, `≈`, `→`, `Ω`) o `<sup>`/`<sub>`.
* **Niente backtick crudi dentro tag HTML:** all'interno di `<p>...</p>` o `<summary>...</summary>` (specie nei file `.mdx`) usare sempre `<code>...</code>` al posto dei backtick `` `...` ``.
* **Pipe nelle tabelle Markdown:** escapare `|` come `\|` (es. `` `\|\|` ``) all'interno delle celle delle tabelle.

---

## 3. Standard Tecnici, Grafica e Widget LIM

* **Tema e layout:** palette **Matrix Terminale Curato** (`src/styles/custom.css`, dark/light Salva-LIM), font `Atkinson Hyperlegible` + `JetBrains Mono`, corpo testo al `100%`, cassetto `📑 Indice` desktop a scomparsa (`tableOfContents` livelli 2–4), barra LIM in `MenuToggle.astro`, stampa centralizzata in `PageFooter.astro` e badge ultima revisione `RevisionBadge.astro` in home (`src/content/docs/index.mdx`).
* **Changelog e data di revisione (Regola netta Sì / No):**
  * **SÌ (obbligatorio aggiornare `src/data/changelog.json` in cima prima della build):** nuove lezioni, moduli, ripassi, laboratori, infografiche, simulatori LIM, correzioni disciplinari/esercizi/codice, ristrutturazioni rilevanti del percorso o grandi funzioni nuove per lo studio (`"date": "YYYY-MM-DD"`, `"version"`, `"changes"` in italiano chiaro; accodare in `changes` se la prima voce ha già la data odierna).
  * **NO (non toccare `changelog.json`, solo su Git):** piccoli ritocchi estetici/CSS (contrasto tema chiaro/scuro, spaziature, bordi, allineamenti), refactoring interni, aggiornamenti di configurazione/dipendenze o `GEMINI.md`.
* **Nessuna barra di avanzamento nell'header:** non inserire `ScrollProgress` o override di `SiteTitle` con barre orizzontali nell'header; mai inserire `<button onclick="window.print()">` inline nei `.md`/`.mdx`.
* **Schemi SVG inline (`<figure class="schema-svg">`):** **indentazione massima di 2 spazi** su tutti i tag interni e **zero righe vuote** dentro `<figure>...</figure>` (evita blocchi `<pre>` accidentali).
* **Widget LIM (`src/components/lim/*.astro`):** importati in file `.mdx`, contenitore radice con `class="widget-lim not-content no-print"`, stato isolato per `id`, pulsanti `min-height: 40px`, colori via variabili CSS compatibili dark/light.
* **Tabelle GFM in MDX:** mantenere `markdown: { gfm: true }` in `astro.config.mjs` (necessario con Astro `6.4.x` + `@astrojs/mdx 5.0.x`).

---

## 4. Build, CI e Verifica Obbligatoria

* **Build locale (Windows PowerShell):** `$env:ASTRO_TELEMETRY_DISABLED="1"; npm run build`
* **Compatibilità GitHub Actions (`pnpm`):** non rimuovere `starlight-theme-nova` né alterare `package.json` senza rigenerare `pnpm-lock.yaml`.
* **Controlli obbligatori prima di concludere ogni intervento:**
  1. `src/data/changelog.json` aggiornato se la modifica è sostanziale (regola Sì/No; non sporcarlo per soli ritocchi CSS/estetici).
  2. `npm run build` completata con `0` errori.
  3. `0` link interni o immagini rotte, `0` riferimenti a marchi commerciali, `0` tabelle GFM non parsate (`| :--- |`), `0` `<pre>` dentro `<figure class="schema-svg">`, `0` backtick crudi in `<p>`/`<summary>`, `0` residui mojibake UTF-8.
