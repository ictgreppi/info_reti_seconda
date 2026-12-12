---
title: "2 Ripasso Generale (Moduli 2.1 - 2.5)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 2 (Arduino e Physical Computing)."
---

### Introduzione

Avete completato il **Modulo 2 — Arduino e Physical Computing**. Qui sotto trovate **25 domande teoriche a risposta aperta** suddivise per lezione: provate a rispondere a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Cos'è Arduino e il Physical Computing (Modulo 2.1)

**1. Che cos'è Arduino e quali sono le due componenti inseparabili che lo costituiscono?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Arduino è una piattaforma open source per la prototipazione elettronica e il Physical Computing. È costituita da due parti inseparabili: una componente <strong>hardware</strong> (la scheda fisica con microcontrollore e pin) e una componente <strong>software</strong> (l'IDE utilizzato per scrivere e caricare i programmi).</p>
</details>
<br />

**2. Perché si dice che Arduino NON è un normale computer ma un "physical computer"?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché non dispone di un sistema operativo da ufficio, monitor o tastiera per l'uso generico: è un mini-elaboratore specializzato nell'eseguire un singolo programma dedicato alla lettura di sensori elettrici e al controllo diretto di dispositivi fisici nel mondo reale.</p>
</details>
<br />

**3. Dove è nato il progetto Arduino, da cosa deriva il suo nome e che legame ha con il Maker Movement?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È nato in Italia presso l'Interaction Design Institute di Ivrea (grazie a Massimo Banzi e al suo team, ereditando gli obiettivi di Wiring) per rendere l'elettronica accessibile a tutti. Il nome deriva dal bar di Ivrea frequentato dai fondatori. È diventato il simbolo del <strong>Maker Movement</strong>, la comunità globale di inventori e appassionati che progettano e condividono dispositivi con filosofia open source.</p>
</details>
<br />

**4. Qual è il "cervello" di Arduino UNO e quali sono le sue principali caratteristiche tecniche?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il cervello è il <strong>microcontrollore ATmega328P</strong>: un chip a 8-bit con frequenza di clock di 16 MHz e 32 KB di memoria Flash (dove resta salvato lo sketch), capace di dialogare con l'esterno attraverso 14 pin digitali (di cui 6 PWM) e 6 pin analogici.</p>
</details>
<br />

**5. Che differenza esiste tra un segnale digitale e un segnale analogico su Arduino?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un <strong>segnale digitale</strong> può assumere solo due stati ben distinti: <code>HIGH</code> (5 V / 1) oppure <code>LOW</code> (0 V / 0), come un interruttore. Un <strong>segnale analogico</strong> varia invece in modo continuo assumendo infiniti valori in un intervallo (0–5 V), come la manopola del volume, e deve essere <strong>campionato</strong> in bit per poter essere elaborato dal microcontrollore.</p>
</details>
<br />

---

#### Sezione 2: L'Ambiente di Sviluppo (IDE) e l'Output Digitale (Modulo 2.2)

**6. Che cosa sono l'IDE e lo "sketch", e a quale linguaggio di programmazione si ispira Arduino?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'<strong>IDE</strong> (Integrated Development Environment) è il software gratuito sul PC usato per scrivere, verificare e caricare il codice sulla scheda. Il programma scritto per Arduino prende il nome di <strong>sketch</strong> ed è basato su un linguaggio derivato dal C/C++ (Wiring).</p>
</details>
<br />

**7. Qual è la differenza tra le funzioni <code>setup()</code> e <code>loop()</code> all'interno di uno sketch?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>setup()</code> viene eseguita <strong>una sola volta</strong> all'accensione o al reset della scheda per inizializzare pin e periferiche. Terminato il setup, Arduino entra nel <code>loop()</code> e ne ripete le istruzioni <strong>all'infinito</strong>, riga dopo riga, finché resta alimentato.</p>
</details>
<br />

**8. Spiega il significato esatto delle tre istruzioni usate nello sketch "Blink": <code>pinMode()</code>, <code>digitalWrite()</code> e <code>delay()</code>.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>pinMode(pin, OUTPUT)</code> configura il pin come uscita; <code>digitalWrite(pin, HIGH/LOW)</code> imposta la tensione sul pin rispettivamente a 5 V (acceso) o 0 V (spento); <code>delay(ms)</code> sospende temporaneamente l'esecuzione dello sketch per il numero di millisecondi specificato (es. 1000 ms = 1 secondo).</p>
</details>
<br />

