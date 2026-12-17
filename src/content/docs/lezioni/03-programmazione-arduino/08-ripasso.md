---
title: "3 Ripasso Generale (Moduli 3.1 - 3.7)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 3 (Programmazione C++ per Arduino)."
---

### Introduzione

Avete completato il **Modulo 3 — Programmazione C++ per Arduino**. Qui sotto trovate **28 domande teoriche a risposta aperta**, suddivise in 7 sezioni corrispondenti alle singole lezioni (`3.1` – `3.7`). Provate a rispondere sul quaderno o a voce alta prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Compilazione, Sintassi, `setup()` e `loop()` (Modulo 3.1)

**1. Che cosa fa il compilatore quando premi `✓ Verifica` o `→ Carica` in Arduino IDE 2, e in quale memoria di Arduino UNO viene salvato il programma?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il compilatore (<code>avr-g++</code>) controlla la sintassi e i tipi del codice C++ (<code>.ino</code>) e, se non ci sono errori, lo traduce in codice macchina binario (file <code>.hex</code>). Durante il caricamento il bootloader scrive questo file nella memoria <strong>Flash (<code>32 KB</code>, non volatile)</strong> di <code>ATmega328P</code>.</p>
</details>
<br />

**2. Qual è la differenza tra un errore di compilazione (sintassi) e un errore logico? Fai un esempio per ciascuno.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un <strong>errore di compilazione</strong> viola le regole del linguaggio C++ (es. punto e virgola <code>;</code> mancante o <code>digitalwrite</code> minuscolo): il compilatore blocca il caricamento con un messaggio rosso. Un <strong>errore logico</strong> compila senza errori, ma fa comportare male il circuito sul banco (es. dimenticare <code>pinMode(9, OUTPUT)</code> o collegare un LED sul pin 8 e comandare il pin 9).</p>
</details>
<br />

**3. Che cosa significa che il C++ è *Case Sensitive*, e i commenti (`//`) occupano memoria sulla scheda Arduino?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Case Sensitive</strong> significa che maiuscole e minuscole sono considerate caratteri diversi (<code>pinMode</code> è corretto, <code>pinmode</code> genera errore). I <strong>commenti</strong> vengono completamente eliminati dal compilatore: non occupano nemmeno un byte nella Flash e non rallentano l'esecuzione.</p>
</details>
<br />

**4. Che cosa succede sul circuito se dimentichi `pinMode(9, OUTPUT)` per un LED oppure imposti per errore un pulsante come `OUTPUT`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Senza <code>pinMode(9, OUTPUT)</code> il pin rimane in <code>INPUT</code> di default: chiamare <code>digitalWrite(9, HIGH)</code> attiva solo la resistenza interna di pull-up e il LED emette una luce debolissima. Configurare un pulsante come <code>OUTPUT</code> è invece pericoloso perché alla pressione può mettere in <strong>cortocircuito</strong> il pin del microcontrollore.</p>
</details>
<br />

#### Sezione 2: Variabili, Tipi di Dato e Memoria SRAM (Modulo 3.2)

