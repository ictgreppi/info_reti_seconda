---
title: "Lab 1.1 — Primi passi su Tinkercad: Resistori e Multimetro"
description: "Prima attività pratica in due fasi (Tinkercad Circuits e banco reale): verifica del codice colori dei resistori e misure con il multimetro in modalità ohmmetro, voltmetro e amperometro."
---

### Obiettivo e Materiale

Questa è la prima attività pratica del corso e inaugura il metodo di lavoro che seguiremo per tutto l'anno scolastico: **Prima simulazione su Tinkercad Circuits (Fase 1) → Poi verifica sul banco reale (Fase 2)**.

**Obiettivi operativi:**
* Familiarizzare con l'interfaccia di **Tinkercad Circuits** (breadboard, componenti, cavi e strumenti virtuali).
* Verificare la lettura del **codice colori dei resistori** confrontando il valore nominale con quello misurato.
* Padroneggiare in sicurezza le tre modalità del **multimetro**: **ohmmetro (`Ω`)** a circuito scollegato, **voltmetro (`V`)** in parallelo e **amperometro (`A`/`mA`)** in serie.

**Materiale necessario (per la Fase 2 sul banco reale):**
* `1` batteria da `9 V` (con connettore / clip)
* `3` resistori di valore diverso: **`220 Ω`**, **`1 kΩ`** (`1000 Ω`) e **`10 kΩ`** (`10000 Ω`)
* `1` breadboard
* `1` multimetro digitale con puntali (nero in `COM`, rosso in `VΩmA`)
* Cavi jumper maschio-maschio

:::caution[Regole di sicurezza sul banco reale]
Prima di collegare il multimetro reale, ricorda le due regole fondamentali della lezione `1.3`:
1. **Ohmmetro (`Ω`):** misura la resistenza **solo a componente scollegato** dalla batteria.
2. **Amperometro (`A`/`mA`):** collegalo **sempre in serie** aprendo il circuito; collegarlo in parallelo alla batteria brucia immediatamente il fusibile interno dello strumento!
:::

---

### Fase 1 — Simulazione su Tinkercad Circuits

Prima di toccare i componenti reali, progettiamo e verifichiamo ogni misura nel simulatore virtuale.

#### 1. Creazione del progetto
1. Accedi a **Tinkercad** dal browser con il tuo account scolastico.
2. Nel menu laterale seleziona **Circuiti** e clicca su **+ Crea → Circuito**.
3. Rinomina il progetto in alto a sinistra usando il formato `Lab1_1_Cognome`.

