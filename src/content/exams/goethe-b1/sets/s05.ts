import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

const hoeren: GoetheB1Set["hoeren"] = {
  t1: {
    example: {
      situation: "Sie hören eine Ansage vom Kundenservice eines Internetanbieters.",
      speaker: { id: "bsp", name: "Frau Irmgard Klee", gender: "f", role: "announcer" },
      scene: "phone",
      lines: [
        "Guten Tag, hier ist Irmgard Klee vom Kundenservice bei Nordnetz. Sie haben uns wegen Ihrer Internetstörung angerufen. Wir haben die Meldung heute Morgen bekommen. In Ihrer Straße prüft ein Techniker gerade die Leitung. Er soll bis sechzehn Uhr bei Ihnen klingeln. Bitte bleiben Sie zu Hause, sonst verpasst er Sie. Den Router bitte nicht ausschalten, weil wir die Störung sonst nicht mehr sehen. Das Passwort vom Gästenetz steht auf der Rückseite des Geräts. Für den heutigen Ausfall bekommen Sie fünf Euro Gutschrift auf der nächsten Rechnung. Wenn niemand öffnet, kommt der Techniker erst am Montag wieder. Halten Sie Ihren Ausweis bereit, denn wir prüfen den Namen im Vertrag. Vielen Dank, dass Sie Nordnetz anrufen.",
      ],
      rf: {
        prompt: "Sie hören eine Information über eine Internetstörung.",
        correct: "richtig",
        explanation: "Die Ansage betrifft eine gemeldete Internetstörung und den Technikerbesuch.",
      },
      mc: {
        prompt: "Was soll die Kundin heute tun?",
        a: "zu Hause bleiben",
        b: "Router ausschalten",
        c: "erst am Montag kommen",
        correct: "a",
        explanation: "Sie soll zu Hause bleiben. Den Router soll sie nicht ausschalten, und der Montag gilt nur, wenn niemand öffnet.",
      },
    },
    texts: [
      {
        situation: "Sie hören eine Meldung im Stadtradio.",
        speaker: { id: "a", name: "Herr Sven Bohlen", gender: "m", role: "announcer" },
        scene: "radio",
        lines: [
          "Hier ist Stadtradio mit einer Meldung zum Stadtlauf. Der Marathon beginnt am Sonntag um neun Uhr am Marktplatz. Die Strecke führt über die Brücke und endet am See. Die Anmeldung war am Freitag schon geschlossen. Wer jetzt noch laufen will, kann nicht mehr starten. Zuschauer sollen die Uferstraße meiden, weil dort die Läufer eng an den Häusern vorbeikommen. Wasser gibt es an drei Stellen, am Markt, an der Brücke und am See. Die Siegerehrung ist um vierzehn Uhr auf der Wiese. Bei Regen bleibt der Lauf auf der gleichen Strecke, nur das Zielzelt steht dann in der Halle. Kinder unter zwölf Jahren starten eine Stunde früher, also um acht Uhr, auf einer kurzen Runde. Wir wünschen allen Läufern viel Erfolg und den Zuschauern ein trockenes Fest.",
        ],
        rf: {
          prompt: "Sie hören eine Meldung über einen Stadtlauf.",
          correct: "richtig",
          explanation: "Der Sprecher meldet Beginn, Strecke und Regeln des Marathons.",
        },
        mc: {
          prompt: "Wann beginnt der Marathon für Erwachsene?",
          a: "am Sonntag um neun Uhr",
          b: "am Freitag schon geschlossen",
          c: "um acht Uhr",
          correct: "a",
          explanation: "Erwachsene starten am Sonntag um neun. Um acht Uhr starten nur die Kinder, der Freitag war der letzte Anmeldetag.",
        },
      },
      {
        situation: "Sie hören eine Ansage im Flugzeug.",
        speaker: { id: "b", name: "Frau Nora Eisner", gender: "f", role: "announcer", accent: "at" },
        scene: "plane",
        lines: [
          "Meine Damen und Herren, hier spricht Nora Eisner aus dem Cockpit. Wir beginnen in wenigen Minuten mit der Landung in Leipzig. Bitte bringen Sie die Rückenlehne in eine aufrechte Position und klappen Sie den Tisch hoch. Elektronische Geräte bleiben im Flugmodus, bis wir die Parkposition erreichen. Das Wetter in Leipzig ist bewölkt, es regnet leicht, die Temperatur liegt bei elf Grad. Gestern war es dort noch sonnig. Wir erreichen das Gate um dreizehn Uhr zwanzig, also mit zwanzig Minuten Verspätung. Der Anschlussflug nach München wartet nicht. Bitte gehen Sie danach direkt zum Schalter in Halle C. Das Handgepäck nehmen Sie erst heraus, wenn das Zeichen erlischt. Wir danken Ihnen für Ihre Geduld und wünschen noch einen guten Aufenthalt in Leipzig.",
        ],
        rf: {
          prompt: "Das Flugzeug landet pünktlich in Leipzig.",
          correct: "falsch",
          explanation: "Die Ankunft hat zwanzig Minuten Verspätung.",
        },
        mc: {
          prompt: "Was stimmt über die Ankunft?",
          a: "Anschlussflug nach München wartet",
          b: "zwanzig Minuten Verspätung",
          c: "Wetter in Leipzig ist sonnig",
          correct: "b",
          explanation: "Es gibt zwanzig Minuten Verspätung. Der Anschluss wartet nicht, und sonnig war nur das Wetter von gestern.",
        },
      },
      {
        situation: "Sie hören Tipps im Radio für eine Lesung.",
        speaker: { id: "c", name: "Herr Piet Holzer", gender: "m", role: "announcer" },
        scene: "radio",
        lines: [
          "Kulturradio, hier sind die Tipps für den Abend. Die große Lesung findet heute in der alten Turnhalle statt, Beginn neunzehn Uhr. Der Eintritt ist frei, aber Sie brauchen eine Karte vom Touristenbüro. In der Bibliothek liest dieselbe Autorin erst am Freitag, und zwar in kleinem Kreis. Das Café Lesezeit hatte eine eigene Lesung geplant, die Karten dort sind jedoch ausverkauft. Bringen Sie ein Kissen mit, die Bänke in der Turnhalle sind hart. Getränke gibt es an der Theke, eigenes Essen ist nicht erlaubt. Nach der Lesung signiert die Autorin Bücher, aber nur bis zwanzig Uhr dreißig. Wer zu spät kommt, darf den Saal erst in der Pause betreten. Wir empfehlen die Straßenbahn Linie vier bis zur Haltestelle Feldtor.",
        ],
        rf: {
          prompt: "Sie hören Tipps für eine Lesung.",
          correct: "richtig",
          explanation: "Der Beitrag nennt Ort, Karten und praktische Hinweise zur Lesung.",
        },
        mc: {
          prompt: "Wo ist die große Lesung heute?",
          a: "in der Bibliothek",
          b: "im Café Lesezeit",
          c: "in der alten Turnhalle",
          correct: "c",
          explanation: "Heute ist die große Lesung in der alten Turnhalle. Die Bibliothek folgt am Freitag, das Café ist ausverkauft.",
        },
      },
      {
        situation: "Sie hören eine Nachricht auf der Mailbox.",
        speaker: { id: "d", name: "Frau Madlen Gloor", gender: "f", role: "character", accent: "ch" },
        scene: "phone",
        lines: [
          "Hallo, hier ist Madlen Gloor, deine Kollegin aus der Buchhaltung. Ich rufe wegen der Dienstreise an. Der Zug morgen früh um sechs fällt aus. Ich habe uns deshalb Plätze im Zug um halb acht reserviert, Gleis vier, Wagen sechs. Die Unterlagen für den Kunden liegen nicht auf meinem Schreibtisch, sondern im grauen Ordner im Schrank. Bitte hol sie heute noch, weil ich schon unterwegs bin. Das Hotel hat die Reservierung auf den Namen Gloor bestätigt, zwei Einzelzimmer, nicht ein Doppelzimmer. Wir treffen uns nicht am Bahnhof, sondern direkt im Hotel in Bern. Die Besprechung beginnt um zehn. Wenn du den frühen Zug nimmst, kommst du zu spät. Ruf mich kurz zurück, ich bin bis zwanzig Uhr erreichbar.",
        ],
        rf: {
          prompt: "Die Unterlagen liegen auf dem Schreibtisch.",
          correct: "falsch",
          explanation: "Sie liegen im grauen Ordner im Schrank, nicht auf dem Schreibtisch.",
        },
        mc: {
          prompt: "Welchen Zug sollen die Kollegen nehmen?",
          a: "um sechs",
          b: "um halb acht",
          c: "um zehn",
          correct: "b",
          explanation: "Der Zug um sechs fällt aus. Reserviert ist halb acht. Um zehn beginnt die Besprechung.",
        },
      },
      {
        situation: "Sie hören eine Meldung im Radio über einen See.",
        speaker: { id: "e", name: "Herr Tammo Rehberg", gender: "m", role: "announcer" },
        scene: "radio",
        lines: [
          "Achtung, eine Meldung vom Gesundheitsamt zum Badesee Nord. Baden im See ist heute verboten, weil die Werte für Bakterien zu hoch sind. Spazierengehen am Ufer bleibt erlaubt, auch der Spielplatz ist offen. Boote ausleihen geht heute nicht, der Verleih hat geschlossen. Hunde dürfen am Westufer laufen, aber nicht ins Wasser. Die Probe von morgen entscheidet, ob das Schwimmen am Samstag wieder frei ist. Kinder und ältere Menschen sollen den See besonders meiden. Der Kiosk verkauft weiter Getränke und Eis. Duschen an der Liegewiese sind abgestellt. Wir wiederholen: heute kein Baden, Spazieren ist in Ordnung, Boote bleiben am Steg.",
        ],
        rf: {
          prompt: "Sie hören eine Warnung vor dem Baden.",
          correct: "richtig",
          explanation: "Das Gesundheitsamt verbietet das Baden wegen hoher Bakterienwerte.",
        },
        mc: {
          prompt: "Was ist heute am See erlaubt?",
          a: "Spazierengehen am Ufer",
          b: "Baden im See",
          c: "Boote ausleihen",
          correct: "a",
          explanation: "Spazierengehen bleibt erlaubt. Baden ist verboten, und Boote kann man nicht ausleihen.",
        },
      },
    ],
  },
  t2: {
    situation: "Sie nehmen an einem Elternabend zur Sprachreise teil.",
    speaker: { id: "quast", name: "Frau Helene Quast", gender: "f", role: "character" },
    lines: [
      "Liebe Eltern, ich begrüße Sie herzlich zum Elternabend. Mein Name ist Helene Quast, ich unterrichte Portugiesisch und begleite die Fahrt. Heute erkläre ich die Sprachreise nach Porto, den Ablauf und die Regeln vor Ort.",
      "Die Reise ist für die neunte Klasse. Die achte Klasse fährt erst im nächsten Jahr nach Lyon. Die Lehrkräfte begleiten die Gruppe, aber die Reise ist nicht für alle Lehrkräfte offen. Nur zwei Begleitpersonen fahren mit, eine Kollegin und ich.",
      "Wir starten am dritten Mai früh am Bahnhof und kommen am zehnten Mai zurück. Ein Ersatztermin am zehnten Juni gilt nur, falls der Zugstreik länger dauert. Der Elternabend heute ist kein Reisetag, hier klären wir nur Fragen.",
      "Der Preis hängt von der Unterkunft ab. Ein Einzelzimmer kostet vierhundertzehn Euro, ein Doppelzimmer dreihundertvierzig Euro, und ein Platz bei einer Gastfamilie kostet zweihundertachtzig Euro. Bitte überweisen Sie den Betrag bis zum zwanzigsten April auf das Schulkonto.",
      "Im Preis sind Frühstück und Ausflüge enthalten. Einen Flug gibt es nicht, wir fahren mit dem Zug über Nacht. Das Mittagessen zahlen die Schüler selbst in der Schulkantine oder im Café. Taschengeld bringen die Schüler von zu Hause mit, das ist nicht im Preis. Ich empfehle etwa fünfzig Euro für die Woche.",
      "Der Unterricht findet am Vormittag in einer Partnerschule statt, jeweils vier Stunden mit einer Pause. Nachmittags gibt es einen Ausflug, zum Beispiel an den Fluss oder in ein kleines Museum. Abends essen die Gastfamilien gemeinsam mit den Jugendlichen. Wer im Hotel wohnt, hat dort Halbpension nur am Anreisetag, nicht die ganze Woche.",
      "Einige Eltern wollten, dass die Handys zu Hause bleiben. Das machen wir nicht. Tagsüber dürfen die Jugendlichen fotografieren und kurz anrufen. Um zweiundzwanzig Uhr müssen sie die Handys an der Rezeption abgeben. Sie behalten die Handys also nicht die ganze Nacht. Das ist eine feste Regel unseres Service vor Ort, im Hotel und in der Gastfamilie gleich.",
      "Packen Sie bitte feste Schuhe, einen Regenschutz und ein Wörterbuch ein. Wertvolle Dinge bleiben besser zu Hause. Die Zimmer sind einfach, aber sauber, und die Gastgeber sprechen langsam Deutsch mit den Gästen, damit niemand nur in der Muttersprache bleibt.",
      "Bitte geben Sie bis Freitag die Einverständniserklärung ab. Eine Kopie vom Versicherungsschein legen Sie dazu. Wer Medikamente braucht, packt sie ins Handgepäck und schreibt den Namen auf eine Liste für die Begleitpersonen. Bei Fragen bin ich morgen in der großen Pause im Lehrerzimmer, oder Sie schreiben mir über das Elternportal.",
    ],
    items: [
      {
        prompt: "Für wen ist die Sprachreise gedacht?",
        a: "für die achte Klasse",
        b: "für die neunte Klasse",
        c: "für alle Lehrkräfte",
        correct: "b",
        explanation: "Die Reise ist für die neunte Klasse. Die achte Klasse fährt später, und es fahren nur zwei Lehrkräfte mit.",
      },
      {
        prompt: "Wann beginnt die Fahrt?",
        a: "am dritten Mai",
        b: "am zehnten Juni",
        c: "am Elternabend",
        correct: "a",
        explanation: "Der Start ist am dritten Mai. Der zehnte Juni ist nur ein Ersatz bei einem Streik.",
      },
      {
        prompt: "Was kostet ein Platz bei der Gastfamilie?",
        a: "vierhundertzehn Euro",
        b: "dreihundertvierzig Euro",
        c: "zweihundertachtzig Euro",
        correct: "c",
        explanation: "Die Gastfamilie kostet zweihundertachtzig Euro. Teurer sind Doppelzimmer und Einzelzimmer.",
      },
      {
        prompt: "Was ist im Preis enthalten?",
        a: "Frühstück und Ausflüge",
        b: "Flug und Mittagessen",
        c: "Taschengeld der Schüler",
        correct: "a",
        explanation: "Enthalten sind Frühstück und Ausflüge. Es gibt keinen Flug, Mittagessen und Taschengeld zahlen die Familien selbst.",
      },
      {
        prompt: "Welche Regel gilt für die Handys?",
        a: "Handys bleiben zu Hause",
        b: "Handys um zweiundzwanzig Uhr abgeben",
        c: "Handys die ganze Nacht behalten",
        correct: "b",
        explanation: "Um zweiundzwanzig Uhr werden die Handys an der Rezeption abgegeben. Das ist die genannte Service-Regel.",
      },
    ],
  },
  t3: {
    situation: "Sie sitzen im Wartezimmer einer Tierarztpraxis und hören ein Gespräch zwischen zwei Nachbarn.",
    speakers: [
      { id: "holm", name: "Frau Holm", gender: "f", role: "character" },
      { id: "pabst", name: "Herr Pabst", gender: "m", role: "character" },
    ],
    lines: [
      { speaker: "holm", text: "Guten Tag, Herr Pabst. Ist das Ihr Hund? Ich sehe Sie im Haus selten mit einem Tier, deshalb bin ich gerade unsicher." },
      { speaker: "pabst", text: "Guten Tag, Frau Holm. Ja, das ist mein Hund, er heißt Kuno. Wir sind zum ersten Mal in dieser Praxis, die Impfung war überfällig." },
      { speaker: "holm", text: "Ich habe ihn gestern Abend im Hof gehört. Er hat lange gebellt, ungefähr eine halbe Stunde, bis das Gewitter vorbei war." },
      { speaker: "pabst", text: "Das tut mir leid. Gestern war er unruhig, weil der Donner ihn erschreckt hat. Heute ist er deutlich stiller und bleibt bei Fuß." },
      { speaker: "holm", text: "Haben Sie den Termin am Dienstag bekommen? Im Treppenhaus hing ein Zettel der Praxis, da stand Dienstag als freier Tag." },
      { speaker: "pabst", text: "Nein, der Dienstag war schon voll. Unser Termin ist am Donnerstag, um elf Uhr. Ich habe ihn selbst am Empfang geholt, nicht über den Zettel." },
      { speaker: "holm", text: "Donnerstag passt besser, da bin ich ohnehin zu Hause. Ich wollte Sie auf den Mietvertrag ansprechen, bevor der Hund fest bei uns einzieht." },
      { speaker: "pabst", text: "Ich weiß, dass ein Hund im Mietshaus nicht selbstverständlich ist. Ich werde den Vermieter morgen früh anrufen und um eine schriftliche Erlaubnis bitten." },
      { speaker: "holm", text: "Ich hatte vor, ihn selbst anzurufen. Letzte Woche habe ich aber nur über den Lärm im Hof gesprochen, nicht über eine Erlaubnis für den Hund." },
      { speaker: "pabst", text: "Dann übernehme ich das Gespräch. Im Vertrag steht deutlich, dass ein Hund im Treppenhaus an der Leine bleiben muss. Daran halte ich mich." },
      { speaker: "holm", text: "Ja, ohne Leine darf er dort nicht laufen. Im Hof ist es nach zwanzig Uhr ebenfalls ruhig zu halten, das gilt für alle Mieter." },
      { speaker: "pabst", text: "Einverstanden. Wollen wir am Sonntag zusammen eine Runde drehen? Ich kenne die Wege am Kanal noch nicht und würde mich freuen." },
      { speaker: "holm", text: "Sonntag geht nicht, da habe ich Besuch aus Kiel. Aus dem gemeinsamen Spaziergang wird diesmal nichts, auch wenn die Idee nett war." },
      { speaker: "pabst", text: "Schade. Dann frage ich Sie nächste Woche noch einmal, wenn der Vermieter geantwortet hat. Bis dahin gehe ich allein früh am Morgen." },
      { speaker: "holm", text: "Gut. Bis der Vermieter ja sagt, bleibt der Hund bitte nur in Ihrer Wohnung und kurz im Hof, nicht im Waschkeller." },
      { speaker: "pabst", text: "Genau so mache ich es. Eine Erlaubnis habe ich noch nicht in der Hand. Ich will sie aber schriftlich, nicht nur mündlich am Telefon." },
      { speaker: "holm", text: "Das ist vernünftig. Kuno wirkt freundlich, nur das Bellen gestern Abend war deutlich. Die anderen Nachbarn haben mich heute früh schon gefragt." },
      { speaker: "pabst", text: "Ich übe mit ihm leise Zeichen. Die Tierärztin schaut heute nur die Impfung an, der große Check ist erst am Donnerstag um elf." },
      { speaker: "holm", text: "Dann wünsche ich Ihnen einen ruhigen Termin. Ich setze mich wieder nach vorn, meine Katze ist schon im Behandlungszimmer." },
      { speaker: "pabst", text: "Danke, Frau Holm. Und nochmals Entschuldigung für gestern Abend. Wenn etwas stört, klopfen Sie bitte, ich öffne sofort." },
      { speaker: "holm", text: "Das mache ich. Schön, dass wir das persönlich geklärt haben, bevor daraus ein Streit im Haus wird." },
      { speaker: "pabst", text: "Finde ich auch. Ich rufe den Vermieter morgen an und lege Ihnen eine Kopie des Briefes in den Briefkasten." },
    ],
    items: [
      {
        prompt: "Der Hund gehört Herrn Pabst.",
        correct: "richtig",
        explanation: "Herr Pabst sagt, Kuno sei sein Hund.",
      },
      {
        prompt: "Der Tierarzttermin ist am Dienstag.",
        correct: "falsch",
        explanation: "Der Dienstag war voll. Der Termin ist am Donnerstag um elf Uhr.",
      },
      {
        prompt: "Frau Holm wird den Vermieter anrufen.",
        correct: "falsch",
        explanation: "Herr Pabst übernimmt den Anruf. Frau Holm hat nur über den Lärm gesprochen.",
      },
      {
        prompt: "Der Hund darf im Treppenhaus ohne Leine laufen.",
        correct: "falsch",
        explanation: "Im Vertrag muss der Hund im Treppenhaus an der Leine bleiben.",
      },
      {
        prompt: "Frau Holm hat den Hund gestern im Hof gehört.",
        correct: "richtig",
        explanation: "Sie sagt, sie habe ihn gestern Abend im Hof bellen hören.",
      },
      {
        prompt: "Die beiden gehen am Sonntag gemeinsam spazieren.",
        correct: "falsch",
        explanation: "Herr Pabst schlägt den Sonntag vor, Frau Holm hat aber Besuch und sagt ab.",
      },
      {
        prompt: "Der Vermieter hat den Hund schon erlaubt.",
        correct: "falsch",
        explanation: "Eine Erlaubnis gibt es noch nicht. Herr Pabst will sie erst erbitten.",
      },
    ],
  },
  t4: {
    situation: "Sie hören eine Diskussion im Radio. Das Thema heißt Grüne Stadt: eine autofreie Innenstadt.",
    speakers: [
      { id: "mod", name: "Herr Falk Nolte", gender: "m", role: "moderator" },
      { id: "plan", name: "Frau Doro Aydin", gender: "f", role: "guest" },
      { id: "handel", name: "Herr Milan Berger", gender: "m", role: "guest", accent: "at" },
    ],
    options: [
      { id: "a", label: "Herr Nolte" },
      { id: "b", label: "Frau Aydin" },
      { id: "c", label: "Herr Berger" },
    ],
    example: {
      prompt: "Täglich fährt eine sehr große Zahl von Autos in die Innenstadt.",
      correct: "a",
      explanation: "Herr Nolte nennt vierzigtausend Autos am Tag.",
    },
    lines: [
      { speaker: "mod", text: "Guten Abend, ich bin Falk Nolte und begrüße Sie zur Sendung Grüne Stadt. Heute geht es um eine autofreie Innenstadt. In unsere Innenstadt fahren täglich vierzigtausend Autos. Das ist keine kleine Zahl, sondern der Verkehr eines ganzen Tages. Bei mir sind Frau Doro Aydin von der Stadtplanung und Herr Milan Berger, der ein Autohaus am Ring führt." },
      { speaker: "plan", text: "Danke für die Einladung. Ich plane den Verkehr und sehe jeden Morgen dieselben Staus an der Brücke. Eine Innenstadt ohne private Autos ist für mich kein Traum, sondern ein Arbeitsauftrag. Wir wollen die Luft besser machen und den Platz auf den Plätzen an die Menschen zurückgeben." },
      { speaker: "handel", text: "Ich sehe das ganz anders. Meine Kunden kommen mit dem Auto, weil sie etwas Großes kaufen und nach Hause bringen. Eine Waschmaschine trägt niemand in die Straßenbahn. Wenn die Innenstadt autofrei wird, verlieren Geschäfte wie meines den normalen Alltag." },
      { speaker: "mod", text: "Herr Berger, bleiben wir bei den Zahlen. Die Stadt hat den Versuch schon drei Jahre lang in einem Viertel getestet. Ich möchte von Frau Aydin hören, was in dieser Zeit konkret herausgekommen ist." },
      { speaker: "plan", text: "In der Teststraße hat sich die Luft klar verbessert. Wir haben weniger Feinstaub gemessen, und die Anwohner sagen, sie schlafen ruhiger. Lieferwagen dürfen dort nur am Vormittag fahren, vor zehn Uhr, danach bleibt die Straße für den Lieferverkehr zu." },
      { speaker: "handel", text: "Eine einzelne Teststraße ist kein ganzes Zentrum. Bei mir stehen fünfzehn Arbeitsplätze auf dem Spiel, nicht irgendein Prozent auf einem Papier. Handwerker, die eine defekte Heizung reparieren, verlieren viel Zeit, wenn sie weit draußen parken und alles tragen müssen." },
      { speaker: "mod", text: "Fünfzehn Stellen sind ein ernstes Argument. Gleichzeitig hat eine andere Stadt gemeldet, dass die Unfälle in der autofreien Zone um fünfzehn Prozent gesunken sind. Weniger Unfälle sind auch ein Service an den Menschen, die dort zu Fuß gehen." },
      { speaker: "plan", text: "Genau deshalb sollen Anwohner ein günstiges Ticket bekommen. Wer im Zentrum wohnt, fährt dann mit Bus und Bahn, ohne viel zu zahlen. Neue Stellen entstehen bei den Verkehrsbetrieben, deshalb gehen Arbeitsplätze nicht einfach verloren, sie wechseln nur den Ort." },
      { speaker: "handel", text: "Ein günstiges Ticket ersetzt kein Auto, wenn Sie am Samstag einen Schrank nach Hause bringen. Große Einkäufe sind ohne Auto kaum zu schaffen. Ich verkaufe auch Fahrräder, aber ein Fahrrad trägt keine Waschmaschine die Treppe hinauf." },
      { speaker: "plan", text: "Für schwere Dinge gibt es einen Lastenradservice und feste Lieferfenster. Der Vormittag reicht für die Geschäfte, wenn sie ihre Touren am Vorabend planen. Wir nehmen den Händlern die Straße nicht für immer weg, wir geben ihnen eine klare Uhrzeit." },
      { speaker: "mod", text: "Ich fasse Punkt eins zusammen: vierzigtausend Autos am Tag, drei Jahre Test, fünfzehn Prozent weniger Unfälle in der Vergleichsstadt. Punkt zwei ist die Frage, wie Kunden die Läden im Kern noch erreichen, ohne vor der Tür zu halten." },
      { speaker: "handel", text: "Meine Kunden sind oft älter und wollen nicht zweimal umsteigen. Sie halten vor der Tür, laden das Gerät ein und fahren wieder. Wenn das wegfällt, kaufen sie im Gewerbegebiet. Dann wird die Innenstadt leer, nicht der Verkehr." },
      { speaker: "plan", text: "Im Testviertel sind die Umsätze der kleinen Läden nicht gefallen. Die Leute bleiben länger, weil sie nicht im Stau stehen und zu Fuß schlendern. Mehrere Cafés melden mehr Gäste am Nachmittag. Das höre ich von den Betreibern selbst, nicht aus einer Theorie." },
      { speaker: "mod", text: "Frau Aydin, gilt das auch für den Winter? Im Januar ist der Fußweg weniger attraktiv als im Juli. Haben Sie für die kalte Jahreszeit eigene Zahlen, oder nur den Sommer?" },
      { speaker: "plan", text: "Ja, wir haben auch den Januar ausgewertet. Die Luft war besser, und die Busse sind im Takt gefahren. Wir haben die Taktung auf zehn Minuten verkürzt. Wer nicht laufen möchte, wartet also nicht eine halbe Stunde an der Haltestelle." },
      { speaker: "handel", text: "Zehn Minuten Wartezeit plus Umsteigen sind für einen Monteur ein verlorener Auftrag. Ich rede nicht gegen Busse. Ich sage, dass Einsatzfahrten und Handwerker eine echte Ausnahme brauchen, sonst funktioniert die Reparatur in der Stadt nicht." },
      { speaker: "plan", text: "Einsatzwagen bleiben selbstverständlich erlaubt. Feuerwehr und Arzt fahren immer, ohne Antrag. Handwerker bekommen ein Zeitfenster und eine Sondererlaubnis für den Einsatz, aber nicht den ganzen Tag für jedes private Auto, das nur einkaufen will." },
      { speaker: "mod", text: "Punkt drei sind die Sonderregeln. Punkt vier sind die Kosten. Ein Ticket für Anwohner kostet die Stadt Geld. Wer zahlt das am Ende, Frau Aydin, die Autofahrer oder alle Steuerzahler?" },
      { speaker: "plan", text: "Ein Teil kommt aus den Parkgebühren, die wir am Stadtrand einnehmen. Der Rest ist im Haushalt schon eingeplant, nicht neu erfunden. Das günstige Ticket ist kein Geschenk ohne Quelle, sondern umgeschichtetes Geld aus Flächen, die Autos heute noch besetzen." },
      { speaker: "handel", text: "Parkgebühren am Rand treffen wieder die Kunden, die zu mir wollen. Sie zahlen erst für den Platz und dann noch für den Bus. Am Ende ist der Einkauf teurer als das Gerät. Das nenne ich keinen guten Service für eine Innenstadt." },
      { speaker: "mod", text: "Wir haben noch eine konkrete Zahl. Zwölf Straßen im Zentrum wären in der ersten Stufe betroffen, nicht die ganze Stadt auf einmal. Die Ringstraße bleibt für Autos offen, auch für die Zufahrt zu den Werkstätten am Rand." },
      { speaker: "plan", text: "Genau so ist der Plan gedacht. Der Ring bleibt befahrbar, die engen Gassen werden frei. Lieferverkehr nur am Vormittag, ein Anwohnerticket für die Leute im Kern, Ausnahmen für Notfälle. Das lässt sich in einem Jahr umsetzen." },
      { speaker: "handel", text: "Zwölf Straßen klingen nach wenig, aber dort liegen meine Probefahrten und die Zufahrt zur Werkstatt. Wenn die Werkstatt von der Straße abgeschnitten ist, kommen die Kunden nicht zur Inspektion. Dann rede ich wirklich von verlorenen Stellen, nicht von einem Gefühl." },
      { speaker: "mod", text: "Herr Berger fürchtet um die Werkstatt, Frau Aydin verweist auf Ausnahmen und ein Ticket. Ich gebe den Hörerinnen zwei Zahlen mit: zwölf Straßen in Stufe eins, und der Ring bleibt offen. Die Entscheidung fällt im Rat, nicht in dieser Sendung." },
      { speaker: "plan", text: "Ich wünsche mir, dass Kinder wieder auf dem Platz spielen, ohne zwischen parkenden Autos zu stehen. Dafür lohnt sich jede Umstellung, auch wenn die ersten Monate ungewohnt sind und wir Schilder erklären müssen." },
      { speaker: "handel", text: "Ich wünsche mir, dass man die Stadt noch erreicht, wenn man etwas Schweres kauft oder einen Termin in der Werkstatt hat. Freiheit ist für mich auch die Möglichkeit, selbst zu fahren, nicht nur ein schöner Platz ohne Motoren." },
      { speaker: "mod", text: "Damit endet Grüne Stadt für heute. Die Zahlen liegen auf dem Tisch: vierzigtausend Autos, drei Jahre Erfahrung, fünfzehn Prozent weniger Unfälle anderswo, zwölf Straßen in der ersten Stufe. Schreiben Sie uns Ihre Meinung. Gute Nacht." },
    ],
    items: [
      {
        prompt: "Lieferwagen sollen die Innenstadt nur am Vormittag nutzen.",
        correct: "b",
        explanation: "Frau Aydin sagt, Lieferwagen dürfen in der Teststraße nur vor zehn Uhr fahren.",
      },
      {
        prompt: "Sperrige Einkäufe lassen sich ohne Auto schlecht transportieren.",
        correct: "c",
        explanation: "Herr Berger nennt Waschmaschine und Schrank als Einkäufe, die ohne Auto kaum gehen.",
      },
      {
        prompt: "In einer Versuchsstraße ist die Luft besser geworden.",
        correct: "b",
        explanation: "Frau Aydin berichtet von weniger Feinstaub in der Teststraße.",
      },
      {
        prompt: "Der Versuch der Stadt läuft schon mehrere Jahre.",
        correct: "a",
        explanation: "Herr Nolte sagt, der Versuch laufe schon drei Jahre.",
      },
      {
        prompt: "Stellen in einem Autohaus wären bedroht.",
        correct: "c",
        explanation: "Herr Berger spricht von fünfzehn Arbeitsplätzen in seinem Betrieb.",
      },
      {
        prompt: "Menschen, die im Zentrum wohnen, sollen günstig Bus und Bahn fahren.",
        correct: "b",
        explanation: "Frau Aydin schlägt ein günstiges Ticket für Anwohner vor.",
      },
      {
        prompt: "Handwerker würden bei Einsätzen viel Zeit verlieren.",
        correct: "c",
        explanation: "Herr Berger sagt, Monteure verlieren Zeit und Aufträge, wenn sie nicht zufahren dürfen.",
      },
      {
        prompt: "In einer anderen Stadt gab es weniger Unfälle.",
        correct: "a",
        explanation: "Herr Nolte zitiert fünfzehn Prozent weniger Unfälle in einer anderen Stadt.",
      },
    ],
  },
};

