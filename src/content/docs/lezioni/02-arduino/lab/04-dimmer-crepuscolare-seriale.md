---
title: "Lab 2.4 — Dimmer Analogico e Lampione Crepuscolare (Seriale + ADC)"
description: "Laboratorio sugli ingressi analogici a 10 bit e sul Monitor Seriale: realizzazione di un dimmer LED con potenziometro e di un lampione crepuscolare automatico con fotoresistenza LDR."
---

> **Lezione teorica di riferimento:** [2.6 Ingressi Analogici e Monitor Seriale: Potenziometro, LDR e Termistore](/info_reti_seconda/lezioni/02-arduino/06-ingressi-analogici-seriale/)

### Obiettivi dell'Esperienza

In questo quarto laboratorio combiniamo **ingressi analogici (`A0`)**, **Monitor Seriale (`9600 baud`)** e **uscite PWM (`~9`)** per realizzare due sistemi completi del mondo reale:

1. Un **Dimmer Analogico** che regola con continuità la luminosità di un LED ruotando un potenziometro da `10 kΩ`;
2. Un **Lampione Crepuscolare Automatico** con **fotoresistenza (`LDR`)** in partitore di tensione, tarato dal vivo leggendo la luce reale dell'aula sul Monitor Seriale.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `1` **Potenziometro da `10 kΩ`** *(3 piedini)*
* `1` **Fotoresistenza (`LDR`)** *(2 piedini, senza polarità)*
* `1` resistore fisso da **`10 kΩ`** *(Marrone – Nero – Arancione)* — *per il partitore con la LDR*
* `1` LED + `1` resistore da **`220 Ω`** *(Rosso – Rosso – Marrone)*
* Cavi jumper **Maschio–Maschio (`M–M`)**

#### Tabella dei Collegamenti (Pinout)

| Parte | Componente | Collegamenti elettrici |
| :--- | :--- | :--- |
| **Comune (A e B)** | **LED di uscita** | Pin PWM **`~9`** → resistore `220 Ω` → Anodo LED → Catodo su rail blu `GND` |
| **Parte A** | **Potenziometro `10 kΩ`** | Piedino esterno 1 → rail **`+5 V`** · Piedino **centrale** → **`A0`** · Piedino esterno 2 → rail **`GND`** |
| **Parte B** | **Partitore `LDR + 10 kΩ`** | Rail **`+5 V`** → **LDR** → **nodo su `A0`** → resistore **`10 kΩ`** → rail **`GND`** |

![Schema di cablaggio Lab 2.4: Parte A dimmer con potenziometro su A0 e Parte B lampione crepuscolare con partitore LDR + 10 kΩ su A0](/info_reti_seconda/immagini/circuiti/lab-2-4-dimmer-e-crepuscolare.svg)
*Schema comparativo dei due circuiti: a sinistra il dimmer con potenziometro `10 kΩ` su `A0` (Parte A), a destra il partitore `LDR + 10 kΩ` su `A0` (Parte B), entrambi con LED PWM sul pin `~9`.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

#### Parte A — Dimmer Analogico con Potenziometro e Monitor Seriale

1. Su **Tinkercad Circuits**, collega **`5V`** al rail rosso `+` e **`GND`** al rail blu `−` della breadboard.
2. Monta il **LED** con il resistore da **`220 Ω`** sul pin PWM **`~9`** verso `GND`.
3. Inserisci il **Potenziometro** su 3 colonne adiacenti: collega i due piedini esterni a `+5 V` e `GND`, e il **piedino centrale (cursore)** al pin analogico **`A0`**.
4. Apri **Codice → Testo** e inserisci lo sketch qui sotto. Nota la riga `int pwm = valoreADC / 4;`: poiché `analogRead()` restituisce un numero da **`0` a `1023`** (10 bit) mentre `analogWrite()` accetta **`0–255`** (8 bit), dividere per `4` adatta perfettamente la scala!

