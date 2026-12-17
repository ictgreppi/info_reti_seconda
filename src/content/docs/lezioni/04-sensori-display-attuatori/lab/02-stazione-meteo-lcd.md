---
title: "Lab 4.2 — Mini Stazione Meteo su Display LCD 16×2"
description: "Laboratorio in due fasi (Tinkercad Circuits con TMP36 e banco reale con DHT11) sul display alfanumerico LCD 16×2 in modalità parallela 4 bit con LiquidCrystal.h e controllo isnan()."
---

> **Lezioni teoriche di riferimento:** [4.2 Sensori Ambientali e Librerie Esterne: DHT11 e TMP36](/info_reti_seconda/lezioni/04-sensori-display-attuatori/02-sensori-ambientali-librerie/), [4.3 Display: 7 Segmenti e LCD 16×2](/info_reti_seconda/lezioni/04-sensori-display-attuatori/03-display-7segmenti-lcd/)

### Obiettivi dell'Esperienza

Liberiamo Arduino dal cavo del Monitor Seriale visualizzando temperatura e umidità direttamente su un **display `LCD 16×2`**. Al termine dell'esperienza saprai:

* Cablare un display **`LCD 16×2`** in modalità parallela standard a 4 bit (`LiquidCrystal.h`) con **potenziometro di contrasto da `10 kΩ`** e **resistore retroilluminazione da `220 Ω`**;
* Calcolare e stampare la temperatura dal sensore **`TMP36`** su Tinkercad (Fase 1) e leggere temperatura + umidità dal modulo **`DHT11`** sul banco reale (Fase 2);
* Aggiornare i numeri sull'LCD senza sfarfallio né caratteri fantasma.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `1` **Display `LCD 16×2`** (16 pin parallelo)
* `1` **Potenziometro da `10 kΩ`** *(indispensabile per il contrasto sul pin `V0`!)*
* `1` resistore da **`220 Ω`** *(per la retroilluminazione sul pin `A`)*
* `1` **Sensore `DHT11`** *(per la Fase 2 sul banco reale; su Tinkercad useremo il `TMP36`)*
* Cavi jumper **Maschio–Maschio (`M–M`)**

#### Tabella dei Collegamenti (Pinout)

| Modulo / Pin | Collegamento su Arduino UNO / Breadboard | Note |
| :--- | :--- | :--- |
| **LCD `VSS` (1), `RW` (5), `K` (16)** | Rail blu **`GND`** | Massa comune + modalità scrittura |
| **LCD `VDD` (2)** | Rail rosso **`+5 V`** | Alimentazione logica |
| **LCD `V0` (3)** | Cursore centrale **Potenziometro `10 kΩ`** | Esterni del potenziometro su `+5 V` e `GND` |
| **LCD `A` (15)** | Resistore **`220 Ω`** → Rail rosso **`+5 V`** | Retroilluminazione protetta |
| **LCD `RS` (4) / `E` (6)** | **`D12`** / **`D11`** | Pin di controllo |
| **LCD `D4` (11), `D5` (12), `D6` (13), `D7` (14)** | **`D5`**, **`D4`**, **`D3`**, **`D2`** | 4 pin dati (`D0–D3` restano scollegati) |
| **Fase 1 — `TMP36` (Tinkercad)** | Sx `+5 V` · Centro **`A0`** · Dx `GND` | Faccia piatta rivolta verso di te |
| **Fase 2 — `DHT11` (Banco Reale)** | `VCC → +5 V` · `DATA → D7` · `GND → GND` | Libreria `DHT.h` dal Gestore Librerie |

![Schema di cablaggio Lab 4.2: Display LCD 16x2 in modalità 4 bit con potenziometro contrasto 10 kΩ, TMP36 su A0 per Tinkercad e DHT11 su D7 per il banco reale](/info_reti_seconda/immagini/circuiti/lab-4-2-stazione-meteo-lcd.svg)

*Schema visivo dei collegamenti del Display `LCD 16×2` (modalità parallela 4 bit) abbinato al `TMP36` (Fase 1) e al `DHT11` (Fase 2).*

---

### Fase 1 — Simulazione su Tinkercad Circuits (`LCD 16×2` + `TMP36`)

1. Su **Tinkercad Circuits**, collega `+5V` e `GND` sui rail della breadboard e inserisci il **Display `LCD 16×2`** (modello parallelo standard a 16 pin).
2. Cabla prima **alimentazione, contrasto e retroilluminazione** (`VSS`, `VDD`, `V0` con potenziometro `10 kΩ`, `RW → GND`, `A` con `220 Ω`, `K → GND`), poi i **6 fili di segnale** (`RS=12`, `E=11`, `D4=5`, `D5=4`, `D6=3`, `D7=2`).
3. Inserisci il sensore di temperatura **`TMP36`** collegando il pin sinistro a `+5 V`, il centrale ad **`A0`** e il destro a `GND`.
4. Apri **Codice → Testo** e incolla lo sketch:

```cpp
// Lab 4.2 - Fase 1 (Tinkercad): Mini Stazione Meteo con LCD 16x2 e TMP36
#include <LiquidCrystal.h>

// Ordine: (RS, E, D4, D5, D6, D7)
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

const int PIN_TMP36 = A0;
const float SOGLIA_CALDO = 28.0;

void setup() {
  lcd.begin(16, 2);
  lcd.setCursor(0, 0);
  lcd.print("Stazione Meteo");
  lcd.setCursor(0, 1);
  lcd.print("Avvio sensore...");
  delay(1200);
  lcd.clear();
}

void loop() {
  int adc = analogRead(PIN_TMP36);
  float volt = adc * (5.0 / 1024.0);
  float tempC = (volt - 0.5) * 100.0;

  // Riga 0: stampa la temperatura con spazi finali (zero caratteri fantasma!)
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(tempC, 1);
  lcd.print(" C    ");

  // Riga 1: stato ambientale
  lcd.setCursor(0, 1);
  if (tempC >= SOGLIA_CALDO) {
    lcd.print("Stato: CALDO!   ");
  } else if (tempC < 15.0) {
    lcd.print("Stato: FREDDO   ");
  } else {
    lcd.print("Stato: COMFORT  ");
  }

  delay(500);
}
```

5. Avvia la simulazione: se non vedi scritte sull'LCD, **ruota il potenziometro di contrasto `10 kΩ`** fino a rendere nitidi i caratteri! Clicca poi sul `TMP36` per spostare lo slider della temperatura e **salva uno screenshot**.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale (`LCD 16×2` + `DHT11`)

1. A cavo USB **scollegato**, cabla il display `LCD 16×2` esattamente come in Fase 1 (stessi identici `6` pin + potenziometro contrasto + resistore `220 Ω`).
2. Al posto del `TMP36`, collega il modulo blu **`DHT11`** del kit: `VCC → +5 V`, **`DATA → D7`**, `GND → GND`.
3. In **Arduino IDE 2**, apri il **Gestore Librerie** (barra laterale sinistra), cerca **`DHT sensor library`** (by Adafruit) e clicca **Installa** (conferma *"Install all"* per installare anche le dipendenze).
4. Carica lo sketch per il banco reale:

```cpp
// Lab 4.2 - Fase 2 (Banco Reale): Mini Stazione Meteo con LCD 16x2 e DHT11
#include <LiquidCrystal.h>
#include <DHT.h>

LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

const int PIN_DHT = 7;
DHT dht(PIN_DHT, DHT11);

void setup() {
  lcd.begin(16, 2);
  dht.begin();
  lcd.setCursor(0, 0);
  lcd.print("Stazione DHT11");
  delay(1200);
  lcd.clear();
}

void loop() {
  float umidita = dht.readHumidity();
  float tempC   = dht.readTemperature();

  if (isnan(umidita) || isnan(tempC)) {
    lcd.setCursor(0, 0);
    lcd.print("Errore DHT11!   ");
    lcd.setCursor(0, 1);
    lcd.print("Controlla cavi  ");
  } else {
    lcd.setCursor(0, 0);
    lcd.print("Temp: ");
    lcd.print(tempC, 1);
    lcd.print(" C    ");

    lcd.setCursor(0, 1);
    lcd.print("Umid: ");
    lcd.print(umidita, 0);
    lcd.print(" %      ");
  }

  delay(2000); // Intervallo minimo obbligatorio per DHT11
}
```

5. Regola il **potenziometro di contrasto `10 kΩ`** fino a vedere perfettamente le scritte e prova ad alitare delicatamente vicino al `DHT11`: vedrai salire l'umidità relativa sullo schermo!

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot di Tinkercad Circuits con `LCD 16×2` nitido e temperatura del `TMP36` aggiornata correttamente.
* [ ] Montaggio reale con `LCD 16×2` + `DHT11` su `D7`, libreria installata e prova del controllo `isnan()` (staccando per un attimo il filo dati `D7`).

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Lo schermo LCD sul banco si illumina di blu/verde ma non mostra nessuna lettera anche se lo sketch è stato caricato senza errori. Qual è la prima cosa da controllare?</summary>
  <p>La rotazione del <strong>potenziometro di contrasto da <code>10 kΩ</code></strong> collegato al pin <code>V0</code> (e che il pin <code>RW</code> sia effettivamente collegato a <code>GND</code>).</p>
</details>

<details>
  <summary><strong>2.</strong> Perché negli sketch abbiamo scritto <code>" C    "</code> con spazi vuoti alla fine invece di chiamare <code>lcd.clear()</code> all'inizio di ogni giro di <code>loop()</code>?</summary>
  <p>Gli spazi finali sovrascrivono eventuali cifre residue (<em>caratteri fantasma</em>) quando un numero si accorcia (es. da <code>100</code> a <code>99</code> o da <code>-5.0</code> a <code>5.0</code>), evitando lo sfarfallio causato da <code>lcd.clear()</code>.</p>
</details>

<details>
  <summary><strong>3.</strong> Perché nella Fase 2 con il <code>DHT11</code> abbiamo usato <code>delay(2000)</code> invece di <code>delay(500)</code> come nella Fase 1 con il <code>TMP36</code>?</summary>
  <p>Perché il modulo digitale <code>DHT11</code> ha un tempo di campionamento lento e richiede almeno <strong><code>2 secondi</code></strong> tra una misura e la successiva; leggerlo più spesso provoca letture <code>NaN</code>.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Aggiungi un **LED Rosso** con resistore da `220 Ω` sul pin **`D8`** che si accende automaticamente quando la temperatura supera `28 °C` **OPPURE** l'umidità supera `70%` (`tempC > 28.0 || umidita > 70.0`), stampando `"! "` in fondo alla seconda riga dell'LCD!
:::
