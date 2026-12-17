---
title: "Lab 3.2 — Barra LED Animata e Melodia con Array, for e Buzzer Passivo"
description: "Laboratorio in due fasi (Tinkercad Circuits e banco reale) su array e cicli for: animazione luminosa 'Effetto Supercar' con velocità regolata da potenziometro e melodia su buzzer passivo con tone()."
---

> **Lezioni teoriche di riferimento:** [3.4 Cicli e Ripetizioni: for, while e do-while](/info_reti_seconda/lezioni/03-programmazione-arduino/04-cicli-for-while/), [3.6 Array, Sequenze di LED e Melodie con tone()](/info_reti_seconda/lezioni/03-programmazione-arduino/06-array-e-sequenze/)

### Obiettivi dell'Esperienza

Scoprire dal vivo quanto **array + ciclo `for`** riducano e semplifichino il codice quando controlliamo molti componenti insieme. Al termine dell'esperienza saprai:

* Dichiarare un **array di pin** (`const int ledPins[6]`) e inizializzare tutti i pin in `setup()` con un unico ciclo `for`;
* Creare un'animazione luminosa avanti e indietro (**"Effetto Supercar"**) controllata in velocità da un potenziometro;
* Memorizzare una breve melodia in **due array paralleli** (`note[]` e `durate[]`) e riprodurla su un **Buzzer Passivo** tramite `tone()`.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `1` **Barra LED da 10 segmenti** *(di cui usiamo 6 segmenti consecutivi)* **oppure** `6` LED singoli allineati
* `6` resistori da **`220 Ω`** *(uno per ciascun LED)*
* `1` **Potenziometro rotativo** (`10 kΩ`)
* `1` **Buzzer Passivo** *(riconoscibile dalla base con circuito stampato verde a vista)*
* `1` pulsante a 4 pin *(per lanciare la melodia a comando)*
* Cavi jumper **Maschio–Maschio (`M–M`)**

#### Tabella dei Collegamenti (Pinout)

| Componente | Pin di Arduino UNO | Resistore | Note di collegamento |
| :--- | :--- | :--- | :--- |
| **LED 1 → LED 6** *(o segmenti 1–6 Barra LED)* | **`D2, D3, D4, D5, D6, D7`** | `6 × 220 Ω` | Tutti i catodi (`−`) collegati al rail blu **`GND`** |
| **Potenziometro (Velocità)** | Pin analogico **`A0`** | Nessuno | Esterni su `+5V` e `GND`, pin centrale su **`A0`** |
| **Pulsante Melodia** | Pin digitale **`D12`** | Nessuno (`INPUT_PULLUP`) | Secondo lato del pulsante su **`GND`** |
| **Buzzer Passivo** | Pin digitale **`D8`** (`+`) | Nessuno | Polo `−` su rail blu **`GND`** |

![Schema di cablaggio su breadboard: 6 LED sui pin D2–D7 con resistori da 220 Ω, potenziometro velocità su A0, pulsante melodia su D12 e buzzer passivo su D8](/info_reti_seconda/immagini/circuiti/lab-3-2-barra-led-buzzer-passivo.svg)

*Schema visivo del cablaggio su breadboard: barra da 6 LED (`D2`–`D7`) con `6 × 220 Ω`, potenziometro di velocità su `A0`, pulsante `INPUT_PULLUP` su `D12` e buzzer passivo su `D8`.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

1. Su **Tinkercad Circuits**, porta `+5V` e `GND` sui rail della breadboard.
2. Disponi **6 LED in fila** (dello stesso colore o misti) con i catodi sul rail blu `GND` e ciascun anodo collegato tramite un resistore da **`220 Ω`** ai pin **`D2, D3, D4, D5, D6, D7`**.
3. Collega il **Potenziometro** (`+5V`, centrale su **`A0`**, `GND`), il **Pulsante** tra **`D12`** e **`GND`**, e il **Piezo** tra **`D8`** e **`GND`**.
4. Apri **Codice → Testo** e incolla lo sketch:

```cpp
// Lab 3.2: Effetto Supercar (Array + for) + Melodia su Buzzer Passivo
const int NUM_LED = 6;
const int ledPins[NUM_LED] = {2, 3, 4, 5, 6, 7};

const int PIN_POT  = A0;
const int PIN_BTN  = 12;
const int PIN_BUZZ = 8;

// Array paralleli per la melodia (DO4, RE4, MI4, FA4, SOL4, DO5)
const int NUM_NOTE = 6;
const int note[NUM_NOTE]   = {262, 294, 330, 349, 392, 523};
const int durate[NUM_NOTE] = {180, 180, 180, 180, 220, 400};

void setup() {
  // Un solo ciclo for configura tutti e 6 i LED!
  for (int i = 0; i < NUM_LED; i++) {
    pinMode(ledPins[i], OUTPUT);
  }
  pinMode(PIN_BTN, INPUT_PULLUP);
  pinMode(PIN_BUZZ, OUTPUT);
}

void loop() {
  // Legge il potenziometro e calcola la pausa tra 40 ms (veloce) e 260 ms (lento)
  int pausa = map(analogRead(PIN_POT), 0, 1023, 40, 260);

  // Scansione AVANTI: da indice 0 a 5 (i < NUM_LED)
  for (int i = 0; i < NUM_LED; i++) {
    digitalWrite(ledPins[i], HIGH);
    delay(pausa);
    digitalWrite(ledPins[i], LOW);
  }

  // Scansione INDIETRO: da indice 4 a 1 per un rimbalzo fluido senza doppi flash
  for (int i = NUM_LED - 2; i >= 1; i--) {
    digitalWrite(ledPins[i], HIGH);
    delay(pausa);
    digitalWrite(ledPins[i], LOW);
  }

  // Se il pulsante melodia è premuto, suona l'intera scala dagli array paralleli
  if (digitalRead(PIN_BTN) == LOW) {
    for (int n = 0; n < NUM_NOTE; n++) {
      tone(PIN_BUZZ, note[n], durate[n]);
      delay(durate[n] + 40);
    }
    noTone(PIN_BUZZ);
  }
}
```

