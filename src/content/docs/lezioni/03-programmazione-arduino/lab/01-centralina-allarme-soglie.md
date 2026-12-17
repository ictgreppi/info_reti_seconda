---
title: "Lab 3.1 — Centralina Allarme a Soglie con if/else e Logica Booleana"
description: "Laboratorio in due fasi (Tinkercad Circuits e banco reale) su if / else if / else e operatori logici &&, ||, !: centralina antifurto ottica con fotoresistore, pulsante di attivazione, LED RGB e buzzer."
---

> **Lezioni teoriche di riferimento:** [3.1 Compilazione, setup() e loop()](/info_reti_seconda/lezioni/03-programmazione-arduino/01-compilazione-setup-loop/), [3.2 Variabili e Tipi di Dato](/info_reti_seconda/lezioni/03-programmazione-arduino/02-variabili-tipi-memoria/), [3.3 Decisioni, Logica Booleana e switch / case](/info_reti_seconda/lezioni/03-programmazione-arduino/03-decisioni-logica-booleana/)

### Obiettivi dell'Esperienza

In questa prima esperienza del Modulo 3 trasformiamo Arduino UNO in una **centralina di allarme a soglie** sensibile alla luce (come un sensore di apertura scatola o barriera ottica). Al termine dell'attività saprai:

* Dichiarare costanti (`const int`) per pin e soglie e variabili di tipo appropriato (`int`, `bool`);
* Usare una catena **`if / else if / else`** per classificare una misura analogica in tre fasce (Sicuro / Pre-allarme / Critico);
* Combinare condizioni contemporanee con gli operatori booleani **`&&`** (AND) e **`!`** (NOT) per attivare il buzzer solo quando il sistema è armato **e** la soglia critica è superata.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `1` **Fotoresistore (LDR)** *(oppure un potenziometro da `10 kΩ` per testare comodamente tutte le soglie)*
* `1` resistore da **`10 kΩ`** *(per il partitore di tensione della LDR)*
* `1` **pulsante a 4 pin** *(oppure uno **switch a slitta** del kit per tenere armato il sistema senza tenerlo premuto)*
* `1` **LED RGB a catodo comune** + `3` resistori da **`220 Ω`**
* `1` **Buzzer Attivo** *(cilindro nero con simbolo `+`)*
* Cavi jumper **Maschio–Maschio (`M–M`)**

#### Tabella dei Collegamenti (Pinout)

| Componente / Segnale | Pin di Arduino UNO | Resistore | Note di collegamento |
| :--- | :--- | :--- | :--- |
| **Partitore LDR** | Pin analogico **`A0`** | `1 × 10 kΩ` | `5 V → LDR → nodo A0 → 10 kΩ → GND` |
| **Pulsante / Switch Arma** | Pin digitale **`D2`** | Nessuno (`INPUT_PULLUP`) | Secondo terminale direttamente su rail blu **`GND`** |
| **LED RGB — Rosso (`R`)** | Pin PWM **`~9`** | `1 × 220 Ω` | Catodo comune (piedino più lungo) su **`GND`** |
| **LED RGB — Verde (`G`)** | Pin PWM **`~10`** | `1 × 220 Ω` | Un resistore separato su ciascun colore |
| **LED RGB — Blu (`B`)** | Pin PWM **`~11`** | `1 × 220 Ω` | — |
| **Buzzer Attivo** | Pin digitale **`D7`** (`+`) | Nessuno | Polo `−` su rail blu **`GND`** |

![Schema di cablaggio su breadboard: centralina allarme con partitore LDR su A0, pulsante arma su D2, LED RGB su ~9/~10/~11 e buzzer attivo su D7](/info_reti_seconda/immagini/circuiti/lab-3-1-centralina-allarme.svg)

*Schema visivo del cablaggio su breadboard: partitore LDR + `10 kΩ` su `A0`, pulsante `INPUT_PULLUP` su `D2`, LED RGB a catodo comune con `3 × 220 Ω` su `~9`, `~10`, `~11` e buzzer attivo su `D7`.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

