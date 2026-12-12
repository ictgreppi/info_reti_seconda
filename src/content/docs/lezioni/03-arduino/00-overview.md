---
title: "2 Overview"
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 2 (Arduino e Physical Computing)."
---

### Obiettivi del Modulo 2

In questa unità entriamo nel mondo del **Physical Computing** attraverso la piattaforma **Arduino UNO**, imparando a far dialogare il software con il mondo fisico:

*   Comprendere che cos'è Arduino, la filosofia open source, l'architettura del microcontrollore e la differenza tra segnali digitali e analogici (`2.1`).
*   Padroneggiare l'ambiente di sviluppo (IDE), la struttura di uno sketch (`setup()` e `loop()`), l'output digitale (`digitalWrite`) e la prototipazione su breadboard con protezione dei LED (`2.2`).
*   Gestire correttamente gli ingressi digitali (`digitalRead`) con i pulsanti, risolvendo il problema dell'ingresso flottante tramite resistenze di pull-down, pull-up e `INPUT_PULLUP` (`2.3`).
*   Utilizzare la comunicazione seriale per il debug e lavorare con il mondo analogico, dalla lettura ADC a 10 bit (`analogRead`) fino alla modulazione PWM (`analogWrite`) (`2.4`).
*   Progettare sistemi completi secondo il ciclo **Percezione → Elaborazione → Azione**, integrando sensori ambientali avanzati, attuatori di potenza e schede di espansione **Shield** (`2.5`).

---

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **2.1** | Cos'è Arduino e il Physical Computing | Piattaforma open source, Maker Movement, microcontrollore ATmega328P, pin, segnali digitali e analogici |
| **2.2** | L'IDE e l'Output Digitale | Sketch, `setup()` e `loop()`, `pinMode()`, `digitalWrite()`, `delay()`, LED e resistore da 220 Ω, breadboard |
| **2.3** | L'Input Digitale e i Pulsanti | `digitalRead()`, ingresso flottante (*floating*), pull-down e pull-up (10 kΩ), `INPUT_PULLUP` (20 kΩ), `if...else` |
| **2.4** | Comunicazione Seriale, ADC e PWM | `Serial.begin()` e `Serial.println()`, campionamento 10 bit (`0–1023`), fotoresistenza (LDR), PWM e Duty Cycle (`0–255`) |
| **2.5** | Espandere Arduino: Sensori, Attuatori e Shield | Ciclo Sense–Behavior–Act, sensori TMP36/DHT22/PIR/HC-SR04, servomotori, relè 220 V, schede Shield |
| **Ripasso** | Autovalutazione Modulo 2 | 25 domande teoriche aperte con soluzioni a scomparsa sui moduli 2.1 – 2.5 |

:::tip[Collegamento con il Laboratorio]
Tutte le attività pratiche di cablaggio, le sfide operative e i progetti su breadboard collegati a questo modulo teorico sono raccolti nella sezione dedicata **`🛠️ Attività LAB`** del sito.
:::
