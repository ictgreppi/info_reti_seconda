---
title: "Lab 2.2 — Fading PWM, LED RGB e Buzzer Attivo"
description: "Laboratorio su uscite PWM e sintesi additiva: effetto fading su un LED, miscelazione colori con LED RGB a catodo comune su pin ~9, ~10, ~11 e segnale acustico con buzzer attivo."
---

> **Lezione teorica di riferimento:** [2.4 Uscite Digitali e PWM: LED, Barra LED, LED RGB e Buzzer Attivo](/info_reti_seconda/lezioni/02-arduino/04-uscite-digitali-pwm-rgb/)

### Obiettivi dell'Esperienza

Dopo aver acceso e spento LED in modo binario (`HIGH`/`LOW`), esploriamo la **modulazione PWM (`analogWrite`)**, la **sintesi additiva dei colori** con un **LED RGB** e i segnali acustici con il **Buzzer Attivo**. Al termine saprai:

* Scegliere correttamente i pin PWM contrassegnati dal simbolo tilde (`~`) su Arduino UNO;
* Creare un effetto luce morbida (*fading*) su un singolo LED;
* Cablare un **LED RGB a catodo comune** con **tre resistori separati da `220 Ω`** e generare colori primari e secondari insieme a un segnale sonoro del buzzer.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `1` LED singolo *(per la Parte A)*
* `1` **LED RGB a catodo comune** *(4 piedini)*
* `3` resistori da **`220 Ω`** *(uno per ciascun canale `R`, `G`, `B`)*
* `1` **Buzzer Attivo** *(cilindro nero con simbolo `+` sul coperchio)*
* Cavi jumper **Maschio–Maschio (`M–M`)**

#### Tabella dei Collegamenti (Pinout — Parte B completa)

| Componente / Canale | Pin di Arduino UNO | Resistore | Collegamento verso `GND` |
| :--- | :--- | :--- | :--- |
| **LED singolo** *(solo Parte A)* | Pin PWM **`~9`** | `1 × 220 Ω` | Catodo su rail blu `GND` |
| **LED RGB — Rosso (`R`)** | Pin PWM **`~9`** | `1 × 220 Ω` | — |
| **LED RGB — Catodo Comune** | — | **Nessuno** | Piedino **più lungo** direttamente su rail blu `GND` |
| **LED RGB — Verde (`G`)** | Pin PWM **`~10`** | `1 × 220 Ω` | — |
| **LED RGB — Blu (`B`)** | Pin PWM **`~11`** | `1 × 220 Ω` | — |
| **Buzzer Attivo** | Pin digitale **`D7`** (`+`) | Nessuno | Polo `−` (piedino corto) su rail blu `GND` |

![Schema di cablaggio Lab 2.2: LED RGB a catodo comune su pin PWM ~9, ~10, ~11 con 3 resistori da 220 Ω e Buzzer Attivo su D7](/info_reti_seconda/immagini/circuiti/lab-2-2-rgb-buzzer.svg)
*Schema di cablaggio della Parte B completa: LED RGB a catodo comune (`R → ~9`, `G → ~10`, `B → ~11` con 3 resistori separati da `220 Ω`, catodo lungo su `GND`) e Buzzer su `D7`.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

#### Parte A — Effetto Luce Morbida (*Fading*) con PWM su `~9`

1. Su **Tinkercad Circuits**, collega `GND` di Arduino al rail blu `−` della breadboard e monta **un solo LED** con resistore da **`220 Ω`** sul pin PWM **`~9`**.
2. Apri **Codice → Testo** e incolla lo sketch del *fading*. Le due righe `for` variano gradualmente il valore passato ad `analogWrite()` da `0` (spento) fino a `255` (massima luce) e poi di nuovo fino a `0`:

```cpp
// Lab 2.2 - Parte A: Fading PWM su pin ~9
const int PIN_LED = 9; // Pin con tilde (~) abilitato al PWM

void setup() {
  pinMode(PIN_LED, OUTPUT);
}

void loop() {
  // Aumenta gradualmente la luminosità da 0 a 255
  for (int lum = 0; lum <= 255; lum = lum + 5) {
    analogWrite(PIN_LED, lum);
    delay(25);
  }

  // Riduce gradualmente la luminosità da 255 a 0
  for (int lum = 255; lum >= 0; lum = lum - 5) {
    analogWrite(PIN_LED, lum);
    delay(25);
  }
}
```

