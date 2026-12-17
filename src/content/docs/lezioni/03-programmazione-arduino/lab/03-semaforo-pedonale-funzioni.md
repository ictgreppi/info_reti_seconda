---
title: "Lab 3.3 — Semaforo Pedonale a Fasi con Funzioni e switch / case"
description: "Laboratorio in due fasi (Tinkercad Circuits e banco reale) su funzioni personalizzate e costrutto switch / case: semaforo auto + pedoni con chiamata pedonale e modalità notturna selezionabile da Monitor Seriale."
---

> **Lezioni teoriche di riferimento:** [3.3 Decisioni, Logica Booleana e switch / case](/info_reti_seconda/lezioni/03-programmazione-arduino/03-decisioni-logica-booleana/), [3.5 Funzioni, Parametri e Scope delle Variabili](/info_reti_seconda/lezioni/03-programmazione-arduino/05-funzioni-e-scope/)

### Obiettivi dell'Esperienza

Quando un circuito gestisce 5 LED e più comportamenti diversi, scrivere tutto dentro `loop()` diventa subito illeggibile. In questo laboratorio progettiamo un **semaforo stradale + attraversamento pedonale** organizzato in modo professionale. Al termine saprai:

* Scrivere **funzioni `void` dedicate** (anche con parametri) per controllare ordinatamente i 5 LED senza mai duplicare codice;
* Usare il costrutto **`switch / case`** (con `break;` e `default:`) per gestire le diverse modalità del semaforo tramite comandi inviati dal Monitor Seriale (`'N'` Normale, `'G'` Notturna lampeggiante, `'P'` Attraversamento Pedonale);
* Gestire correttamente **variabili globali** di modalità e **variabili locali** dentro le funzioni.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `5` LED: **`2` Rossi**, **`1` Giallo**, **`2` Verdi** *(3 per le auto + 2 per i pedoni)*
* `5` resistori da **`220 Ω`** *(uno per ciascun LED)*
* `1` **pulsante a 4 pin** *(pulsante di chiamata pedonale)*
* Cavi jumper **Maschio–Maschio (`M–M`)**

#### Tabella dei Collegamenti (Pinout)

| Segnale Semaforo | Pin di Arduino UNO | Resistore | Collegamento verso `GND` |
| :--- | :--- | :--- | :--- |
| **Auto — Rosso** | Pin **`D8`** | `1 × 220 Ω` | Catodo su rail blu **`GND`** |
| **Auto — Giallo** | Pin **`D9`** | `1 × 220 Ω` | Catodo su rail blu **`GND`** |
| **Auto — Verde** | Pin **`D10`** | `1 × 220 Ω` | Catodo su rail blu **`GND`** |
| **Pedoni — Rosso** | Pin **`D5`** | `1 × 220 Ω` | Catodo su rail blu **`GND`** |
| **Pedoni — Verde** | Pin **`D6`** | `1 × 220 Ω` | Catodo su rail blu **`GND`** |
| **Pulsante Pedoni** | Pin **`D2`** | Nessuno (`INPUT_PULLUP`) | Secondo lato del pulsante su **`GND`** |

![Schema di cablaggio su breadboard: semaforo auto su D8/D9/D10, semaforo pedoni su D5/D6 con 5 resistori da 220 Ω e pulsante chiamata pedonale su D2](/info_reti_seconda/immagini/circuiti/lab-3-3-semaforo-pedonale.svg)

*Schema visivo del cablaggio su breadboard: gruppo semaforo Auto (`D8`, `D9`, `D10`), gruppo semaforo Pedoni (`D5`, `D6`), ciascuno con resistore da `220 Ω`, e pulsante di chiamata `INPUT_PULLUP` su `D2`.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

1. Su **Tinkercad Circuits**, collega `GND` di Arduino al rail blu `−` della breadboard.
2. Monta a sinistra i **3 LED del semaforo Auto** (Rosso `D8`, Giallo `D9`, Verde `D10`) e a destra i **2 LED del semaforo Pedoni** (Rosso `D5`, Verde `D6`), ciascuno con il proprio resistore da **`220 Ω`**.
3. Monta il **Pulsante di chiamata pedonale** a cavallo del solco centrale collegando un lato a **`D2`** e il lato opposto al rail blu **`GND`**.
4. Apri **Codice → Testo** e incolla lo sketch modulare:

```cpp
// Lab 3.3: Semaforo Pedonale Modulare con Funzioni e switch / case
const int AUTO_ROSSO   = 8;
const int AUTO_GIALLO  = 9;
const int AUTO_VERDE   = 10;
const int PED_ROSSO    = 5;
const int PED_VERDE    = 6;
const int PIN_CHIAMATA = 2;

// Variabile globale: 'N' = Normale (auto verde), 'P' = Pedoni, 'G' = Giallo notturno
char modalita = 'N';

// Funzione di supporto con 5 parametri: imposta tutti i LED in una sola riga chiara
void impostaLuci(bool aR, bool aG, bool aV, bool pR, bool pV) {
  digitalWrite(AUTO_ROSSO,  aR);
  digitalWrite(AUTO_GIALLO, aG);
  digitalWrite(AUTO_VERDE,  aV);
  digitalWrite(PED_ROSSO,   pR);
  digitalWrite(PED_VERDE,   pV);
}

void eseguiAttraversamentoPedonale() {
  Serial.println(">> Chiamata pedonale: avviso giallo alle auto...");
  impostaLuci(LOW, HIGH, LOW, HIGH, LOW);  // Auto Giallo, Pedoni Rosso
  delay(1500);

  Serial.println(">> STOP Auto! Via libera ai pedoni.");
  impostaLuci(HIGH, LOW, LOW, LOW, HIGH);  // Auto Rosso, Pedoni Verde
  delay(3500);

  // Lampeggio finale verde pedoni (avviso fine attraversamento)
  for (int i = 0; i < 4; i++) {
    digitalWrite(PED_VERDE, LOW);
    delay(250);
    digitalWrite(PED_VERDE, HIGH);
    delay(250);
  }
  Serial.println(">> Fine attraversamento: ritorno in modalità Normale.");
  modalita = 'N';
}

void eseguiLampeggioNotturno() {
  impostaLuci(LOW, HIGH, LOW, LOW, LOW);
  delay(500);
  impostaLuci(LOW, LOW, LOW, LOW, LOW);
  delay(500);
}

void setup() {
  Serial.begin(9600);
  pinMode(AUTO_ROSSO,   OUTPUT);
  pinMode(AUTO_GIALLO,  OUTPUT);
  pinMode(AUTO_VERDE,   OUTPUT);
  pinMode(PED_ROSSO,    OUTPUT);
  pinMode(PED_VERDE,    OUTPUT);
  pinMode(PIN_CHIAMATA, INPUT_PULLUP);

  Serial.println("Semaforo pronto! Invia 'N' (Normale), 'G' (Notturno) o 'P' (Pedoni), oppure premi il pulsante.");
}

void loop() {
  // 1) Controlla se l'utente ha inviato un comando dal Monitor Seriale
  if (Serial.available() > 0) {
    char cmd = Serial.read(); // Variabile LOCALE valida solo qui dentro!
    if (cmd == 'N' || cmd == 'G' || cmd == 'P') {
      modalita = cmd;
      Serial.print("Modalità cambiata in: ");
      Serial.println(modalita);
    }
  }

  // 2) Se siamo in modalità Normale e qualcuno preme il pulsante, attiva i pedoni
  if (modalita == 'N' && digitalRead(PIN_CHIAMATA) == LOW) {
    modalita = 'P';
  }

  // 3) Selezione pulita del comportamento tramite switch / case
  switch (modalita) {
    case 'N':
      impostaLuci(LOW, LOW, HIGH, HIGH, LOW); // Auto Verde, Pedoni Rosso
      break;

    case 'P':
      eseguiAttraversamentoPedonale();
      break;

    case 'G':
      eseguiLampeggioNotturno();
      break;

    default:
      impostaLuci(HIGH, LOW, LOW, HIGH, LOW); // Sicurezza: tutti rossi
      break;
  }
}
```

