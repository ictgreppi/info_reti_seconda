---
title: "3 Ripasso Generale (Moduli 3.1 - 3.10)"
description: "Test di autovalutazione teorico con 30 domande aperte a risposta nascosta su tutto il Modulo 3 (Programmazione 1 con Arduino e C++)."
---

### Introduzione

Avete completato il **Modulo 3 — Programmazione 1**. Qui sotto trovate **30 domande teoriche a risposta aperta** suddivise per argomento, dalle basi del C++ fino ai cicli e agli array: provate a formulare la risposta a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Basi della Programmazione, C++ e Compilatore (Modulo 3.1)

**1. Qual è la differenza principale tra un circuito di sola elettronica (hardware) e un circuito programmato (software)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un circuito puramente hardware ha una funzione fissa ("scolpita nella pietra"): per cambiare comportamento bisogna smontare e ricablare i componenti. Con il software, lo stesso hardware fisico può svolgere comportamenti diversi semplicemente modificando e ricaricando il codice (come Spotify su uno smartphone rispetto a un vecchio mangianastri).</p>
</details>
<br/>

**2. Perché Arduino non comprende direttamente il linguaggio C++ e qual è il ruolo del compilatore?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il microcontrollore capisce esclusivamente segnali elettrici codificati in linguaggio macchina (<code>0</code> e <code>1</code>). Il compilatore verifica che il codice C++ non contenga errori di sintassi e lo traduce nella sequenza binaria eseguibile da Arduino.</p>
</details>
<br/>

**3. Quali sono le tre funzioni principali svolte da Arduino IDE e perché conviene progettare prima su Tinkercad?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Arduino IDE permette di scrivere codice C++, compilarlo in linguaggio macchina e caricarlo sulla scheda via USB. Tinkercad conviene come primo passo perché simula circuiti e codice in sicurezza senza rischiare di bruciare componenti reali in caso di cortocircuito.</p>
</details>
<br/>

