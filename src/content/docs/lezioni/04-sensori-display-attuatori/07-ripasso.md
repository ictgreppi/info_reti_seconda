---
title: "4 Ripasso Generale (Moduli 4.1 - 4.6)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 4 (Sensori, Display, Attuatori e Progetto Finale Serratura Smart)."
---

### Introduzione

Avete completato il **Modulo 4 — Sensori, Display e Attuatori**. Qui sotto trovate **28 domande teoriche a risposta aperta**, suddivise in 6 sezioni corrispondenti alle singole lezioni (`4.1` – `4.6`). Provate a rispondere sul quaderno o a voce alta prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Sensori di Distanza e Movimento — `HC-SR04` e `PIR` (Modulo 4.1)

**1. Come funziona fisicamente il sensore a ultrasuoni `HC-SR04` e a cosa servono i suoi pin `TRIG` ed `ECHO`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Arduino invia un impulso di avvio di <code>10 µs</code> sul pin <code>TRIG</code>; il sensore emette onde ultrasonore a <code>40 kHz</code> che rimbalzano sull'ostacolo e tornano al ricevitore. Il pin <code>ECHO</code> resta <code>HIGH</code> per tutta la durata del tempo di volo (andata + ritorno), misurata da Arduino con <code>pulseIn()</code>.</p>
</details>
<br />

**2. Scrivi la formula per calcolare la distanza in centimetri con l'`HC-SR04` e spiega perché bisogna dividere per `2`.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La formula è <code>distanza = (durata × 0,0343) / 2</code>, dove <code>0,0343 cm/µs</code> è la velocità del suono nell'aria. Si divide per <code>2</code> perché l'impulso ultrasonoro percorre la distanza due volte: andata dal sensore all'ostacolo e ritorno dall'ostacolo al sensore.</p>
</details>
<br />

**3. Perché è buona norma passare un parametro `timeout` (es. `30000 µs`) alla funzione `pulseIn(PIN_ECHO, HIGH, 30000)`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Senza timeout, se non c'è alcun ostacolo entro la portata utile (<code>2–400 cm</code>), <code>pulseIn()</code> resta bloccato in attesa per un secondo intero rallentando tutto lo sketch. Con un timeout di <code>30000 µs</code> (circa <code>30 ms</code>) la lettura si sblocca subito restituendo <code>0</code>.</p>
</details>
<br />

**4. Qual è la differenza operativa tra un sensore a ultrasuoni `HC-SR04` e un sensore di movimento `PIR`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'<code>HC-SR04</code> è un sensore attivo che misura la <strong>distanza in centimetri</strong> di qualsiasi ostacolo usando 2 pin (<code>TRIG</code> + <code>ECHO</code>). Il <code>PIR</code> è un sensore passivo che rileva solo il <strong>movimento di corpi caldi</strong> (infrarossi termici) e fornisce un semplice segnale digitale <code>HIGH/LOW</code> su 1 solo pin (<code>OUT</code>).</p>
</details>
<br />

**5. Che cosa succede se per errore usi `delay(10)` al posto di `delayMicroseconds(10)` per generare l'impulso su `TRIG`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'impulso dura <code>10 millisecondi</code> invece di <code>10 microsecondi</code> (mille volte più lungo del previsto), violando il timing richiesto dal sensore e falsando o bloccando la misura.</p>
</details>
<br />

#### Sezione 2: Sensori Ambientali e Librerie Esterne — `TMP36` e `DHT11` (Modulo 4.2)

**6. Che cos'è una libreria Arduino, come si include nello sketch e come si installa una libreria esterna in Arduino IDE 2?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Una libreria è una raccolta di funzioni e oggetti C++ già pronti per controllare periferiche complesse. Si include in cima allo sketch con <code>#include &lt;NomeLibreria.h&gt;</code>; le librerie esterne non preinstallate (come <code>DHT</code> o <code>Keypad</code>) si scaricano dal <strong>Gestore Librerie</strong> nella barra laterale sinistra di Arduino IDE 2.</p>
</details>
<br />