```cpp
// Lab 2.4 - Parte A: Dimmer LED con Potenziometro + Monitor Seriale
const int PIN_POT = A0;
const int PIN_LED = 9; // Pin PWM (~)

void setup() {
  pinMode(PIN_LED, OUTPUT);
  Serial.begin(9600); // Apre il Monitor Seriale a 9600 baud
}

void loop() {
  int valoreADC  = analogRead(PIN_POT);        // 0 .. 1023
  float tensione = valoreADC * (5.0 / 1023.0); // 0,00 .. 5,00 V
  int pwm        = valoreADC / 4;              // 0 .. 255

  analogWrite(PIN_LED, pwm);

  Serial.print("ADC: ");
  Serial.print(valoreADC);
  Serial.print(" | Tensione: ");
  Serial.print(tensione, 2);
  Serial.print(" V | PWM: ");
  Serial.println(pwm);

  delay(200);
}
```

5. Avvia la simulazione, apri il **Monitor Seriale** in basso nell'editor di Tinkercad e ruota la manopola del potenziometro da un estremo all'altro: verifica che `ADC` vari da `0` a `1023`, la tensione da `0,00 V` a `5,00 V` e la luminosità del LED cambi dolcemente senza errori.

#### Parte B — Lampione Crepuscolare Automatico con Fotoresistenza (`LDR`)

