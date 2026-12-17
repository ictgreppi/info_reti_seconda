---
title: "Lab 1.3 — Calcolo e Misura della Resistenza Equivalente"
description: "Attività pratica in due fasi (Tinkercad Circuits e banco reale) per calcolare e misurare la resistenza equivalente e la corrente totale su circuiti misti serie-parallelo."
---

> **Lezioni teoriche di riferimento:** [1.2 Legge di Ohm e Resistori](/info_reti_seconda/lezioni/01-elettricita-e-circuiti/02-legge-di-ohm/), [1.3 Grandezze Elettriche e Multimetro](/info_reti_seconda/lezioni/01-elettricita-e-circuiti/03-grandezze-elettriche-e-multimetro/), [1.5 Circuiti Elettrici](/info_reti_seconda/lezioni/01-elettricita-e-circuiti/05-circuiti-elettrici/)

### Obiettivi dell'Esperienza

Questa attività laboratoriale traduce in pratica la teoria dei collegamenti **in serie**, **in parallelo** e **misti**. Seguendo il nostro metodo in due fasi (**Tinkercad Circuits → Banco Reale**), al termine dell'esperienza saprai:

* Scomporre una rete resistiva mista in blocchi serie e parallelo per calcolarne la **Resistenza Equivalente (`R_eq`)**;
* Prevedere la **Corrente Totale (`I_tot`)** erogata dal generatore applicando la Prima Legge di Ohm (`I = V / R_eq`);
* Misurare sperimentalmente `R_eq` con l'**ohmmetro** (a generatore scollegato) e `I_tot` con l'**amperometro in serie**, confrontando calcolo teorico, simulazione e banco reale.

---

### Materiale Necessario (dal nostro kit di laboratorio)

* `1` breadboard a 800 punti
* `1` batteria da `9 V` con connettore / alimentatore da banco (secondo lo schema assegnato)
* Resistori di valore corrispondente ai due schemi proposti (riconosciuti tramite codice colori)
* `1` multimetro digitale con puntali (`COM` e `VΩmA`)
* Cavi jumper **Maschio–Maschio (`M–M`)**

:::caution[Regole di sicurezza prima delle misure]
1. **Misura di `R_eq` (Ohmmetro `Ω`):** stacca **sempre** la batteria prima di misurare la resistenza equivalente ai capi della rete!
2. **Misura di `I_tot` (Amperometro `mA`/`A`):** inserisci lo strumento **in serie** aprendo il ramo subito all'uscita del generatore, **mai** in parallelo alla batteria.
:::

---

### Fase Preliminare — Calcolo Teorico su Carta

Prima di aprire Tinkercad, analizza gli schemi dei due circuiti misti proposti e riducili passo dopo passo (semplificando prima i sotto-blocchi chiaramente in serie o in parallelo) fino a determinare `R_eq`:

![Circuito Misto 1 per calcolo Req](/info_reti_seconda/immagini/circuito_misto_1.png)
*Figura 1: Circuito Misto 1 da analizzare per il calcolo della Resistenza Equivalente.*

![Circuito Misto 2 per calcolo Req](/info_reti_seconda/immagini/circuito_misto_2.png)
*Figura 2: Circuito Misto 2 da analizzare per il calcolo della Resistenza Equivalente.*

Una volta ricavata `R_eq` per ciascun circuito, calcola la **Corrente Totale (`I_tot`)** attesa usando la Prima Legge di Ohm:

<div class="formula-box">
  I<sub>tot</sub> = V<sub>generatore</sub> / R<sub>eq</sub>
</div>

---

### Fase 1 — Simulazione e Verifica su Tinkercad Circuits

1. Su **Tinkercad Circuits**, riproduci fedelmente il **Circuito Misto 1** (e poi il **Circuito Misto 2**) su una breadboard verificando i valori dei singoli resistori (attenzione alle unità `Ω` vs `kΩ`).
2. **Misura della Resistenza Equivalente (`R_eq`):**
   * Lascia la batteria **scollegata** dal circuito.
   * Collega un multimetro impostato su **Resistenza (`R`)** ai due nodi di ingresso dove si collegherebbe il generatore.
   * Avvia la simulazione, annota il valore letto e confrontalo con il tuo calcolo teorico.
