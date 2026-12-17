---
title: "Lab 2.3 — Pulsante Sicuro: Flottante, Pull-Down e INPUT_PULLUP"
description: "Esperienza di laboratorio sugli ingressi digitali: confronto tra ingresso flottante, resistore di Pull-Down da 10 kΩ e modalità software INPUT_PULLUP con pulsante, switch a slitta e sensore di vibrazione."
---

> **Lezione teorica di riferimento:** [2.5 Ingressi Digitali: Pulsanti, Interruttori e Pull-Up / Pull-Down](/info_reti_seconda/lezioni/02-arduino/05-ingressi-digitali-pulsanti/)

### Obiettivi dell'Esperienza

In questo laboratorio rendiamo Arduino **interattivo** collegando un ingresso digitale con `digitalRead()`. Metteremo a confronto sul campo le due tecniche corrette per eliminare i falsi segnali di un ingresso flottante — prima via hardware con **Pull-Down `10 kΩ`** e poi via software con **`INPUT_PULLUP`** — e proveremo come lo stesso circuito funzioni con tre dispositivi diversi del nostro kit.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `1` **pulsante tattile a 4 pin**
* `1` LED + `1` resistore da **`220 Ω`**
* `1` resistore da **`10 kΩ`** *(codice colori 4 bande: Marrone – Nero – Arancione)* — *usato nello Step A*
* `1` **interruttore a slitta** (3 pin) oppure `1` **sensore di vibrazione** *(per la prova finale sul banco)*
* Cavi jumper **Maschio–Maschio (`M–M`)**

#### Tabella dei Collegamenti (Confronto Step A vs Step B)

| Elemento | Step A — Pull-Down esterno (`10 kΩ`) | Step B — `INPUT_PULLUP` (più semplice!) |
| :--- | :--- | :--- |
| **LED di uscita** | `D9` → `220 Ω` → Anodo LED → Catodo su `GND` | `D9` → `220 Ω` → Anodo LED → Catodo su `GND` |
| **Lato 1 del pulsante** | Collegato al rail rosso **`+5 V`** | Collegato al rail blu **`GND`** |
| **Lato 2 del pulsante** | Collegato a **`D2`** + resistore **`10 kΩ` verso `GND`** | Collegato direttamente a **`D2`** *(nessun resistore esterno!)* |
| **`pinMode` nello sketch** | `pinMode(2, INPUT);` | `pinMode(2, INPUT_PULLUP);` |
| **Condizione di pressione** | `stato == HIGH` *(logica diretta)* | `stato == LOW` *(logica invertita)* |

![Schema di cablaggio Lab 2.3: confronto su breadboard tra pulsante Pull-Down esterno da 10 kΩ e modalità INPUT_PULLUP senza resistori esterni](/info_reti_seconda/immagini/circuiti/lab-2-3-pulsante-pulldown-vs-pullup.svg)
*Confronto visivo tra lo Step A (Pull-Down esterno `10 kΩ` con logica diretta `HIGH`) e lo Step B (`INPUT_PULLUP` diretto su `GND` con logica invertita `LOW`).*

---

### Fase 1 — Simulazione su Tinkercad Circuits

#### Step A — Pulsante con Resistore di Pull-Down (`10 kΩ`, Logica Diretta)

1. Su **Tinkercad Circuits**, collega **`5V`** di Arduino al rail rosso `+` e **`GND`** al rail blu `−` della breadboard.
2. Monta il **LED** con il resistore da **`220 Ω`** sul pin **`D9`** verso il rail `GND`.
3. Posiziona il **pulsante a 4 pin a cavallo del canale centrale** della breadboard (due piedini nella fascia superiore `a–e`, due nella fascia inferiore `f–j`):
   * Collega un piedino del lato superiore al rail **`+5 V`**;
   * Collega il piedino sul lato inferiore (stessa colonna o diagonale) al pin digitale **`D2`**;
   * Sulla **stessa colonna di `D2`**, aggiungi il resistore da **`10 kΩ`** collegato verso il rail **`GND`** (questo è il resistore di *Pull-Down*).
4. Apri **Codice → Testo** e inserisci lo sketch in **logica diretta**:

```cpp
// Lab 2.3 - Step A: Pulsante con Pull-Down esterno da 10 kOhm (logica diretta)
const int PIN_BTN = 2;
const int PIN_LED = 9;

void setup() {
  pinMode(PIN_BTN, INPUT);
  pinMode(PIN_LED, OUTPUT);
}

void loop() {
  int stato = digitalRead(PIN_BTN);

  if (stato == HIGH) {         // Premuto = 5V (HIGH)
    digitalWrite(PIN_LED, HIGH);
  } else {
    digitalWrite(PIN_LED, LOW);
  }
}
```

5. Avvia la simulazione e tieni cliccato il pulsante: il LED su `D9` deve accendersi quando premi e spegnersi subito quando rilasci, senza avvisi né cortocircuiti.

#### Step B — Semplificazione con `INPUT_PULLUP` (Logica Invertita)

Ora rendiamo il circuito molto più pulito sfruttando il resistore interno da `~20 kΩ` presente nel microcontrollore di Arduino UNO:

1. Ferma la simulazione. **Rimuovi** il filo rosso tra pulsante e `+5 V` e **rimuovi** il resistore da `10 kΩ`.
2. Collega quel lato libero del pulsante direttamente al rail blu **`GND`** (l'altro lato resta collegato al pin **`D2`**).
3. Modifica soltanto **due righe** nello sketch (`INPUT_PULLUP` e controllo su `LOW`):

```cpp
// Lab 2.3 - Step B: Pulsante con INPUT_PULLUP interno (logica invertita)
const int PIN_BTN = 2;
const int PIN_LED = 9;

void setup() {
  pinMode(PIN_BTN, INPUT_PULLUP); // Attiva il resistore di pull-up interno
  pinMode(PIN_LED, OUTPUT);
}

void loop() {
  int stato = digitalRead(PIN_BTN);

  if (stato == LOW) {             // Logica invertita: premuto = GND (LOW)!
    digitalWrite(PIN_LED, HIGH);
  } else {
    digitalWrite(PIN_LED, LOW);
  }
}
```

4. Avvia la simulazione, verifica che il comportamento visivo del LED sia identico allo Step A (acceso solo mentre premi) e **salva uno screenshot** del circuito `INPUT_PULLUP` funzionante.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

#### 1. Cablaggio a Scheda Scollegata e Prova "Live" dell'Ingresso Flottante

1. A cavo USB **scollegato**, monta il LED con resistore da `220 Ω` su `D9` e il pulsante **a cavallo del canale centrale** nella configurazione **Step A** (Pull-Down `10 kΩ`).
2. Collega la USB, carica lo sketch dello **Step A** con **Arduino IDE 2** (`✓ Verifica` → `→ Carica`) e verifica che il pulsante funzioni in modo stabile.
3. **Esperimento di 10 secondi (Flottante dal vivo!):** sfila per un attimo il resistore da `10 kΩ` dalla breadboard lasciando lo sketch su `pinMode(2, INPUT)`. Prova ad avvicinare il dito al filo del pin `D2` o a sfiorare la guaina: vedrai il LED accendersi, spegnersi o sfarfallare in modo casuale! Hai appena visto dal vivo perché un ingresso digitale non va **mai** lasciato flottante.

#### 2. Passaggio Definitivo a `INPUT_PULLUP` e Prova Multi-Dispositivo

1. Scollega il cavo USB, rimuovi il filo `+5 V` e il resistore `10 kΩ`, collega il pulsante tra **`D2`** e **`GND`**, ricollega la USB e carica lo sketch dello **Step B (`INPUT_PULLUP`)** con Arduino IDE 2. Verifica che il LED ora sia perfettamente stabile anche avvicinando la mano!
2. **Prova finale — Cambia dispositivo senza cambiare una riga di codice:**
   * Scollega la USB, sfila il pulsante e inserisci al suo posto lo **switch a slitta** (collegando il pin centrale **`COM`** a `D2` e uno dei due pin laterali a `GND`): ricollegando la USB vedrai che la luce ora resta **stabilmente accesa o spenta** a seconda della posizione della levetta.
   * In alternativa, inserisci il **sensore di vibrazione** tra `D2` e `GND`: dando un piccolo colpetto sul banco vedrai il LED lampeggiare a ogni scossa!

:::note[Tinkercad vs Banco Reale — Perché su Tinkercad il flottante non sfarfalla?]
Nel simulatore matematico di **Tinkercad** non esistono lampade al neon, Wi-Fi o elettricità statica delle mani: per questo un ingresso lasciato scollegato sembra spesso tranquillo in simulazione. Sul **banco reale**, invece, un filo scollegato su un pin `INPUT` si comporta come una vera antenna radio e genera errori continui — ecco perché la prova dal vivo con `INPUT_PULLUP` è fondamentale!
:::

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot del circuito `INPUT_PULLUP` funzionante su Tinkercad.
* [ ] Osservazione sul banco dell'effetto flottante (10 s) e successiva stabilizzazione con `INPUT_PULLUP`.
* [ ] Test finale funzionante con pulsante **e** almeno un secondo dispositivo tra switch a slitta o sensore di vibrazione.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché il pulsante a 4 pin va sempre montato a cavallo del canale centrale della breadboard?</summary>
  <p>Perché i suoi 4 piedini sono uniti internamente a coppie lungo i due lati: posizionandolo a cavallo del solco isolante e collegando i fili su lati opposti siamo sicuri di interrompere davvero il circuito quando il pulsante è rilasciato.</p>
</details>

<details>
  <summary><strong>2.</strong> Quando passi da Pull-Down esterno a <code>INPUT_PULLUP</code>, quali due cose devi ricordare di cambiare?</summary>
  <p>1) Nel cablaggio: il pulsante si collega tra il pin e <strong><code>GND</code></strong> (togliendo <code>+5 V</code> e resistore esterno); 2) nel codice: <code>pinMode(pin, INPUT_PULLUP)</code> e condizione invertita <strong><code>stato == LOW</code></strong> quando premuto.</p>
</details>

<details>
  <summary><strong>3.</strong> Qual è la differenza pratica tra un pulsante tattile e uno switch a slitta collegati allo stesso sketch <code>INPUT_PULLUP</code>?</summary>
  <p>Il pulsante ha un contatto <strong>momentaneo</strong> (chiude solo finché tieni premuto il dito), mentre lo switch a slitta è <strong>bistabile</strong> (mantiene la posizione ON o OFF anche dopo averlo lasciato).</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Aggiungi un **secondo pulsante** sul pin **`D3`** (sempre con `INPUT_PULLUP` verso `GND`) e un **secondo LED** con resistore `220 Ω` sul pin **`D10`**. Aggiorna lo sketch in modo che ciascun pulsante comandi il proprio LED in modo indipendente!
:::