**5. Perché su Arduino UNO è importante scegliere tipi di dato proporzionati (es. `byte` o `int` invece di usare sempre `long` o `float`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché Arduino UNO ha soltanto <strong><code>2 KB</code> (<code>2.048 Byte</code>) di SRAM</strong> per tutte le variabili in esecuzione e non ha un coprocessore matematico hardware: i calcoli in <code>float</code> occupano 4 Byte ciascuno e sono molto più lenti rispetto ai calcoli sugli interi.</p>
</details>
<br />

**6. Qual è la differenza tra dichiarare una costante con `const int PIN = 9;` e con `#define PIN 9`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>const int PIN = 9;</code> è una costante tipizzata del C++ controllata dal compilatore (richiede <code>=</code> e <code>;</code>) ed è lo stile consigliato. <code>#define PIN 9</code> è una direttiva del preprocessore che sostituisce letteralmente il testo prima della compilazione senza controllo del tipo e <strong>non vuole né <code>=</code> né <code>;</code></strong>.</p>
</details>
<br />

**7. Spiega la differenza tra *troncamento* e *overflow* su una variabile `int` di Arduino UNO.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>troncamento</strong> avviene quando salvi un decimale in un intero (es. <code>int x = 23.9;</code>): la parte decimale viene tagliata via senza arrotondare (<code>x = 23</code>). L'<strong>overflow</strong> avviene quando superi i limiti del tipo a 16 bit (<code>-32.768 .. +32.767</code>): aggiungendo <code>1</code> a <code>32767</code> il valore ribalta il segno e salta a <code>-32768</code>.</p>
</details>
<br />

**8. Qual è la differenza tra `int` e `unsigned int` (e perché `millis()` usa `unsigned long`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Entrambi occupano <code>2 Byte</code> (16 bit), ma <code>int</code> usa il bit più significativo per il segno (<code>-32.768 .. +32.767</code>), mentre <code>unsigned int</code> rappresenta solo valori positivi raddoppiando il massimo (<code>0 .. 65.535</code>). <code>millis()</code> usa <strong><code>unsigned long</code></strong> (4 Byte, fino a oltre 4,29 miliardi di ms) così il contatore non va in overflow per quasi <strong>49,7 giorni</strong> (un <code>int</code> si saturerebbe in 32,7 secondi!).</p>
</details>
<br />

#### Sezione 3: Decisioni, Logica Booleana e `switch / case` (Modulo 3.3)

**9. Qual è la differenza tra `=` e `==` in C++, e perché confonderli dentro un `if` è un errore molto insidioso?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>=</code> è l'operatore di <strong>assegnazione</strong> (scrive un valore nella variabile), mentre <code>==</code> è l'operatore di <strong>confronto</strong> (verifica se due valori sono uguali). Scrivere <code>if (x = 5)</code> compila spesso senza bloccare lo sketch, ma sovrascrive <code>x</code> con <code>5</code> rendendo la condizione sempre vera.</p>
</details>
<br />

**10. Come si comporta Arduino quando valuta una catena `if / else if / else` se due condizioni potrebbero risultare vere contemporaneamente?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Valuta le condizioni dall'alto verso il basso ed esegue <strong>esclusivamente il primo ramo</strong> la cui condizione è vera, saltando automaticamente tutti i rami <code>else if</code> e <code>else</code> successivi.</p>
</details>
<br />

**11. Spiega il funzionamento dei tre operatori logici `&&`, `||` e `!`, e indica a cosa serve l'istruzione `stato = !stato;`.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>&amp;&amp;</code> (AND) è vero solo se <strong>entrambe</strong> le condizioni sono vere; <code>||</code> (OR) è vero se <strong>almeno una</strong> è vera; <code>!</code> (NOT) inverte <code>true</code> in <code>false</code> e viceversa. L'istruzione <code>stato = !stato;</code> realizza il <strong>toggle</strong>, cioè inverte lo stato binario (acceso ↔ spento) a ogni esecuzione.</p>
</details>
<br />

**12. Quando conviene usare `switch / case` al posto di `if / else if`, e che cos'è il fenomeno del *fall-through*?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Conviene usare <code>switch / case</code> quando si confronta una singola variabile intera o carattere contro valori esatti e fissi (es. modalità <code>1, 2, 3</code> o comandi seriali <code>'A', 'B'</code>). Il <strong>fall-through</strong> si verifica quando si dimentica <code>break;</code> alla fine di un <code>case</code>: Arduino continua a eseguire anche tutti i blocchi <code>case</code> sottostanti fino al primo <code>break</code>.</p>
</details>
<br />

#### Sezione 4: Cicli e Ripetizioni (`for`, `while`, `do-while`) (Modulo 3.4)

**13. Quali sono le tre parti nell'intestazione del ciclo `for` e in quale ordine esatto vengono eseguite insieme al corpo del ciclo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le tre parti sono <strong>inizializzazione</strong> (es. <code>int i = 0</code>), <strong>condizione</strong> (es. <code>i &lt; 5</code>) e <strong>aggiornamento</strong> (es. <code>i++</code>). L'ordine è: 1) inizializzazione (una sola volta), 2) controllo condizione, 3) esecuzione del corpo, 4) aggiornamento, poi si torna al punto 2 finché la condizione diventa falsa.</p>
</details>
<br />

