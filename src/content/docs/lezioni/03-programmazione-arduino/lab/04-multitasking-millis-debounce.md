---
title: "Lab 3.4 — Multitasking Senza delay(): Due Compiti Paralleli con millis() e Debounce"
description: "Laboratorio in due fasi (Tinkercad Circuits e banco reale) su millis() e antirimbalzo software: confronto diretto tra sketch bloccato da delay() e versione reattiva con LED lampeggiante indipendente e lampada controllata da pulsante con debounce da 50 ms."
---

> **Lezione teorica di riferimento:** [3.7 Tempo Non Bloccante con millis() e Antirimbalzo](/info_reti_seconda/lezioni/03-programmazione-arduino/07-millis-e-debounce/)

### Obiettivi dell'Esperienza

Provare **prima il problema e poi la soluzione**: toccherai con mano perché `delay()` rende un circuito inutilizzabile quando ci sono un LED lampeggiante e un pulsante insieme, e poi riscriverai lo stesso circuito usando **`millis()`** e un **debounce da `50 ms`**. Al termine saprai:

* Dimostrare sperimentalmente che `delay()` fa perdere le pressioni di un pulsante;
* Far funzionare **due LED in parallelo** (uno che lampeggia da solo ogni `600 ms`, l'altro acceso/spento all'istante da un pulsante) senza usare nemmeno un `delay()`;
* Implementare un **antirimbalzo software (`50 ms`)** per contare esattamente `1` clic per ogni pressione fisica reale sul Monitor Seriale.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `2` LED di colore diverso: **`1` LED Verde** (lampeggio automatico) e **`1` LED Giallo o Rosso** (lampada comandata dal pulsante)
* `2` resistori da **`220 Ω`** *(uno per ciascun LED)*
* `1` **pulsante a 4 pin**
* Cavi jumper **Maschio–Maschio (`M–M`)**

#### Tabella dei Collegamenti (Pinout)

| Componente | Pin di Arduino UNO | Resistore | Collegamento verso `GND` |
| :--- | :--- | :--- | :--- |
| **LED 1 — Verde (Lampeggio auto)** | Pin digitale **`D8`** | `1 × 220 Ω` | Catodo su rail blu **`GND`** |
| **LED 2 — Rosso/Giallo (Lampada)** | Pin digitale **`D9`** | `1 × 220 Ω` | Catodo su rail blu **`GND`** |
| **Pulsante Lampada** | Pin digitale **`D2`** | Nessuno (`INPUT_PULLUP`) | Secondo lato del pulsante su **`GND`** |

![Schema di cablaggio su breadboard: LED verde lampeggio automatico su D8, LED giallo lampada su D9 con 2 resistori da 220 Ω e pulsante su D2](/info_reti_seconda/immagini/circuiti/lab-3-4-multitasking-millis.svg)

*Schema visivo del cablaggio su breadboard: LED Verde automatico su `D8`, LED Lampada su `D9` (ciascuno con resistore da `220 Ω`) e pulsante `INPUT_PULLUP` su `D2`.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

1. Su **Tinkercad Circuits**, collega `GND` di Arduino al rail blu `−` della breadboard.
2. Monta il **LED Verde** sul pin **`D8`** e il **LED Rosso/Giallo** sul pin **`D9`**, ciascuno in serie a un resistore da **`220 Ω`**.
3. Monta il **Pulsante** a cavallo del solco centrale tra il pin **`D2`** e **`GND`**.

#### Parte A — Il Problema: lo Sketch "Sordo" con `delay()`

Carica prima questo breve sketch **difettoso** per osservare dal vivo il limite di `delay()`:

```cpp
// Lab 3.4 - Parte A (VERSIONE BLOCCANTE CON delay - DA NON USARE!)
const int LED_AUTO    = 8;
const int LED_LAMPADA = 9;
const int PIN_BTN     = 2;

void setup() {
  pinMode(LED_AUTO, OUTPUT);
  pinMode(LED_LAMPADA, OUTPUT);
  pinMode(PIN_BTN, INPUT_PULLUP);
}

void loop() {
  // Controlla il pulsante solo per 1 microsecondo all'inizio del giro...
  if (digitalRead(PIN_BTN) == LOW) {
    digitalWrite(LED_LAMPADA, HIGH);
  } else {
    digitalWrite(LED_LAMPADA, LOW);
  }

  // ...e poi resta BLOCCATO per 2 secondi interi!
  digitalWrite(LED_AUTO, HIGH);
  delay(1000);
  digitalWrite(LED_AUTO, LOW);
  delay(1000);
}
```

Avvia la simulazione e prova a fare clic brevi sul pulsante: noterai che **quasi tutte le pressioni vengono ignorate** perché Arduino è quasi sempre congelato dentro `delay(1000)`!

#### Parte B — La Soluzione Reattiva: `millis()` + Debounce (`50 ms`)

Ora ferma la simulazione e sostituisci lo sketch con la versione **non bloccante**:

```cpp
// Lab 3.4 - Parte B: Due Compiti Paralleli con millis() + Debounce 50 ms
const int LED_AUTO    = 8;
const int LED_LAMPADA = 9;
const int PIN_BTN     = 2;

// Tempi in millisecondi (unsigned long obbligatorio per millis!)
const unsigned long INTERVALLO_BLINK = 600;
const unsigned long TEMPO_DEBOUNCE   = 50;

// Variabili globali per il Compito 1 (Lampeggio automatico)
unsigned long ultimoBlink = 0;
bool statoLedAuto = LOW;

// Variabili globali per il Compito 2 (Pulsante + Lampada + Contatore)
unsigned long ultimaPressione = 0;
bool ultimoStatoBtn = HIGH; // INPUT_PULLUP: a riposo è HIGH
bool statoLampada = LOW;
int contatoreClick = 0;

void setup() {
  Serial.begin(9600);
  pinMode(LED_AUTO, OUTPUT);
  pinMode(LED_LAMPADA, OUTPUT);
  pinMode(PIN_BTN, INPUT_PULLUP);
  Serial.println("Sistema reattivo avviato (ZERO delay)!");
}

void loop() {
  unsigned long ora = millis();

  // --- COMPITO 1: LED Verde lampeggia ogni 600 ms senza bloccare nulla ---
  if (ora - ultimoBlink >= INTERVALLO_BLINK) {
    ultimoBlink = ora;
    statoLedAuto = !statoLedAuto;
    digitalWrite(LED_AUTO, statoLedAuto);
  }

  // --- COMPITO 2: Pulsante letto migliaia di volte al secondo con debounce 50 ms ---
  bool statoAttualeBtn = digitalRead(PIN_BTN);

  // Scatta solo nel momento esatto in cui il pulsante viene premuto (HIGH -> LOW)
  // e solo se sono passati almeno 50 ms dall'ultimo fronte valido
  if (ultimoStatoBtn == HIGH && statoAttualeBtn == LOW && (ora - ultimaPressione >= TEMPO_DEBOUNCE)) {
    ultimaPressione = ora;
    statoLampada = !statoLampada;
    contatoreClick++;

    digitalWrite(LED_LAMPADA, statoLampada);
    Serial.print("Click #");
    Serial.print(contatoreClick);
    Serial.print(" -> Lampada: ");
    Serial.println(statoLampada ? "ACCESA" : "SPENTA");
  }

  // Memorizza lo stato per rilevare il prossimo cambio al giro successivo
  ultimoStatoBtn = statoAttualeBtn;
}
```

4. Avvia la simulazione e apri il **Monitor Seriale**:
   * il LED Verde lampeggia regolarmente ogni `600 ms`;
   * ogni singolo clic sul pulsante accende/spegne il LED Rosso/Giallo **all'istante** (zero ritardi!) e incrementa `Click #` esattamente di `+1`;
   * **salva uno screenshot** del circuito e del Monitor Seriale funzionanti.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

#### 1. Cablaggio sul Banco (a scheda SCOLLEGATA!)

1. Monta i 2 LED sui pin **`D8`** e **`D9`** con i rispettivi resistori da **`220 Ω`** e i catodi sul rail blu `GND`.
2. Monta il pulsante a 4 pin a cavallo del solco centrale tra **`D2`** e **`GND`**.

#### 2. Caricamento con Arduino IDE 2 e Prova del Debounce Reale

1. Collega Arduino UNO via USB e carica prima la **Parte B** su **Arduino IDE 2**.
2. Apri il **Monitor Seriale** (`9600 baud`) e premi 10 volte il pulsante fisico: verifica che `Click #` arrivi esattamente a `10` e che il LED Verde continui a lampeggiare senza mai rallentare o fermarsi.
3. **Esperimento facoltativo sul banco:** prova a impostare temporaneamente `TEMPO_DEBOUNCE = 0` e ricarica lo sketch sul pulsante reale — potresti vedere il rimbalzo meccanico dal vivo (un solo clic che fa scattare il contatore di `+2` o `+3`!). Poi ripristina subito `50`.

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Confronto verificato su Tinkercad tra Parte A (`delay`) e Parte B (`millis()` + debounce) con screenshot finale.
* [ ] Montaggio reale con `2` LED + `2 × 220 Ω` + pulsante su `D2` (`INPUT_PULLUP`).
* [ ] Conteggio preciso `1 pressione = +1 click` sul Monitor Seriale mentre il LED Verde lampeggia in parallelo.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché nella Parte B abbiamo controllato sia <code>ultimoStatoBtn == HIGH &amp;&amp; statoAttualeBtn == LOW</code> invece del semplice <code>digitalRead(PIN_BTN) == LOW</code>?</summary>
  <p>Perché <code>loop()</code> gira migliaia di volte al secondo! Senza controllare il <strong>cambio di stato</strong> (da rilasciato <code>HIGH</code> a premuto <code>LOW</code>), tenere premuto il dito anche solo per mezzo secondo farebbe scattare il toggle e il contatore decine di volte di fila.</p>
</details>

<details>
  <summary><strong>2.</strong> Di che tipo devono essere <code>ora</code>, <code>ultimoBlink</code> e <code>ultimaPressione</code>, e dove vanno dichiarate queste ultime due?</summary>
  <p>Devono essere di tipo <strong><code>unsigned long</code></strong> per contenere i valori di <code>millis()</code> senza andare in overflow. <code>ultimoBlink</code> e <code>ultimaPressione</code> devono essere <strong>globali</strong> (fuori da <code>loop()</code>) così da conservare la memoria dell'istante precedente da un giro all'altro.</p>
</details>

<details>
  <summary><strong>3.</strong> Se cambi <code>INTERVALLO_BLINK</code> da <code>600</code> a <code>2500</code> (un lampeggio molto lento), la reattività del pulsante peggiora?</summary>
  <p><strong>Assolutamente no!</strong> Poiché non c'è alcun <code>delay()</code>, il Compito 1 si limita a controllare l'orologio in pochi microsecondi e lascia subito la CPU libera per il Compito 2: il pulsante resta istantaneo anche se il LED lampeggia una volta ogni 10 secondi.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Aggiungi un **terzo compito parallelo** usando un secondo pulsante sul pin **`D3`** (`INPUT_PULLUP`) oppure un terzo LED sul pin **`D10`** (con resistore `220 Ω`) che lampeggia a un ritmo ancora diverso (es. ogni **`1300 ms`**): verifica che tutti e tre i compiti convivano in perfetta armonia senza un solo `delay()`!
:::
