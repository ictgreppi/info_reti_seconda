---
title: "2 Overview"
description: "Panoramica, mappa degli argomenti, obiettivi di apprendimento e componenti di laboratorio del Modulo 2 (La Piattaforma Arduino)."
---

### Obiettivi del Modulo 2

Dopo aver costruito le basi fisiche dell'elettricità e dei circuiti nel Modulo 1, in questo secondo modulo entriamo nel mondo dei **sistemi programmabili** attraverso la piattaforma **Arduino UNO** (e le schede **100% compatibili UNO R3** del nostro kit di laboratorio).

Al termine del modulo saprai:

* Comprendere la nascita di Arduino a Ivrea, la filosofia **Open Source Hardware** e la differenza architetturale tra microcontrollore e microprocessore (`2.1`).
* Riconoscere ogni sezione hardware di Arduino UNO (ATmega328P, memorie, alimentazione, pin digitali, PWM, analogici, LED di stato) e applicare le **5 Regole d'Oro della Sicurezza Elettrica** (`2.2`).
* Alimentare in sicurezza circuiti complessi sulla breadboard con il modulo di alimentazione (`3,3 V / 5 V` e massa comune), configurare **Arduino IDE 2.x** e simulare prototipi in **Tinkercad** prima del montaggio reale (`2.3`).
* Pilotare **attuatori di uscita** luminosi e sonori — LED singoli, barra LED, LED RGB e buzzer attivo — rispettando polarità, limiti di corrente e modulazione PWM (`2.4`).
* Acquisire **ingressi digitali** affidabili da pulsanti, switch a slitta e sensori di vibrazione, comprendendo il ruolo dei resistori di pull-up e pull-down (`2.5`).
* Leggere **ingressi analogici** continui tramite il convertitore ADC a 10 bit collegando potenziometri, fotoresistenze (LDR) e termistori (`2.6`).

---

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **2.1** | Storia di Arduino e Open Source Hardware | IDII Ivrea (2005), Wiring, licenze Open Source Hardware, schede compatibili UNO R3, Microcontrollore vs Microprocessore |
| **2.2** | Anatomia di Arduino UNO e Sicurezza Elettrica | ATmega328P (`16 MHz`, Flash/SRAM/EEPROM), USB `5 V` vs Jack `7–12 V` (max `20 V`), pin Digitali/PWM/Analogici, LED `ON`/`L`/`TX`/`RX`, 5 Regole d'Oro |
| **2.3** | Alimentazione su Breadboard, Arduino IDE 2 e Primo Test Blink | Richiamo breadboard (`1.4`), modulo alimentazione `3,3 V / 5 V` e massa comune, IDE 2 (`Verifica` vs `Carica`, porte COM, driver `CH340`, librerie `.zip`), Tinkercad, test Blink |
| **2.4** | Attuatori di Uscita: Luce e Suono | Uscite digitali e PWM, LED singoli, barra LED, LED RGB (anodo/catodo comune), buzzer attivo e segnali acustici |
| **2.5** | Ingressi Digitali e Interfacce Utente | Pulsanti tattili, switch a slitta, stato flottante, resistori di pull-down e pull-up interno, rimbalzo meccanico, sensore di vibrazione |
| **2.6** | Ingressi Analogici e Sensori Ambientali | Convertitore ADC a 10 bit (`0–1023`), potenziometro rotativo, partitore di tensione, fotoresistenza (LDR), termistore NTC |
| **2 Ripasso** | Ripasso Generale (Moduli 2.1 – 2.6) | Domande aperte, verifiche rapide di sicurezza, analisi di collegamenti e preparazione alla verifica scritta e pratica |

---

### I Componenti del Nostro Kit di Laboratorio

Durante le lezioni teoriche e le attività sul banco useremo un set completo di componenti elettronici raggruppati in cinque famiglie funzionali:

| Famiglia | Componenti principali nel kit | Ruolo nei circuiti |
| :--- | :--- | :--- |
| **Scheda di controllo** | Scheda **Arduino UNO** (o scheda 100% compatibile UNO R3), cavo USB | Elabora gli ingressi e comanda le uscite eseguendo lo sketch caricato |
| **Prototipazione e alimentazione** | Breadboard a **800 punti**, modulo di alimentazione da breadboard (`3,3 V / 5 V`), cavi jumper (`M-M`, `F-M`, `F-F`), batteria `9 V` con adattatore, resistori | Permettono di montare, alimentare e modificare circuiti senza saldature |
| **Uscite luminose e sonore** | LED singoli (vari colori), barra LED, LED RGB, buzzer attivo | Restituiscono segnali visivi e acustici dal sistema verso l'utente |
| **Ingressi digitali** | Pulsanti tattili, interruttori/switch a slitta, sensore di vibrazione/inclinazione | Forniscono comandi binari (`HIGH` / `LOW`) per attivare azioni o allarmi |
| **Ingressi analogici (Sensori)** | Potenziometro rotativo, fotoresistenza (LDR), termistore NTC | Misurano grandezze fisiche continue (rotazione, luce, temperatura) |

:::tip[Dal circuito cablato al circuito programmabile]
Nel Modulo 1 ogni modifica al comportamento di un circuito richiedeva di spostare fisicamente fili e componenti. In questo Modulo 2 impariamo a conoscere l'hardware della piattaforma Arduino per collegare sensori e attuatori in sicurezza; nel successivo Modulo 3 entreremo invece nel vivo della programmazione vera e propria del linguaggio Arduino.
:::

:::tip[Laboratorio del Modulo 2]
Ogni lezione pratica segue sempre il metodo in **2 fasi**: **Fase 1 — Simulazione su Tinkercad Circuits** (per verificare collegamenti, codice ed eventuali avvisi di sovracorrente senza rischi) → **Fase 2 — Realizzazione su Breadboard e Arduino Reale** sul banco con **Arduino IDE 2**:

* [Lab 2.1 — Primo Circuito Arduino: Doppio Blink e Semaforo](/info_reti_seconda/lezioni/02-arduino/lab/01-doppio-blink-semaforo/) *(collegato alla lezione `2.3`)*
* [Lab 2.2 — Fading PWM, LED RGB e Buzzer Attivo](/info_reti_seconda/lezioni/02-arduino/lab/02-pwm-led-rgb-buzzer/) *(collegato alla lezione `2.4`)*
* [Lab 2.3 — Pulsante Sicuro: Flottante, Pull-Down e INPUT_PULLUP](/info_reti_seconda/lezioni/02-arduino/lab/03-pulsanti-pullup/) *(collegato alla lezione `2.5`)*
* [Lab 2.4 — Dimmer Analogico e Lampione Crepuscolare (Seriale + ADC)](/info_reti_seconda/lezioni/02-arduino/lab/04-dimmer-crepuscolare-seriale/) *(collegato alla lezione `2.6`)*
:::
