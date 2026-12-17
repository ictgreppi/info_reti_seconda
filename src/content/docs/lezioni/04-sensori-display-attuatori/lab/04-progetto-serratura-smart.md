---
title: "Lab 4.4 — Progetto Finale: Serratura Smart Automatica"
description: "Progetto cumulativo di fine corso (Tinkercad Circuits e banco reale): serratura controllata da Keypad 4×4 con PIN su LCD 16×2, sblocco tramite Servo motore, rilevamento passaggio con HC-SR04, LED di stato e richiusura automatica."
---

> **Lezione teorica di riferimento:** [4.6 Progetto Integrato (UdA): Architettura della Serratura Smart](/info_reti_seconda/lezioni/04-sensori-display-attuatori/06-progetto-serratura-smart/) *(integra inoltre le lezioni `4.1`, `4.3`, `4.4`, `4.5` e il Modulo 3)*

### Obiettivi del Progetto Cumulativo

Questo è il **progetto integrato di fine anno**: riuniamo in un unico sistema funzionante quasi tutti i mattoni studiati nei Moduli 1–4. La nostra **Serratura Smart Automatica** deve:

1. Attendere l'inserimento di un **PIN a 4 cifre** (predefinito: **`1234`**) tramite **`Keypad 4×4`**, mostrando asterischi **`****`** su **`LCD 16×2`** (`*` cancella, `#` conferma);
2. Se il PIN è errato, segnalare **`PIN ERRATO!`** per `2 secondi` e tornare in attesa;
3. Se il PIN è corretto, **sbloccare il Servo motore (`0° → 90°`)**, accendere il **LED Verde (`D13`)** e scrivere **`PORTA APERTA`** sull'LCD;
4. Controllare il varco con il **sensore a ultrasuoni `HC-SR04`**: appena la persona attraversa la porta (**`distanza < 25 cm`**), mostrare **`PASSAGGIO OK`** e, appena il varco torna libero (**`distanza > 35 cm`**), **richiudere automaticamente il Servo (`90° → 0°`)** spegnendo il LED;
5. In caso di mancato passaggio entro **`10 secondi`**, richiudere comunque la porta per sicurezza tramite **`millis()`**!

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` scheda **Arduino UNO** (o scheda compatibile UNO R3) + cavo USB
* `1` breadboard a 800 punti *(+ modulo alimentazione `5 V` opzionale se il servo sforza sul banco reale)*
* `1` **Display `LCD 16×2`** (16 pin parallelo) + `1` **Potenziometro `10 kΩ`** (contrasto) + `1` resistore **`220 Ω`** (retroilluminazione)
* `1` **Tastierino `Keypad 4×4`** a membrana (8 pin)
* `1` **Micro Servo Motore (`SG90`)**
* `1` **Sensore a ultrasuoni `HC-SR04`** (4 pin)
* `1` **LED Verde** + `1` resistore **`220 Ω`**
* Cavi jumper **Maschio–Maschio (`M–M`)** e **Femmina–Maschio (`F–M`)**

#### Tabella Completa dei Collegamenti (`18 / 18` Pin — `D0/D1` Liberi!)

| Sottosistema | Pin su Arduino UNO | Collegamenti extra su Breadboard |
| :--- | :--- | :--- |
| **1. `LCD 16×2`** *(6 pin)* | `RS=D12`, `E=D11`, `D4=D5`, `D5=D4`, `D6=D3`, `D7=D2` | `VSS/RW/K → GND`, `VDD → +5V`, `V0 → Pot 10 kΩ`, `A → 220 Ω → +5V` |
| **2. `Keypad 4×4`** *(8 pin)* | Righe `R1–R4 = A0, A1, A2, A3` · Colonne `C1–C4 = A4, A5, D8, D7` | Pin `1..8` del tastierino da sinistra a destra *(nessun resistore esterno)* |
| **3. `Servo SG90`** *(1 pin)* | Arancione (`SIG`) → **`D9`** | Rosso → `+5 V` · Marrone → `GND` |
| **4. `HC-SR04`** *(2 pin)* | `TRIG → D6` · `ECHO → D10` | `VCC → +5 V` · `GND → GND` |
| **5. `LED Verde`** *(1 pin)* | **`D13`** | Resistore `220 Ω` → Anodo (`+`) LED → Catodo (`−`) su `GND` |

![Mappa completa dei 18 pin e dei 5 sottosistemi della Serratura Smart Automatica](/info_reti_seconda/immagini/circuiti/lab-4-4-serratura-smart.svg)

*Schema progettuale completo dei 18 pin su Arduino UNO: sfruttando `A0–A5` come pin digitali per il `Keypad 4×4`, tutto si collega direttamente senza adattatori e lasciando liberi `D0/D1` per il Monitor Seriale.*

---

### Fase 1 — Simulazione su Tinkercad Circuits

1. Su **Tinkercad Circuits**, crea un nuovo circuito e collega subito `+5 V` al rail rosso e `GND` al rail blu della breadboard.
2. **Monta in modo incrementale** (un blocco alla volta, controllando i colori dei cavi!):
   * prima **`LCD 16×2`** + potenziometro `10 kΩ` + `220 Ω` (pin `D12, D11, D5, D4, D3, D2`);
   * poi **LED Verde** + `220 Ω` su **`D13`** e **Micro Servo** su **`D9`**;
   * poi **`HC-SR04` (4 pin)** su **`D6` (`TRIG`)** e **`D10` (`ECHO`)**;
   * infine **`Keypad 4×4`** collegando i suoi 8 pin in ordine da sinistra a destra ad **`A0, A1, A2, A3`** (Righe 1–4) e **`A4, A5, D8, D7`** (Colonne 1–4).
3. Apri **Codice → Testo** e incolla lo sketch completo della Serratura Smart:

```cpp
// Lab 4.4 — Progetto Finale: Serratura Smart Automatica
// Keypad 4x4 + LCD 16x2 + Servo SG90 + HC-SR04 + LED Verde (18/18 pin, D0/D1 liberi)
#include <LiquidCrystal.h>
#include <Keypad.h>
#include <Servo.h>

