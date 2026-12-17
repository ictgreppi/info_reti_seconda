---
title: "Lab 4.1 — Sensore di Parcheggio Smart (HC-SR04 + LED + Buzzer)"
description: "Laboratorio in due fasi (Tinkercad Circuits e banco reale) sul sensore a ultrasuoni HC-SR04: misura della distanza in centimetri con pulseIn(), segnalazione a 3 soglie LED e avviso acustico progressivo su buzzer passivo."
---

> **Lezione teorica di riferimento:** [4.1 Sensori di Distanza e Movimento: HC-SR04 e PIR](/info_reti_seconda/lezioni/04-sensori-display-attuatori/01-sensori-distanza-movimento/)

### Obiettivi dell'Esperienza

Costruiamo un vero **sensore di parcheggio automobilistico** che segnala la vicinanza di un ostacolo sia visivamente (3 LED Verde / Giallo / Rosso) sia acusticamente (Buzzer Passivo). Al termine dell'esperienza saprai:

* Cablare correttamente il sensore a ultrasuoni **`HC-SR04`** a 4 pin (`VCC`, `TRIG`, `ECHO`, `GND`);
* Scrivere una funzione dedicata `misuraDistanzaCm()` con `delayMicroseconds(10)` e `pulseIn()` protetta da **timeout (`30000 µs`)**;
* Classificare la distanza in tre fasce con `if / else if / else` comandando i 3 LED e il buzzer passivo con `tone()` / `noTone()`.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti
* `1` **Sensore a ultrasuoni `HC-SR04`** (4 pin)
* `3` LED (`1` Verde, `1` Giallo, `1` Rosso) + `3` resistori da **`220 Ω`**
* `1` **Buzzer Passivo** *(base PCB verde a vista)*
* Cavi jumper **Maschio–Maschio (`M–M`)** *(e `F–M` se vuoi tenere l'`HC-SR04` orientabile fuori dalla breadboard)*

#### Tabella dei Collegamenti (Pinout)

| Componente | Pin di Arduino UNO | Resistore | Note di collegamento |
| :--- | :--- | :--- | :--- |
| **`HC-SR04` — `VCC` / `GND`** | Rail **`+5 V`** / Rail **`GND`** | Nessuno | Alimentazione del sensore |
| **`HC-SR04` — `TRIG`** | Pin digitale **`D6`** | Nessuno | Impulso di avvio da `10 µs` |
| **`HC-SR04` — `ECHO`** | Pin digitale **`D7`** | Nessuno | Impulso di ritorno letto con `pulseIn()` |
| **LED Verde (Sicuro)** | Pin digitale **`D8`** | `1 × 220 Ω` | Catodo su rail blu `GND` |
| **LED Giallo (Attenzione)** | Pin digitale **`D9`** | `1 × 220 Ω` | Catodo su rail blu `GND` |
| **LED Rosso (STOP!)** | Pin digitale **`D10`** | `1 × 220 Ω` | Catodo su rail blu `GND` |
| **Buzzer Passivo** | Pin digitale **`D12`** (`+`) | Nessuno | Polo `−` su rail blu `GND` |

![Schema di cablaggio Lab 4.1: sensore ultrasuoni HC-SR04 su D6 e D7, 3 LED con resistori 220 Ω su D8-D10 e buzzer passivo su D12](/info_reti_seconda/immagini/circuiti/lab-4-1-parcheggio-hc-sr04.svg)

*Schema visivo del cablaggio su breadboard: `HC-SR04` su `D6`/`D7`, 3 LED con resistori da `220 Ω` su `D8`, `D9`, `D10` e Buzzer Passivo su `D12`.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

1. Su **Tinkercad Circuits**, porta `+5V` sul rail rosso `+` e `GND` sul rail blu `−` della breadboard.
2. Cerca **"Ultrasuoni"** nei componenti e scegli espressamente il modello a **4 pin (`HC-SR04`)** *(non quello a 3 pin!)*. Collega `VCC → +5V`, `TRIG → D6`, `ECHO → D7`, `GND → GND`.
3. Monta i **3 LED** (Verde `D8`, Giallo `D9`, Rosso `D10`) ciascuno con il proprio resistore da **`220 Ω`**, e il **Piezo** tra **`D12`** e **`GND`**.
4. Apri **Codice → Testo** e incolla lo sketch:

```cpp
// Lab 4.1: Sensore di Parcheggio Smart con HC-SR04, 3 LED e Buzzer Passivo
const int PIN_TRIG   = 6;
const int PIN_ECHO   = 7;
const int LED_VERDE  = 8;
const int LED_GIALLO = 9;
const int LED_ROSSO  = 10;
const int PIN_BUZZ   = 12;

float misuraDistanzaCm() {
  digitalWrite(PIN_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PIN_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(PIN_TRIG, LOW);

  unsigned long durata = pulseIn(PIN_ECHO, HIGH, 30000);
  if (durata == 0) {
    return 999.0; // Fuori portata (> 4 m)
  }
  return (durata * 0.0343) / 2.0;
}

void impostaLed(bool v, bool g, bool r) {
  digitalWrite(LED_VERDE,  v);
  digitalWrite(LED_GIALLO, g);
  digitalWrite(LED_ROSSO,  r);
}

void setup() {
  Serial.begin(9600);
  pinMode(PIN_TRIG, OUTPUT);
  pinMode(PIN_ECHO, INPUT);
  pinMode(LED_VERDE, OUTPUT);
  pinMode(LED_GIALLO, OUTPUT);
  pinMode(LED_ROSSO, OUTPUT);
  pinMode(PIN_BUZZ, OUTPUT);
}

void loop() {
  float d = misuraDistanzaCm();

  Serial.print("Distanza: ");
  if (d >= 999.0) {
    Serial.println("Fuori portata");
  } else {
    Serial.print(d, 1);
    Serial.println(" cm");
  }

  if (d < 15.0) {
    // Fascia STOP: LED Rosso + allarme acuto continuo
    impostaLed(LOW, LOW, HIGH);
    tone(PIN_BUZZ, 1500);
    delay(120);
  } else if (d <= 40.0) {
    // Fascia Attenzione: LED Giallo + bip intermittente
    impostaLed(LOW, HIGH, LOW);
    tone(PIN_BUZZ, 900, 80);
    delay(250);
  } else {
    // Fascia Sicura: LED Verde + silenzio
    impostaLed(HIGH, LOW, LOW);
    noTone(PIN_BUZZ);
    delay(150);
  }
}
```

5. Avvia la simulazione, apri il **Monitor Seriale** e clicca sull'`HC-SR04` per spostare il pallino dell'ostacolo virtuale da `100 cm` fino a `10 cm`: verifica tutte e 3 le fasce e **salva uno screenshot**.

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

1. A cavo USB **scollegato**, replica il cablaggio sulla breadboard fisica verificando di usare il **Buzzer Passivo** (base PCB verde) su `D12` e tutti e `3` i resistori da `220 Ω`.
2. Collega la USB, carica lo stesso identico sketch con **Arduino IDE 2** e apri il **Monitor Seriale** (`9600 baud`).
3. Avvicina gradualmente un quaderno o un righello di fronte ai due cilindri dell'`HC-SR04` e verifica che la distanza stampata coincida con i centimetri reali sul righello!

:::note[Tinkercad vs Banco Reale — Superfici Morbide e Angolazioni]
Su Tinkercad il pallino riflette sempre perfettamente gli ultrasuoni. Sul banco reale, invece, un ostacolo molto morbido (come una felpa) o inclinato di 45° disperde le onde sonore verso il soffitto: usa una superficie piatta e perpendicolare (come un libro o la mano aperta) per ottenere letture stabili al millimetro!
:::

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo

* [ ] Screenshot di Tinkercad Circuits con `HC-SR04` (4 pin), 3 LED, Piezo e Monitor Seriale visibile.
* [ ] Montaggio reale collaudato con un righello nelle 3 fasce (`> 40 cm`, `15–40 cm`, `< 15 cm`).

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché nella funzione <code>misuraDistanzaCm()</code> controlliamo <code>if (durata == 0) return 999.0;</code>?</summary>
  <p>Perché se nessun ostacolo riflette l'eco entro il timeout di <code>30000 µs</code>, <code>pulseIn()</code> restituisce <code>0</code>: senza quel controllo il programma calcolerebbe <code>0 cm</code> facendo scattare erroneamente l'allarme rosso!</p>
</details>

<details>
  <summary><strong>2.</strong> Quanti microsecondi dura approssimativamente l'impulso <code>ECHO</code> quando il quaderno si trova a <code>15 cm</code> dal sensore?</summary>
  <p>Invertendo la formula: <code>durata = (15 × 2) / 0,0343 ≈ 875 µs</code> (meno di un millisecondo).</p>
</details>

<details>
  <summary><strong>3.</strong> Perché abbiamo collegato il buzzer passivo al pin <code>D12</code> e usato solo <code>digitalWrite()</code> sui LED?</summary>
  <p>Perché su Arduino UNO <code>tone()</code> utilizza il Timer2 disattivando il PWM sui pin <code>~3</code> e <code>~11</code>: usando <code>D12</code> e semplici uscite digitali <code>HIGH/LOW</code> evitiamo qualsiasi conflitto hardware.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus]
Rendi il bip nella fascia gialla (`15–40 cm`) **proporzionale alla distanza**: usa `int pausa = map((int)d, 15, 40, 80, 450);` per far accelerare il ritmo del "bip-bip" man mano che ti avvicini all'ostacolo, proprio come in una vera automobile!
:::