const lesen: GoetheB1Set["lesen"] = {
  t1: {
    title: "Vier Wochen Deutsch in Wien",
    body: "Im April habe ich vier Wochen lang einen Sprachkurs in Wien gemacht. Die Schule hieß Haus am Gürtel und lag in einem ruhigen Hof, nicht an der Universität. Der Unterricht begann jeden Tag um neun und endete um halb eins. Am Nachmittag hatte ich ein Tandem mit Farid, der Arabisch unterrichtet und Deutsch üben wollte. Wir haben uns immer im selben Café getroffen und abwechselnd gesprochen.\n\nGewohnt habe ich bei einer Gastfamilie im vierten Stock, ohne Aufzug. Frau Leitner und ihre zwei Kinder haben abends mit mir gekocht. Ein Studentenwohnheim hatte ich vorher angeschaut, es war aber laut und schon voll. In der Klasse hat die Lehrkraft klares Hochdeutsch gesprochen. In der Pause ist sie in den Wiener Dialekt gewechselt, und ich habe oft nur die Hälfte verstanden. Das hat mich geärgert und gleichzeitig neugierig gemacht.\n\nIn der ersten Woche ist die U-Bahn gestreikt. Ich bin vierzig Minuten zu Fuß zur Schule gelaufen. Ab der zweiten Woche sind die Züge wieder gefahren, und ich habe eine Wochenkarte gekauft. Das Tandem sollte man unbedingt vor der Anreise buchen. Wer erst in Wien sucht, findet in der Ferienzeit kaum noch einen Partner. Der Kurs selbst hat sechshundert Euro gekostet, das Zimmer zweihundertfünfzig dazu. An den Wochenenden bin ich mit Farid über den Naschmarkt gelaufen und habe die Namen der Früchte laut geübt. Einmal habe ich mich in der Straßenbahn verfahren und bin erst nach drei Stationen ausgestiegen. Niemand war ungeduldig, eine Frau hat mir den richtigen Zug gezeigt. Abends habe ich die neuen Wörter in ein Heft geschrieben, sonst waren sie am nächsten Morgen weg. Die Gastmutter hat meine Sätze korrigiert, ohne laut zu lachen.\n\nAm letzten Freitag haben wir im Prater Abschied gefeiert. Ich möchte im Herbst noch einmal kommen, dann aber nur für eine Woche, um die Prüfung abzulegen. Wien bleibt für mich die Stadt, in der ich zum ersten Mal eine ganze Bestellung ohne Zettel geschafft habe.",
    example: {
      prompt: "Die Autorin hat einen Deutschkurs in Wien besucht.",
      correct: "richtig",
      explanation: "Sie schreibt, sie habe vier Wochen einen Sprachkurs in Wien gemacht.",
    },
    items: [
      {
        prompt: "Der Unterricht war am Vormittag.",
        correct: "richtig",
        explanation: "Der Kurs ging von neun bis halb eins.",
      },
      {
        prompt: "Sie hat im Studentenwohnheim gewohnt.",
        correct: "falsch",
        explanation: "Sie hat bei einer Gastfamilie gewohnt. Das Wohnheim war voll.",
      },
      {
        prompt: "In der Pause hat die Lehrkraft Dialekt gesprochen.",
        correct: "richtig",
        explanation: "Im Unterricht sprach sie Hochdeutsch, in der Pause Wiener Dialekt.",
      },
      {
        prompt: "Die U-Bahn ist den ganzen Monat ausgefallen.",
        correct: "falsch",
        explanation: "Der Streik galt nur in der ersten Woche.",
      },
      {
        prompt: "Das Tandem bucht man am besten erst vor Ort.",
        correct: "falsch",
        explanation: "Sie rät, das Tandem vor der Anreise zu buchen.",
      },
      {
        prompt: "Sie will im Herbst noch einmal nach Wien.",
        correct: "richtig",
        explanation: "Sie möchte im Herbst eine Woche zur Prüfung kommen.",
      },
    ],
  },
  t2: {
    a: {
      title: "Der Kletterboom in der Halle",
      body: "Noch vor zehn Jahren war Klettern in unserer Stadt ein Hobby für wenige. Heute stehen an Samstagen Familien vor der Halle Nord an, und die Kurse für Anfänger sind auf sechs Wochen ausgebucht. Der Verein Seilfreund hat im Frühjahr eine zweite Halle eröffnet, weil die erste am Abend immer voll war. Besonders viele Neue kommen aus Büros. Sie sagen, an der Wand vergessen sie die Bildschirmarbeit für eine Stunde.\n\nDie Trainerin Mira Solano erklärt den Erfolg so: Man braucht kein Team und keinen Platz im Freien. Ein Kurs kostet neunzig Euro im Monat, die Schuhe kann man leihen. Kinder ab acht Jahren klettern in eigenen Gruppen, Erwachsene oft nach der Arbeit. Unfälle sind selten, aber die Halle verlangt einen kurzen Test, bevor jemand allein nach oben darf.\n\nEine Tageskarte kostet zwölf Euro, wer eigene Schuhe bringt, zahlt zwei Euro weniger. Am Mittwoch gibt es eine Stunde nur für Menschen über fünfzig, die langsam starten wollen. Die Warteliste für den Anfängerkurs ist inzwischen länger als der Kurs selbst. Solano sagt, sie stelle lieber eine zusätzliche Trainerin ein, als die Gruppen zu vergrößern. Sicherheit gehe vor Tempo, auch wenn der Boom nach mehr Plätzen ruft. Nicht alle sind begeistert. Im Nachbarhaus beschweren sich Mieter über Musik und zugeparkte Höfe an den Wochenenden. Die Stadt prüft deshalb, ob ein zweiter Eingang an der Seitenstraße möglich ist. Solano hofft, dass der Boom bleibt, auch wenn die erste Neugier vorbei ist. Ihr Ziel ist kein Wettkampf, sondern ein Ort, an den Großeltern mit Enkeln kommen.",
      items: [
        {
          prompt: "Warum ist die zweite Halle entstanden?",
          a: "Die erste Halle war abends ständig voll.",
          b: "Die Stadt hat die erste Halle geschlossen.",
          c: "Die Kurse waren zu teuer geworden.",
          correct: "a",
          explanation: "Der Verein hat die zweite Halle eröffnet, weil die erste am Abend immer voll war.",
        },
        {
          prompt: "Was gilt, bevor jemand allein klettert?",
          a: "Er muss einen Wettkampf gewinnen.",
          b: "Er muss einen kurzen Test machen.",
          c: "Er muss eigene Schuhe mitbringen.",
          correct: "b",
          explanation: "Die Halle verlangt einen kurzen Test, bevor jemand allein nach oben darf. Schuhe kann man leihen.",
        },
        {
          prompt: "Worüber klagen Menschen im Nachbarhaus?",
          a: "Über zu wenig Kurse für Kinder.",
          b: "Über den hohen Monatspreis.",
          c: "Über Lärm und volle Höfe.",
          correct: "c",
          explanation: "Mieter beschweren sich über Musik und zugeparkte Höfe.",
        },
      ],
    },
    b: {
      title: "Drei Generationen unter einem Dach",
      body: "Das Haus in der Ulmenstraße sieht von außen aus wie jedes andere Reihenhaus. Drinnen leben drei Generationen der Familie Ortega. Unten wohnen die Großeltern, in der Mitte die Eltern mit zwei Kindern, oben eine kleine Einliegerwohnung für Gäste. Vor drei Jahren haben sie das Haus umgebaut, weil die Mieten in der Stadt zu hoch wurden und die Großmutter nicht mehr allein bleiben wollte.\n\nDie Küche ist gemeinsam, die Badezimmer sind getrennt. Am Sonntag wird zusammen gegessen, unter der Woche kocht jede Gruppe für sich. Der lauteste Streit gab es am Anfang um die Waschmaschine: Alle wollten abends waschen. Jetzt hängt ein Plan an der Tür, und der Frieden hält meistens. Die Kinder profitieren, weil jemand zu Hause ist, wenn die Schule früher endet.\n\nDie Großeltern holen die Kinder zweimal in der Woche von der Schule ab und essen dann mit ihnen Brot, bevor die Eltern kommen. Geld für eine zweite Miete sparen sie nach eigener Rechnung jeden Monat mehrere hundert Euro. Dafür zahlen sie gemeinsam die Heizung und streiten manchmal über die Temperatur im Flur. Ein festes Telefon im Erdgeschoss gilt für alle, die Handys bleiben privat. Besuch über Nacht schläft nur oben, nie im Wohnzimmer der Großeltern. Trotzdem ist es kein dauernder Urlaub. Die Eltern brauchen einen Abend in der Woche ohne Besuch von unten. Dafür gehen sie ins Kino, und die Großeltern hüten die Kinder. Ein Gartenzimmer bleibt absichtlich leer, damit jeder sich zurückziehen kann. Frau Ortega sagt, das Haus spare Geld und schenke Zeit. Sie würde es wieder so bauen, nur die Treppe würde sie breiter machen.",
      items: [
        {
          prompt: "Warum ist die Familie zusammengezogen?",
          a: "Weil das alte Haus zu groß war.",
          b: "Weil Mieten teuer waren und die Großmutter nicht allein bleiben sollte.",
          c: "Weil die Kinder eine neue Schule brauchten.",
          correct: "b",
          explanation: "Der Text nennt hohe Mieten und die Großmutter, die nicht mehr allein bleiben wollte.",
        },
        {
          prompt: "Was war am Anfang besonders schwierig?",
          a: "Die gemeinsame Waschmaschine.",
          b: "Das gemeinsame Badezimmer.",
          c: "Das leere Gartenzimmer.",
          correct: "a",
          explanation: "Der lauteste Streit ging um die Waschmaschine. Die Bäder sind getrennt.",
        },
        {
          prompt: "Was machen die Eltern einmal pro Woche?",
          a: "Sie waschen die Wäsche der Großeltern.",
          b: "Sie bauen die Treppe um.",
          c: "Sie gehen ins Kino und lassen die Kinder bei den Großeltern.",
          correct: "c",
          explanation: "Ein Abend in der Woche gehört den Eltern, dann gehen sie ins Kino.",
        },
      ],
    },
  },
  t3: {
    ads: [
      { id: "a", title: "Mathe am Abend", body: "Abendplus übt Mathematik online mit Erwachsenen. Brüche, Prozent und einfache Gleichungen stehen im Mittelpunkt. Der Kurs läuft dienstags und donnerstags von zwanzig bis einundzwanzig Uhr im Videoraum. Sie brauchen ein ruhiges Zimmer und ein Headset. In der Gruppe sind höchstens sechs Personen. Die Aufgaben kommen am Vortag per Mail. Ein Schnupperabend kostet nichts, danach achtzig Euro im Monat. Die Anmeldung läuft nur über die Seite Abendplus, nicht telefonisch." },
      { id: "b", title: "Deutsch am Samstag", body: "Samstagdeutsch hilft Kindern von acht bis zwölf Jahren beim Lesen und Schreiben. Wir treffen uns jeden Samstag von neun bis elf Uhr im Schulhaus an der Feldstraße, nicht bei den Familien zu Hause. Die Gruppe hat acht Kinder und zwei Betreuer. Eltern warten im Foyer. Material und ein kleines Frühstück sind im Preis von vierzig Euro im Monat enthalten. Ferien pausieren wir. Anmeldung bis Mittwoch in der Schulsekretariatskasse." },
      { id: "c", title: "Mathe vor der Schule", body: "Frühmathe ist für Jugendliche der neunten und zehnten Klasse. Wir rechnen vor Ort, nicht online, immer montags bis donnerstags von halb acht bis acht Uhr im Lernraum am Hafen. Der Kurs wiederholt Klassenarbeiten und gibt Hausaufgaben mit. Eigene Hefte bitte mitbringen. Der Monat kostet siebzig Euro. Erwachsene und Grundschulkinder nehmen wir nicht auf. Wer zweimal fehlt, verliert den Platz an die Warteliste." },
      { id: "d", title: "Englisch in der Pause", body: "Mittagenglisch ist ein Gesprächskurs für Berufstätige. Wir sprechen fünfundzwanzig Minuten, von viertel nach zwölf bis kurz vor eins, in einem Raum direkt am Hauptbahnhof. Es geht um Smalltalk, Telefon und kurze Mails, nicht um Grammatiktests. Die Gruppe hat fünf Personen. Ein Monat mit acht Treffen kostet fünfundfünfzig Euro. Essen bringen Sie selbst mit, Getränke stehen bereit. Einstieg immer am ersten Werktag des Monats." },
      { id: "e", title: "Physik in fünf Tagen", body: "Physiksprint bereitet einzeln auf eine nahende Physikprüfung vor. Fünf Tage hintereinander, jeweils zwei Stunden, bei der Tutorin zu Hause in der Gartenstraße. Kein Gruppenkurs und kein Abend im Labor. Wir üben Aufgaben aus Ihrer Schule und einen Probebogen am letzten Tag. Der Intensivblock kostet zweihundertzwanzig Euro, zahlbar im Voraus. Termine gibt es nur in der Prüfungswoche, nicht als Dauerkurs. Bitte Schulbuch mitbringen." },
      { id: "f", title: "Lesen zu Hause", body: "Lesehaus kommt zu Grundschulkindern in die Wohnung. Wir üben Lesen und erste Aufsätze, montags bis donnerstags zwischen fünfzehn und siebzehn Uhr. Eine Stunde dauert fünfundvierzig Minuten. Die Tutorin bringt Bücher mit, einen Tisch brauchen Sie. Samstage und Online-Stunden bieten wir nicht an. Zehn Stunden kosten einhundertachtzig Euro. Wir arbeiten nicht mit Jugendlichen und nicht in der Schule. Anmeldung über das Formular auf lesehaus.example." },
      { id: "g", title: "Spanisch am Wochenende", body: "Wochenendespanisch ist ein Kurs für Reisende ohne Vorkenntnisse. An einem Samstag und einem Sonntag, jeweils von zehn bis fünfzehn Uhr, lernen Sie Begrüßung, Essen bestellen und den Weg fragen. Ort ist die Volkshochschule im Bürgerhaus. Es gibt keinen Abendkurs und keinen Unterricht für Kinder. Das Wochenende kostet neunzig Euro inklusive Skript. Der nächste Termin ist in vierzehn Tagen. Bitte festes Schuhwerk, wir üben auch draußen auf dem Markt." },
      { id: "h", title: "Chemie am späten Abend", body: "Nachtchemie richtet sich an Studierende der ersten Semester. Wir wiederholen Laborwerte und Protokolle dienstags und donnerstags ab halb zehn Uhr abends auf dem Campus Süd, Raum 2.14. Der Kurs ist eine kleine Gruppe, kein Einzelunterricht und nichts für Schüler. Bitte Kittel und Schutzbrille mitbringen. Sechs Abende kosten einhundertvierzig Euro. Wer den Laborausweis nicht hat, darf den Raum nicht betreten. Anmeldung im Fachschaftsbüro bis Montag." },
      { id: "i", title: "Französisch am Montag", body: "Montagsfranzösisch ist ein langsamer Kurs für Menschen ab sechzig. Wir treffen uns jeden Montag um zehn Uhr im Gemeindehaus, neunzig Minuten, mit viel Wiederholung. Thema sind Reisen, Arztbesuch und der Markt, nicht die Schule. Online gibt es den Kurs nicht. Ein Semester mit zwölf Vormittagen kostet einhundertzehn Euro. Jüngere Teilnehmer verweisen wir an die Abendschule. Kaffee ist inklusive, Bücher leihen wir aus." },
      { id: "j", title: "Planen statt Pauken", body: "Lernlotse erklärt keinen Stoff. Wir üben, wie Jugendliche Aufgaben sortieren, Pausen setzen und einen Wochenplan halten. Die Stunde ist online oder bei der Familie, nachmittags nach Absprache, nie am Morgen. Ein Fach wie Latein, Mathe oder Chemie unterrichten wir bewusst nicht. Vier Stunden kosten einhundert Euro. Eltern dürfen die erste Sitzung hören. Wer Nachhilfe in einem Schulfach sucht, ist bei uns falsch." },
    ],
    example: {
      prompt: "Ein Erwachsener möchte abends nach der Arbeit online Mathematik üben.",
      correct: "a",
      explanation: "Abendplus ist online, abends und für Erwachsene in Mathematik.",
    },
    items: [
      {
        prompt: "Eine Mutter sucht Deutschhilfe für ihr zehnjähriges Kind, samstags am Vormittag in einer Gruppe.",
        correct: "b",
        explanation: "Samstagdeutsch ist für Kinder von acht bis zwölf, samstags von neun bis elf im Schulhaus.",
      },
      {
        prompt: "Jemand arbeitet in der Stadt und kann nur in der Mittagspause Englisch sprechen üben.",
        correct: "d",
        explanation: "Mittagenglisch ist ein kurzer Gesprächskurs am Hauptbahnhof für Berufstätige.",
      },
      {
        prompt: "Eine Schülerin braucht diese Woche Einzelunterricht in Physik, weil die Prüfung unmittelbar bevorsteht.",
        correct: "e",
        explanation: "Physiksprint ist ein Einzelblock über fünf Tage zur nahen Prüfung.",
      },
      {
        prompt: "Eltern wünschen sich nachmittags jemanden, der in der Wohnung mit dem Grundschulkind lesen übt.",
        correct: "f",
        explanation: "Lesehaus kommt nachmittags zu Grundschulkindern nach Hause.",
      },
      {
        prompt: "Ein Paar fliegt in zwei Wochen nach Spanien und sucht einen Wochenendkurs ohne Vorkenntnisse.",
        correct: "g",
        explanation: "Wochenendespanisch ist ein Wochenendkurs für Reisende ohne Vorkenntnisse.",
      },
      {
        prompt: "Ein Student braucht abends auf dem Campus Hilfe bei Chemie und Laborprotokollen.",
        correct: "h",
        explanation: "Nachtchemie ist abends auf dem Campus für Studierende.",
      },
      {
        prompt: "Jemand sucht Nachhilfe in Latein für eine Hochschulprüfung.",
        correct: "0",
        explanation: "Keine Anzeige bietet Latein. Lernlotse unterrichtet ausdrücklich kein Schulfach.",
      },
    ],
  },
  t4: {
    question: "Sollen Restaurants das Handy am Tisch verbieten?",
    proposal:
      "Im Lokal Kellerlicht sollen Gäste das Handy während des Essens in eine Box am Eingang legen. Telefonieren wäre nur draußen erlaubt. Der Wirt sagt, Gespräche am Tisch seien sonst kaum noch möglich, und das Essen werde kalt, während alle auf den Bildschirm schauen.",
    example: {
      name: "Ralf Bode",
      body: "Ich esse oft mit Freunden und merke, dass niemand mehr zuhört. Eine Box am Eingang finde ich klar und freundlich. Wer wirklich erreichbar sein muss, kann vor die Tür gehen. Ich wäre für so eine Regel und würde das Lokal gerade deshalb buchen.",
      correct: "ja",
      explanation: "Er unterstützt die Box und würde das Lokal deshalb wählen.",
    },
    comments: [
      {
        name: "Nele Kurz",
        body: "Ich war letzte Woche in einem Gasthaus, in dem schon freiwillig niemand telefoniert hat. Es war das erste Mal seit Langem, dass wir ein ganzes Essen lang einander angeschaut haben. Die Box im Kellerlicht finde ich deshalb richtig. Ausnahmen für Leute, die auf einen Anruf vom Kindergarten warten, kann man an der Tür klären. Der Normalfall sollte aber ruhig bleiben. Ich würde dort reservieren und das Handy gern abgeben. Ein Verbot klingt hart, ist aber nur eine höfliche Hausregel wie die Bitte, nicht zu rauchen.",
        correct: "ja",
        explanation: "Nele findet die Box richtig und würde dort reservieren.",
      },
      {
        name: "Osman Demir",
        body: "Ich arbeite im Bereitschaftsdienst und kann das Telefon nicht weglegen. Eine Pflichtbox würde mich aussperren, obwohl ich gern in kleinen Lokalen esse. Der Wirt kann Gäste bitten, leise zu sein, aber ein Verbot trifft die Falschen. Viele schreiben nur kurz, dass sie später kommen, und legen das Gerät wieder weg. Dafür braucht niemand eine Schachtel am Eingang. Ich bin gegen die Regel und würde ausweichen. Wer Stille sucht, kann das sagen, ohne allen anderen den Kontakt zur Familie zu nehmen.",
        correct: "nein",
        explanation: "Osman lehnt die Pflichtbox ab, weil er erreichbar bleiben muss.",
      },
      {
        name: "Pia Wendt",
        body: "Als Servicekraft sehe ich jeden Abend dasselbe Bild. Die Vorspeise steht da, und drei Leute filmen, statt zu probieren. Danach beschweren sie sich, dass etwas kalt ist. Eine Box würde uns den Abend leichter machen und den Gästen auch. Ich bin klar für den Vorschlag des Kellerlichts. Wer ein Foto vom Teller will, kann es in der ersten Minute machen und das Handy dann abgeben. Das ist kein Verlust. Restaurants dürfen Regeln haben, so wie sie Öffnungszeiten haben.",
        correct: "ja",
        explanation: "Pia ist als Servicekraft klar für die Box.",
      },
      {
        name: "Hugo Stein",
        body: "Ich verstehe den Wunsch nach Ruhe, aber die Box geht zu weit. Ein Handy ist heute Fahrkarte, Stadtplan und Bezahlkarte. Wenn ich es am Eingang abgebe, stehe ich nach dem Essen ohne Heimweg da, falls die Bahn ausfällt. Der Wirt sollte Schilder aufstellen und bei lautem Telefonieren eingreifen. Ein allgemeines Verbot behandelt alle Gäste wie ungezogene Kinder. Ich lehne den Vorschlag ab. Höflichkeit erreicht man durch Bitten, nicht durch Einsammeln der Geräte.",
        correct: "nein",
        explanation: "Hugo lehnt das Einsammeln ab und will nur eine Bitte.",
      },
      {
        name: "Marit Claus",
        body: "Meine Eltern sind schwerhörig und lesen am Tisch lieber mit, was die Enkel schreiben, statt zu raten. Trotzdem finde ich die Idee gut, wenn die Box freiwillig für einen Teil des Raums gilt und ein anderer Teil normal bleibt. Das Kellerlicht könnte genau das anbieten: ein stilles Zimmer ohne Geräte und ein Zimmer mit Handy. Ich wäre für diesen Vorschlag und würde das stille Zimmer buchen. So zwingt man niemanden und gibt denen, die Ruhe wollen, einen echten Platz. Das ist für mich ein faires Angebot.",
        correct: "ja",
        explanation: "Marit unterstützt ein stilles Zimmer und würde es buchen.",
      },
      {
        name: "Svenja Roth",
        body: "Ich organisiere abends noch Schichten für ein Café und muss Nachrichten lesen, sonst fehlt am nächsten Morgen jemand. Ein Lokal, das mir das Handy wegnimmt, kann ich geschäftlich nicht nutzen, auch nicht zum Geburtstag meiner Schwester. Der Vorschlag klingt gemütlich, passt aber nicht zu Leuten mit Verantwortung nach Feierabend. Ich bin dagegen. Besser wäre eine Ecke ohne Telefon und der Rest ohne Regel. Wer freiwillig abgibt, darf das tun. Ein Zwang schreckt Gäste ab, die das Lokal sonst gern hätten.",
        correct: "nein",
        explanation: "Svenja ist dagegen, weil sie abends erreichbar sein muss.",
      },
      {
        name: "Kenan Aydin",
        body: "Mich stört nicht das Handy, mich stören laute Gespräche ohne Punkt. Eine Box löst das nicht, sie vertreibt nur jüngere Gäste, die Preise vergleichen oder den Weg zeigen. Ich esse gern und bezahle gern, aber ich lasse mich nicht entmündigen. Der Wirt kann um eine mittlere Lautstärke bitten. Ein Verbot am Tisch finde ich übertrieben und unpraktisch. Deshalb stimme ich dagegen. Wenn Kellerlicht das wirklich einführt, reserviere ich woanders, und zwar in einem Haus, das Erwachsene wie Erwachsene behandelt.",
        correct: "nein",
        explanation: "Kenan findet das Verbot übertrieben und würde woanders reservieren.",
      },
    ],
  },
  t5: {
    title: "Einlass im städtischen Bürgeramt",
    body: "Das Bürgeramt im Rathaus ist eine städtische Stelle. Ohne Termin bearbeiten die Schalter nur kurze Auskünfte und das Abholen fertiger Formulare. Für einen Reisepass, eine Anmeldung oder eine Beglaubigung brauchen Sie einen Termin. Diesen buchen Sie online oder am Automaten in der Halle. Kommen Sie höchstens zehn Minuten zu spät. Danach verfällt der Termin, und Sie müssen einen neuen Tag wählen. Wer früher da ist, wartet auf den Nummernaufruf und geht nicht selbst an die Tür.\n\nKinder dürfen mit in den Warteraum. Kinderwagen bleiben im Erdgeschoss neben der Garderobe, damit die Gänge frei bleiben. Spielzeug mit Ton ist nicht erlaubt. Dokumente zeigen Sie im Original, Kopien allein reichen nicht. Füllen Sie Anträge zu Hause aus. Am Schalter gibt es keine Beratung, die länger als der Termin ist.\n\nBezahlt wird am Schalter nur mit Karte. Bargeld nimmt die Cafeteria im Nebenraum, nicht das Amt. Fotos für den Pass macht ein Automat neben dem Eingang, nicht der Mitarbeiter. Taschen werden an der Schleuse kurz geöffnet. Große Koffer und Fahrräder müssen draußen bleiben. Tiere sind nicht erlaubt, außer Assistenzhunde. Die Sprechzeit endet um fünfzehn Uhr, auch wenn noch Menschen im Flur stehen. Informationen zu Öffnungszeiten stehen auf der städtischen Seite, nicht an der Glastür. Wer einen Dolmetscher braucht, meldet das bei der Terminbuchung, nicht erst am Schalter. Der Warteraum hat einen niedrigen Tresen für Rollstühle. An Feiertagen bleibt das Amt geschlossen, der Automat in der Halle nimmt aber weiter Termine an. Nummern, die aufgerufen wurden, erscheinen auf einem Bildschirm über der Tür. Bitte sprechen Sie leise, Telefongespräche gehören vor das Gebäude. Fundsachen liegen drei Wochen im Pförtnerraum und gehen danach an das Fundbüro der Stadt. Der Einlass endet fünfzehn Minuten vor Schluss, damit der letzte Termin noch im Raum ankommt.",
    items: [
      {
        prompt: "Wofür braucht man einen Termin?",
        a: "Für kurze Auskünfte am Schalter.",
        b: "Für Reisepass, Anmeldung oder Beglaubigung.",
        c: "Für das Abholen fertiger Formulare.",
        correct: "b",
        explanation: "Pass, Anmeldung und Beglaubigung gehen nur mit Termin. Auskünfte und fertige Formulare nicht.",
      },
      {
        prompt: "Was passiert, wenn man zu spät kommt?",
        a: "Man wartet zehn Minuten und wird dann bevorzugt.",
        b: "Man darf ohne Nummer direkt an die Tür gehen.",
        c: "Nach zehn Minuten verfällt der Termin.",
        correct: "c",
        explanation: "Mehr als zehn Minuten Verspätung lassen den Termin verfallen.",
      },
      {
        prompt: "Was gilt für Kinderwagen?",
        a: "Sie bleiben im Erdgeschoss an der Garderobe.",
        b: "Sie dürfen mit in den Schalterraum.",
        c: "Sie sind im ganzen Haus verboten.",
        correct: "a",
        explanation: "Kinder dürfen mit, der Wagen bleibt unten an der Garderobe.",
      },
      {
        prompt: "Wie bezahlt man die Gebühr am Schalter?",
        a: "Nur bar.",
        b: "Nur mit Karte.",
        c: "Bar oder in der Cafeteria für das Amt.",
        correct: "b",
        explanation: "Am Schalter nur Karte. Bargeld gilt nur in der Cafeteria, nicht für das Amt.",
      },
    ],
  },
};

