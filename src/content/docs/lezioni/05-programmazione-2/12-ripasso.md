---
title: "4 Ripasso Generale (Moduli 4.1 - 4.11)"
description: "Test di autovalutazione teorico con 30 domande aperte e risposte a scomparsa sui concetti chiave del Modulo 4 (Programmazione 2)."
---

### Introduzione

Avete completato l'Unità 4 (**Programmazione 2**). Qui sotto trovate **30 domande teoriche a risposta aperta** suddivise per sezione: provate a formulare la risposta a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Tipi `unsigned` e Multitasking con `millis()` (Moduli 4.1 – 4.2)

**1. Perché i tipi numerici su Arduino hanno un limite preciso di valori rappresentabili?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché ogni variabile occupa in memoria un numero fisso di byte (e quindi di bit). Con <code>n</code> bit si possono formare esattamente <code>2ⁿ</code> combinazioni distinte: ad esempio, un <code>int</code> su Arduino Uno occupa 2 byte (16 bit), cioè 65.536 valori possibili.</p>
</details>
<br/>

**2. Cosa cambia tra `int` e `unsigned int` in termini di memoria occupata e intervallo di valori?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La memoria occupata è identica (2 byte = 16 bit, sempre 65.536 valori), ma <code>int</code> usa il bit più significativo per il segno (da <code>-32.768</code> a <code>+32.767</code>), mentre <code>unsigned int</code> rinuncia ai numeri negativi per rappresentare solo valori da <code>0</code> a <code>65.535</code>.</p>
</details>
<br/>

**3. Che cos'è il fenomeno dell'overflow (wrap-around) e cosa succede se assegni `-1` a una variabile `unsigned int`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'overflow (o underflow) accade quando un calcolo supera i limiti del tipo di dato e "riparte dall'estremo opposto" come un contachilometri. Assegnando <code>-1</code> a un <code>unsigned int</code>, il compilatore non dà errore ma i bit vengono interpretati come il valore massimo positivo, cioè <strong><code>65.535</code></strong>.</p>
</details>
<br/>

**4. Qual è il principale limite di `delay()` nei progetti con più componenti?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>delay()</code> è un'istruzione <strong>bloccante</strong>: ferma completamente l'esecuzione della CPU per tutta la durata dell'attesa, impedendo ad Arduino di leggere pulsanti, aggiornare altri LED o interrogare sensori.</p>
</details>
<br/>

**5. Perché con `millis()` è obbligatorio usare variabili di tipo `unsigned long`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché <code>millis()</code> restituisce i millisecondi dall'accensione in formato <code>unsigned long</code> (4 byte, fino a 4.294.967.295 ms, circa 49 giorni). Con un <code>int</code> il contatore andrebbe in overflow dopo appena ~32 secondi.</p>
</details>
<br/>

**6. Scrivi e spiega il pattern fondamentale per temporizzare un evento ogni 1000 ms usando `millis()`.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Si dichiara una variabile globale <code>unsigned long lastEvent = 0;</code> e nel <code>loop()</code> si verifica <code>if (millis() - lastEvent &gt;= 1000)</code>; quando la condizione è vera, si aggiorna subito <code>lastEvent = millis();</code> e si esegue l'azione desiderata.</p>
</details>
<br/>

**7. Spiega cosa fa in sequenza l'istruzione `digitalWrite(LED1, !digitalRead(LED1));`.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Esegue un <em>toggle</em> compatto: prima legge lo stato corrente del pin (<code>HIGH</code> o <code>LOW</code>), poi lo inverte con l'operatore logico <code>!</code> e infine riscrive lo stato opposto sullo stesso pin senza bisogno di variabili booleane d'appoggio.</p>
</details>
<br/>

---

#### Sezione 2: Buzzer Passivo e Sensori Ambientali (Moduli 4.3 – 4.5)

**8. Qual è la differenza tra un buzzer attivo e un buzzer passivo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il buzzer <strong>attivo</strong> contiene un oscillatore interno e suona a una sola frequenza fissa appena viene alimentato; il buzzer <strong>passivo</strong> non ha oscillatore interno e produce note diverse solo se pilotato con un'onda quadra a frequenza variabile tramite <code>tone()</code>.</p>
</details>
<br/>

**9. Come funzionano `tone(pin, frequenza)` e `noTone(pin)`, e cosa succede se ometti il parametro durata?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>tone()</code> genera in modo non bloccante un'onda quadra alla frequenza indicata in Hz (più è alta, più il suono è acuto). Se si omette la durata, il suono continua all'infinito finché il programma non chiama esplicitamente <code>noTone(pin)</code>.</p>
</details>
<br/>

**10. Quali grandezze misura il sensore DHT11 e a cosa servono i suoi 4 piedini?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Misura <strong>temperatura (°C)</strong> e <strong>umidità relativa (%)</strong> con segnale digitale. I 4 piedini sono: <code>VCC</code> (5V), <code>SDA</code> (dati su un pin digitale di Arduino), <code>NC</code> (non collegato) e <code>GND</code> (massa).</p>
</details>
<br/>