**9. Che cos'è un LED, cosa significa che è "polarizzato" e perché serve obbligatoriamente un resistore da 220 Ω o 330 Ω in serie?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un LED (Light Emitting Diode) è un diodo che emette luce quando attraversato da corrente. È <strong>polarizzato</strong> perché la corrente deve entrare dall'<strong>Anodo (+)</strong> (piedino lungo) e uscire dal <strong>Catodo (-)</strong> (piedino corto). Il resistore in serie da 220 Ω o 330 Ω è indispensabile per assorbire la tensione in eccesso rispetto ai 5 V di Arduino e limitare la corrente a valori sicuri (~15–20 mA), evitando di bruciare il LED e il pin.</p>
</details>
<br />

**10. Come sono organizzati i collegamenti metallici interni di una breadboard?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Lungo i bordi superiori e inferiori corrono <strong>piste orizzontali lunghe</strong> (segnate in rosso <code>+</code> e blu/nero <code>-</code>) dedicate alla distribuzione dell'alimentazione. Nella zona centrale, invece, i fori sono collegati in piccole <strong>colonne verticali indipendenti da 5 fori</strong>, divise a metà da un canale isolante centrale.</p>
</details>
<br />

---

#### Sezione 3: L'Input Digitale e la Gestione dei Pulsanti (Modulo 2.3)

**11. Che cos'è lo stato "floating" (ingresso indeterminato) e perché crea problemi quando si legge un pulsante?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Lo stato <em>floating</em> si verifica quando un pin di input resta fisicamente scollegato da qualsiasi tensione di riferimento (circuito aperto). Il pin si comporta come un'antenna che capta rumore elettromagnetico e cariche statiche, producendo letture casuali e false attivazioni tra <code>HIGH</code> e <code>LOW</code>.</p>
</details>
<br />

**12. Come funziona una resistenza di Pull-down (10 kΩ) e quale valore legge Arduino a pulsante rilasciato e a pulsante premuto?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La resistenza di <strong>pull-down</strong> collega il pin di ingresso alla massa (<code>GND</code>), mentre il pulsante collega il pin ai 5 V. A pulsante rilasciato il pin è ancorato saldamente a massa e legge <code>LOW</code> (0 V); premendo il pulsante il pin sale a <code>HIGH</code> (5 V) e la resistenza da 10 kΩ impedisce un cortocircuito verso massa.</p>
</details>
<br />

**13. In cosa differisce una resistenza di Pull-up rispetto a una Pull-down?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È la configurazione speculare: la resistenza da 10 kΩ collega il pin ai <strong>+5 V</strong>, mentre il pulsante collega il pin a <code>GND</code>. A riposo il pin legge <code>HIGH</code>, mentre quando il pulsante viene premuto il pin viene portato a massa e legge <code>LOW</code> (logica invertita).</p>
</details>
<br />

**14. Che cosa fa <code>pinMode(pin, INPUT_PULLUP)</code> e quale attenzione bisogna avere scrivendo la condizione <code>if</code> nel codice?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Attiva la resistenza di pull-up interna da <strong>20 kΩ</strong> integrata nel microcontrollore, eliminando la necessità della resistenza esterna da 10 kΩ sulla breadboard (il pulsante si collega tra pin e <code>GND</code>). Poiché inverte la logica di lettura, nel codice bisogna verificare la pressione del pulsante con <code>if (digitalRead(pin) == LOW)</code>.</p>
</details>
<br />

**15. Qual è il ruolo di <code>digitalRead()</code> insieme alla struttura <code>if...else</code> nel "Button Sketch"?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>digitalRead(buttonPin)</code> interroga istantaneamente lo stato logico del pin restituendo <code>HIGH</code> o <code>LOW</code> e lo memorizza in una variabile; la struttura <code>if...else</code> confronta tale valore per decidere se eseguire l'accensione del LED o il suo spegnimento.</p>
</details>
<br />

---

#### Sezione 4: Comunicazione Seriale, ADC e PWM (Modulo 2.4)

**16. A cosa serve la Comunicazione Seriale su Arduino e quali comandi fondamentali si usano per attivarla e inviare dati al PC?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Serve a far dialogare Arduino e computer tramite USB, risultando indispensabile per lo scambio dati e il <strong>debug</strong> (verificare in tempo reale i valori letti dai sensori). Si attiva nel <code>setup()</code> con <code>Serial.begin(9600)</code> e si inviano dati al Monitor Seriale con <code>Serial.println(...)</code>.</p>
</details>
<br />