const schreiben: GoetheB1Set["schreiben"] = {
  t1: {
    title: "E-Mail über ein Festival",
    situation: "Sie waren am Wochenende auf einem Festival. Schreiben Sie eine E-Mail an Ihre Freundin Lea. Schreiben Sie etwas zu allen drei Punkten.",
    bullets: ["was Ihnen auf dem Festival gefallen hat", "was schwierig war", "was Sie für das nächste Jahr vorschlagen"],
    signals: [
      ["gefallen", "toll", "schön", "super", "musik", "bühne"],
      ["schwer", "schwierig", "problem", "laut", "regen", "schlange", "voll"],
      ["nächst", "vorschla", "sollte", "könnte", "besser", "idee"],
    ],
    structureHint: "Beginnen Sie mit einer Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
  },
  t2: {
    title: "Online kaufen oder Laden um die Ecke",
    situation: "Sie lesen einen Beitrag im Gästebuch der Stadtzeitung. Schreiben Sie Ihre Meinung zum Thema Online-Shopping und kleine Geschäfte, etwa 80 Wörter. Gehen Sie auf den Beitrag ein.",
    post: {
      author: "Tarik Holm",
      date: "12. März",
      time: "19:40",
      text: "Ich kaufe seit zwei Jahren nur noch im Internet. Die kleinen Läden in meiner Straße schließen um achtzehn Uhr, und ich komme erst um neunzehn Uhr aus der Arbeit. Online ist die Ware günstiger, der Vergleich ist leicht, und das Paket steht abends vor der Tür. Ein Geschäft um die Ecke kann mir nicht dasselbe bieten. Wer den Laden retten will, muss die Öffnungszeiten ändern, nicht die Kunden belehren. Bis dahin bleibt mein Geld im Netz.",
    },
    signals: [
      ["online", "internet", "paket"],
      ["geschäft", "laden", "laden"],
      ["weil", "denn", "meiner meinung", "finde", "glaube"],
      ["tarik", "holm"],
    ],
  },
  t3: {
    title: "Nachricht an Herrn Fink",
    situation: "Sie feiern am Samstag in Ihrer Wohnung eine Party. Schreiben Sie eine kurze Nachricht an Ihren Nachbarn Herrn Fink.",
    bullets: ["wann die Party stattfindet", "Entschuldigung für den Lärm", "bis wann es wieder leise wird"],
    signals: [
      ["samstag"],
      ["entschuld", "verzeih", "lärm", "laut", "ruhe", "stör"],
      ["uhr", "leise", "ende", "schluss", "vorbei"],
    ],
  },
};

