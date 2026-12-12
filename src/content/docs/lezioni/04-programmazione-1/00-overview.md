---
title: "3 Overview"
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 3 (Programmazione 1 con Arduino e C++)."
---

### Obiettivi del Modulo 3

In questa unità passiamo dall'elettronica cablata alla **programmazione di Arduino in C++**, costruendo passo dopo passo gli strumenti logici fondamentali di ogni sketch:

* Comprendere cosa significa programmare un microcontrollore, il ruolo del compilatore e le regole sintattiche di base del C++ (`3.1`).
* Gestire i dati in memoria scegliendo correttamente tra costanti (`#define`) e variabili tipizzate (`int`, `long`, `float`, `bool`, `char`, `char[]`) (`3.2`).
* Organizzare il codice in blocchi, capire la visibilità delle variabili (*scope*) e scrivere funzioni riutilizzabili (`3.3`).
* Padroneggiare la struttura obbligatoria di ogni sketch Arduino: configurazione iniziale in `setup()` e ciclo operativo continuo in `loop()` con debounce e `delay()` (`3.4`, `3.5`).
* Controllare il flusso decisionale del programma tramite `if / else if / else`, operatori di logica booleana (`&&`, `||`, `!`, toggle) e il costrutto `switch` (`3.6`, `3.7`, `3.8`).
* Automatizzare le ripetizioni con i cicli `while` e `for` e gestire collezioni ordinate di dati e pin attraverso gli array (`3.9`, `3.9.1`, `3.9.2`, `3.10`).

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **3.1** | Introduzione alla Programmazione | Hardware vs Software, C++, linguaggio macchina, compilatore, Tinkercad, Arduino IDE, case sensitivity, `;` |
| **3.2** | Costanti e Variabili | `#define`, variabili, SRAM, data types (`int`, `long`, `float`, `bool`, `char`, `char[]`), troncamento e overflow |
| **3.3** | Blocchi di Codice e Funzioni | Blocchi `{ }`, indentazione, scope locale vs globale, definizione e chiamata di funzioni `void` |
| **3.4** | La Funzione `setup()` | Configurazione all'avvio, `Serial.begin(9600)`, `pinMode()`, `OUTPUT`, `INPUT`, `INPUT_PULLUP`, `digitalWrite()`, `digitalRead()` |
| **3.5** | La Funzione `loop()` | Ciclo infinito di Arduino, rimbalzo meccanico (debounce), `loop()` pulito, effetto bloccante di `delay()` |
| **3.6** | Condizioni: `if`, `else`, `else if` | Operatori di confronto (`==`, `!=`, `>`, `<`, `>=`, `<=`), differenza `=` vs `==`, ordine delle condizioni, `if` annidati |
| **3.7** | Logica Booleana | Operatori `&&` (AND), `\|\|` (OR), `!` (NOT), tabelle di verità, pattern toggle (`stato = !stato`), parentesi tonde |
| **3.8** | Il Costrutto `switch` | `switch`, `case`, `break`, effetto *fall-through*, caso `default`, confronto tra `switch` e `if` |
| **3.9** | I Cicli: Panoramica | Ripetizione senza duplicare codice, i 3 elementi del ciclo, scelta tra `while` e `for` |
| **3.9.1** | Il Ciclo `while` | Iterazioni a numero non noto, flusso di controllo, `++` / `--`, ciclo infinito accidentale e `while (true)` |
| **3.9.2** | Il Ciclo `for` | Inizializzazione, condizione e aggiornamento su una riga, confronto con `while`, passi personalizzati, errore *off-by-one* |
| **3.10** | Gli Array | Collezioni indicizzate, indice da `0` a `N - 1`, errore *out of bounds*, scorrimento con `for` su più LED |

:::tip[Collegamento con il Laboratorio]
Le attività pratiche ed esercitative su Tinkercad e su scheda Arduino fisica collegate a questo modulo sono raccolte nella sezione dedicata `🛠️ Attività LAB`.
:::