**7. Scrivi la formula di conversione dalla tensione `V_out` ai gradi Celsius per il sensore `TMP36` e spiega a cosa serve l'offset di `0,5 V`.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La formula è <code>T (°C) = (V_out − 0,5) × 100</code> (poiché la sensibilità è <code>10 mV/°C</code>). L'offset di <code>0,5 V</code> a <code>0 °C</code> permette al sensore di rappresentare anche temperature negative (fino a <code>-40 °C</code> a <code>0,1 V</code>) restando sempre su tensioni positive leggibili da Arduino.</p>
</details>
<br />

**8. Quali sono le principali differenze tra il sensore `TMP36` (usato su Tinkercad) e il modulo `DHT11` (usato sul banco reale)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <code>TMP36</code> è un sensore <strong>analogico</strong> su pin <code>A0</code> che misura solo la temperatura senza librerie esterne. Il <code>DHT11</code> è un sensore <strong>digitale</strong> su un pin digitale (es. <code>D7</code>) che misura sia temperatura (<code>0–50 °C</code>) sia umidità relativa (<code>20–90%</code>) tramite la libreria <code>DHT.h</code>.</p>
</details>
<br />

**9. Quali due precauzioni obbligatorie vanno rispettate nel codice quando si usa il `DHT11`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) Attendere almeno <strong><code>2000 ms</code> (2 secondi)</strong> tra una lettura e la successiva (il sensore è lento); 2) controllare sempre la validità dei dati con <strong><code>if (isnan(h) || isnan(t))</code></strong> prima di stamparli o usarli, per intercettare cavi scollegati o letture fallite.</p>
</details>
<br />

#### Sezione 3: Display — `7 Segmenti` e `LCD 16×2` (Modulo 4.3)

**10. Come è fatto internamente un display a 7 segmenti (1 cifra) e che differenza c'è tra Catodo Comune e Anodo Comune?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Contiene 7 LED rettangolari (<code>a–g</code>) più il punto decimale <code>DP</code>. Nel <strong>Catodo Comune</strong> il pin <code>COM</code> va a <code>GND</code> e i segmenti si accendono con <code>HIGH</code>; nell'<strong>Anodo Comune</strong> il pin <code>COM</code> va a <code>+5 V</code> e i segmenti si accendono con <code>LOW</code>. Ogni segmento richiede sempre il proprio resistore da <code>220 Ω</code>.</p>
</details>
<br />

**11. Quanti pin digitali di Arduino richiede un display `LCD 16×2` in modalità parallela standard a 4 bit con `LiquidCrystal.h`, e quali sono?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Richiede esattamente <strong><code>6</code> pin digitali</strong>: due di controllo (<code>RS</code> ed <code>E</code>) e quattro di dati (<code>D4, D5, D6, D7</code>), dichiarati nell'ordine <code>LiquidCrystal lcd(RS, E, D4, D5, D6, D7);</code>. I pin <code>D0–D3</code> restano scollegati, mentre <code>RW</code> va collegato fisso a <code>GND</code>.</p>
</details>
<br />

**12. A cosa servono il potenziometro da `10 kΩ` sul pin `V0` e il resistore da `220 Ω` sul pin `A` di un display `LCD 16×2`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il potenziometro da <code>10 kΩ</code> su <code>V0</code> regola il <strong>contrasto</strong> dei cristalli liquidi (senza regolarlo correttamente lo schermo appare vuoto o pieno di rettangoli neri). Il resistore da <code>220 Ω</code> su <code>A</code> limita la corrente del LED interno di <strong>retroilluminazione</strong> per non bruciarlo.</p>
</details>
<br />

**13. Come funzionano le coordinate di `lcd.setCursor(col, riga)` e come si risolve il problema dei "caratteri fantasma" senza far sfarfallare lo schermo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Le coordinate partono da zero: <code>col</code> va da <code>0</code> a <code>15</code> e <code>riga</code> è <code>0</code> (prima riga) oppure <code>1</code> (seconda riga). Per eliminare cifre residue (es. passando da <code>100</code> a <code>9</code>) si stampano alcuni <strong>spazi finali</strong> dopo il valore (<code>lcd.print("  ");</code>) evitando di chiamare <code>lcd.clear()</code> a ogni ciclo di <code>loop()</code>.</p>
</details>
<br />