**14. Qual è la differenza pratica tra scegliere un ciclo `for` e scegliere un ciclo `while` su Arduino?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il ciclo <strong><code>for</code></strong> si sceglie quando il numero di ripetizioni è noto in anticipo (es. scorrere 8 LED o un array, fare un fading da 0 a 255). Il ciclo <strong><code>while</code></strong> si sceglie quando la ripetizione dipende da una condizione esterna di durata ignota (es. finché un pulsante resta premuto o un sensore resta sotto soglia).</p>
</details>
<br />

**15. Qual è la differenza tra `while` e `do-while`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <code>while</code> controlla la condizione <strong>prima</strong> di entrare nel corpo (può quindi eseguire <code>0</code> giri se è già falsa). Il <code>do-while</code> controlla la condizione <strong>alla fine</strong>, garantendo sempre almeno <strong><code>1</code> esecuzione</strong> del corpo.</p>
</details>
<br />

**16. Che cos'è un ciclo infinito in un `while` o in un `for`, e quale errore banale lo provoca più spesso?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È un ciclo la cui condizione resta sempre vera, bloccando lo sketch in quel punto. Gli errori più comuni sono dimenticare di aggiornare il contatore (<code>i++</code>) dentro un <code>while</code>, oppure sbagliare direzione/condizione in un <code>for</code> (es. partire da 10 con <code>i &gt;= 1</code> e scrivere <code>i++</code> invece di <code>i--</code>).</p>
</details>
<br />

#### Sezione 5: Funzioni, Parametri e Scope delle Variabili (Modulo 3.5)

**17. Quali vantaggi porta suddividere uno sketch Arduino in funzioni personalizzate invece di scrivere tutto dentro `loop()`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Rende lo sketch molto più <strong>leggibile</strong> (ogni blocco ha un nome parlante), permette il <strong>riutilizzo del codice</strong> senza copia-incolla e semplifica la <strong>manutenzione</strong> perché eventuali correzioni si fanno in un solo punto.</p>
</details>
<br />

**18. Qual è la differenza tra una funzione `void` e una funzione con tipo di ritorno (es. `float` o `int`)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Una funzione <code>void</code> esegue azioni (come accendere LED o stampare) senza restituire alcun valore al chiamante. Una funzione con tipo di ritorno (es. <code>float convertiInVolt(int adc)</code>) calcola un risultato e lo consegna al chiamante tramite l'istruzione <strong><code>return</code></strong>.</p>
</details>
<br />

**19. Che cosa sono i parametri di una funzione e cosa significa che in C++ vengono passati "per valore"?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I parametri sono variabili locali elencate tra parentesi tonde che ricevono i dati in ingresso al momento della chiamata (es. <code>impostaColore(255, 0, 128)</code>). "Per valore" significa che la funzione riceve una <strong>copia</strong> del dato originale: modificare il parametro dentro la funzione non modifica la variabile esterna.</p>
</details>
<br />

**20. Spiega la differenza tra una variabile globale e una variabile locale (scope e durata in SRAM).**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Una <strong>variabile globale</strong> è dichiarata fuori da tutte le funzioni: è visibile ovunque e resta in SRAM per tutta la durata del programma conservando il proprio valore tra un giro e l'altro di <code>loop()</code>. Una <strong>variabile locale</strong> è dichiarata dentro un blocco <code>&#123; ... &#125;</code>: è visibile solo lì dentro e viene distrutta automaticamente appena il blocco termina, liberando memoria SRAM.</p>
</details>
<br />

#### Sezione 6: Array, Sequenze di LED e Melodie con `tone()` (Modulo 3.6)

**21. Che cos'è un array in C++, e quali sono gli indici validi di un array dichiarato come `int ledPins[8]`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un array è una collezione ordinata di elementi <strong>tutti dello stesso tipo</strong> salvati in celle contigue di memoria SRAM. Poiché gli indici partono sempre da <code>0</code>, per <code>ledPins[8]</code> gli indici validi vanno da <strong><code>0</code> a <code>7</code></strong> (<code>N - 1</code>).</p>
</details>
<br />

