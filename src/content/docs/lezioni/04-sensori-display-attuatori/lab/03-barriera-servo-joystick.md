---
title: "Lab 4.3 — Sbarra Motorizzata con Servo Motore, Joystick e PIR"
description: "Laboratorio in due fasi (Tinkercad Circuits e banco reale) sul micro servo motore SG90 con Servo.h: controllo angolare manuale tramite Potenziometro/Joystick con pulsante di blocco rapido e apertura automatica con sensore PIR."
---

> **Lezioni teoriche di riferimento:** [4.1 Sensori di Distanza e Movimento: HC-SR04 e PIR](/info_reti_seconda/lezioni/04-sensori-display-attuatori/01-sensori-distanza-movimento/), [4.4 Interfacce Utente: Keypad 4×4 e Joystick](/info_reti_seconda/lezioni/04-sensori-display-attuatori/04-keypad-e-joystick/), [4.5 Attuatori di Movimento: Il Servo Motore](/info_reti_seconda/lezioni/04-sensori-display-attuatori/05-servo-motore-e-attuazione/)

### Obiettivi dell'Esperienza

Mettiamo in movimento il **micro servo motore `SG90`** con la libreria `Servo.h` realizzando una sbarra motorizzata in due modalità: prima **controllo manuale continuo** (Potenziometro su Tinkercad / Joystick sul banco reale + pulsante di chiusura d'emergenza), poi **apertura automatica al passaggio** grazie al sensore di movimento **`PIR`** gestito con `millis()`.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti *(+ modulo alimentazione `5 V` opzionale sul banco reale se il servo sforza)*
* `1` **Micro Servo Motore (`SG90`)** con braccetto in plastica montato
* `1` **Potenziometro `10 kΩ`** *(Fase 1 su Tinkercad)* / `1` **Modulo Joystick analogico** *(Fase 2 sul banco reale)*
* `1` **Pulsante a 4 pin** *(per chiusura immediata a `0°`)*
* `1` **Sensore di movimento `PIR`** *(per la Parte B)*
* Cavi jumper **Maschio–Maschio (`M–M`)** e **Femmina–Maschio (`F–M`)**

#### Tabella dei Collegamenti (Pinout)

| Componente | Pin di Arduino UNO | Collegamenti di alimentazione | Note |
| :--- | :--- | :--- | :--- |
| **Servo Motore (`SG90`)** | Filo Arancione (`SIG`) → **`D9`** | Rosso → `+5 V` · Marrone → `GND` | Non collegare mai il filo Rosso a un pin I/O! |
| **Potenziometro / Joystick (`VRx`)** | Centrale / `VRx` → **`A0`** | Esterni / `+5V`,`GND` ai rail | Comanda l'angolo `0°–180°` (Parte A) |
| **Pulsante Stop Rapido** *(o `SW` del Joystick)* | **`D2`** (`INPUT_PULLUP`) | Secondo lato su **`GND`** | Porta istantaneamente il servo a `0°` |
| **Sensore `PIR`** *(solo Parte B)* | **`OUT` → `D4`** | `VCC → +5 V` · `GND → GND` | `HIGH` = movimento rilevato |

![Schema di cablaggio Lab 4.3: Servo motore SG90 su D9, Potenziometro/Joystick su A0, pulsante Stop su D2 e sensore PIR su D4](/info_reti_seconda/immagini/circuiti/lab-4-3-servo-controllo.svg)

*Schema visivo del cablaggio su breadboard: Servo `SG90` su `D9` (con alimentazione dai rail `+5V`/`GND`), Potenziometro/Joystick su `A0`, pulsante Stop `INPUT_PULLUP` su `D2` e sensore `PIR` su `D4` per la Parte B.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

#### Parte A — Controllo Angolare Manuale (`Potenziometro` → `Servo`) + Stop Rapido

1. Su **Tinkercad Circuits**, porta `+5V` e `GND` sui rail della breadboard.
2. Aggiungi un **Micro Servo** collegando il cavo Marrone (`GND`) al rail blu, il Rosso (`+5V`) al rail rosso e l'Arancione (`Segnale`) al pin **`D9`**.
3. Collega un **Potenziometro `10 kΩ`** (centrale su **`A0`**) e un **Pulsante** a cavallo del canale centrale tra **`D2`** e **`GND`**.
4. Carica questo sketch:

```cpp
// Lab 4.3 - Parte A: Controllo Servo (D9) con Potenziometro/Joystick (A0) + Stop (D2)
#include <Servo.h>

Servo sbarra;
const int PIN_SERVO = 9;
const int PIN_ASSE  = A0;
const int PIN_STOP  = 2;

void setup() {
  Serial.begin(9600);
  sbarra.attach(PIN_SERVO);
  pinMode(PIN_STOP, INPUT_PULLUP);
  sbarra.write(0);
}

void loop() {
  if (digitalRead(PIN_STOP) == LOW) {
    // Chiusura rapida di sicurezza a 0°
    sbarra.write(0);
    Serial.println("STOP EMERGENZA -> Sbarra a 0 gradi");
    delay(200);
  } else {
    int adc    = analogRead(PIN_ASSE);
    int angolo = map(adc, 0, 1023, 0, 180);
    sbarra.write(angolo);

    Serial.print("ADC: ");
    Serial.print(adc);
    Serial.print(" -> Angolo: ");
    Serial.print(angolo);
    Serial.println(" gradi");
    delay(30);
  }
}
```

5. Avvia la simulazione: ruota il potenziometro osservando il braccio del servo seguire fedelmente l'angolo da `0°` a `180°`, poi premi il pulsante su `D2` per verificare il ritorno immediato a `0°`.

#### Parte B — Sbarra Automatica con Sensore `PIR` (`D4`) e Chiusura Temporizzata (`millis()`)

1. Ferma la simulazione e aggiungi un **Sensore `PIR`** collegando `Alimentazione → +5V`, `Terra → GND` e `Segnale → D4`.
2. Sostituisci lo sketch con la versione automatica: appena il `PIR` rileva movimento, la sbarra si alza a **`90°`** e resta aperta finché c'è movimento; dopo **`4 secondi`** di quiete si richiude da sola a **`0°`**!

```cpp
// Lab 4.3 - Parte B: Sbarra Automatica con PIR (D4), Servo (D9) e millis()
#include <Servo.h>

Servo sbarra;
const int PIN_SERVO = 9;
const int PIN_PIR   = 4;
const unsigned long TEMPO_APERTURA = 4000; // 4 secondi dopo l'ultimo movimento

bool sbarraAperta = false;
unsigned long ultimoMovimento = 0;

void setup() {
  Serial.begin(9600);
  sbarra.attach(PIN_SERVO);
  pinMode(PIN_PIR, INPUT);
  sbarra.write(0);
  Serial.println("Sbarra automatica pronta (CHIUSA).");
}

void loop() {
  if (digitalRead(PIN_PIR) == HIGH) {
    ultimoMovimento = millis();
    if (!sbarraAperta) {
      sbarraAperta = true;
      sbarra.write(90);
      Serial.println(">> Movimento rilevato: SBARRA APERTA (90°)");
    }
  }

  // Se la sbarra è aperta e non c'è movimento da 4 secondi, richiude
  if (sbarraAperta && (millis() - ultimoMovimento >= TEMPO_APERTURA)) {
    sbarraAperta = false;
    sbarra.write(0);
    Serial.println(">> Varco libero: SBARRA CHIUSA (0°)");
  }
}
```

3. Avvia la simulazione, clicca sul sensore `PIR` e muovi il pallino nel suo raggio d'azione per testare l'apertura e la chiusura automatica dopo `4 s`. **Salva uno screenshot**.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

1. A cavo USB **scollegato**, monta il micro servo `SG90` del kit su **`D9`** (controlla bene i colori: Marrone `GND`, Rosso `+5 V`, Arancione `D9`).
2. Nella **Parte A**, prova il **Joystick analogico** del kit al posto del potenziometro: collega `VRx → A0` e il tasto integrato **`SW → D2`** (così premendo la levetta del joystick blocchi istantaneamente la sbarra a `0°`!).
3. Nella **Parte B**, collega il sensore **`PIR`** su `D4`: ricorda che sul banco reale il `PIR` impiega circa **10–20 secondi all'accensione** per stabilizzarsi e ha due piccoli trimmer arancioni sul retro (sensibilità e tempo di mantenimento `HIGH` — tienili al minimo in laboratorio!).

:::note[Sicurezza sul Banco Reale]
Non forzare **mai** a mano il braccetto del servo mentre è alimentato. Se il servo ronza agli estremi `0°` o `180°`, limita la corsa nello sketch a `10°–170°`. Se colleghi il modulo di alimentazione esterno `5 V` alla breadboard, ricorda sempre di collegare anche un filo nero tra il `GND` di Arduino e il rail blu `GND`!
:::

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot di Tinkercad Circuits funzionante (Parte A o Parte B).
* [ ] Controllo fluido del servo reale con Joystick (`VRx` + `SW`) in Parte A e apertura/chiusura automatica con `PIR` in Parte B.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Che cosa fa la riga <code>int angolo = map(adc, 0, 1023, 0, 180);</code> nella Parte A?</summary>
  <p>Trasforma proporzionalmente la lettura dell'ADC a 10 bit (compresa tra <code>0</code> e <code>1023</code>) nell'intervallo di gradi accettato dal servo motore (da <code>0°</code> a <code>180°</code>).</p>
</details>

<details>
  <summary><strong>2.</strong> Nella Parte B, cosa succede se una persona continua a muoversi davanti al <code>PIR</code> per 10 secondi di fila?</summary>
  <p>Poiché <code>ultimoMovimento = millis();</code> viene aggiornato continuamente finché il <code>PIR</code> resta <code>HIGH</code>, il timer dei 4 secondi riparte ogni volta e la sbarra rimane <strong>aperta</strong> fino a 4 secondi dopo che la persona si è allontanata!</p>
</details>

<details>
  <summary><strong>3.</strong> Perché nella Parte A con il joystick reale il servo potrebbe leggermente vibrare attorno a <code>90°</code> quando lasci la levetta al centro?</summary>
  <p>Perché le molle meccaniche del joystick oscillano di qualche unità attorno a <code>512</code>: applicando una piccola <strong>zona morta</strong> (es. fissando <code>angolo = 90</code> per letture comprese tra <code>490</code> e <code>535</code>) il servo resta perfettamente fermo e silenzioso.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Aggiungi nella Parte A una **zona morta** centrale (`480–540` → servo fisso a `90°`) per stabilizzare il Joystick sul banco, e un **LED Verde** su `D8` (con resistore `220 Ω`) che si accende solo quando la sbarra è aperta (`angolo >= 70`)!
:::
