---
title: "2 Ripasso Generale (Moduli 2.1 - 2.6)"
description: "Test di autovalutazione teorico a risposte aperte sui concetti chiave del Modulo 2 (La Piattaforma Arduino)."
---

### Introduzione

Avete completato il **Modulo 2 — La Piattaforma Arduino**. Qui sotto trovate **30 domande teoriche a risposta aperta**, suddivise in 6 sezioni corrispondenti alle singole lezioni (`2.1` – `2.6`). Provate a formulare la risposta a voce alta o sul quaderno prima di aprire **"Mostra la risposta"**. Buono studio!

---

### Sviluppo dell'Argomento: Domande di Ripasso

#### Sezione 1: Storia di Arduino e Open Source Hardware (Modulo 2.1)

**1. Dove e quando è nato il progetto Arduino, da quale progetto precedente ha tratto ispirazione e da dove deriva il suo nome?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Arduino è nato nel <strong>2005 a Ivrea</strong>, presso l'<em>Interaction Design Institute Ivrea (IDII)</em>, partendo dall'eredità del progetto <strong>Wiring</strong> (ideato da Hernando Barragán nel 2003). Il nome non è un acronimo, ma deriva dal bar "Arduino" di Ivrea frequentato dai fondatori, intitolato a sua volta ad Arduino d'Ivrea, re d'Italia nel 1002.</p>
</details>
<br />

**2. Che cosa significa "Open Source Hardware" e perché esistono schede compatibili UNO R3 pienamente utilizzabili con lo stesso IDE?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Essere <strong>Open Source Hardware</strong> significa che gli schemi elettrici e i progetti della scheda sono pubblicati con licenza libera: chiunque può studiarli, modificarli e produrre schede compatibili (come le UNO R3 di laboratorio) usando gli stessi chip e lo stesso pinout, pur senza usare il marchio registrato ufficiale "Arduino" senza autorizzazione.</p>
</details>
<br />

**3. Qual è la differenza fondamentale tra un microcontrollore (come quello di Arduino UNO) e un microprocessore (come la CPU di un PC o un Raspberry Pi)?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un <strong>microcontrollore</strong> integra in un unico chip CPU, memoria Flash, SRAM, EEPROM e periferiche di I/O: si avvia istantaneamente ed esegue un solo programma in tempo reale con consumi ridottissimi. Un <strong>microprocessore</strong> ospita la CPU principale e richiede memorie e periferiche esterne per far girare un sistema operativo completo (Windows, Linux).</p>
</details>
<br />

**4. Qual è la differenza tra elettronica puramente cablata ed elettronica programmabile?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>In un circuito <strong>cablato</strong> il comportamento dipende solo dai collegamenti fisici: per modificarlo occorre cambiare componenti o fili. In un sistema <strong>programmabile</strong> come Arduino la logica risiede nel software caricato nel microcontrollore, quindi lo stesso circuito hardware può svolgere compiti diversi cambiando semplicemente lo sketch.</p>
</details>
<br />

**5. In quali scenari conviene scegliere un microcontrollore come Arduino UNO invece di un computer o di un Raspberry Pi?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Conviene scegliere Arduino UNO per controllare direttamente sensori e attuatori in tempo reale (es. semafori, stazioni meteo, allarmi, domotica di base) dove servono avvio istantaneo, bassissimo consumo energetico, costi ridotti, pin analogici integrati e alta affidabilità senza la complessità di un sistema operativo.</p>
</details>
<br />

#### Sezione 2: Anatomia di Arduino UNO e Sicurezza Elettrica (Modulo 2.2)

**6. Qual è il microcontrollore di Arduino UNO, a quale frequenza di clock lavora e quali sono le tre memorie interne con le rispettive capacità?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Arduino UNO monta l'<strong>ATmega328P</strong> (a 8 bit) con clock a <strong><code>16 MHz</code></strong>. Integra tre memorie: <strong>Flash (<code>32 KB</code>, non volatile)</strong> per conservare lo sketch e il bootloader; <strong>SRAM (<code>2 KB</code>, volatile)</strong> per variabili e dati temporanei durante l'esecuzione; <strong>EEPROM (<code>1 KB</code>, non volatile)</strong> per salvare piccole impostazioni permanenti.</p>
</details>
<br />