5. Avvia la simulazione e apri il **Monitor Seriale**:
   * verifica che a riposo siano accesi **Auto Verde** e **Pedoni Rosso**;
   * premi il **pulsante** (oppure invia `P` nel Monitor Seriale) e osserva l'intera sequenza di sicurezza (Auto Giallo → Auto Rosso + Pedoni Verde → lampeggio verde pedoni → ritorno a Normale);
   * invia `G` per attivare il **lampeggio giallo notturno**, poi `N` per tornare alla modalità diurna;
   * **salva uno screenshot** della simulazione.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

#### 1. Cablaggio Ordinato sul Banco (a scheda SCOLLEGATA!)

1. Disponi i 5 LED in due gruppetti chiaramente separati sulla breadboard (3 a sinistra per le auto, 2 a destra per i pedoni), controllando sempre la polarità (gamba lunga = anodo verso il resistore da `220 Ω`, gamba corta = catodo su `GND`).
2. Monta il pulsante a cavallo del canale centrale tra **`D2`** e **`GND`**.
3. Verifica che nessun filo incroci `5V` con `GND`.

#### 2. Caricamento con Arduino IDE 2 e Collaudo

1. Collega Arduino UNO al PC, apri **Arduino IDE 2**, seleziona **`Arduino UNO`** e la porta **`COM`**.
2. Carica lo sketch (è identico a Tinkercad!), apri il **Monitor Seriale** (`9600 baud`, impostando *Nessun fine riga* se vuoi inviare solo la lettera) e testa sia il pulsante fisico sia i comandi seriali `'G'`, `'P'`, `'N'`.

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot di Tinkercad Circuits con i 5 LED e il pulsante cablati correttamente.
* [ ] Montaggio reale pulito con `5` resistori da `220 Ω` e funzionamento verificato in tutte e 3 le modalità (`N`, `P`, `G`).
* [ ] Sketch organizzato in funzioni (`impostaLuci`, `eseguiAttraversamentoPedonale`, `eseguiLampeggioNotturno`) + `switch / case`.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Che vantaggio concreto ha portato creare la funzione <code>impostaLuci(aR, aG, aV, pR, pV)</code> con 5 parametri booleani?</summary>
  <p>Garantisce che a ogni cambio fase vengano aggiornati <strong>tutti e 5 i LED contemporaneamente</strong> con una sola riga leggibile, evitando il classico errore di dimenticare spento un LED della fase precedente (es. avere Auto Rosso e Auto Verde accesi insieme!).</p>
</details>

<details>
  <summary><strong>2.</strong> Perché la variabile <code>modalita</code> è dichiarata globale (sopra <code>setup()</code>) mentre <code>cmd</code> è locale dentro l'<code>if (Serial.available() &gt; 0)</code>?</summary>
  <p><code>modalita</code> deve ricordare lo stato scelto tra un giro e l'altro di <code>loop()</code> ed essere accessibile anche da <code>eseguiAttraversamentoPedonale()</code>. <code>cmd</code> serve invece solo per un microsecondo per leggere il carattere appena arrivato dalla seriale: renderla locale tiene pulito il codice e libera subito SRAM.</p>
</details>

<details>
  <summary><strong>3.</strong> Cosa accadrebbe se togliessimo il <code>break;</code> dopo <code>case 'N':</code> nello <code>switch (modalita)</code>?</summary>
  <p>Si verificherebbe il <strong>fall-through</strong>: anche senza premere il pulsante, subito dopo aver acceso il verde auto Arduino "cadrebbe" dentro <code>case 'P':</code> avviando continuamente l'attraversamento pedonale!</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Aggiungi il comando **`'E'` (Emergenza)** nello `switch / case` e crea una nuova funzione `void eseguiEmergenza()` che accenda fissi **entrambi i LED Rossi** (Auto Rosso + Pedoni Rosso) stampando `"EMERGENZA: TRAFFICO FERMO"` sul Monitor Seriale finché l'operatore non invia `'N'`!
:::