const sprechen: GoetheB1Set["sprechen"] = {
  t1: {
    title: "Gemeinsam planen",
    boxTitle: "Ein Radausflug am Wochenende",
    situation: "Sie möchten mit Ihrer Partnerin am Wochenende einen Radausflug machen. Planen Sie gemeinsam.",
    prompts: [
      "Wann und wo treffen Sie sich?",
      "Welche Strecke möchten Sie fahren?",
      "Was nehmen Sie mit?",
      "Was machen Sie, wenn das Wetter schlecht ist?",
    ],
    partnerName: "Nora",
    opener: "Hallo! Hast du am Wochenende Zeit? Ich möchte gern einen Radausflug machen.",
  },
  t2: {
    topicA: {
      id: "online-lernen",
      title: "Ist Online-Lernen so gut wie ein Kurs?",
      talk: [
        "Ich spreche heute über die Frage, ob Online-Lernen so gut ist wie ein Kurs im Raum. Zuerst sage ich, was ich damit meine, dann kommt ein Beispiel aus meinem Leben, danach die Lage bei uns, dann Vorteile und Nachteile, und am Ende meine Meinung.",
        "Ich habe selbst einen Deutschkurs am Bildschirm gemacht, zweimal in der Woche am Abend. Die Lehrkraft war gut vorbereitet, und ich musste nicht durch die Stadt fahren. Trotzdem habe ich in der dritten Woche oft nur zugehört und die Kamera ausgelassen. Im Präsenzkurs davor habe ich mehr gesprochen, weil mich die anderen direkt angeschaut haben.",
        "In meiner Stadt gibt es beide Angebote. Die Volkshochschule ist abends voll, die Online-Gruppen sind günstiger und starten jede Woche neu. Viele Berufstätige wählen den Bildschirm, weil die Kinder schon schlafen und der Weg wegfällt. Wer neu in der Stadt ist, lernt die anderen im Raum aber schneller kennen.",
        "Online spart Zeit und Geld und passt zu unregelmäßigen Diensten. Man kann eine Stunde wiederholen. Der Nachteil ist die Einsamkeit und die leichte Ablenkung durch das eigene Zimmer. Ein Kurs vor Ort gibt Pausen, in denen man wirklich redet. Ich finde Online-Lernen gut als Ergänzung, aber nicht als Ersatz, wenn man sprechen lernen will.",
        "Deshalb sage ich: Für Grammatik reicht der Bildschirm oft. Für Mut und Aussprache brauche ich Menschen im Raum. Danke fürs Zuhören. Ich höre gern, wie Sie das sehen.",
      ],
    },
    topicB: {
      id: "regional-kaufen",
      title: "Sollte man Lebensmittel nur regional kaufen?",
      talk: [
        "Mein Thema ist die Frage, ob man Lebensmittel nur aus der Region kaufen sollte. Ich erkläre zuerst den Begriff, dann ein Beispiel, dann die Situation bei uns, danach Plus und Minus, und zuletzt meine Meinung.",
        "Im letzten Winter habe ich einen Monat lang nur eingekauft, was aus weniger als hundert Kilometern kam. Kartoffeln, Äpfel und Brot waren leicht. Kaffee, Reis und Zitrusfrüchte habe ich vermisst. Der Wochenmarkt war freundlich, aber donnerstags schon um sechzehn Uhr leer, und ich arbeite bis siebzehn Uhr.",
        "Bei uns in der Stadt gibt es einen Markt, Hofläden und gleichzeitig Supermärkte mit Ware aus der ganzen Welt. Viele Familien achten auf den Preis, nicht auf die Entfernung. In den Dörfern rundherum finden Höfe kaum Nachwuchs, obwohl die Stadt gern regional essen würde.",
        "Regional kaufen hält Wege kurz und unterstützt Betriebe, die man kennt. Das ist ein klarer Vorteil für die Landschaft. Der Nachteil ist das kleinere Angebot im Winter und oft der höhere Preis. Nicht jeder kann nur saisonal kochen. Ich finde die Idee gut, aber das Wort nur ist zu streng.",
        "Mein Schluss: So viel wie möglich aus der Nähe, und ein paar Dinge von weiter weg, wenn sie fair erzeugt sind. Danke. Ich bin gespannt auf Ihre Erfahrung.",
      ],
    },
  },
  t3: {
    followups: {
      "online-lernen": "Glauben Sie, dass Anfänger online schneller aufgeben als in einem Kursraum?",
      "regional-kaufen": "Wie wichtig ist Ihnen der Preis, wenn Sie zwischen Markt und Supermarkt wählen?",
    },
  },
};

export const goetheB1Set: GoetheB1Set = { topics: GOETHE_B1_TOPICS[5], hoeren, lesen, schreiben, sprechen };