**14. Perché è bene evitare caratteri accentati o il simbolo `°` dentro `lcd.print("...")` su un `LCD 16×2` standard?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché la tabella caratteri standard dei display LCD HD44780 supporta nativamente l'ASCII base: simboli UTF-8 come <code>°</code> o vocali accentate producono caratteri estranei o giapponesi sullo schermo (si preferisce scrivere es. <code>"23.4 C"</code>).</p>
</details>
<br />

#### Sezione 4: Interfacce Utente — `Keypad 4×4` e `Joystick` (Modulo 4.4)

**15. Perché un tastierino `Keypad 4×4` riesce a leggere 16 tasti utilizzando soltanto 8 pin digitali invece di 16?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché i 16 pulsanti sono collegati a <strong>matrice</strong> all'incrocio di 4 piste orizzontali (righe) e 4 piste verticali (colonne). Arduino esegue una scansione rapida attivando una riga alla volta e verificando su quale colonna ritorna il segnale: la coppia <code>(riga, colonna)</code> identifica univocamente il tasto premuto.</p>
</details>
<br />

**16. Che cosa restituisce `tastierino.getKey()` quando nessun tasto è premuto, e perché si usa `'*'` e `'#'` con gli apici singoli?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Quando nessun tasto è premuto restituisce la costante <strong><code>NO_KEY</code></strong> (valore <code>0</code>), quindi va sempre protetto con <code>if (tasto != NO_KEY)</code>. Si usano gli apici singoli (<code>'*'</code>, <code>'#'</code>) perché <code>tasto</code> è una variabile di tipo <code>char</code> (singolo carattere), non una stringa.</p>
</details>
<br />

**17. Quali componenti fisici contiene al proprio interno un modulo Joystick analogico e come si legge su Arduino UNO?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Contiene <strong>due potenziometri</strong> per gli assi <code>VRx</code> e <code>VRy</code> (letti con <code>analogRead()</code> su due pin analogici, con riposo intorno a <code>512</code>) e un <strong>pulsante integrato <code>SW</code></strong> collegato a un pin digitale configurato con <code>INPUT_PULLUP</code> (premuto = <code>LOW</code>).</p>
</details>
<br />

**18. Che cos'è la "zona morta" (*deadzone*) di un joystick analogico e perché conviene gestirla nello sketch?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È una piccola fascia di tolleranza intorno al centro (es. <code>480–540</code>) considerata come posizione ferma: poiché le molle meccaniche del joystick non tornano mai esattamente al valore <code>512</code>, ignorare questa fascia evita movimenti o tremolii involontari degli attuatori.</p>
</details>
<br />

#### Sezione 5: Attuatori di Movimento — Il `Servo Motore` (Modulo 4.5)

**19. Perché un servo motore standard (`0°–180°`) riesce a posizionarsi esattamente a un angolo preciso a differenza di un normale motorino DC?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché lavora ad <strong>anello chiuso</strong>: oltre al motorino e agli ingranaggi riduttori, contiene un <strong>potenziometro interno</strong> collegato all'albero d'uscita e una schedina di controllo che confronta continuamente l'angolo reale con l'angolo comandato, fermandosi appena li fa coincidere.</p>
</details>
<br />

**20. Indica il significato e il collegamento corretto dei tre fili standard (Marrone, Rosso, Arancione) di un micro servo `SG90`.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Marrone</strong> → massa comune <code>GND</code> (<code>0 V</code>); <strong>Rosso (al centro)</strong> → alimentazione <code>+5 V</code> (mai a un pin digitale I/O!); <strong>Arancione</strong> → pin digitale di segnale su Arduino (es. <code>D9</code>).</p>
</details>
<br />

**21. Come funziona il segnale di comando del servo e quali sono le tre istruzioni minime della libreria `Servo.h`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Arduino invia ogni <code>20 ms</code> (<code>50 Hz</code>) un impulso di durata variabile tra circa <code>1000 µs</code> (<code>0°</code>) e <code>2000 µs</code> (<code>180°</code>). Con la libreria integrata si scrive: <code>#include &lt;Servo.h&gt;</code> + <code>Servo s;</code>, poi <code>s.attach(9);</code> in <code>setup()</code> e infine <code>s.write(angolo);</code>.</p>
</details>
<br />