**11. Che cos'è una libreria in Arduino e quali passaggi servono per usare il DHT11 nel codice?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Una libreria è una raccolta di codice già scritto e testato che aggiunge funzionalità ad Arduino. Per il DHT11 occorre installare la libreria Adafruit DHT, includerla con <code>#include "DHT.h"</code>, creare l'oggetto <code>DHT dht(DHTPIN, DHTTYPE);</code> e chiamare <code>dht.begin();</code> nel <code>setup()</code>.</p>
</details>
<br/>

**12. Perché con il DHT11 bisogna rispettare un intervallo minimo di 2 secondi e controllare sempre `isnan()`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il DHT11 necessita di tempo per preparare una nuova misura: interrogarlo più spesso di 2000 ms produce errori. Se la lettura fallisce (o un cavo è scollegato), le funzioni restituiscono <code>NaN</code> (<em>Not a Number</em>), che va intercettato con <code>if (isnan(h) || isnan(t))</code> prima di usare i dati.</p>
</details>
<br/>

**13. Qual è la differenza operativa tra il sensore TMP36 e il sensore DHT11?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>TMP36</strong> è un sensore puramente <strong>analogico</strong> a 3 pin che misura solo la temperatura, non richiede librerie e si legge con <code>analogRead()</code>; il <strong>DHT11</strong> è un sensore <strong>digitale</strong> che misura sia temperatura sia umidità tramite libreria dedicata.</p>
</details>
<br/>

**14. Spiega tutti i passaggi della formula `float t = (valoreGrezzo * 5.0 / 1024.0 - 0.5) * 100.0;` per il TMP36.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Prima <code>valoreGrezzo * 5.0 / 1024.0</code> converte il numero ADC (0–1023) in tensione (0–5V); poi si sottrae l'offset di <code>0.5 V</code> (tensione del sensore a 0 °C) e si moltiplica per <code>100.0</code> perché la sensibilità è 10 mV/°C.</p>
</details>
<br/>

**15. Perché nella formula del TMP36 è un errore grave scrivere `5 / 1024` invece di `5.0 / 1024.0`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché in C++ la divisione tra due numeri interi tronca la parte decimale: <code>5 / 1024</code> produce <strong><code>0</code></strong>, falsando completamente il calcolo della temperatura.</p>
</details>
<br/>

---

#### Sezione 3: Display LCD 16×2 e Display a 7 Segmenti (Moduli 4.6 – 4.7)

**16. A cosa servono il potenziometro collegato al pin `VO` e il collegamento a `GND` del pin `RW` su un display LCD 16×2?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il potenziometro da 10 kΩ su <code>VO</code> regola il <strong>contrasto</strong> dei caratteri sullo schermo; collegare <code>RW</code> a <code>GND</code> imposta il display in modalità di <strong>sola scrittura</strong> evitando comportamenti imprevedibili.</p>
</details>
<br/>

**17. Qual è l'ordine dei parametri di `lcd.setCursor()` e quali sono gli intervalli validi su un LCD 16×2?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La sintassi è <code>lcd.setCursor(colonna, riga)</code>: viene <strong>prima la colonna</strong> (da <code>0</code> a <code>15</code>) e <strong>poi la riga</strong> (<code>0</code> per la prima riga, <code>1</code> per la seconda).</p>
</details>
<br/>

**18. Perché scrivere `"9"` sopra `"100"` su un LCD senza pulire produce `"900"`, e come si evita questo bug?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché <code>lcd.print(9)</code> sovrascrive solo la prima cella lasciando intatti i due zeri nelle colonne successive. Si risolve chiamando <code>lcd.clear()</code> prima di riscrivere (solo quando il valore cambia) oppure stampando degli spazi vuoti in coda (es. <code>lcd.print("  ");</code>).</p>
</details>
<br/>

**19. Com'è costruito internamente un display a 7 segmenti e qual è la nomenclatura standard dei suoi LED?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Contiene <strong>8 LED</strong>: 7 segmenti disposti a formare un "8" denominati <strong>A, B, C, D, E, F</strong> in senso orario dall'alto, più <strong>G</strong> al centro, e l'ottavo LED <strong>DP</strong> per il punto decimale.</p>
</details>
<br/>

**20. Qual è la differenza tra Catodo Comune e Anodo Comune su un display a 7 segmenti?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Nel <strong>Catodo Comune</strong> il pin <code>COM</code> va a <code>GND</code> e i segmenti si accendono con <code>HIGH</code>; nell'<strong>Anodo Comune</strong> il pin <code>COM</code> va a <code>5V</code> e la logica è invertita (i segmenti si accendono con <code>LOW</code> e si spengono con <code>HIGH</code>).</p>
</details>
<br/>

**21. Perché conviene chiamare una funzione `spegniTutto()` all'inizio di ogni funzione cifra (`scriviUno()`, `scriviDue()`, ecc.)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Per azzerare tutti i segmenti accesi dalla cifra precedente ed evitare che rimangano accesi insieme a quelli della nuova cifra (per esempio passando da <code>8</code> a <code>1</code>).</p>
</details>
<br/>