3. **Misura della Corrente Totale (`I_tot`):**
   * Ferma la simulazione e rimuovi l'ohmmetro.
   * Collega la batteria e inserisci il multimetro impostato su **Amperaggio (`A`)** **in serie** subito all'uscita del polo `+` del generatore (prima che la corrente si dirami nei rami della rete).
   * Avvia la simulazione, annota `I_tot` e salva uno **screenshot** di ciascun circuito simulato.

---

### Fase 2 — Realizzazione e Misura sul Banco Reale

Solo dopo che i valori su Tinkercad coincidono con il calcolo teorico, passa al banco reale:

1. **A batteria scollegata**, cabla i resistori del Circuito Misto 1 sulla breadboard controllando bene le colonne condivise (nodi) per non cortocircuitare involontariamente alcun resistore.
2. Imposta il multimetro reale su **ohmmetro (`Ω`)** con portata adeguata e misura `R_eq` ai due capi esterni della rete (sempre senza batteria). Annota il valore nella tabella.
3. Imposta il multimetro su **amperometro (`20 mA` o `200 mA` DC)**, apri il ramo in uscita dal polo `+` della batteria e misura la **corrente totale (`I_tot`)** assorbita dalla rete.
4. Ripeti la stessa procedura per il **Circuito Misto 2** e scatta una **foto nitida** del montaggio prima di smontare il circuito.

:::note[Tinkercad vs Banco Reale — Tolleranza dei Componenti]
Sul banco reale è normale trovare differenze del `2–5%` rispetto al valore calcolato su carta e simulato su Tinkercad: dipendono dalla **tolleranza costruttiva** dei resistori (es. `±5%` banda Oro) e dalla tensione effettiva della batteria reale (che può differire leggermente dal valore nominale).
:::

---

### Consegna e Verifica Rapida

#### Tabella di Confronto delle Misure

| Circuito | Grandezza | Calcolo Teorico (Carta) | Misura Tinkercad (Fase 1) | Misura Banco Reale (Fase 2) | Scostamento / Note |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Circuito Misto 1** | `R_eq` (`Ω`) | `...` | `...` | `...` | `...` |
| **Circuito Misto 1** | `I_tot` (`mA`) | `...` | `...` | `...` | `...` |
| **Circuito Misto 2** | `R_eq` (`Ω`) | `...` | `...` | `...` | `...` |
| **Circuito Misto 2** | `I_tot` (`mA`) | `...` | `...` | `...` | `...` |

#### Checklist di Collaudo

* [ ] Procedimento completo di riduzione serie/parallelo e calcolo di `R_eq` e `I_tot` sul quaderno.
* [ ] Screenshot di entrambi i circuiti su Tinkercad con le misure di `R_eq` (a vuoto) e `I_tot` (in serie).
* [ ] Tabella compilata con confronto tra dati teorici, simulati e misurati sul banco reale.

#### Domande Flash di Controllo

<details>
  <summary><strong>1.</strong> Perché la misura della resistenza equivalente <code>R_eq</code> con l'ohmmetro va sempre eseguita con la batteria scollegata?</summary>
  <p>Perché l'ohmmetro applica internamente una propria piccola tensione di prova per calcolare la resistenza: lasciare collegata la batteria falserebbe completamente la lettura e rischierebbe di danneggiare lo strumento.</p>
</details>

<details>
  <summary><strong>2.</strong> In un blocco composto da due resistori in parallelo, come puoi controllare a colpo d'occhio se il tuo calcolo di <code>R_eqp</code> è plausibile?</summary>
  <p>La resistenza equivalente di un parallelo deve essere <strong>sempre strettamente minore del resistore più piccolo</strong> presente nel parallelo! Se il risultato è maggiore del più piccolo dei due resistori, c'è certamente un errore di calcolo (es. aver dimenticato di invertire <code>1/R_eqp</code>).</p>
</details>

<details>
  <summary><strong>3.</strong> Dove deve essere inserito l'amperometro per misurare la <strong>corrente totale</strong> erogata dal generatore e non solo quella di un singolo ramo?</summary>
  <p>Va inserito <strong>in serie sul ramo principale</strong> subito all'uscita del generatore, prima del primo nodo in cui la corrente si suddivide tra i rami in parallelo.</p>
</details>