**22. Quali regole di sicurezza elettrica e meccanica vanno rispettate con il servo, e quale conflitto hardware introduce `Servo.h` su Arduino UNO?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Non forzare mai il braccio a mano da alimentato ed evitare finecorsa meccanici prolungati; se il servo è sotto sforzo, alimentarlo dal modulo <code>5 V</code> esterno della breadboard unendo sempre il <strong><code>GND</code> comune</strong>. Inoltre <code>Servo.h</code> usa il <strong>Timer1</strong> e disabilita il PWM (<code>analogWrite()</code>) sui pin <strong><code>~9</code> e <code>~10</code></strong>.</p>
</details>
<br />

#### Sezione 6: Progetto Integrato — Architettura della Serratura Smart (Modulo 4.6)

**23. Come è possibile collegare contemporaneamente `LCD 16×2` (6 pin), `Keypad 4×4` (8 pin), `HC-SR04` (2 pin), `Servo` (1 pin) e `LED` (1 pin) su Arduino UNO senza adattatori esterni e lasciando liberi `D0/D1`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Sfruttando il fatto che i 6 pin analogici <strong><code>A0–A5</code></strong> funzionano anche come normali pin digitali I/O: insieme ai 12 pin digitali <code>D2–D13</code> si ottengono esattamente <code>12 + 6 = 18</code> pin utili, coprendo tutti i 18 pin del progetto senza occupare <code>D0 (RX)</code> e <code>D1 (TX)</code>.</p>
</details>
<br />

**24. Nella Serratura Smart il pin `D10` viene usato per `ECHO` dell'`HC-SR04` mentre `Servo.h` pilota `D9`. C'è conflitto?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>No, nessun conflitto.</strong> <code>Servo.h</code> disattiva solo il PWM (<code>analogWrite()</code>) sui pin <code>~9</code> e <code>~10</code>, ma lascia completamente funzionanti <code>digitalRead()</code>, <code>digitalWrite()</code> e <code>pulseIn()</code>.</p>
</details>
<br />

**25. Descrivi gli stati principali della Serratura Smart Automatica e gli eventi che fanno passare da uno stato all'altro.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>1) <strong><code>STATO_BLOCCATA</code></strong> (Servo <code>0°</code>, LED spento): attende il PIN dal Keypad; se corretto passa a <code>STATO_APERTA</code> (se errato mostra avviso per 2 s). 2) <strong><code>STATO_APERTA</code></strong> (Servo <code>90°</code>, LED acceso): se <code>HC-SR04</code> rileva <code>d &lt; 25 cm</code> passa a <code>STATO_PASSAGGIO</code>; se passano <code>10 s</code> (timeout <code>millis()</code>) richiude. 3) <strong><code>STATO_PASSAGGIO</code></strong>: appena il varco torna libero (<code>d &gt; 35 cm</code>), richiude il Servo a <code>0°</code> e torna in <code>STATO_BLOCCATA</code>.</p>
</details>
<br />

**26. Che cos'è l'isteresi nel controllo del passaggio con l'`HC-SR04` (`< 25 cm` e `> 35 cm`) e quale problema previene?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È la fascia di separazione tra la soglia di ingresso (<code>&lt; 25 cm</code>) e quella di uscita (<code>&gt; 35 cm</code>). Impedisce che piccole oscillazioni della lettura a ultrasuoni attorno a una singola soglia facciano scattare la chiusura prematura mentre la persona sta ancora attraversando la porta.</p>
</details>
<br />

**27. Perché nello stato `STATO_APERTA` della Serratura Smart usiamo `millis()` per il timeout di 10 secondi invece di scrivere `delay(10000)`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché con <code>delay(10000)</code> Arduino resterebbe congelato per 10 secondi senza poter leggere l'<code>HC-SR04</code> durante il passaggio della persona! Con <code>millis()</code> può invece misurare la distanza ogni <code>150 ms</code> e, contemporaneamente, verificare se sono scaduti i 10 secondi di sicurezza.</p>
</details>
<br />

**28. Che cosa si intende per "integrazione incrementale" durante il montaggio di un progetto complesso in laboratorio?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Consiste nel cablare e collaudare <strong>un sottosistema alla volta</strong> (prima LCD, poi Servo, poi Keypad, infine HC-SR04 e LED) verificando il funzionamento di ciascun passo prima di aggiungere il successivo: in caso di errore si individua immediatamente il componente o il filo coinvolto.</p>
</details>
<br />