---

#### Sezione 4: Matrici 2D, Matrix Keypad, `random()` e HC-SR04 (Moduli 4.8 – 4.11)

**22. Cos'è una matrice in C++ e come si accede all'elemento della terza riga e seconda colonna?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Una matrice è un <strong>array bidimensionale</strong> (array di array) organizzato in righe e colonne di dati omogenei. Poiché gli indici partono da <code>0</code>, la terza riga ha indice <code>2</code> e la seconda colonna ha indice <code>1</code>: si scrive <code>nomeMatrice[2][1]</code>.</p>
</details>
<br/>

**23. Come funzionano due cicli `for` annidati usati per scorrere una matrice `int m[3][4]`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il ciclo esterno fa variare l'indice di riga <code>r</code> da <code>0</code> a <code>2</code>; per ogni riga, il ciclo interno fa scorrere l'indice di colonna <code>c</code> da <code>0</code> a <code>3</code>, visitando in totale <code>3 × 4 = 12</code> celle riga per riga da sinistra a destra.</p>
</details>
<br/>

**24. Che cos'è un errore *Out of Bounds* nelle matrici e perché è pericoloso su Arduino?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È il tentativo di leggere o scrivere a un indice maggiore o uguale alla dimensione dichiarata (es. <code>m[3][0]</code> in una matrice con 3 righe). Su Arduino non genera un messaggio di errore a schermo ma accede a zone di memoria adiacenti, corrompendo altre variabili o bloccando il programma.</p>
</details>
<br/>

**25. Perché un Matrix Keypad `4×4` richiede solo 8 pin invece di 16, e come individua il tasto premuto?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I 16 pulsanti sono collegati a griglia su 4 fili di riga e 4 fili di colonna (<code>4 + 4 = 8</code> pin). Arduino scansiona rapidamente una riga alla volta e verifica su quale colonna ritorna il segnale attraverso il "ponte" chiuso dal dito, incrociando riga e colonna come nella Battaglia Navale.</p>
</details>
<br/>

**26. Perché con la libreria `<Keypad.h>` si usa `const byte` per pin e dimensioni, e qual è il tipo restituito da `getKey()`?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il costruttore <code>Keypad(...)</code> richiede esplicitamente costanti e array di tipo <code>byte</code> (non <code>int</code>), e <code>const</code> permette di dichiarare costanti tipizzate. Il metodo <code>getKey()</code> restituisce un <code>char</code> (es. <code>'5'</code> o <code>'*'</code>), oppure <code>NO_KEY</code> (falso) se nessun tasto è stato premuto.</p>
</details>
<br/>

**27. Quali numeri può generare `random(1, 7)` e perché il secondo parametro è `7` e non `6` per un dado?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Genera un numero intero tra <code>1</code> e <code>6</code> inclusi. In Arduino il limite superiore di <code>random(min, max)</code> è sempre <strong>escluso</strong> (<code>[min, max - 1]</code>), quindi per includere il <code>6</code> bisogna passare <code>7</code>.</p>
</details>
<br/>

**28. Cosa succede se usi `random()` senza `randomSeed()` e come si risolve con un pin analogico?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Senza <code>randomSeed()</code> il generatore pseudo-casuale riparte sempre dallo stesso seme predefinito a ogni reset di Arduino, generando la stessa identica sequenza di numeri. Si risolve chiamando <code>randomSeed(analogRead(A0));</code> nel <code>setup()</code>, lasciando il pin <code>A0</code> scollegato per catturare il rumore elettrico casuale.</p>
</details>
<br/>

**29. Qual è la funzione dei pin `TRIG` ed `ECHO` del sensore a ultrasuoni HC-SR04 e quale `pinMode` richiede ciascuno?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>TRIG</code> va configurato come <strong><code>OUTPUT</code></strong> (Arduino invia un impulso <code>HIGH</code> di 10 µs con <code>delayMicroseconds(10)</code> per far partire gli ultrasuoni); <code>ECHO</code> va configurato come <strong><code>INPUT</code></strong> (resta <code>HIGH</code> per un tempo pari al volo dell'onda, misurato in microsecondi con <code>pulseIn(ECHO_PIN, HIGH)</code>).</p>
</details>
<br/>

**30. Spiega la formula `distanza = (durata * 0.0343) / 2` dell'HC-SR04 e perché `durata` va memorizzata in un `long`.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>0.0343 cm/µs</code> è la velocità del suono nell'aria; moltiplicandola per la <code>durata</code> in microsecondi si ottiene la distanza totale percorsa dall'onda, che va <strong>divisa per 2</strong> perché comprende sia l'andata verso l'ostacolo sia il ritorno. Si usa <code>long</code> perché <code>pulseIn()</code> può restituire valori ben superiori al limite di un <code>int</code> (32.767 µs).</p>
</details>
<br/>
