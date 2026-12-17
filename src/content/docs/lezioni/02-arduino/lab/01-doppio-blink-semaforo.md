---
title: "Lab 2.1 — Primo Circuito Arduino: Doppio Blink e Semaforo"
description: "Prima attività pratica con Arduino UNO: simulazione su Tinkercad e montaggio reale su breadboard di un doppio blink alternato e di un semaforo stradale a tre LED."
---

> **Lezione teorica di riferimento:** [2.3 Breadboard, Alimentazione e Arduino IDE 2](/info_reti_seconda/lezioni/02-arduino/03-breadboard-alimentazione-ide/)

### Obiettivi dell'Esperienza

In questo primo laboratorio trasformiamo la teoria della breadboard e di **Arduino IDE 2** in un circuito reale funzionante. Seguendo il nostro metodo di lavoro professionale in due fasi (**prima simulazione virtuale su Tinkercad, poi montaggio reale sul banco**), imparerai a:

* Cablare più LED in sicurezza su una breadboard a 800 punti con resistori di limitazione da `220 Ω` e rail `GND` condiviso;
* Scrivere, verificare e caricare uno sketch con `pinMode()`, `digitalWrite()` e `delay()`;
* Realizzare prima un **doppio lampeggio alternato** e poi un vero **semaforo stradale a tre luci**.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `3` LED (`1` Rosso, `1` Giallo, `1` Verde)
* `3` resistori da **`220 Ω`** *(codice colori 4 bande: Rosso – Rosso – Marrone)*
* Cavi jumper **Maschio–Maschio (`M–M`)** *(nero/blu per `GND`, colori distinti per i segnali)*

#### Tabella dei Collegamenti (Pinout)

| Componente | Terminale `+` (Anodo, piedino lungo) | Resistore in serie | Terminale `−` (Catodo, piedino corto) |
| :--- | :--- | :--- | :--- |
| **LED Rosso** | Pin digitale **`D8`** | `220 Ω` | Rail blu **`GND`** |
| **LED Giallo** | Pin digitale **`D9`** | `220 Ω` | Rail blu **`GND`** |
| **LED Verde** *(Parte B)* | Pin digitale **`D10`** | `220 Ω` | Rail blu **`GND`** |
| **Massa comune** | — | — | Pin **`GND`** di Arduino → Rail blu `−` della breadboard |

![Schema di cablaggio Lab 2.1: doppio blink su D8 e D9 e semaforo stradale completo con LED verde su D10](/info_reti_seconda/immagini/circuiti/lab-2-1-semaforo-3led.svg)
*Schema di cablaggio del semaforo completo (`D8` Rosso, `D9` Giallo, `D10` Verde) con 3 resistori da `220 Ω` e massa comune sul rail blu `GND`.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

Prima di toccare i componenti fisici, costruiamo e collaudiamo il circuito in sicurezza su **Tinkercad Circuits** (`tinkercad.com` → *Progetti* → *Nuovo* → *Circuito*).

#### Parte A — Doppio Blink Alternato (`D8` e `D9`)

1. Trascina nell'area di lavoro una scheda **Arduino UNO R3**, una **breadboard piccola**, `2` LED (Rosso e Giallo) e `2` resistori (imposta il loro valore a **`220 Ω`** nel pannello proprietà: attenzione all'unità `Ω`, non `kΩ`!).
2. Collega un cavo **nero** dal pin **`GND`** di Arduino al rail blu **`−`** della breadboard.
3. Monta i due LED su colonne diverse:
   * **LED Rosso:** pin **`D8`** → resistore `220 Ω` → **Anodo** (piedino piegato su Tinkercad) → **Catodo** sul rail blu `GND`.
   * **LED Giallo:** pin **`D9`** → resistore `220 Ω` → **Anodo** → **Catodo** sul rail blu `GND`.
4. Apri il pulsante **Codice** in alto a destra, cambia la modalità da *Blocchi* a **Testo** (conferma *Continua*) e inserisci lo sketch qui sotto:

```cpp
// Lab 2.1 - Parte A: Doppio Blink alternato su D8 e D9
const int LED_ROSSO = 8;
const int LED_GIALLO = 9;

void setup() {
  pinMode(LED_ROSSO, OUTPUT);
  pinMode(LED_GIALLO, OUTPUT);
}

void loop() {
  // Accende il rosso e spegne il giallo
  digitalWrite(LED_ROSSO, HIGH);
  digitalWrite(LED_GIALLO, LOW);
  delay(500);

  // Spegne il rosso e accende il giallo
  digitalWrite(LED_ROSSO, LOW);
  digitalWrite(LED_GIALLO, HIGH);
  delay(500);
}
```

5. Clicca **Avvia simulazione** e verifica che i due LED si alternino ogni mezzo secondo (`500 ms`) e che **non compaia alcuna icona di avviso** (punto esclamativo o stella di sovracorrente) sopra i LED.

#### Parte B — Il Semaforo Stradale Completo (`D8`, `D9`, `D10`)

1. Ferma la simulazione e aggiungi il **LED Verde** con il suo terzo resistore da **`220 Ω`** collegato al pin digitale **`D10`** (catodo sempre sul rail blu `GND`).
2. Aggiorna lo sketch per ottenere una sequenza stradale realistica: **Verde `3 s` → Giallo `1 s` → Rosso `3 s`**.