// 1) Display LCD 16x2 (RS, E, D4, D5, D6, D7)
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

// 2) Tastierino Keypad 4x4 (A0..A5 usati come normali pin digitali!)
const byte RIGHE   = 4;
const byte COLONNE = 4;
char mappaTasti[RIGHE][COLONNE] = {
  {'1', '2', '3', 'A'},
  {'4', '5', '6', 'B'},
  {'7', '8', '9', 'C'},
  {'*', '0', '#', 'D'}
};
byte pinRighe[RIGHE]     = {A0, A1, A2, A3};
byte pinColonne[COLONNE] = {A4, A5, 8, 7};
Keypad tastierino = Keypad(makeKeymap(mappaTasti), pinRighe, pinColonne, RIGHE, COLONNE);

// 3) Servo, Ultrasuoni HC-SR04 e LED Stato
Servo serratura;
const int PIN_SERVO = 9;
const int PIN_TRIG  = 6;
const int PIN_ECHO  = 10;
const int PIN_LED   = 13;

// Costanti di configurazione
const String PIN_CORRETTO = "1234";
const int ANGOLO_CHIUSO   = 0;
const int ANGOLO_APERTO   = 90;
const float SOGLIA_PASSAGGIO_CM = 25.0; // Rileva persona nel varco
const float SOGLIA_LIBERO_CM    = 35.0; // Varco tornato libero (isteresi 10 cm)
const unsigned long TIMEOUT_APERTURA = 10000; // 10 s di sicurezza
const unsigned long INTERVALLO_SONAR = 150;   // Lettura HC-SR04 ogni 150 ms

// Stati del sistema
const int STATO_BLOCCATA  = 0;
const int STATO_APERTA    = 1;
const int STATO_PASSAGGIO = 2;

int stato = STATO_BLOCCATA;
String pinInserito = "";
unsigned long tempoApertura = 0;
unsigned long ultimoSonar   = 0;

// --- FUNZIONI MODULARI DI SUPPORTO ---

void mostraSchermata(String riga0, String riga1) {
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print(riga0);
  lcd.setCursor(0, 1);
  lcd.print(riga1);
}

void aggiornaRigaPin() {
  lcd.setCursor(0, 1);
  lcd.print("> ");
  for (unsigned int i = 0; i < 4; i++) {
    if (i < pinInserito.length()) {
      lcd.print('*');
    } else {
      lcd.print('_');
    }
  }
  lcd.print("   [# OK] ");
}