1. Su **Tinkercad Circuits**, prepara la breadboard portando `5V` sul rail rosso `+` e `GND` sul rail blu `−`.
2. Costruisci il **partitore di tensione** con il **Fotoresistore** tra `+5V` e una colonna libera e il resistore da **`10 kΩ`** tra quella stessa colonna e `GND`; collega il nodo centrale ad **`A0`**.
3. Monta il **LED RGB** con **3 resistori da `220 Ω`** verso `~9` (Rosso), `~10` (Verde), `~11` (Blu) e il catodo su `GND` *(su Tinkercad passa il mouse sui piedini per confermare `Rosso`, `Catodo`, `Blu`, `Verde`)*.
4. Monta lo **Slide Switch** (o un pulsante) tra **`D2`** e **`GND`** (usiamo `INPUT_PULLUP`: quando il contatto è chiuso su `GND` il sistema è **ARMATO**).
5. Collega il componente **Piezo** di Tinkercad tra **`D7`** e **`GND`**.
6. Apri **Codice → Testo** e incolla lo sketch qui sotto:

```cpp
// Lab 3.1 (Versione Tinkercad): Centralina Allarme a Soglie
const int PIN_LDR  = A0;
const int PIN_ARMA = 2;
const int PIN_R    = 9;
const int PIN_G    = 10;
const int PIN_B    = 11;
const int PIN_BUZZ = 7;

const int SOGLIA_PREALLARME = 600; // Tra 300 e 600: giallo (attenzione)
const int SOGLIA_CRITICA    = 300; // Sotto 300: rosso (buio / intrusione)

void setup() {
  Serial.begin(9600);
  pinMode(PIN_ARMA, INPUT_PULLUP);
  pinMode(PIN_R, OUTPUT);
  pinMode(PIN_G, OUTPUT);
  pinMode(PIN_B, OUTPUT);
  pinMode(PIN_BUZZ, OUTPUT);
}

void loop() {
  int luce = analogRead(PIN_LDR);
  // Con INPUT_PULLUP: LOW significa switch chiuso / sistema ARMATO
  bool armato = (digitalRead(PIN_ARMA) == LOW);

  // 1) Classificazione visiva con catena if / else if / else
  if (luce < SOGLIA_CRITICA) {
    // Fascia critica: LED ROSSO
    analogWrite(PIN_R, 255); analogWrite(PIN_G, 0);   analogWrite(PIN_B, 0);
  } else if (luce < SOGLIA_PREALLARME) {
    // Fascia intermedia: LED GIALLO (Rosso + Verde)
    analogWrite(PIN_R, 255); analogWrite(PIN_G, 180); analogWrite(PIN_B, 0);
  } else {
    // Fascia sicura: LED VERDE
    analogWrite(PIN_R, 0);   analogWrite(PIN_G, 255); analogWrite(PIN_B, 0);
  }

  // 2) Condizione booleana AND (&&): la sirena suona SOLO se ARMATO e CRITICO!
  if (armato && luce < SOGLIA_CRITICA) {
    tone(PIN_BUZZ, 1200); // Su Tinkercad il Piezo usa tone()
    Serial.print("!!! ALLARME ATTIVO !!! ");
  } else {
    noTone(PIN_BUZZ);
  }

  Serial.print("Armato: ");
  Serial.print(armato ? "SI" : "NO");
  Serial.print(" | Luce ADC: ");
  Serial.println(luce);
  delay(200);
}
```

7. Avvia la simulazione, apri il **Monitor Seriale**, clicca sul Fotoresistore per spostare lo slider della luce da destra (luminoso) a sinistra (buio) e verifica:
   * con sistema **DISARMATO**: il LED passa da Verde → Giallo → Rosso, ma il Piezo resta **sempre zitto**;
   * con sistema **ARMATO**: il Piezo suona **esclusivamente** nella fascia rossa (`luce < 300`).
8. **Salva uno screenshot** della simulazione funzionante con il Monitor Seriale aperto.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

#### 1. Cablaggio sul Banco (a scheda SCOLLEGATA!)

