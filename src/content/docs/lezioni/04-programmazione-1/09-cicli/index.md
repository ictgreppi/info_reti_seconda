---
title: "3.9 I Cicli: Panoramica"
description: "Cosa sono i cicli (iterazioni), i tre elementi indispensabili di ogni ciclo e come scegliere tra while e for."
---

### Introduzione

Immagina di dover far lampeggiare un LED **100 volte** di fila. Con gli strumenti visti finora dovresti fare copia-incolla e scrivere ben 400 righe quasi identiche:

```cpp
digitalWrite(LED_PIN, HIGH);
delay(500);
digitalWrite(LED_PIN, LOW);
delay(500);
// ...altre 396 righe uguali...
```

Scrivere codice così è lentissimo, illeggibile e impossibile da correggere. In questa breve panoramica introduciamo uno dei pilastri della programmazione: i **cicli** (o *iterazioni*), ossia i costrutti che permettono di ripetere un blocco di istruzioni molte volte scrivendolo **una sola volta**.

---

### Sviluppo dell'Argomento

#### 1. I Tre Elementi Fondamentali di Ogni Ciclo

Qualunque sia il tipo di ciclo che scegliamo in C++, per funzionare correttamente senza bloccare Arduino deve possedere sempre **tre elementi essenziali**:

1. **Una condizione di permanenza:** finché risulta vera (`true`), il ciclo continua a ripetersi.
2. **Un corpo (blocco di istruzioni):** le operazioni racchiuse tra `{ }` che vengono ripetute a ogni giro (*iterazione*).
3. **Un meccanismo di aggiornamento/uscita:** qualcosa che modifica lo stato (es. un contatore che cresce o un pulsante che viene premuto) in modo che prima o poi la condizione diventi falsa (`false`) e il ciclo si fermi.

<figure class="schema-svg">
  <svg viewBox="0 0 680 228" width="640" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schema dei tre elementi del ciclo e confronto tra while e for">
  <rect x="20" y="24" width="172" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
  <text x="106" y="49" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">1. CONDIZIONE</text>
  <text x="106" y="68" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#1e40af">Vera? Continua!</text>
  <line x1="192" y1="53" x2="242" y2="53" stroke="var(--sl-color-accent)" stroke-width="3"/>
  <polygon points="242,47 254,53 242,59" fill="var(--sl-color-accent)"/>
  <rect x="254" y="24" width="172" height="58" rx="10" fill="#0f5682" stroke="#38bdf8" stroke-width="2.5"/>
  <text x="340" y="49" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#ffffff">2. CORPO { }</text>
  <text x="340" y="68" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#c2e7ff">Istruzioni ripetute</text>
  <line x1="426" y1="53" x2="476" y2="53" stroke="var(--sl-color-accent)" stroke-width="3"/>
  <polygon points="476,47 488,53 476,59" fill="var(--sl-color-accent)"/>
  <rect x="488" y="24" width="172" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
  <text x="574" y="49" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#92400e">3. USCITA</text>
  <text x="574" y="68" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#b45309">Aggiorna stato / i++</text>
  <path d="M 574 82 L 574 115 L 106 115 L 106 91" fill="none" stroke="var(--sl-color-accent)" stroke-width="2.5" stroke-dasharray="6 4"/>
  <polygon points="100,93 106,82 112,93" fill="var(--sl-color-accent)"/>
  <text x="340" y="135" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="var(--sl-color-accent)">Ritorna a controllare la condizione (se FALSA → esce dal ciclo)</text>
  <rect x="40" y="158" width="280" height="52" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="180" y="180" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#14532d">while ("Finché...")</text>
  <text x="180" y="199" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#166534">Numero di giri NON noto in anticipo</text>
  <rect x="360" y="158" width="280" height="52" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
  <text x="500" y="180" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#4c1d95">for ("Ripeti N volte")</text>
  <text x="500" y="199" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#5b21b6">Numero di giri NOTO fin dall'inizio</text>
  </svg>
  <figcaption>Struttura universale di un ciclo (condizione → corpo → aggiornamento) e criterio di scelta tra while e for.</figcaption>
</figure>

#### 2. I Due Cicli Principali: `while` e `for`

Nelle prossime due lezioni approfondiremo i due cicli fondamentali del C++, pensati per esigenze leggermente diverse:

| Ciclo | Frase guida | Quando usarlo | Esempio tipico su Arduino |
| :--- | :--- | :--- | :--- |
| **`while`** | *"Ripeti finché..."* | Quando **non conosci in anticipo** quante iterazioni serviranno: il ciclo va avanti finché un evento o una soglia non cambia la condizione. | Aspettare finché l'utente non preme un pulsante o finché la temperatura non scende sotto 25 °C. |
| **`for`** | *"Ripeti N volte"* | Quando il **numero di ripetizioni è noto** fin dall'inizio: raccoglie inizializzazione, condizione e aggiornamento del contatore su una sola riga. | Far lampeggiare un LED esattamente 10 volte o scorrere tutti gli elementi di un array. |

:::tip[Idea chiave]
Ogni ciclo elimina il copia-incolla ripetitivo: scegli `while` quando aspetti che cambi una condizione esterna, e `for` quando sai già esattamente quante volte contare.
:::

:::caution[Errore tipico in verifica]
Dimenticare il **meccanismo di uscita** del ciclo: se nessuna istruzione dentro il blocco (o nessun sensore esterno) rende prima o poi falsa la condizione, Arduino resta intrappolato in un **ciclo infinito**!
:::

### Mettiti alla prova (Domande Flash)

<details>
  <summary><strong>1. Domanda rapida:</strong> Quali sono i tre elementi indispensabili di qualsiasi ciclo?</summary>
  <p>La <strong>condizione</strong> di permanenza, il <strong>blocco di istruzioni</strong> (corpo) da ripetere e un <strong>meccanismo di aggiornamento/uscita</strong> che faccia diventare prima o poi falsa la condizione.</p>
</details>

<details>
  <summary><strong>2. Vero o Falso:</strong> Per far lampeggiare un LED esattamente 15 volte il ciclo più adatto è <code>for</code>.</summary>
  <p><strong>Vero.</strong> Il numero di ripetizioni (15) è noto fin dall'inizio, quindi <code>for</code> è la scelta più chiara e compatta.</p>
</details>

<details>
  <summary><strong>3. Applicazione:</strong> Vuoi che Arduino attenda fermo finché un sensore di gas non rileva aria pulita. Scegli <code>while</code> o <code>for</code>?</summary>
  <p><strong><code>while</code></strong>, perché non sai in anticipo quanti secondi o quante letture serviranno prima che l'aria torni pulita.</p>
</details>

---

### Sintesi

* **Scopo dei cicli:** eseguire ripetutamente un blocco di istruzioni senza duplicare centinaia di righe di codice.
* **Anatomia del ciclo:** condizione di controllo, corpo `{ }` e aggiornamento verso l'uscita.
* **`while`:** ideale quando il numero di ripetizioni dipende da un evento e non è noto in anticipo.
* **`for`:** ideale per ripetizioni contate in cui si conosce subito il numero di iterazioni.

---

### Glossario

* **Ciclo (Iterazione):** Costrutto di controllo del flusso che ripete l'esecuzione di un blocco di istruzioni finché una determinata condizione rimane vera.
* **Iterazione:** Ogni singolo "giro" completo eseguito dal corpo di un ciclo.
* **Ciclo Infinito:** Ciclo la cui condizione non diventa mai falsa, impedendo al programma di proseguire con le istruzioni successive.
