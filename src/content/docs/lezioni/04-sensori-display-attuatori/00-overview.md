---
title: "4 Overview"
description: "Panoramica, obiettivi, mappa delle lezioni e laboratori del Modulo 4 (Sensori, Display e Attuatori) fino al progetto cumulativo della Serratura Smart Automatica."
---

### Obiettivi del Modulo 4

Nei primi tre moduli abbiamo costruito basi solide: l'elettricità e i circuiti (Modulo 1), la piattaforma **Arduino UNO** e la sicurezza elettrica sul banco (Modulo 2), e il linguaggio **C++** con `if/else`, cicli, funzioni, array e `millis()` (Modulo 3).

In questo quarto modulo mettiamo finalmente insieme hardware e software per realizzare **sistemi interattivi completi**: impareremo a misurare distanze, movimento e clima, a mostrare informazioni chiare su display numerici e alfanumerici, a leggere comandi da tastierino e joystick, e a muovere oggetti fisici con un **servo motore**, fino a progettare e costruire il nostro **progetto cumulativo finale: la Serratura Smart Automatica**.

Al termine del modulo saprai:

* Misurare distanze con il sensore a ultrasuoni **`HC-SR04`** (`pulseIn()`) e rilevare presenze con il sensore **`PIR`** (`4.1`).
* Installare e utilizzare **librerie esterne** in Arduino IDE 2 (`#include <...>`) per leggere sensori ambientali come **`TMP36`** (Tinkercad) e **`DHT11`** (banco reale) (`4.2`).
* Visualizzare numeri e messaggi di testo tramite il **display a 7 segmenti** e il **display `LCD 16×2`** in modalità parallela standard con `LiquidCrystal.h` (`4.3`).
* Acquisire input dall'utente tramite **tastierino a matrice `Keypad 4×4`** (`Keypad.h`) e **joystick analogico** (`4.4`).
* Controllare con precisione angoli da `0°` a `180°` con un **servo motore** (`Servo.h`) rispettando i limiti meccanici e di alimentazione (`4.5`).
* Progettare un **sistema integrato completo** gestendo il budget dei **18 pin** di Arduino UNO (usando `A0–A5` come pin digitali) e un'architettura pulita a stati (`4.6`).

---

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave e Componenti |
| :--- | :--- | :--- |
| **4.1** | Sensori di Distanza e Movimento | Ultrasuoni `HC-SR04` (`TRIG`, `ECHO`, `pulseIn()`, formula della distanza in `cm`), sensore infrarossi passivi `PIR` (`HIGH`/`LOW`) |
| **4.2** | Sensori Ambientali e Librerie Esterne | Gestore Librerie di Arduino IDE 2, `#include`, sensore analogico lineare `TMP36` (Tinkercad), sensore digitale `DHT11` (banco reale), controllo `isnan()` |
| **4.3** | Display: `7 Segmenti` e `LCD 16×2` | Display a 7 segmenti a catodo comune (`a–g` + array), display `LCD 16×2` parallelo (`LiquidCrystal.h`, `setCursor`, potenziometro `10 kΩ` contrasto, `220 Ω` retroilluminazione) |
| **4.4** | Interfacce Utente: `Keypad 4×4` e `Joystick` | Scansione righe/colonne (16 tasti con 8 pin), libreria `Keypad.h` (`getKey()`), inserimento PIN (`*` cancella, `#` conferma), joystick 2 assi (`VRx`/`VRy` + `SW`) |
| **4.5** | Attuatori di Movimento: Il `Servo Motore` | Struttura interna del servo (motore, ingranaggi, potenziometro di controllo), libreria `Servo.h` (`attach()`, `write(0..180)`), alimentazione sicura e Timer1 (`~9`/`~10`) |
| **4.6** | Progetto Integrato: Architettura Serratura Smart | Budget completo dei 18 pin su Arduino UNO (`A0–A5` come pin digitali, `D0/D1` liberi), stati del sistema con `switch / case` e timeout di sicurezza con `millis()` |
| **4 Ripasso** | Ripasso Generale (Moduli 4.1 – 4.6) | 28 domande aperte di sintesi e preparazione alla verifica teorico-pratica |

---

### Il Progetto Cumulativo Finale: Serratura Smart Automatica

Ogni esperienza di questo modulo prepara un mattone concreto del **Progetto Finale (`Lab 4.4`)**: una porta con serratura controllata da **PIN sul `Keypad 4×4`**, indicazioni di stato in tempo reale su **`LCD 16×2`**, sblocco meccanico con **Servo motore** (`0° → 90°`), **LED Verde** di porta aperta e **sensore a ultrasuoni `HC-SR04`** che rileva il passaggio della persona attraverso il varco e richiude automaticamente la porta!

:::tip[Laboratorio del Modulo 4]
Tutte le schede pratiche del Modulo 4 seguono il metodo obbligatorio in **2 fasi**: **Fase 1 — Simulazione su Tinkercad Circuits** → **Fase 2 — Realizzazione su Breadboard e Arduino Reale** con **Arduino IDE 2**:

* [Lab 4.1 — Sensore di Parcheggio Smart (HC-SR04 + LED + Buzzer)](/info_reti_seconda/lezioni/04-sensori-display-attuatori/lab/01-parcheggio-smart-ultrasuoni/) *(collegato alla lezione `4.1`)*
* [Lab 4.2 — Mini Stazione Meteo su Display LCD 16×2](/info_reti_seconda/lezioni/04-sensori-display-attuatori/lab/02-stazione-meteo-lcd/) *(collegato alle lezioni `4.2` e `4.3`)*
* [Lab 4.3 — Sbarra Motorizzata con Servo Motore, Joystick e PIR](/info_reti_seconda/lezioni/04-sensori-display-attuatori/lab/03-barriera-servo-joystick/) *(collegato alle lezioni `4.1`, `4.4` e `4.5`)*
* [Lab 4.4 — Progetto Finale: Serratura Smart Automatica](/info_reti_seconda/lezioni/04-sensori-display-attuatori/lab/04-progetto-serratura-smart/) *(progetto cumulativo collegato alla lezione `4.6`)*
:::