1. Monta il partitore con la **LDR** e il resistore da **`10 kΩ`** (bande: Marrone–Nero–Arancione) collegando il nodo centrale ad **`A0`**.
2. Collega il **LED RGB fisico** controllando che il piedino più lungo (`GND`) vada direttamente sul rail blu e ciascuno dei tre anodi (`R`, `G`, `B`) abbia il proprio resistore da **`220 Ω`**.
3. Monta lo **switch a slitta** (pin centrale su `D2`, un pin laterale su `GND`) oppure un **pulsante a 4 pin** a cavallo del solco centrale tra `D2` e `GND`.
4. Collega il **Buzzer Attivo** (`+` su `D7`, `−` su `GND`).

:::note[Tinkercad vs Banco Reale — Buzzer Attivo e Taratura Soglie]
1. **Buzzer Attivo reale:** nel nostro kit usiamo il Buzzer Attivo (base nera chiusa), quindi in **Arduino IDE 2** sostituisci `tone(PIN_BUZZ, 1200);` con `digitalWrite(PIN_BUZZ, HIGH);` e `noTone(PIN_BUZZ);` con `digitalWrite(PIN_BUZZ, LOW);`.
2. **Taratura delle soglie in aula:** la luce della classe è diversa da quella di Tinkercad! Leggi prima sul Monitor Seriale i valori `luce` con la mano lontana e con la mano che copre la LDR, poi regola `SOGLIA_PREALLARME` e `SOGLIA_CRITICA` di conseguenza.
:::

#### 2. Caricamento con Arduino IDE 2 e Collaudo

1. Collega Arduino UNO al PC via USB, seleziona **`Arduino UNO`** e la porta **`COM`**.
2. Clicca **`✓ Verifica`** → **`→ Carica`** e apri il **Monitor Seriale** a `9600 baud`.
3. Testa prima a sistema disarmato (coprendo gradualmente la LDR con la mano: Verde → Giallo → Rosso, silenzio) e poi arma il sistema: il buzzer deve attivarsi solo coprendo completamente il sensore!

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot di Tinkercad Circuits con centralina funzionante e Monitor Seriale visibile.
* [ ] Montaggio reale verificato: partitore `10 kΩ`, 3 resistori `220 Ω` separati sul LED RGB, ingresso su `D2` con `INPUT_PULLUP`.
* [ ] Soglie tarate alla luce dell'aula e verifica della condizione `armato && luce < SOGLIA_CRITICA`.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché nello sketch abbiamo usato <code>if / else if / else</code> invece di tre <code>if</code> separati per i tre colori del LED RGB?</summary>
  <p>Perché le tre fasce (Critico, Pre-allarme, Sicuro) si <strong>escludono a vicenda</strong>. Con <code>if / else if / else</code>, appena <code>luce &lt; 300</code> è vero, Arduino imposta il rosso e salta la fascia <code>&lt; 600</code> (che sarebbe anch'essa vera per valori sotto 300!).</p>
</details>

<details>
  <summary><strong>2.</strong> Cosa cambierebbe nel comportamento della sirena se sostituissimo <code>if (armato &amp;&amp; luce &lt; SOGLIA_CRITICA)</code> con <code>if (armato || luce &lt; SOGLIA_CRITICA)</code>?</summary>
  <p>Con l'operatore <code>||</code> (OR) basterebbe che fosse vera <strong>una sola</strong> delle due condizioni: la sirena suonerebbe continuamente non appena armi l'allarme (anche in piena luce!) oppure appena fai buio anche a sistema disarmato.</p>
</details>

<details>
  <summary><strong>3.</strong> Perché abbiamo scritto <code>bool armato = (digitalRead(PIN_ARMA) == LOW);</code> invece di <code>== HIGH</code>?</summary>
  <p>Perché il pin <code>D2</code> è configurato in <strong><code>INPUT_PULLUP</code></strong> (logica invertita): a contatto aperto il resistore interno tiene il pin a <code>HIGH</code>; quando lo switch o il pulsante chiude verso <code>GND</code>, Arduino legge <code>LOW</code>.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Aggiungi un secondo pulsante di **"Test Emergenza"** sul pin **`D3`** (`INPUT_PULLUP`): modifica la condizione del buzzer usando anche l'operatore **`||`** (OR) in modo che la sirena suoni se il sistema è armato e al buio **OPPURE** se viene premuto il pulsante di test (`(armato && luce < SOGLIA_CRITICA) || testEmergenza`)!
:::
