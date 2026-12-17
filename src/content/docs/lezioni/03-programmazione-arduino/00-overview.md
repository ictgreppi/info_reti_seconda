---
title: "3 Overview"
description: "Panoramica, mappa degli argomenti, obiettivi di apprendimento e laboratori del Modulo 3 (Programmazione C++ per Arduino)."
---

### Obiettivi del Modulo 3

Nel Modulo 2 abbiamo imparato a collegare in sicurezza i componenti del nostro kit di laboratorio ad **Arduino UNO** (LED, barra LED, LED RGB, buzzer, pulsanti, potenziometri e fotoresistenze) e a scambiare dati con il PC attraverso il Monitor Seriale. Finora, però, abbiamo usato solo istruzioni elementari e sequenziali.

In questo terzo modulo impariamo a **pensare come progettisti di firmware**, padroneggiando il linguaggio **C++ per Arduino** per scrivere programmi strutturati, puliti, sicuri in memoria e capaci di reagire in tempo reale agli eventi del mondo fisico.

Al termine del modulo saprai:

* Comprendere come uno sketch C++ viene tradotto dal compilatore in codice macchina nella memoria Flash e come si coordina il ciclo di vita tra `setup()` e `loop()` (`3.1`).
* Scegliere il tipo di dato adeguato (`int`, `unsigned int`, `long`, `unsigned long`, `float`, `bool`, `char`) e dichiarare costanti (`const` / `#define`) rispettando il limite di `2 KB` di SRAM ed evitando troncamenti e overflow (`3.2`).
* Far prendere decisioni intelligenti ad Arduino tramite `if / else if / else`, operatori di confronto, logica booleana (`&&`, `||`, `!`) e costrutto `switch / case` (`3.3`).
* Automatizzare azioni ripetitive senza duplicare righe di codice usando i cicli `for`, `while` e `do-while`, evitando la trappola del ciclo infinito (`3.4`).
* Scomporre programmi complessi in **funzioni** riutilizzabili con parametri e valori di ritorno, distinguendo correttamente **variabili globali e locali (scope)** (`3.5`).
* Gestire collezioni di pin, soglie e note musicali tramite **array** e cicli `for`, pilotando la barra LED e il **buzzer passivo** con `tone()` (`3.6`).
* Superare i limiti bloccanti di `delay()` usando **`millis()`** per eseguire due compiti paralleli e applicare un semplice **antirimbalzo software (debounce)** ai pulsanti (`3.7`).

---

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **3.1** | Dal Codice C++ al Microcontrollore | Compilazione (`.ino` → codice macchina in Flash), regole di sintassi (`;`, `{ }`, case-sensitive), `setup()` vs `loop()`, `pinMode()`, errori di compilazione vs errori logici |
| **3.2** | Variabili, Tipi di Dato e Memoria SRAM | `const` vs `#define`, tipi `int`, `unsigned int`, `long`, `unsigned long`, `float`, `bool`, `char`, `2 KB` di SRAM, troncamento e overflow a 16 bit |
| **3.3** | Decisioni, Logica Booleana e `switch / case` | Operatori relazionali (`==` vs `=`), catena `if / else if / else`, operatori logici `&&`, `\|\|`, `!`, toggle (`stato = !stato`), costrutto `switch / case` e `break` |
| **3.4** | Cicli e Ripetizioni (`for`, `while`, `do-while`) | Anatomia del `for (init; cond; update)`, ciclo `while` a condizione, `do-while`, ciclo infinito, gestione di sequenze e contatori |
| **3.5** | Funzioni, Parametri e Scope | Modularità, definizione e chiamata di funzione (`void` e con `return`), passaggio di parametri, visibilità delle variabili (scope globale vs locale) |
| **3.6** | Array, Sequenze di LED e Melodie con `tone()` | Indici `0 .. N-1`, accesso e scorrimento con `for`, errore *out of bounds*, array di pin per barra LED, array di frequenze per buzzer passivo (`tone()` / `noTone()`) |
| **3.7** | Tempo Non Bloccante con `millis()` e Antirimbalzo | Limite bloccante di `delay()`, orologio interno `millis()` con `unsigned long`, due compiti paralleli indipendenti, rimbalzo meccanico e debounce software |
| **3 Ripasso** | Ripasso Generale (Moduli 3.1 – 3.7) | Domande aperte di sintesi, lettura di frammenti di codice e preparazione alla verifica teorica e pratica |

---

### Dal Codice Base al Firmware Reattivo

| Problema tipico nel Modulo 2 | Soluzione che impariamo nel Modulo 3 |
| :--- | :--- |
| Copiare e incollare 8 volte `digitalWrite()` per 8 LED diversi | **Array + ciclo `for`** (`3.4`, `3.6`) |
| Sketch lunghissimi e confusi tutti dentro `loop()` | **Funzioni dedicate e `switch / case`** (`3.3`, `3.5`) |
| Calcoli sbagliati o valori negativi improvvisi con numeri grandi | **Scelta corretta dei tipi (`long`, `unsigned long`, `float`)** (`3.2`) |
| Pulsante che conta 4 pressioni al posto di una o non risponde durante `delay()` | **Antirimbalzo software e temporizzazione con `millis()`** (`3.7`) |

:::tip[Un ponte verso il Modulo 4]
Tutto ciò che impari in questo Modulo 3 è la cassetta degli attrezzi indispensabile per il [Modulo 4 — Sensori, Display e Attuatori](/info_reti_seconda/lezioni/04-sensori-display-attuatori/00-overview/), dove collegheremo ultrasuoni `HC-SR04`, `PIR`, `DHT11`, display `7 segmenti` e `LCD 16×2`, `Keypad 4×4` e `Servo motore` fino a progettare la nostra **Serratura Smart Automatica**.
:::

:::tip[Laboratorio del Modulo 3]
Tutte le schede pratiche del Modulo 3 seguono il metodo obbligatorio in **2 fasi**: **Fase 1 — Simulazione su Tinkercad Circuits** (verifica di circuiti, collegamenti e logica senza rischi hardware) → **Fase 2 — Realizzazione su Breadboard e Arduino Reale** con **Arduino IDE 2**:

* [Lab 3.1 — Centralina Allarme a Soglie con if/else e Logica Booleana](/info_reti_seconda/lezioni/03-programmazione-arduino/lab/01-centralina-allarme-soglie/) *(collegato alle lezioni `3.1` – `3.3`)*
* [Lab 3.2 — Barra LED Animata e Melodia con Array, for e Buzzer Passivo](/info_reti_seconda/lezioni/03-programmazione-arduino/lab/02-barra-led-melodia-array/) *(collegato alle lezioni `3.4` e `3.6`)*
* [Lab 3.3 — Semaforo Pedonale a Fasi con Funzioni e switch / case](/info_reti_seconda/lezioni/03-programmazione-arduino/lab/03-semaforo-pedonale-funzioni/) *(collegato alle lezioni `3.3` e `3.5`)*
* [Lab 3.4 — Multitasking Senza delay(): Due Compiti Paralleli con millis() e Debounce](/info_reti_seconda/lezioni/03-programmazione-arduino/lab/04-multitasking-millis-debounce/) *(collegato alla lezione `3.7`)*
:::