**22. Perché l'accesso *Out of Bounds* (es. leggere `ledPins[8]` su un array di 8 elementi) è così pericoloso su Arduino?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché il C++ su Arduino non effettua controlli automatici sui limiti dell'array: leggere o scrivere oltre l'ultimo indice accede a celle di memoria SRAM appartenenti ad altre variabili dello sketch, generando valori casuali, bug inspiegabili o blocchi del microcontrollore.</p>
</details>
<br />

**23. Che cosa sono due *array paralleli* e come vengono usati insieme al ciclo `for` per suonare una melodia?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Sono due array della stessa lunghezza in cui elementi allo stesso indice <code>i</code> descrivono proprietà diverse dello stesso elemento: ad esempio <code>note[i]</code> contiene la frequenza in Hz della nota numero <code>i</code> e <code>durate[i]</code> la sua durata in millisecondi. Un singolo ciclo <code>for (int i = 0; i &lt; NUM_NOTE; i++)</code> suona l'intera melodia con <code>tone(PIN_BUZZ, note[i], durate[i])</code>.</p>
</details>
<br />

**24. Quale funzione comanda un buzzer passivo, cosa determina l'altezza (grave/acuta) della nota e quale conflitto hardware va ricordato su Arduino UNO?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il buzzer passivo si pilota con <code>tone(pin, frequenzaHz)</code> e si ferma con <code>noTone(pin)</code>. L'altezza della nota dipende dalla <strong>frequenza</strong> dell'onda quadra in Hertz (più Hz = nota più acuta). Su Arduino UNO <code>tone()</code> utilizza il Timer2 interno e disabilita il PWM (<code>analogWrite</code>) sui pin <strong><code>~3</code> e <code>~11</code></strong>.</p>
</details>
<br />

#### Sezione 7: Tempo Non Bloccante con `millis()` e Antirimbalzo (Modulo 3.7)

**25. Perché `delay()` impedisce di gestire correttamente più compiti contemporanei (es. due LED con tempi diversi e un pulsante)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché <code>delay()</code> è una funzione <strong>bloccante</strong>: ferma completamente l'esecuzione del codice per tutta la durata della pausa, rendendo Arduino "sordo" a qualsiasi pulsante o sensore e impedendo ad altri LED di cambiare stato al proprio ritmo.</p>
</details>
<br />

**26. Scrivi lo schema base di controllo del tempo con `millis()` e spiega cosa fa ciascuna delle tre righe.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Lo schema è: <code>if (millis() - tempoPrecedente &gt;= intervallo) &#123; tempoPrecedente = millis(); /* azione */ &#125;</code>. La sottrazione misura il tempo trascorso dall'ultima esecuzione; se ha raggiunto o superato <code>intervallo</code>, si aggiorna subito la variabile globale <code>unsigned long tempoPrecedente</code> al valore attuale di <code>millis()</code> e si esegue l'azione desiderata.</p>
</details>
<br />

**27. Perché la variabile `tempoPrecedente` usata con `millis()` deve essere dichiarata globale (o `static`) e di tipo `unsigned long`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Deve essere <strong>globale</strong> perché deve ricordare l'istante dell'ultimo evento tra un giro e l'altro di <code>loop()</code> (se fosse una normale variabile locale verrebbe ricreata e azzerata a ogni giro). Deve essere <strong><code>unsigned long</code></strong> perché <code>millis()</code> restituisce un intero senza segno a 32 bit che supera in pochi secondi il limite di un <code>int</code>.</p>
</details>
<br />

**28. Che cos'è il rimbalzo meccanico (*bouncing*) di un pulsante e come lo risolve il *debounce* software con `millis()`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Quando si preme un pulsante reale, le lamelle metalliche vibrano per <code>5–20 ms</code> generando più transizioni rapide <code>HIGH/LOW</code> che Arduino può contare come pressioni multiple. Il <strong>debounce software</strong> memorizza l'istante dell'ultima pressione valida (<code>ultimaPressione = millis()</code>) e ignora ulteriori fronti di salita/discesa per una breve finestra di sicurezza (circa <code>50 ms</code>).</p>
</details>
<br />