```cpp
// Lab 2.1 - Parte B: Semaforo stradale completo
const int LED_ROSSO  = 8;
const int LED_GIALLO = 9;
const int LED_VERDE  = 10;

void setup() {
  pinMode(LED_ROSSO, OUTPUT);
  pinMode(LED_GIALLO, OUTPUT);
  pinMode(LED_VERDE, OUTPUT);
}

void loop() {
  // 1. VERDE acceso per 3 secondi (3000 ms)
  digitalWrite(LED_VERDE, HIGH);
  digitalWrite(LED_GIALLO, LOW);
  digitalWrite(LED_ROSSO, LOW);
  delay(3000);

  // 2. GIALLO acceso per 1 secondo (1000 ms)
  digitalWrite(LED_VERDE, LOW);
  digitalWrite(LED_GIALLO, HIGH);
  digitalWrite(LED_ROSSO, LOW);
  delay(1000);

  // 3. ROSSO acceso per 3 secondi (3000 ms)
  digitalWrite(LED_VERDE, LOW);
  digitalWrite(LED_GIALLO, LOW);
  digitalWrite(LED_ROSSO, HIGH);
  delay(3000);
}
```

3. Avvia di nuovo la simulazione, osserva almeno due cicli completi verificando l'assenza di errori e **salva uno screenshot** del circuito funzionante.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

Solo quando la simulazione su Tinkercad funziona perfettamente puoi passare al montaggio sul banco.

#### 1. Controllo Sicurezza e Cablaggio (a scheda SCOLLEGATA!)

* **Stacca sempre il cavo USB** prima di inserire o spostare componenti e cavi jumper.
* Riconosci i piedini dei LED reali: il **piedino lungo è l'Anodo (`+`)**, mentre il **piedino corto** (con il piccolo taglio piatto sul bordo della plastica) è il **Catodo (`−`)**, che va verso il rail blu `GND`.
* Inserisci i due reofori di ogni resistore da `220 Ω` su **due colonne verticali diverse** (mai nella stessa colonna, altrimenti lo cortocircuiti!).
* Collega il filo nero/blu dal rail `−` della breadboard al pin **`GND`** di Arduino UNO, quindi collega `D8` (Rosso), `D9` (Giallo) e `D10` (Verde).
* Fai un rapido **controllo visivo** prima di dare corrente: niente fili tra `5V` e `GND`, ogni LED ha il proprio resistore da `220 Ω`.

#### 2. Caricamento con Arduino IDE 2 e Collaudo

1. Collega Arduino UNO al PC con il cavo USB (verifica che il LED verde **`ON`** sulla scheda si accenda).
2. Apri **Arduino IDE 2**, crea un nuovo sketch e incolla il codice del semaforo testato su Tinkercad.
3. Dal menu a tendina in alto seleziona la scheda **`Arduino UNO`** e la porta seriale **`COM`** attiva.
4. Clicca **`✓ Verifica`** per controllare l'assenza di errori di sintassi, poi clicca **`→ Carica`** per trasferire il programma nella memoria Flash.
5. Osserva il tuo semaforo funzionare dal vivo sul banco!

:::note[Tinkercad vs Banco Reale]
* **Resistori dimenticati:** su Tinkercad appare solo un'icona gialla/rossa di avvertimento; sul banco reale un LED collegato senza resistore a `5 V` può bruciarsi all'istante o danneggiare il pin di Arduino.
* **Rail della breadboard a 800 punti:** controlla se la linea blu `−` stampata sul bordo della tua breadboard si interrompe a metà: tieni tutti i catodi e il filo `GND` di Arduino nella stessa metà (oppure unisci le due metà con un ponticello).
* **Porta COM non visibile:** se usi una scheda compatibile UNO R3 su Windows e non appare la porta `COM`, avvisa il docente per verificare il driver seriale `CH340`.
:::

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot del circuito semaforo funzionante su Tinkercad senza icone di errore/sovracorrente.
* [ ] Cablaggio ordinato su breadboard fisica con 3 resistori da `220 Ω` su colonne distinte e filo `GND` condiviso.
* [ ] Sequenza reale Verde (`3 s`) → Giallo (`1 s`) → Rosso (`3 s`) verificata dal docente sul banco.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché ciascuno dei tre LED del semaforo usa un resistore da <code>220 Ω</code> in serie invece di essere collegato direttamente tra pin e <code>GND</code>?</summary>
  <p>Per limitare la corrente intorno a <code>10–14 mA</code> (secondo la Legge di Ohm), proteggendo sia il LED sia il pin di uscita di Arduino UNO (limite sicuro <code>20 mA</code>).</p>
</details>

<details>
  <summary><strong>2.</strong> Se durante il collaudo il LED Giallo non si accende mai, mentre Rosso e Verde funzionano regolarmente, quali sono le prime tre cose da controllare a scheda scollegata?</summary>
  <p>1) La <strong>polarità del LED</strong> (anodo e catodo potrebbero essere invertiti); 2) che i terminali del resistore e del LED siano sulle <strong>colonne corrette</strong> (non cortocircuitati nella stessa colonna o spostati di un foro); 3) che il cavo sia effettivamente nel pin <code>D9</code> dichiarato nello sketch.</p>
</details>

<details>
  <summary><strong>3.</strong> Cosa cambia se nello sketch del semaforo modifichi <code>delay(3000)</code> in <code>delay(1500)</code> e clicchi solo <code>✓ Verifica</code>?</summary>
  <p>Sulla scheda reale <strong>non cambia nulla</strong>: <code>✓ Verifica</code> controlla soltanto il codice sul computer. Per aggiornare i tempi su Arduino devi cliccare <code>→ Carica</code>.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Modifica lo sketch del semaforo per aggiungere un **preavviso lampeggiante del Verde** prima del passaggio al Giallo: dopo `2500 ms` di verde fisso, fai lampeggiare il LED Verde **3 volte rapidamente** (`250 ms` spento, `250 ms` acceso) e solo dopo accendi il Giallo! Testa prima su Tinkercad e poi carica su Arduino reale.
:::