**4. Cosa significa che il C++ è un linguaggio *case sensitive* e qual è la funzione del punto e virgola (`;`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><em>Case sensitive</em> significa che maiuscole e minuscole sono considerate caratteri diversi (<code>digitalWrite</code> funziona, <code>digitalwrite</code> genera errore). Il punto e virgola <code>;</code> indica al compilatore la fine di un'istruzione, come il punto fermo in italiano.</p>
</details>
<br/>

---

#### Sezione 2: Costanti, Variabili e Tipi di Dato (Modulo 3.2)

**5. Come si decide se un dato va salvato come costante (`#define`) oppure come variabile?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Ci si chiede se quel valore cambierà durante l'esecuzione del programma: se resta fisso per sempre (come il numero del pin di un LED) si usa una costante <code>#define</code>; se varia nel tempo (come un contatore o una temperatura) si usa una variabile.</p>
</details>
<br/>

**6. Quale regola sintattica distingue `#define` da una dichiarazione di variabile e perché si usa `#define` per i pin?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le direttive <code>#define</code> si scrivono in cima al file, per convenzione in MAIUSCOLO e <strong>senza punto e virgola finale</strong> (es. <code>#define LED_PIN 5</code>). Usarli per i pin rende il codice leggibile, non consuma SRAM e permette di cambiare collegamento modificando una sola riga.</p>
</details>
<br/>

**7. Quanta memoria occupano `int` e `long` su Arduino UNO, qual è il loro range e cosa succede in caso di overflow?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>int</code> occupa 2 byte (da -32.768 a +32.767); <code>long</code> occupa 4 byte (da -2.147.483.648 a +2.147.483.647). In caso di <strong>overflow</strong> (es. superare +32.767 in un <code>int</code>), il numero si ribalta ripartendo dal limite negativo (-32.768).</p>
</details>
<br/>

**8. Cosa succede se si assegna un valore decimale come `23.9` a una variabile `int`? Quale tipo andrebbe usato invece?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Avviene un <strong>troncamento</strong>: la parte decimale viene scartata senza arrotondare e resta solo <code>23</code>. Per conservare i decimali occorre il tipo <code>float</code> (4 byte), usando sempre il punto <code>.</code> come separatore decimale.</p>
</details>
<br/>

**9. Qual è la differenza tra `'A'` (`char`) e `"A"` (`char[]`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>'A'</code> tra apici singoli è un singolo carattere di tipo <code>char</code> (1 byte); <code>"A"</code> tra virgolette doppie è una stringa di testo memorizzata come array di caratteri (<code>char[]</code>).</p>
</details>
<br/>

---

#### Sezione 3: Blocchi, Scope e Funzioni (Modulo 3.3)

**10. Cos'è un blocco di codice in C++ e perché è importante l'indentazione?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un blocco è un insieme di istruzioni racchiuso tra parentesi graffe <code>{ }</code>. L'indentazione (rientro verso destra dei blocchi figli) rende chiara la gerarchia del codice e facilita l'individuazione di errori come graffe mancanti.</p>
</details>
<br/>

**11. Che cosa si intende per *scope* (visibilità) di una variabile? Qual è la differenza tra variabile locale e globale?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Lo <em>scope</em> è la porzione di codice in cui una variabile esiste ed è accessibile. Una variabile <strong>locale</strong> nasce dentro un blocco <code>{ }</code> e viene distrutta alla chiusura <code>}</code>; una variabile <strong>globale</strong> è dichiarata fuori da tutte le funzioni ed è visibile ovunque (ma non va abusata per evitare confusione).</p>
</details>
<br/>

**12. Cos'è una funzione `void`, come si chiama e quali tre vantaggi offre al codice?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Una funzione <code>void</code> è un blocco di codice dotato di nome che esegue istruzioni senza restituire un valore; si richiama scrivendo <code>nomeFunzione();</code>. Offre tre grandi vantaggi: <strong>riutilizzo</strong> del codice, maggiore <strong>leggibilità</strong> e <strong>manutenzione</strong> più semplice.</p>
</details>
<br/>

---

#### Sezione 4: `setup()` e `loop()` (Moduli 3.4 e 3.5)

**13. Qual è la differenza fondamentale tra `setup()` e `loop()` nell'esecuzione di uno sketch Arduino?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Entrambe sono funzioni obbligatorie eseguite automaticamente da Arduino: <code>setup()</code> viene eseguita <strong>una sola volta</strong> all'avvio per configurare seriale e pin, mentre <code>loop()</code> viene ripetuta <strong>all'infinito</strong> fino allo spegnimento o reset.</p>
</details>
<br/>

**14. A cosa serve `Serial.begin(9600);` dentro `setup()` e qual è la differenza tra `Serial.print()` e `Serial.println()`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>Serial.begin(9600);</code> apre la comunicazione seriale USB tra Arduino e PC a 9600 bit/s (fondamentale per il debug). <code>Serial.println()</code> stampa il testo andando a capo, mentre <code>Serial.print()</code> resta sulla stessa riga.</p>
</details>
<br/>

**15. Cosa succede a un LED collegato al pin 9 se dimentichiamo `pinMode(9, OUTPUT);` in `setup()` e poi chiamiamo `digitalWrite(9, HIGH);`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il pin resta configurato come <code>INPUT</code> di default: chiamare <code>digitalWrite(9, HIGH)</code> attiva solo la debole resistenza interna di pull-up, facendo accendere il LED con una luce flebilissima quasi impercettibile.</p>
</details>
<br/>

**16. Che differenza c'è tra configurare un pulsante come `INPUT` e come `INPUT_PULLUP`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Con <code>INPUT</code> (e pull-down esterno) il pulsante rilasciato legge <code>LOW</code> e premuto legge <code>HIGH</code>. Con <code>INPUT_PULLUP</code> si attiva la resistenza interna verso i 5V e il pulsante collega verso GND: la logica è invertita (rilasciato = <code>HIGH</code>, premuto = <code>LOW</code>).</p>
</details>
<br/>

**17. Cos'è il fenomeno del rimbalzo meccanico (*bouncing*) di un pulsante e come si risolve con il *debounce*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Quando si preme un pulsante fisico, le lamelle metalliche rimbalzano per 10–15 ms producendo più transizioni <code>HIGH</code>/<code>LOW</code> che il velocissimo <code>loop()</code> conta come click separati. Il <strong>debounce</strong> filtra i rimbalzi ignorando nuove letture per una breve finestra (es. <code>delay(250)</code> nei programmi semplici, o <code>millis()</code> in quelli avanzati).</p>
</details>
<br/>

**18. Perché il comando `delay()` può diventare un problema nei progetti interattivi?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché <code>delay()</code> è <strong>bloccante</strong>: durante tutta la pausa la CPU di Arduino si congela e non può leggere pulsanti, sensori né eseguire altre istruzioni, rischiando di perdere eventi importanti.</p>
</details>
<br/>

---

#### Sezione 5: Decisioni, Logica Booleana e `switch` (Moduli 3.6, 3.7, 3.8)

**19. Qual è la differenza tra `=` e `==` in C++ e perché confonderli dentro un `if` è un grave errore?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>=</code> è l'operatore di <strong>assegnazione</strong> (scrive un valore nella variabile), mentre <code>==</code> è l'operatore di <strong>confronto</strong> (verifica l'uguaglianza restituendo <code>true</code>/<code>false</code>). Scrivere <code>if (x = 5)</code> sovrascrive <code>x</code> con 5 anziché controllarne il valore.</p>
</details>
<br/>

**20. In una catena `if / else if / else`, perché l'ordine delle condizioni è determinante?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché Arduino valuta le condizioni <strong>dall'alto verso il basso</strong> e si ferma alla <strong>prima</strong> che risulta vera, saltando tutti i rami successivi. Mettere una soglia troppo ampia all'inizio (es. <code>temp &gt; 10</code> prima di <code>temp &gt; 30</code>) impedirebbe ai rami successivi di essere mai raggiunti.</p>
</details>
<br/>

**21. Spiega il comportamento degli operatori booleani `&&` (AND), `||` (OR) e `!` (NOT).**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>&amp;&amp;</code> (AND) restituisce <code>true</code> solo se <strong>tutte</strong> le condizioni sono vere; <code>||</code> (OR) restituisce <code>true</code> se <strong>almeno una</strong> è vera; <code>!</code> (NOT) inverte il valore booleano (<code>true</code> diventa <code>false</code> e viceversa).</p>
</details>
<br/>

**22. Come funziona il pattern *toggle* (`stato = !stato;`) e in quali situazioni su Arduino è utile?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Calcola la negazione del valore attuale di <code>stato</code> e la salva nuovamente in <code>stato</code>: se era <code>false</code> diventa <code>true</code> e viceversa. È utilissimo per far lampeggiare un LED o accendere/spegnere un carico a ogni pressione di un pulsante.</p>
</details>
<br/>

**23. Perché conviene usare sempre le parentesi tonde quando si combinano `&&` e `||` nella stessa condizione?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le parentesi tonde rendono esplicito e inequivocabile l'ordine di valutazione tra le sotto-condizioni, esattamente come in un'espressione matematica, evitando errori logici di precedenza.</p>
</details>
<br/>

**24. Quando è preferibile usare `switch` al posto di `if / else if`, e quando invece bisogna usare `if`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Si usa <code>switch</code> per confrontare <strong>una stessa variabile</strong> (intera o <code>char</code>) con molti <strong>valori esatti</strong> distinti; si usa <code>if / else if</code> per intervalli (<code>&gt;</code>, <code>&lt;</code>), numeri <code>float</code> o espressioni con operatori booleani (<code>&amp;&amp;</code>, <code>||</code>).</p>
</details>
<br/>

**25. Che cos'è il *fall-through* in uno `switch` e a cosa serve il blocco `default`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <em>fall-through</em> avviene quando si dimentica <code>break;</code> alla fine di un <code>case</code>: Arduino prosegue eseguendo a cascata anche i <code>case</code> successivi. Il blocco <code>default:</code> (opzionale) intercetta tutti i valori che non corrispondono a nessun <code>case</code>, proprio come <code>else</code>.</p>
</details>
<br/>

---

#### Sezione 6: Cicli (`while`, `for`) e Array (Moduli 3.9 e 3.10)

**26. Quali sono i tre elementi essenziali di ogni ciclo e qual è il criterio per scegliere tra `while` e `for`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Ogni ciclo richiede: <strong>condizione</strong>, <strong>corpo</strong> da ripetere e <strong>meccanismo di uscita/aggiornamento</strong>. Si sceglie <code>while</code> quando non si sa in anticipo quante ripetizioni serviranno (es. attesa di un pulsante), e <code>for</code> quando il numero di iterazioni è noto fin dall'inizio.</p>
</details>
<br/>

**27. Come si genera accidentalmente un ciclo infinito in un `while` e cosa rappresenta invece `while (true)`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un ciclo infinito accidentale nasce quando la condizione non diventa mai falsa (ad esempio dimenticando <code>i++</code> nel corpo del ciclo). <code>while (true)</code> è un ciclo infinito intenzionale (come il funzionamento interno di <code>loop()</code>), da cui si può uscire solo con <code>break;</code> o reset.</p>
</details>
<br/>

**28. In che ordine preciso vengono eseguite le parti di `for (init; condizione; aggiornamento)` e che cos'è l'errore *off-by-one*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>init</code> viene eseguita <strong>una sola volta</strong> all'inizio; poi si ripetono in sequenza: controllo della <code>condizione</code> → esecuzione del <code>corpo</code> → <code>aggiornamento</code>. L'errore <em>off-by-one</em> consiste nello sbagliare di 1 il numero di giri (es. scrivere <code>i &lt;= 5</code> invece di <code>i &lt; 5</code> partendo da 0, ottenendo 6 giri anziché 5).</p>
</details>
<br/>

**29. Cos'è un array, da quale numero parte il suo primo indice e qual è l'ultimo indice valido di `int ledPins[5]`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un array è una sequenza ordinata di elementi dello <strong>stesso tipo</strong> accessibili tramite un indice intero tra parentesi quadre. Gli indici partono sempre da <strong><code>0</code></strong>, quindi per <code>int ledPins[5]</code> gli indici validi vanno da <code>0</code> a <strong><code>4</code></strong> (<code>dimensione - 1</code>).</p>
</details>
<br/>

**30. Cos'è l'errore *out of bounds* negli array e perché abbinare un array a un ciclo `for` è così vantaggioso?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'errore <em>out of bounds</em> si verifica quando si accede a un indice inesistente (es. <code>ledPins[5]</code> in un array di 5 elementi), leggendo o corrompendo memoria RAM estranea. Abbinare un array al ciclo <code>for (int i = 0; i &lt; N; i++)</code> permette di configurare e comandare decine di pin o sensori con pochissime righe di codice riutilizzabili.</p>
</details>
<br/>