3. Avvia la simulazione e verifica che il LED si accenda e si spenga dolcemente come un "respiro", senza alcun avviso di sovracorrente.

#### Parte B — LED RGB a 6 Colori + Segnale Acustico su `D7`

1. Ferma la simulazione e rimuovi il LED singolo. Inserisci un **LED RGB** sulla breadboard (su 4 colonne consecutive). Passa il mouse sopra i 4 piedini su Tinkercad per leggere le etichette **`Rosso`**, **`Catodo`**, **`Blu`**, **`Verde`** *(attenzione: su Tinkercad `Blu` e `Verde` possono essere in ordine diverso rispetto al LED fisico del banco — controlla sempre le etichette!)*.
2. Collega il **Catodo** al rail blu `GND` e i tre canali colore tramite **tre resistori da `220 Ω` separati** ai pin PWM **`~9` (Rosso)**, **`~10` (Verde)** e **`~11` (Blu)**.
3. Aggiungi il componente **Piezo** di Tinkercad collegando il polo positivo al pin **`D7`** e il polo negativo al rail blu **`GND`**.
4. Carica lo sketch qui sotto per ciclare i **6 colori** (**Rosso, Verde, Blu, Giallo, Ciano, Magenta**) accompagnati da un breve segnale acustico a fine ciclo:

```cpp
// Lab 2.2 - Parte B (Versione Tinkercad): LED RGB 6 colori + Piezo su D7
const int PIN_R    = 9;
const int PIN_G    = 10;
const int PIN_B    = 11;
const int PIN_BUZZ = 7;

void setup() {
  pinMode(PIN_R, OUTPUT);
  pinMode(PIN_G, OUTPUT);
  pinMode(PIN_B, OUTPUT);
  pinMode(PIN_BUZZ, OUTPUT);
}

void loop() {
  // 1. ROSSO
  analogWrite(PIN_R, 255); analogWrite(PIN_G, 0);   analogWrite(PIN_B, 0);
  delay(800);

  // 2. VERDE
  analogWrite(PIN_R, 0);   analogWrite(PIN_G, 255); analogWrite(PIN_B, 0);
  delay(800);

  // 3. BLU
  analogWrite(PIN_R, 0);   analogWrite(PIN_G, 0);   analogWrite(PIN_B, 255);
  delay(800);

  // 4. GIALLO (Rosso + Verde)
  analogWrite(PIN_R, 255); analogWrite(PIN_G, 255); analogWrite(PIN_B, 0);
  delay(800);

  // 5. CIANO (Verde + Blu)
  analogWrite(PIN_R, 0);   analogWrite(PIN_G, 255); analogWrite(PIN_B, 255);
  delay(800);

  // 6. MAGENTA (Rosso + Blu)
  analogWrite(PIN_R, 255); analogWrite(PIN_G, 0);   analogWrite(PIN_B, 255);
  delay(800);

  // Breve segnale acustico di fine ciclo (su Tinkercad il Piezo usa tone)
  tone(PIN_BUZZ, 1000, 150);
  delay(300);
}
```

5. Avvia la simulazione, verifica tutti e 6 i colori, ascolta il segnale acustico, controlla che non ci siano errori e **salva uno screenshot** del circuito funzionante.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

#### 1. Controllo Polarità e Cablaggio (a scheda SCOLLEGATA!)

* **Identifica il LED RGB fisico del kit:** osserva i 4 piedini. Il **piedino più lungo** è il **Catodo Comune (`GND`)**. Tenendolo come secondo piedino da sinistra, l'ordine standard è **`R` – `GND` – `G` – `B`**. Inserisci i 4 reofori su 4 colonne adiacenti della breadboard.
* **Regola dei 3 resistori:** monta sempre **tre resistori da `220 Ω` separati** (uno su `R → ~9`, uno su `G → ~10`, uno su `B → ~11`) e **nessun resistore** sul catodo comune verso `GND`.
* **Controlla il Buzzer Attivo:** guarda il segno **`+`** stampato sul coperchio (corrisponde al piedino più lungo) e collegalo a **`D7`**; collega il piedino corto `−` al rail blu `GND`. *(Se sul coperchio c'è ancora l'adesivo protettivo di carta, puoi lasciarlo per avere un volume più gradevole in classe!)*