1. Ferma la simulazione e rimuovi il potenziometro (lascia il LED su `~9` esattamente dov'è).
2. Costruisci il **partitore di tensione** con la **Fotoresistenza** e il resistore fisso da **`10 kΩ`**:
   * Collega un piedino della `LDR` al rail **`+5 V`** e l'altro a una colonna libera (chiamiamola *nodo centrale*);
   * Sulla **stessa colonna del nodo centrale**, collega un filo verso il pin **`A0`** e un terminale del resistore da **`10 kΩ`**;
   * Collega l'altro terminale del resistore da **`10 kΩ`** al rail **`GND`**.
3. Carica lo sketch del lampione crepuscolare: quando la luce cala, la resistenza della `LDR` aumenta e la tensione su `A0` scende sotto la `SOGLIA`, accendendo automaticamente il LED!

```cpp
// Lab 2.4 - Parte B: Lampione crepuscolare automatico con LDR su A0
const int PIN_LDR = A0;
const int PIN_LED = 9;
const int SOGLIA  = 400; // Valore di soglia da regolare in base alla luce

void setup() {
  pinMode(PIN_LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int luce = analogRead(PIN_LDR); // Più luce = numero più alto

  Serial.print("Luce ADC: ");
  Serial.print(luce);

  if (luce < SOGLIA) {
    digitalWrite(PIN_LED, HIGH);  // È buio: accendi il lampione!
    Serial.println(" -> BUIO (Lampione ACCESO)");
  } else {
    digitalWrite(PIN_LED, LOW);   // È giorno: spegni il lampione
    Serial.println(" -> LUCE (Lampione SPENTO)");
  }

  delay(300);
}
```

4. Avvia la simulazione, clicca sopra la fotoresistenza per far apparire lo **slider della luce** e spostalo tra buio e luce piena: osserva i valori sul Monitor Seriale, verifica che il LED si accenda automaticamente al buio e **salva uno screenshot** con il Monitor Seriale visibile.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

#### 1. Controllo Componenti e Cablaggio (a scheda SCOLLEGATA!)

* **Non confondere i resistori!** Verifica bene le bande colorate prima di inserirli:
  * **`220 Ω`** (*Rosso – Rosso – Marrone*) → va in serie al **LED** sul pin `~9`;
  * **`10 kΩ`** (*Marrone – Nero – Arancione*) → va nel **partitore di tensione** tra `A0` e `GND`.
* Esegui prima la **Parte A (Dimmer con Potenziometro)** e poi la **Parte B (Lampione con `LDR`)** mantenendo sempre il cavo USB scollegato durante le modifiche.

#### 2. Caricamento con Arduino IDE 2 e Taratura Live della Soglia

1. Collega Arduino UNO al PC, carica lo sketch con **Arduino IDE 2** (`✓ Verifica` → `→ Carica`).
2. Apri il **Monitor Seriale** cliccando sull'icona della lente di ingrandimento in alto a destra in Arduino IDE 2 e controlla che il menu a tendina della velocità sia impostato esattamente su **`9600 baud`**.
3. **Taratura della soglia sulla luce reale dell'aula (Parte B):**
   * Leggi il valore `Luce ADC` con la luce normale della classe (es. `720`);
   * Copri completamente la fotoresistenza con la mano per simulare la notte e annota il valore letto (es. `180`);
   * Calcola un valore intermedio tra i due — per esempio `(720 + 180) / 2 = 450` — scrivilo nella riga `const int SOGLIA = 450;` e clicca di nuovo **`→ Carica`**.
4. Prova ora a fare ombra sulla fotoresistenza con la mano: il tuo lampione crepuscolare deve accendersi immediatamente e spegnersi appena togli la mano!

:::note[Tinkercad vs Banco Reale — La Taratura dei Sensori]
Su **Tinkercad** lo slider della fotoresistenza copre sempre gli stessi valori predefiniti. Sul **banco reale**, invece, la lettura ADC dipende dall'illuminazione effettiva dell'aula (finestre, luci accese, giornata nuvolosa o soleggiata) e dal singolo componente: una soglia perfetta su Tinkercad potrebbe risultare troppo alta o troppo bassa dal vivo. Usare il **Monitor Seriale per misurare luce e buio reali** prima di fissare `SOGLIA` è la procedura standard di ogni tecnico elettronico!
:::

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot della simulazione su Tinkercad (Dimmer o Lampione Crepuscolare) con Monitor Seriale aperto.
* [ ] Dimmer reale funzionante su pin PWM `~9` con stampa corretta di `ADC`, `Volt` e `PWM` sul Monitor Seriale (`9600 baud`).
* [ ] Lampione crepuscolare reale tarato sulla luce dell'aula (annotati i valori di luce, buio e soglia scelta).

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché nello sketch del dimmer scriviamo <code>int pwm = valoreADC / 4;</code> prima di chiamare <code>analogWrite(PIN_LED, pwm)</code>?</summary>
  <p>Perché l'ADC di Arduino UNO lavora a <strong>10 bit</strong> (<code>0–1023</code>), mentre il PWM di <code>analogWrite()</code> lavora a <strong>8 bit</strong> (<code>0–255</code>). Dividendo per <code>4</code> riportiamo esattamente l'intero intervallo <code>0–1023</code> dentro <code>0–255</code>.</p>
</details>

<details>
  <summary><strong>2.</strong> Cosa succede se colleghi una fotoresistenza direttamente tra <code>+5 V</code> e <code>A0</code> dimenticando il resistore da <code>10 kΩ</code> verso <code>GND</code>?</summary>
  <p>Il circuito <strong>non forma un partitore di tensione</strong>: il pin <code>A0</code> legge quasi sempre circa <code>5 V</code> (<code>~1023</code>) sia alla luce sia al buio, perché senza <code>R₂</code> verso massa non c'è divisione della tensione.</p>
</details>

<details>
  <summary><strong>3.</strong> Se aprendo il Monitor Seriale di Arduino IDE 2 vedi scorrere simboli incomprensibili invece dei numeri della luce, qual è la causa più probabile?</summary>
  <p>Il <strong>baud rate</strong> selezionato nel menu del Monitor Seriale non coincide con quello scritto in <code>Serial.begin(9600);</code> nello sketch: basta impostare entrambi su <strong><code>9600 baud</code></strong>.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Trasforma il lampione crepuscolare in un **indicatore giorno/notte a due colori**: aggiungi un secondo LED (oppure usa il **LED RGB** del Lab 2.2) in modo che di giorno resti acceso il **Verde** (*modalità risparmio energia*) e quando scende il buio si spenga il verde e si accenda il **Blu** (o **Bianco**)!
:::
