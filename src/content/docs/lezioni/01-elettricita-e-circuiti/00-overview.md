---
title: "1 Overview"
description: "Panoramica, mappa degli argomenti e obiettivi di apprendimento del Modulo 1 (Elettricità & Circuiti)."
---

### Obiettivi del Modulo 1

In questa unità costruiamo le fondamenta dell'elettronica e dell'elettrotecnica applicata, partendo dai fenomeni fisici di base fino al pilotaggio sicuro di carichi e componenti attivi:

* Comprendere le grandezze elettriche fondamentali — carica, tensione, corrente e resistenza — attraverso modelli fisici e analogie idrauliche (`1.1`, `1.2`).
* Applicare la Prima e la Seconda Legge di Ohm, leggere il codice colori dei resistori, utilizzare il multimetro in sicurezza e simulare i circuiti su **Tinkercad Circuits** (`1.2`, `1.3`).
* Padroneggiare l'architettura interna della **breadboard** (rail orizzontali, colonne verticali, canale isolante) e i cavi jumper per montare circuiti senza saldature (`1.4`).
* Analizzare la topologia dei circuiti elettrici e calcolare grandezze e resistenze equivalenti in collegamenti serie, parallelo e misti (`1.5`).
* Distinguere segnali analogici e digitali, comprendendo conversione ADC/DAC, Teorema di Nyquist-Shannon e robustezza al rumore (`1.6`).
* Progettare circuiti con semiconduttori e attuatori elettromeccanici: polarizzazione del diodo LED con resistore limitatore e uso del relè con diodo di flyback (`1.7`, `1.8`).

---

### Mappa del Percorso

| Lezione | Tema Centrale | Concetti Chiave |
| :--- | :--- | :--- |
| **1.1** | Fondamenti di Elettricità | Carica (C), tensione (V), corrente (A), analogia idraulica, corrente continua (DC) e alternata (AC) |
| **1.2** | Legge di Ohm e Resistori | Resistenza (Ω), effetto Joule, Prima Legge di Ohm (`V = I · R`), Seconda Legge di Ohm (`R = ρ · L / A`) |
| **1.3** | Grandezze Elettriche, Multimetro e Tinkercad Circuits | Tipi di resistori, codice colori, portata/sensibilità/precisione, voltmetro in parallelo, amperometro in serie, metodo volt-amperometrico, simulazione su **Tinkercad Circuits** |
| **1.4** | La Breadboard e i Collegamenti Senza Saldature | Breadboard a 800 punti, rail `+`/`−` orizzontali, colonne verticali `a–e`/`f–j`, canale centrale isolante, cavi jumper (`M–M`, `F–M`, `F–F`), regole di cablaggio |
| **1.5** | Circuiti Elettrici | Circuito aperto/chiuso, nodi/rami/maglie, serie, parallelo, circuiti misti, resistenza equivalente (`Req`) |
| **1.6** | Analogico vs. Digitale | Segnale continuo e discreto, sistema binario, convertitori ADC/DAC, Teorema di Nyquist-Shannon, rumore |
| **1.7** | Il Diodo e il Diodo LED | Semiconduttori, anodo e catodo, polarizzazione diretta e inversa, caduta di tensione, calcolo del resistore limitatore |
| **1.8** | Il Relè Elettromeccanico e il Diodo di Flyback | Elettromagnetismo, isolamento galvanico, contatti SPDT (`COM`, `NC`, `NO`), tensione e diodo di flyback, piedinatura HK4100F |

---

:::tip[Laboratorio del Modulo 1]
Tutte le esperienze pratiche di questo modulo seguono il flusso **Fase 1: Simulazione su Tinkercad Circuits → Fase 2: Verifica sul Banco Reale** e sono raccolte nella sottosezione dedicata **`🧪 Laboratorio Modulo 1`**:
* [Lab 1.1 — Primi passi su Tinkercad: Resistori e Multimetro](/info_reti_seconda/lezioni/01-elettricita-e-circuiti/lab/01-tinkercad-multimetro/) (collegato alle lezioni `1.3` e `1.4`)
* [Lab 1.2 — Verifica della Legge di Ohm e LED](/info_reti_seconda/lezioni/01-elettricita-e-circuiti/lab/02-legge-di-ohm/) (collegato alle lezioni `1.2`, `1.3` e `1.7`)
* [Lab 1.3 — Calcolo e Misura della Resistenza Equivalente](/info_reti_seconda/lezioni/01-elettricita-e-circuiti/lab/03-calcolo-req/) (collegato alla lezione `1.5`)
* [Lab 1.4 — Il Relè su Breadboard con Flyback](/info_reti_seconda/lezioni/01-elettricita-e-circuiti/lab/04-rele-breadboard/) (collegato alle lezioni `1.4` e `1.8`)
:::