5. Avvia la simulazione:
   * ruota la manopola del potenziometro per vedere la scia luminosa accelerare o rallentare;
   * tieni premuto per un istante il pulsante su `D12` al termine di una scansione per ascoltare la scala musicale sul Piezo;
   * **salva uno screenshot** del circuito funzionante.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

#### 1. Controllo Hardware (a scheda SCOLLEGATA!)

* **Se usi la Barra LED da 10 segmenti del kit:** appoggiala a cavallo del **solco centrale** della breadboard. Individua il lato degli anodi (di solito ha una piccola tacca smussata o la scritta stampata sul bordo): collega 6 resistori da `220 Ω` verso i pin `D2..D7` sul lato anodi, e collega i 6 pin opposti (catodi) al rail blu **`GND`**. Se un segmento non si accende, basta ruotare la barra LED di 180°.
* **Controlla di aver preso il Buzzer PASSIVO:** gira il cilindretto e guarda il fondo. Il buzzer passivo mostra il **circuito stampato verde a vista** (quello attivo ha invece la base chiusa nera). Collegalo tra `D8` (`+`) e `GND` (`−`).

:::note[Stesso codice su Tinkercad e su Arduino Reale!]
A differenza del Buzzer Attivo, il **Buzzer Passivo** del nostro kit funziona esattamente come il *Piezo* di Tinkercad: lo stesso identico sketch con `tone()` e `noTone()` gira senza alcuna modifica su **Arduino IDE 2**!
:::

#### 2. Caricamento con Arduino IDE 2 e Collaudo

1. Collega Arduino UNO al PC, verifica scheda e porta **`COM`**, clicca **`✓ Verifica`** e **`→ Carica`**.
2. Controlla che tutti e 6 i LED si accendano in ordine progressivo senza saltarne nessuno, ruota il potenziometro per variare la velocità e premi il pulsante `D12` per ascoltare la melodia.

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot di Tinkercad Circuits con i 6 LED, potenziometro, pulsante e Piezo funzionanti senza errori.
* [ ] Montaggio reale pulito con `6` resistori da `220 Ω` e Buzzer Passivo (base PCB verde) su `D8`.
* [ ] Animazione avanti/indietro funzionante con velocità variabile e melodia riprodotta al pulsante.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché nel primo ciclo <code>for</code> abbiamo scritto <code>i &lt; NUM_LED</code> e non <code>i &lt;= NUM_LED</code>?</summary>
  <p>Perché con <code>NUM_LED = 6</code> gli indici validi vanno da <code>0</code> a <code>5</code>. Scrivere <code>i &lt;= 6</code> farebbe eseguire un settimo giro con <code>ledPins[6]</code>, causando un accesso <strong>Out of Bounds</strong> fuori dall'array!</p>
</details>

<details>
  <summary><strong>2.</strong> Perché il ciclo di ritorno parte da <code>NUM_LED - 2</code> (indice <code>4</code>) e si ferma a <code>1</code> invece di andare da <code>5</code> a <code>0</code>?</summary>
  <p>Perché l'ultimo LED (indice <code>5</code>) si è appena acceso alla fine del ciclo di andata e il primo LED (indice <code>0</code>) sta per accendersi all'inizio del giro successivo: partire da <code>4</code> e fermarsi a <code>1</code> evita che i due LED alle estremità lampeggino due volte di seguito!</p>
</details>

<details>
  <summary><strong>3.</strong> Che cosa succederebbe se collegassimo per sbaglio un <strong>Buzzer Attivo</strong> al posto del Passivo eseguendo questo stesso sketch con <code>tone()</code>?</summary>
  <p>Il buzzer attivo possiede un oscillatore fisso interno e non riesce a riprodurre le frequenze richieste da <code>tone()</code>: emetterebbe soltanto ronzii distorti o sempre lo stesso tono fisso invece della scala musicale.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
1. Sostituisci le 6 note negli array `note[]` e `durate[]` con una breve **melodia famosa** a tua scelta (almeno 8 note, usando anche `0` come pausa di silenzio se gestisci `if (note[n] == 0) noTone(PIN_BUZZ);`).
2. Fai lampeggiare il LED corrispondente a `ledPins[n % NUM_LED]` a ritmo di ogni nota suonata!
:::