float misuraDistanzaCm() {
  digitalWrite(PIN_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PIN_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(PIN_TRIG, LOW);

  unsigned long durata = pulseIn(PIN_ECHO, HIGH, 30000);
  if (durata == 0) {
    return 999.0;
  }
  return (durata * 0.0343) / 2.0;
}

void apriPorta() {
  serratura.write(ANGOLO_APERTO);
  digitalWrite(PIN_LED, HIGH);
  tempoApertura = millis();
  ultimoSonar   = millis();
  stato = STATO_APERTA;
  mostraSchermata("  PORTA APERTA  ", " Attraversa ora ");
  Serial.println(">> PIN OK: Porta SBLOCCATA (90°)");
}

void chiudiPorta(String motivo) {
  mostraSchermata(" CHIUSURA PORTA ", motivo);
  serratura.write(ANGOLO_CHIUSO);
  digitalWrite(PIN_LED, LOW);
  Serial.print(">> Porta RICHIUSA (0°): ");
  Serial.println(motivo);
  delay(1200);

  pinInserito = "";
  stato = STATO_BLOCCATA;
  mostraSchermata("INSERISCI PIN:", "");
  aggiornaRigaPin();
}

// --- SETUP & LOOP PRINCIPALE ---

void setup() {
  Serial.begin(9600);
  lcd.begin(16, 2);

  pinMode(PIN_TRIG, OUTPUT);
  pinMode(PIN_ECHO, INPUT);
  pinMode(PIN_LED, OUTPUT);

  serratura.attach(PIN_SERVO);
  serratura.write(ANGOLO_CHIUSO);
  digitalWrite(PIN_LED, LOW);

  mostraSchermata("SERRATURA SMART", "  Avvio...      ");
  delay(1000);
  mostraSchermata("INSERISCI PIN:", "");
  aggiornaRigaPin();
  Serial.println("Serratura Smart pronta. PIN predefinito: 1234");
}

void loop() {
  unsigned long ora = millis();

  switch (stato) {
    case STATO_BLOCCATA: {
      char tasto = tastierino.getKey();
      if (tasto != NO_KEY) {
        Serial.print("Tasto: ");
        Serial.println(tasto);

        if (tasto == '*') {
          // Cancella il PIN in corso
          pinInserito = "";
          aggiornaRigaPin();
        } else if (tasto == '#') {
          // Conferma e verifica il PIN
          if (pinInserito == PIN_CORRETTO) {
            apriPorta();
          } else {
            mostraSchermata("  PIN ERRATO!   ", "   Riprova...   ");
            Serial.println(">> Accesso NEGATO!");
            delay(2000);
            pinInserito = "";
            mostraSchermata("INSERISCI PIN:", "");
            aggiornaRigaPin();
          }
        } else if (tasto >= '0' && tasto <= '9' && pinInserito.length() < 4) {
          // Aggiunge la cifra al PIN mascherato
          pinInserito += tasto;
          aggiornaRigaPin();
        }
      }
      break;
    }

    case STATO_APERTA: {
      // 1) Timeout di sicurezza: se nessuno passa entro 10 s, richiude
      if (ora - tempoApertura >= TIMEOUT_APERTURA) {
        chiudiPorta("  Timeout 10s   ");
        break;
      }

      // 2) Controllo periodico del varco tramite HC-SR04
      if (ora - ultimoSonar >= INTERVALLO_SONAR) {
        ultimoSonar = ora;
        float d = misuraDistanzaCm();
        if (d < SOGLIA_PASSAGGIO_CM) {
          stato = STATO_PASSAGGIO;
          mostraSchermata("  PASSAGGIO OK  ", " Attendo varco..");
          Serial.print(">> Passaggio rilevato a ");
          Serial.print(d, 1);
          Serial.println(" cm");
        }
      }
      break;
    }

    case STATO_PASSAGGIO: {
      // Attende che la persona completi il passaggio (isteresi > 35 cm)
      if (ora - ultimoSonar >= INTERVALLO_SONAR) {
        ultimoSonar = ora;
        float d = misuraDistanzaCm();
        if (d > SOGLIA_LIBERO_CM) {
          delay(800); // Breve margine di sicurezza prima di chiudere
          chiudiPorta("  Passaggio OK  ");
        }
      }
      break;
    }
  }
}
```

4. Avvia la simulazione su Tinkercad e collauda **tutti e 4 gli scenari**:
   * **Scenario 1 (PIN errato):** digita `0000` + `#` → deve apparire `"PIN ERRATO!"` e la porta resta chiusa.
   * **Scenario 2 (Cancella con `*`):** digita `12` + `*` → gli asterischi tornano `____`.
   * **Scenario 3 (Accesso + Passaggio):** digita `1234` + `#` → Servo a `90°`, LED Verde ON, LCD `"PORTA APERTA"`. Avvicina il pallino dell'`HC-SR04` sotto `25 cm` (`"PASSAGGIO OK"`), poi allontanalo oltre `35 cm` → la porta richiude automaticamente a `0°`!
   * **Scenario 4 (Timeout 10 s):** digita `1234` + `#` e non toccare l'`HC-SR04` → dopo 10 secondi la porta si richiude da sola!
5. **Salva uno screenshot** della simulazione funzionante (con LCD leggibile e Servo aperto).

---

### Fase 2 — Realizzazione su Breadboard e Arduino Reale

1. In **Arduino IDE 2**, verifica di aver installato la libreria **`Keypad`** (by Mark Stanley, Alexander Brevig) dal **Gestore Librerie** (`LiquidCrystal.h` e `Servo.h` sono già preinstallate!).
2. A cavo USB **scollegato**, esegui il cablaggio seguendo l'**integrazione incrementale** della lezione `4.6`:
   * monta e testa prima `LCD 16×2` (regolando subito il potenziometro di contrasto `10 kΩ`) + `LED Verde` + `Servo`;
   * aggiungi `Keypad 4×4` (se i tasti sul Monitor Seriale appaiono invertiti tra righe e colonne, basta invertire l'ordine del connettore a 8 pin sul lato sinistro/destro!);
   * infine collega l'`HC-SR04` (`D6`/`D10`).
3. Carica lo sketch (è **identico** a Tinkercad!), apri il **Monitor Seriale (`9600 baud`)** e dimostra dal vivo al docente tutti e 4 gli scenari passando la mano davanti all'`HC-SR04` per simulare l'attraversamento della porta!

:::note[Tinkercad vs Banco Reale — Stabilità del Servo con l'LCD]
Se sul banco reale noti che lo schermo LCD si affievolisce leggermente nell'istante in cui il Servo ruota, alimenta il filo Rosso (`+5 V`) del Servo tramite il **modulo di alimentazione `5 V` della breadboard**, mantenendo sempre collegato il **`GND` comune** con Arduino UNO!
:::

---

### Consegna e Verifica Rapida

#### Checklist di Collaudo Finale

* [ ] Screenshot di Tinkercad Circuits con tutti e 5 i sottosistemi montati e funzionanti.
* [ ] Test dal vivo sul banco di tutti e 4 gli scenari: PIN errato, tasto `*`, sblocco + passaggio su `HC-SR04` + richiusura automatica, timeout di sicurezza `10 s`.
* [ ] Cablaggio ordinato con `D0/D1` liberi, potenziometro contrasto LCD regolato e `2` resistori da `220 Ω` (retroilluminazione LCD + LED Verde).

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché nello sketch abbiamo definito la funzione <code>aggiornaRigaPin()</code> che riscrive solo la riga 1 invece di chiamare <code>lcd.clear()</code> a ogni tasto premuto?</summary>
  <p>Per aggiornare soltanto i 4 asterischi della seconda riga lasciando fissa l'intestazione <code>"INSERISCI PIN:"</code> sulla riga 0: così la digitazione è fluida e priva di sfarfallio.</p>
</details>

<details>
  <summary><strong>2.</strong> Cosa succede nello sketch se l'utente entra nello stato <code>STATO_APERTA</code> e passa rapidamente la mano davanti all'<code>HC-SR04</code> (<code>15 cm</code>) tenendola poi ferma lì davanti per 5 secondi?</summary>
  <p>Lo stato passa subito a <code>STATO_PASSAGGIO</code> (<code>"PASSAGGIO OK"</code>) e la porta <strong>rimane aperta</strong> finché la mano non si allontana oltre <code>35 cm</code>, evitando di chiudere la porta addosso alla persona!</p>
</details>

<details>
  <summary><strong>3.</strong> Perché abbiamo potuto collegare le righe e due colonne del <code>Keypad 4×4</code> sui pin <code>A0–A5</code> pur essendo etichettati "ANALOG IN" sulla scheda?</summary>
  <p>Perché sull'<code>ATmega328P</code> di Arduino UNO i pin <code>A0–A5</code> dispongono anche di tutta la circuiteria digitale standard (inclusi i resistori <code>INPUT_PULLUP</code> interni), quindi la libreria <code>Keypad.h</code> li gestisce esattamente come i pin <code>D2–D13</code>.</p>
</details>

:::tip[Per chi finisce prima — Sfida Bonus (Blocco Sicurezza 3 Tentativi)]
Aggiungi un contatore globale `int tentativiErrati = 0;`: se qualcuno sbaglia il PIN per **3 volte consecutive**, blocca il tastierino per **15 secondi** mostrando sull'LCD il conto alla rovescia (`"BLOCCATO: 15 s"` → `"BLOCCATO: 14 s"`...) prima di consentire un nuovo tentativo!
:::
