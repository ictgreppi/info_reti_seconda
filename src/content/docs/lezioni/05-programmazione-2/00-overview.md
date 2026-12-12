---
title: "4 Overview"
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 4 (Programmazione 2: multitasking, sensori, attuatori e strutture dati 2D)."
---

### Obiettivi del Modulo 4

In questa unità passiamo dalla programmazione di base alla costruzione di **sistemi embedded completi, reattivi e interattivi** con Arduino:

* Comprendere i limiti in memoria dei tipi numerici (`unsigned`, overflow) e padroneggiare la gestione non bloccante del tempo con `millis()` (`4.1`, `4.2`).
* Pilotare attuatori sonori e visivi per comunicare con l'utente senza dipendere dal Monitor Seriale: buzzer passivo, display LCD 16×2 e display a 7 segmenti (`4.3`, `4.6`, `4.7`).
* Acquisire grandezze dal mondo fisico tramite sensori digitali (`DHT11`), analogici (`TMP36`) e a ultrasuoni (`HC-SR04`), applicando formule di conversione e controllo degli errori (`4.4`, `4.5`, `4.11`).
* Organizzare dati su griglie bidimensionali (matrici 2D e cicli `for` annidati), leggere tastierini a matrice (`Matrix Keypad`) e introdurre casualità nei programmi con `random()` e `randomSeed()` (`4.8`, `4.9`, `4.10`).

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **4.1** | [Valori `unsigned`](/info_reti_seconda/lezioni/05-programmazione-2/01-unsigned/) | Bit, byte, `signed` vs `unsigned`, overflow / wrap-around, `unsigned long` |
| **4.2** | [Gestione del Tempo con `millis()`](/info_reti_seconda/lezioni/05-programmazione-2/02-millis/) | Codice non bloccante vs `delay()`, multitasking, pattern `millis() - lastEvent >= interval`, toggle e debounce |
| **4.3** | [Buzzer Passivo](/info_reti_seconda/lezioni/05-programmazione-2/03-buzzer-passivo/) | Buzzer attivo vs passivo, onda quadra, frequenza in Hz, `tone()` e `noTone()` |
| **4.4** | [Sensore DHT11](/info_reti_seconda/lezioni/05-programmazione-2/04-dht11/) | Sensore digitale temperatura/umidità, librerie esterne (`DHT.h`), timing 2000 ms, `isnan()` |
| **4.5** | [Sensore di Temperatura Analogico](/info_reti_seconda/lezioni/05-programmazione-2/05-sensore-temperatura/) | TMP36, `analogRead()` (0–1023), conversione ADC → Volt → °C, divisione `float`, soglia di allarme |
| **4.6** | [Display LCD 16x2](/info_reti_seconda/lezioni/05-programmazione-2/06-lcd/) | Cablaggio 4 bit, contrasto `VO`, `<LiquidCrystal.h>`, `setCursor(col, row)`, `print()`, `clear()` |
| **4.7** | [Display a 7 Segmenti](/info_reti_seconda/lezioni/05-programmazione-2/07-7segments-display/) | Segmenti `A–G` e `DP`, Catodo Comune vs Anodo Comune, funzioni modulari per cifre |
| **4.8** | [Matrici (Array 2D)](/info_reti_seconda/lezioni/05-programmazione-2/08-matrici/) | Array bidimensionali `[riga][colonna]`, inizializzazione, cicli `for` annidati, *Out of Bounds* |
| **4.9** | [Matrix Keypad](/info_reti_seconda/lezioni/05-programmazione-2/09-keypad/) | Griglia `4×4` su 8 pin, scansione righe/colonne, `<Keypad.h>`, `const byte`, `getKey()` |
| **4.10** | [Numeri Casuali con `random()`](/info_reti_seconda/lezioni/05-programmazione-2/10-random/) | `random(max)` e `random(min, max)`, estremo superiore escluso, pseudo-casualità e `randomSeed(analogRead(A0))` |
| **4.11** | [Sensore a Ultrasuoni HC-SR04](/info_reti_seconda/lezioni/05-programmazione-2/11-ultrasensor/) | Ecolocalizzazione, impulso `TRIG` da 10 µs, `delayMicroseconds()`, `pulseIn(ECHO, HIGH)`, formula `(durata × 0.0343) / 2` |
| **Ripasso** | [Ripasso Generale (4.1 – 4.11)](/info_reti_seconda/lezioni/05-programmazione-2/12-ripasso/) | 30 domande aperte a scomparsa per verificare la preparazione su tutto il modulo |

:::tip[Collegamento con il Laboratorio]
Tutte le esercitazioni operative e i progetti completi collegati a questo modulo sono raccolti nella sezione **🛠️ Attività LAB**:

* [Esercizi su `millis()`](/info_reti_seconda/esercizi/01-millis/)
* [Sistema di Monitoraggio Ambientale (DHT11 + Buzzer)](/info_reti_seconda/progetti/arduino/01-dht11-buzzer/)
* [Termometro Digitale (TMP36 + LCD)](/info_reti_seconda/progetti/arduino/02-temp-monitor/)
* [Allarme Termico Intelligente Multilivello](/info_reti_seconda/progetti/arduino/03-allarme-termico/)
* [F1 Reaction Test (7 Segmenti + `millis()` + `random()`)](/info_reti_seconda/progetti/arduino/04-f1-reaction-test/)
* [Tic-Tac-Toe / Tris (Matrici 2D + Matrix Keypad)](/info_reti_seconda/progetti/arduino/05-tris/)
* [Smart Desk Station (Progetto Integrato Finale)](/info_reti_seconda/progetti/arduino/06-smart-desk-station/)
:::