**17. Qual è l'intervallo numerico restituito da <code>analogRead()</code> su Arduino UNO e da cosa dipende tale numero di livelli?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>analogRead()</code> restituisce un numero intero da <strong>0 a 1023</strong> (1024 livelli per tensioni tra 0 V e 5 V). Questo dipende dal convertitore analogico-digitale (ADC) interno a <strong>10 bit</strong> (<code>2¹⁰ = 1024</code>).</p>
</details>
<br />

**18. Come funziona fisicamente una fotoresistenza (LDR)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La fotoresistenza è un componente la cui resistenza elettrica è <strong>inversamente proporzionale</strong> all'intensità della luce che la colpisce: all'aumentare della luce la resistenza in ohm diminuisce, facendo variare la tensione letta da Arduino su un pin analogico.</p>
</details>
<br />

**19. Che cos'è il PWM, su quali pin di Arduino UNO è disponibile e cosa rappresenta il "Duty Cycle"?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>PWM</strong> (Pulse Width Modulation) è una tecnica che simula un'uscita analogica accendendo e spegnendo un pin digitale ad altissima frequenza. È disponibile sui 6 pin marcati con <code>~</code> (<code>3, 5, 6, 9, 10, 11</code>) tramite <code>analogWrite()</code> (valori <code>0–255</code>). Il <strong>Duty Cycle</strong> è la percentuale di tempo in cui il segnale rimane a <code>HIGH</code> all'interno di ciascun ciclo.</p>
</details>
<br />

**20. Perché nello sketch che collega una fotoresistenza a un LED PWM scriviamo <code>analogWrite(ledPin, val / 4)</code>?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché <code>analogRead()</code> genera valori a 10 bit nell'intervallo <strong>0–1023</strong>, mentre <code>analogWrite()</code> accetta valori a 8 bit nell'intervallo <strong>0–255</strong>. Dividendo la lettura per 4 (<code>1023 / 4 = 255</code>) adattiamo correttamente le due scale.</p>
</details>
<br />

---

#### Sezione 5: Espandere Arduino — Sensori, Attuatori e Shield (Modulo 2.5)

**21. Descrivi le tre fasi del ciclo dell'interazione alla base di ogni sistema di Physical Computing.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) <strong>Sense/Perceive (Sensori):</strong> il sistema rileva grandezze fisiche dall'ambiente; 2) <strong>Behavior (Software):</strong> il microcontrollore elabora i dati e prende decisioni logiche; 3) <strong>Act/React (Attuatori):</strong> il sistema produce una reazione fisica o meccanica nell'ambiente.</p>
</details>
<br />

**22. Qual è il principio di funzionamento di un sensore a ultrasuoni (HC-SR04) e quello di un sensore PIR?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il sensore <strong>HC-SR04 (Sonar)</strong> emette un impulso a ultrasuoni (Ping) e misura il tempo impiegato dall'eco (Echo) a tornare indietro dopo aver colpito un ostacolo, ricavando così la distanza. Il sensore <strong>PIR</strong> (Passive Infrared) rileva invece il movimento di corpi caldi tramite variazioni di radiazione infrarossa, portando la sua uscita digitale a <code>HIGH</code> quando avverte movimento.</p>
</details>
<br />

**23. Come fa un servomotore a raggiungere e mantenere con precisione un'angolazione specifica (es. 90°)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>All'interno del servomotore un motore elettrico è collegato meccanicamente a un <strong>potenziometro</strong> che misura in tempo reale la posizione dell'albero: i circuiti interni confrontano questa posizione con il segnale PWM inviato da Arduino e fermano il motore esattamente sull'angolo richiesto.</p>
</details>
<br />

**24. Perché Arduino non può alimentare direttamente un elettrodomestico a 220 V e in che modo il relè elettromagnetico risolve il problema?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché i pin di Arduino erogano solo 5 V e pochissimi milliampere. Il <strong>relè</strong> funge da interruttore elettromeccanico isolato: il debole segnale a 5 V di Arduino aziona un elettromagnete interno che chiude fisicamente i contatti di un secondo circuito indipendente ad alta tensione (es. 220 V).</p>
</details>
<br />

**25. Che cosa sono le "Shield" di Arduino e quale vantaggio offrono rispetto alla breadboard?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le <strong>Shield</strong> sono schede di espansione hardware pre-assemblate progettate per impilarsi direttamente sopra i pin di Arduino (come Motor Shield, Ethernet/WiFi Shield, GPS o RFID). Offrono funzionalità avanzate in modo rapido, affidabile e "Plug and Play" senza dover cablare circuiti complessi su breadboard.</p>
</details>
<br />