:::note[Tinkercad vs Banco Reale — Buzzer Piezo vs Buzzer Attivo]
Su **Tinkercad** il componente *Piezo* è un trasduttore passivo e quindi per suonare richiede la funzione `tone(PIN_BUZZ, 1000, 150);`.
Nel **nostro kit di laboratorio**, invece, utilizziamo un **Buzzer Attivo** con oscillatore interno: quando trasferisci lo sketch in **Arduino IDE 2**, sostituisci la riga `tone(...)` finale con un semplice segnale digitale `HIGH` / `LOW`:
```cpp
  // Breve segnale acustico sul Buzzer Attivo reale
  digitalWrite(PIN_BUZZ, HIGH);
  delay(150);
  digitalWrite(PIN_BUZZ, LOW);
  delay(300);
```
Inoltre, controlla sempre i colori reali del tuo LED RGB: se vedi Blu e Verde scambiati rispetto allo sketch, basta invertire i due cavetti sui pin `~10` e `~11`!
:::

#### 2. Caricamento con Arduino IDE 2 e Collaudo

1. Collega Arduino UNO al PC via USB e apri **Arduino IDE 2**.
2. Incolla lo sketch (aggiornando la parte finale del Buzzer Attivo con `digitalWrite`), seleziona **`Arduino UNO`** e la porta **`COM`**.
3. Clicca **`✓ Verifica`** e poi **`→ Carica`**.
4. Verifica dal vivo la sequenza dei 6 colori (puoi appoggiare un pezzetto di carta bianca sopra la cupola del LED RGB per vedere ancora meglio i colori mescolati!) e il breve "bip" finale.

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot del circuito LED RGB + Piezo funzionante su Tinkercad senza avvisi di sovracorrente.
* [ ] Montaggio reale con **3 resistori da `220 Ω` separati** su `~9`, `~10`, `~11` e catodo lungo direttamente a `GND`.
* [ ] Sequenza reale dei 6 colori (Rosso, Verde, Blu, Giallo, Ciano, Magenta) + "bip" del Buzzer Attivo verificati sul banco.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché per pilotare un LED RGB con <code>analogWrite()</code> dobbiamo usare proprio pin come <code>~9</code>, <code>~10</code> e <code>~11</code> invece di <code>D4</code>, <code>D7</code> e <code>D8</code>?</summary>
  <p>Perché su Arduino UNO solo i 6 pin contrassegnati dalla tilde (<code>~3, ~5, ~6, ~9, ~10, ~11</code>) dispongono dell'hardware <strong>PWM</strong>. Su un pin normale, <code>analogWrite()</code> non sfuma la luminosità ma commuta bruscamente tra spento e acceso.</p>
</details>

<details>
  <summary><strong>2.</strong> Perché non si deve collegare un unico resistore da <code>220 Ω</code> sul piedino comune <code>GND</code> del LED RGB?</summary>
  <p>Perché i tre LED interni hanno tensioni di soglia diverse (circa <code>2 V</code> il rosso contro <code>3,2 V</code> verde e blu): condividendo un solo resistore, il canale rosso "ruberebbe" corrente agli altri due, falsando completamente i colori combinati.</p>
</details>

<details>
  <summary><strong>3.</strong> Quale combinazione di valori <code>(R, G, B)</code> produce la luce <strong>bianca</strong> e quale spegne completamente il LED RGB?</summary>
  <p>Con <code>(255, 255, 255)</code> tutti e tre i canali sono al massimo e si ottiene il <strong>bianco</strong> (sintesi additiva); con <code>(0, 0, 0)</code> il LED RGB è completamente <strong>spento</strong>.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Sperimenta valori intermedi tra `0` e `255` e aggiungi alla sequenza almeno **due colori personalizzati** a tua scelta — per esempio **Arancione** (`R=255, G=70, B=0`), **Viola** (`R=160, G=0, B=220`) oppure **Acquamarina** (`R=0, G=220, B=140`) — chiudendo il ciclo con un doppio segnale acustico (*bip-bip*)!

*Nota tecnica per Tinkercad:* su Arduino UNO la funzione `tone()` utilizza internamente lo stesso timer (Timer2) del PWM sui pin `~3` e `~11`. Se su Tinkercad usi sfumature intermedie sul canale Blu (`1–254`) insieme a `tone()`, sposta il filo del canale Blu sul pin PWM **`~6`** (`PIN_B = 6`). Sul banco reale con il Buzzer Attivo pilotato da `digitalWrite()` il pin `~11` funziona invece normalmente!
:::