**7. Quali sono i limiti massimi di corrente di un singolo pin digitale di Arduino UNO e cosa succede se li superi?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La corrente di lavoro sicura per un singolo pin è di circa <strong><code>20 mA</code></strong> (con un limite massimo assoluto di <code>40 mA</code>, e <code>200 mA</code> complessivi sull'intero microcontrollore). Superare questi limiti — ad esempio collegando un LED senza resistore o un motore direttamente al pin — può bruciare permanentemente il pin o l'intero chip ATmega328P.</p>
</details>
<br />

**8. Qual è il ruolo particolare dei pin digitali 0 (RX) e 1 (TX) e perché è buona norma evitarli per LED o pulsanti?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I pin <code>0 (RX)</code> e <code>1 (TX)</code> sono collegati direttamente al convertitore USB-Seriale della scheda e vengono utilizzati per caricare gli sketch dal computer e comunicare col Monitor Seriale. Collegarvi componenti esterni può bloccare il caricamento del codice o interferire con le stampe seriali.</p>
</details>
<br />

**9. In quali modi si può alimentare correttamente una scheda Arduino UNO e qual è la tensione raccomandata sul jack esterno?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Si può alimentare tramite la <strong>porta USB</strong> (<code>5 V</code> stabilizzati dal PC o da un alimentatore USB) oppure tramite il <strong>jack cilindrico</strong> (o il pin <code>VIN</code>), fornendo una tensione continua raccomandata tra <strong><code>7 V</code> e <code>12 V</code></strong>, che il regolatore integrato abbassa internamente ai <code>5 V</code> necessari alla logica della scheda.</p>
</details>
<br />

**10. Che cos'è il LED integrato contrassegnato con la lettera L sulla scheda Arduino UNO e quali sono le principali regole di sicurezza elettrica sul banco?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il LED <code>L</code> è collegato internamente al <strong>pin digitale <code>13</code></strong> e consente di fare test immediati senza circuiti esterni. Tra le regole d'oro della sicurezza elettrica: scollegare sempre l'alimentazione prima di modificare i cablaggi, non cortocircuitare mai <code>5V</code> con <code>GND</code>, inserire sempre resistori di limitazione sui LED e non alimentare carichi ad alta corrente direttamente dai pin di I/O.</p>
</details>
<br />

#### Sezione 3: Breadboard, Alimentazione e Arduino IDE 2 (Modulo 2.3)

**11. Come sono collegate internamente le piste metalliche di una breadboard a 800 punti e a cosa serve il canale isolante centrale?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I <strong>rail laterali di alimentazione</strong> (<code>+</code> rosso e <code>−</code> blu) sono collegati in orizzontale lungo i bordi (attenzione a un'eventuale interruzione a metà lunghezza); nell'area centrale i fori delle fasce <code>a–e</code> e <code>f–j</code> sono uniti <strong>verticalmente a gruppi di 5</strong>. Il <strong>canale centrale isolante</strong> separa le due metà permettendo di montare a cavallo pulsanti a 4 pin e circuiti integrati.</p>
</details>
<br />

**12. Quali sono i tre tipi di cavi jumper e quale convenzione di colori conviene adottare sul banco di laboratorio?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I cavi jumper esistono in versione <strong>Maschio–Maschio (M–M)</strong>, <strong>Femmina–Maschio (F–M)</strong> e <strong>Femmina–Femmina (F–F)</strong>. Per mantenere i circuiti ordinati e facili da verificare si usa convenzionalmente il <strong>rosso</strong> per il positivo (<code>+5 V</code> / <code>+3,3 V</code>), il <strong>nero o blu</strong> per la massa (<code>GND</code>) e altri colori per i fili di segnale.</p>
</details>
<br />

**13. Qual è la differenza tra le due funzioni obbligatorie <code>setup()</code> e <code>loop()</code> in uno sketch Arduino?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La funzione <strong><code>setup()</code></strong> viene eseguita <strong>una sola volta</strong> all'avvio o al reset della scheda e serve per inizializzare i pin (<code>pinMode</code>) e le periferiche (<code>Serial.begin</code>). La funzione <strong><code>loop()</code></strong> viene invece eseguita <strong>ciclicamente all'infinito</strong> finché la scheda resta alimentata, contenendo la logica operativa del programma.</p>
</details>
<br />

**14. Qual è la differenza tra i pulsanti "Verifica" e "Carica" in Arduino IDE 2, e cosa bisogna sempre selezionare prima di caricare lo sketch?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><strong>Verifica</strong> controlla la sintassi e compila lo sketch senza trasferirlo; <strong>Carica</strong> compila e trasferisce il programma nella memoria Flash della scheda. Prima di caricare è indispensabile selezionare correttamente sia il <strong>modello di scheda</strong> (<em>Arduino Uno</em>) sia la <strong>porta seriale (COM / USB)</strong> a cui è collegata.</p>
</details>
<br />

**15. Che cosa fa lo sketch <code>Blink</code> e qual è il limite principale dell'istruzione <code>delay()</code>?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Lo sketch <em>Blink</em> alterna <code>digitalWrite(LED_BUILTIN, HIGH)</code> e <code>LOW</code> separati da pause <code>delay(1000)</code> per far lampeggiare il LED integrato sul pin <code>13</code> una volta al secondo. Il limite principale di <code>delay()</code> è essere <strong>bloccante</strong>: durante l'attesa il microcontrollore si ferma e non può reagire ad altri eventi come la pressione di un pulsante.</p>
</details>
<br />

#### Sezione 4: Uscite Digitali e PWM — LED, Barra LED, LED RGB e Buzzer Attivo (Modulo 2.4)

**16. Qual è la differenza costruttiva e di funzionamento tra un Buzzer Attivo e un Buzzer Passivo?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>buzzer attivo</strong> possiede un oscillatore elettronico interno: emette un suono continuo a tono fisso non appena riceve una tensione continua (<code>digitalWrite(pin, HIGH)</code>). Il <strong>buzzer passivo</strong> non ha un oscillatore interno: per suonare deve essere pilotato da un'onda quadra alla frequenza desiderata (tramite <code>tone()</code>), permettendo però di suonare note diverse e melodie.</p>
</details>
<br />

**17. Che cos'è una Barra LED (LED Bar Graph) e di quanti resistori di limitazione ha bisogno?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>È un componente compatto che racchiude <strong>10 LED indipendenti</strong> allineati in fila, ideale per visualizzare livelli o sequenze luminose. Poiché ogni segmento si comporta come un LED singolo, ogni LED pilotato da un pin di Arduino richiede il proprio <strong>resistore di limitazione da <code>220 Ω</code></strong> in serie.</p>
</details>
<br />

**18. Spiega cos'è la modulazione PWM, cos'è il Duty Cycle e su quali pin di Arduino UNO è disponibile.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La modulazione <strong>PWM</strong> (<em>Pulse Width Modulation</em>) simula tensioni medie intermedie accendendo e spegnendo il pin a <code>5 V</code> centinaia di volte al secondo. Il <strong>Duty Cycle</strong> è la percentuale di tempo in cui il segnale resta <code>HIGH</code> in ogni periodo (da <code>0%</code> a <code>100%</code>). Su Arduino UNO è disponibile solo sui 6 pin con la tilde: <strong><code>~3, ~5, ~6, ~9, ~10, ~11</code></strong>, pilotati con <code>analogWrite(pin, 0..255)</code>.</p>
</details>
<br />

**19. Come si riconoscono i 4 piedini di un LED RGB a catodo comune e come funziona la sintesi additiva?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>In un LED RGB a <strong>catodo comune</strong> il piedino <strong>più lungo</strong> è il negativo condiviso (<code>GND</code>); orientandolo come secondo da sinistra, l'ordine standard è <code>R – GND – G – B</code>. Tramite la <strong>sintesi additiva</strong> la combinazione delle luci rossa, verde e blu genera tutti gli altri colori (es. Rosso+Verde = Giallo, Verde+Blu = Ciano, Rosso+Blu = Magenta, tutti al massimo = Bianco).</p>
</details>
<br />

**20. Perché in un LED RGB a catodo comune si devono usare 3 resistori da 220 Ω separati (uno su R, uno su G e uno su B) e mai un solo resistore sul piedino GND comune?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Perché i tre LED interni hanno tensioni di soglia differenti (circa <code>2,0 V</code> per il rosso contro <code>3,2 V</code> per verde e blu). Un unico resistore sul catodo comune causerebbe una caduta di tensione condivisa che farebbe prevalere il rosso alterando i colori e facendo calare la luminosità ogni volta che si accendono più canali insieme.</p>
</details>
<br />

#### Sezione 5: Ingressi Digitali — Pulsanti, Interruttori e Pull-Up / Pull-Down (Modulo 2.5)

**21. Come sono collegati internamente i 4 piedini di un pulsante tattile da breadboard e qual è la posizione corretta di montaggio?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>I 4 piedini sono uniti internamente a coppie lungo i due lati (<code>1A–1B</code> uniti e <code>2A–2B</code> uniti); la pressione chiude il ponte tra una coppia e l'altra. Va montato <strong>a cavallo del canale centrale</strong> della breadboard collegando i fili su due lati opposti (o in diagonale) per evitare di cortocircuitare il contatto in modo permanente.</p>
</details>
<br />

**22. Qual è la differenza funzionale tra un pulsante momentaneo, un interruttore a slitta (slide switch) e un sensore di vibrazione?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il <strong>pulsante</strong> chiude il contatto solo mentre viene premuto; lo <strong>switch a slitta</strong> è bistabile e mantiene la posizione selezionata (collegando il pin centrale <code>COM</code> a uno dei due pin laterali); il <strong>sensore di vibrazione</strong> contiene una molla che chiude brevemente il contatto contro un perno centrale solo in caso di urto o scossa. Tutti e tre si cablano ad Arduino con lo stesso schema di ingresso digitale.</p>
</details>
<br />

**23. Che cos'è un ingresso flottante (floating) e perché provoca malfunzionamenti gravi con <code>digitalRead()</code>?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Un ingresso è <strong>flottante</strong> quando il pin digitale non è collegato elettricamente né a <code>+5 V</code> né a <code>GND</code> (ad esempio quando un pulsante privo di resistore di riferimento è aperto). Avendo altissima impedenza, il pin agisce come un'antenna captando disturbi elettromagnetici ambientali e facendo oscillare casualmente <code>digitalRead()</code> tra <code>HIGH</code> e <code>LOW</code>.</p>
</details>
<br />

**24. Spiega la differenza tra un circuito con resistore di Pull-Down (10 kΩ) e uno con resistore di Pull-Up (10 kΩ).**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Nel <strong>Pull-Down</strong> il resistore da <code>10 kΩ</code> collega il pin a <code>GND</code> e il pulsante lo collega a <code>+5 V</code>: a riposo Arduino legge <code>LOW</code> e alla pressione legge <code>HIGH</code> (logica diretta). Nel <strong>Pull-Up</strong> il resistore collega il pin a <code>+5 V</code> e il pulsante lo collega a <code>GND</code>: a riposo Arduino legge <code>HIGH</code> e alla pressione legge <code>LOW</code> (logica invertita).</p>
</details>
<br />

**25. Quali vantaggi offre <code>pinMode(pin, INPUT_PULLUP)</code> e quale accorgimento richiede nel codice e nei collegamenti?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>INPUT_PULLUP</code> attiva un resistore di pull-up interno da circa <code>20 kΩ</code> già presente nel microcontrollore, eliminando la necessità del resistore esterno sulla breadboard. Richiede di collegare il pulsante tra il pin digitale e <strong><code>GND</code></strong> e di gestire la <strong>logica invertita</strong> nel codice (pulsante premuto = <code>LOW</code>, rilasciato = <code>HIGH</code>).</p>
</details>
<br />

#### Sezione 6: Ingressi Analogici e Monitor Seriale — Potenziometro, LDR e Termistore (Modulo 2.6)

**26. A cosa serve il Monitor Seriale e perché è fondamentale far coincidere il baud rate tra codice e IDE?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>Il Monitor Seriale permette ad Arduino di inviare testi e misure di sensori al PC tramite USB (con <code>Serial.begin(9600)</code>, <code>Serial.print()</code> e <code>Serial.println()</code>) per eseguire debug e diagnostica, oltre a consentire l'invio di comandi dal PC alla scheda. Il <strong>baud rate</strong> (bit al secondo) deve coincidere su entrambi i lati, altrimenti il ricevitore interpreta i bit fuori sincronia visualizzando caratteri casuali illeggibili.</p>
</details>
<br />

**27. Come funziona l'ADC a 10 bit dei pin analogici <code>A0–A5</code> di Arduino UNO e qual è la sua risoluzione in millivolt?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>L'ADC a <code>10 bit</code> converte una tensione analogica tra <code>0 V</code> e <code>5 V</code> in uno dei <code>2¹⁰ = 1024</code> livelli interi restituiti da <code>analogRead()</code>, compresi tra <strong><code>0</code></strong> (<code>0 V</code>) e <strong><code>1023</code></strong> (<code>5 V</code>). La risoluzione di ciascun passo vale <code>5 V / 1024 ≈ 4,88 mV</code>.</p>
</details>
<br />

**28. Scrivi la formula del Partitore di Tensione e spiega perché è indispensabile per leggere una fotoresistenza o un termistore con Arduino.**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>La formula è <strong><code>V_out = V_in · R₂ / (R₁ + R₂)</code></strong>. È indispensabile perché i pin analogici di Arduino misurano esclusivamente <strong>tensioni</strong> (<code>0–5 V</code>) e non resistenze dirette: accoppiando il sensore resistivo (<code>R₁</code>) in serie a un resistore fisso (<code>R₂ = 10 kΩ</code>), ogni variazione di resistenza del sensore si trasforma automaticamente in una variazione di tensione sul nodo centrale collegato ad <code>A0</code>.</p>
</details>
<br />

**29. Come variano la resistenza di una fotoresistenza (LDR) e quella di un termistore (NTC) al crescere rispettivamente di luce e temperatura?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p>In entrambi i componenti la resistenza <strong>diminuisce</strong> al crescere della grandezza fisica: nella <strong>LDR</strong> la resistenza scende drasticamente all'aumentare della luce (da oltre <code>100 kΩ</code> al buio a meno di <code>500 Ω</code> al sole); nel <strong>termistore NTC</strong> (<em>Negative Temperature Coefficient</em>) la resistenza diminuisce all'aumentare della temperatura (es. <code>10 kΩ</code> a <code>25 °C</code>, scendendo sotto <code>2,5 kΩ</code> a <code>60 °C</code>).</p>
</details>
<br />

**30. Qual è la differenza tra gli intervalli numerici di <code>analogRead()</code> e <code>analogWrite()</code>, e come si converte una lettura del potenziometro per pilotare la luminosità di un LED PWM?**
<details>
  <summary><strong>Mostra la risposta</strong></summary>
  <p><code>analogRead()</code> usa un ADC a 10 bit e restituisce valori da <strong><code>0</code> a <code>1023</code></strong>, mentre <code>analogWrite()</code> genera un segnale PWM a 8 bit accettando solo valori da <strong><code>0</code> a <code>255</code></strong>. Per collegare un potenziometro alla luminosità di un LED occorre riscalare il valore dividendolo per 4 (<code>val / 4</code>) oppure usando <code>map(val, 0, 1023, 0, 255)</code>.</p>
</details>
<br />