#### 2. Codice colori in diretta su 3 resistori
1. Dal pannello componenti a destra, trascina **3 resistori** nell'area di lavoro, lasciandoli scollegati tra loro.
2. Seleziona il primo resistore e, nel riquadro proprietà in alto a destra, imposta il valore **`220 Ω`** (attenzione all'unità di misura nel menu a tendina: `Ω`, non `kΩ`!).
3. Imposta il secondo resistore su **`1 kΩ`** e il terzo su **`10 kΩ`**.
4. Osserva come si aggiornano in tempo reale le **bande colorate** su ciascun resistore e annota i colori nella tabella finale (ricorda: su Tinkercad la quarta banda predefinita è Oro = `±5%`).

#### 3. Misura della Resistenza (`R`) a circuito scollegato
1. Trascina un **Multimetro** nell'area di lavoro e seleziona la modalità **Resistenza (`R`)**.
2. Collega i due terminali del multimetro ai due reofori del primo resistore (`220 Ω`), **senza alcuna batteria collegata**.
3. Premi **Avvia simulazione**, leggi il valore sul display e annotalo.
4. Interrompi la simulazione e ripeti la misura per il resistore da **`1 kΩ`** e per quello da **`10 kΩ`**.

#### 4. Circuito chiuso `9 V + 1 kΩ`: Voltmetro in parallelo e Amperometro in serie

![Schema di cablaggio Lab 1.1: batteria 9 V, resistore 1 kΩ su breadboard, voltmetro in parallelo e amperometro in serie](/info_reti_seconda/immagini/circuiti/lab-1-1-multimetro-breadboard.svg)
*Schema di cablaggio del circuito chiuso `9 V + 1 kΩ` con collegamento corretto dell'amperometro in serie (ramo aperto) e del voltmetro in parallelo.*

1. Aggiungi una **breadboard piccola** e una **batteria da `9 V`**, collegando il polo positivo (`+`, filo rosso) al rail rosso della breadboard e il polo negativo (`−`, filo nero) al rail blu/nero.
2. Inserisci sulla breadboard il solo resistore da **`1 kΩ`** e chiudi il circuito collegando un suo lato al rail `+` e l'altro al rail `−`.
3. **Misura della Tensione (`V`) in parallelo:**
   * Aggiungi un primo multimetro impostato su **Tensione (`V`)**.
   * Collega il puntale rosso al nodo sul lato `+` del resistore e il puntale nero al nodo sul lato `−` del resistore, **senza interrompere il circuito**.
4. **Misura della Corrente (`A`) in serie:**
   * Aggiungi un secondo multimetro impostato su **Amperaggio (`A`)**.
   * **Apri il circuito** rimuovendo il filo che collega il rail `+` al resistore da `1 kΩ`.
   * Chiudi il ramo facendo passare la corrente *attraverso* lo strumento: collega il rail `+` al terminale positivo (rosso) dell'amperometro, e il terminale negativo (nero) dell'amperometro al lato libero del resistore da `1 kΩ`.
5. Premi **Avvia simulazione**, verifica che la tensione letta sia `~9 V` e la corrente letta rispetti la Legge di Ohm (`I = 9 V / 1000 Ω = 9 mA`).
6. Annota tutte le letture e salva uno **screenshot** chiaro del circuito in simulazione con i display dei multimetri ben leggibili.

---

### Fase 2 — Verifica sul Banco Reale

Solo dopo aver verificato che la simulazione su Tinkercad funziona correttamente senza messaggi di errore, passa al banco di lavoro fisico.

#### 1. Riconoscimento e misura dei 3 resistori reali
1. Prendi dal kit i **3 resistori** corrispondenti ai valori usati in Fase 1 (`220 Ω`, `1 kΩ`, `10 kΩ`) riconoscendoli grazie al **codice colori** (fai attenzione a distinguere eventuali resistori a 5 bande da quelli a 4 bande).
2. Imposta il multimetro reale in modalità **ohmmetro (`Ω`)**, scegliendo la portata immediatamente superiore al valore atteso (es. `2000 Ω` per `220 Ω` e `1 kΩ`, `20 kΩ` per `10 kΩ`).
3. Appoggia i puntali ai capi di ciascun resistore **isolato sul banco** (evitando di stringere entrambi i reofori con le dita, per non falsare la misura sulle resistenze più alte) e registra i valori reali nella tabella.
4. Verifica se ogni resistore misurato rientra nella **fascia di tolleranza** dichiarata dalla sua ultima banda colorata.

#### 2. Montaggio del circuito su breadboard e misure di `V` e `I`
1. **A batteria ancora scollegata**, monta sulla breadboard fisica il resistore da **`1 kΩ`** e i cavi jumper replicando fedelmente lo schema validato su Tinkercad.
2. Collega la batteria da `9 V` ai rail della breadboard.
3. **Misura della Tensione (`V`) in parallelo:** seleziona sul multimetro la portata **`20 V` DC (`V⎓`)** e appoggia i puntali ai due capi del resistore da `1 kΩ` (rosso verso `+`, nero verso `−`). Annota il valore reale (nota se la batteria eroga esattamente `9,00 V` oppure un valore leggermente diverso).
4. **Misura della Corrente (`I`) in serie:**
   * Stacca momentaneamente la batteria.
   * Imposta il multimetro su **`20 mA` DC** (o `200 mA` DC, con puntale rosso nella boccola `VΩmA`).
   * Apri il ramo tra il rail `+` e il resistore da `1 kΩ`, ricollega la batteria e chiudi il circuito appoggiando i puntali del multimetro ai due capi del tratto aperto (puntale rosso verso il `+`, puntale nero verso il resistore).
   * Annota il valore di corrente letto e confrontalo con quello ottenuto su Tinkercad e con il calcolo teorico `V_reale / R_reale`.
5. Scatta una **foto nitida** del circuito reale montato sulla breadboard prima di scollegare la batteria e riordinare i componenti.

---

### Consegna e Verifica Rapida

Compila la tabella di confronto sul tuo quaderno o nella relazione digitale allegando lo **screenshot di Tinkercad** (Fase 1) e la **foto del banco reale** (Fase 2):

| Misura / Componente | Bande Colori Rilevate | Valore Teorico / Nominale | Valore Tinkercad (Fase 1) | Valore Banco Reale (Fase 2) | Note / Tolleranza |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Resistore `R1`** | `...` | `220 Ω` | `...` | `...` | `...` |
| **Resistore `R2`** | `...` | `1 kΩ` (`1000 Ω`) | `...` | `...` | `...` |
| **Resistore `R3`** | `...` | `10 kΩ` (`10000 Ω`) | `...` | `...` | `...` |
| **Tensione `V` su `R2`** | — | `9,00 V` | `...` | `...` | `...` |
| **Corrente `I` nel circuito** | — | `9,00 mA` | `...` | `...` | `...` |

#### Domande brevi di riflessione

<details>
  <summary><strong>1.</strong> Perché i valori dei resistori e della batteria misurati sul banco reale differiscono leggermente dai valori "perfetti" letti su Tinkercad?</summary>
  <p>I componenti fisici hanno sempre una <strong>tolleranza costruttiva</strong> (es. <code>±5%</code> o <code>±1%</code> per i resistori) e le batterie reali hanno una tensione che dipende dallo stato di carica e da una piccola <strong>resistenza interna</strong>. Il simulatore usa invece modelli ideali, quindi fornisce valori esatti al decimale.</p>
</details>

<details>
  <summary><strong>2.</strong> Cosa succederebbe se provassi a misurare con l'ohmmetro la resistenza di <code>R2</code> lasciando la batteria da 9 V collegata alla breadboard?</summary>
  <p>La misura risulterebbe completamente <strong>sballata</strong> (e potresti persino danneggiare lo strumento), perché l'ohmmetro applica una propria piccola tensione di prova per calcolare <code>R</code>: la presenza della batteria da 9 V interferisce direttamente con lo strumento.</p>
</details>

<details>
  <summary><strong>3.</strong> Cosa mostra il display del multimetro digitale se inverti accidentalmente il puntale rosso e il puntale nero durante la misura di tensione o corrente in continua (DC)?</summary>
  <p>Il valore numerico rimane identico, ma sul display compare un <strong>segno meno (<code>−</code>)</strong> davanti alla misura: indica semplicemente che la polarità rilevata è opposta rispetto al verso dei puntali.</p>
</details>
