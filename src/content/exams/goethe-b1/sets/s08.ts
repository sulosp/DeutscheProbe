import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

const hoeren: GoetheB1Set["hoeren"] = {
  t1: {
    example: {
      situation: "Sie hören eine Nachricht aus einer Autowerkstatt.",
      speaker: { id: "bsp", name: "Frau Sina Polt", gender: "f", role: "announcer" },
      scene: "phone",
      lines: [
        "Werkstatt Polt, hier spricht Sina Polt. Ihr Wagen ist fertig, die Bremsen sind neu und die Inspektion ist abgeschlossen. Abholen können Sie ihn ab morgen vierzehn Uhr, heute schaffen wir die Übergabe nicht mehr. Bitte kommen Sie nicht nach der Probefahrt heute, die findet intern statt. Die Rechnung liegt bei dreihundertzwanzig Euro, bitte mit Karte, bar haben wir kaum Wechselgeld. Der Ersatzwagen muss morgen früh zurück, nicht erst am Freitag. Parken Sie im Hof, die Straße wird gereinigt. Ich bin bis siebzehn Uhr in der Halle und lege den Schlüssel an die Theke.",
      ],
      rf: {
        prompt: "Sie hören eine Nachricht aus einer Werkstatt.",
        correct: "richtig",
        explanation: "Die Werkstatt meldet, dass der Wagen fertig ist und abgeholt werden kann.",
      },
      mc: {
        prompt: "Wann kann der Kunde den Wagen abholen?",
        a: "ab morgen vierzehn Uhr",
        b: "nach der Probefahrt heute",
        c: "erst am Freitag",
        correct: "a",
        explanation: "Die Abholung ist ab morgen vierzehn Uhr. Heute nicht, und der Freitag gilt nur für die Rückgabe des Ersatzwagens.",
      },
    },
    texts: [
      {
        situation: "Sie hören eine Warnung im Radio.",
        speaker: { id: "a", name: "Herr Malte Grewe", gender: "m", role: "announcer" },
        scene: "radio",
        lines: [
          "Achtung, eine Warnung des Gesundheitsamtes vor der Hitze. Morgen werden bis zu fünfunddreißig Grad erwartet, in der Stadt noch mehr zwischen den Häusern. Bitte trinken Sie Wasser, nicht nur Kaffee, und bleiben Sie zwischen zwölf und sechzehn Uhr im Schatten. Lassen Sie niemanden im geparkten Auto, auch nicht für fünf Minuten. Ältere Menschen und kleine Kinder sind besonders gefährdet. Die Brunnen in der Innenstadt laufen, die Hallenbäder haben bis zwanzig Uhr offen. Sport im Freien sollten Vereine auf den Abend legen, nicht in die Mittagsglut. Ein nasses Tuch vor dem Fenster hilft in Wohnungen ohne Rollladen. Die Hitze dauert voraussichtlich drei Tage.",
        ],
        rf: {
          prompt: "Sie hören eine Warnung vor Hitze.",
          correct: "richtig",
          explanation: "Das Gesundheitsamt warnt vor hohen Temperaturen und gibt Verhaltenstipps.",
        },
        mc: {
          prompt: "Was soll man in der Mittagszeit tun?",
          a: "im Schatten bleiben",
          b: "Sport im Freien",
          c: "im geparkten Auto",
          correct: "a",
          explanation: "Zwischen zwölf und sechzehn Uhr soll man im Schatten bleiben. Sport im Freien und Warten im Auto werden abgeraten.",
        },
      },
      {
        situation: "Sie hören eine Nachricht der Vermieterin auf der Mailbox.",
        speaker: { id: "b", name: "Frau Grete Aigner", gender: "f", role: "character", accent: "at" },
        scene: "phone",
        lines: [
          "Guten Tag, hier ist Ihre Vermieterin Grete Aigner. Die Heizung in Ihrer Wohnung wird nicht morgen repariert. Der Monteur kommt erst am Donnerstag zwischen neun und zwölf. Bitte seien Sie dann zu Hause oder legen Sie den Schlüssel bei mir im Erdgeschoss ab, Briefkasten reicht nicht. Die Kosten trägt der Eigentümer, nicht Sie, sofern Sie nichts selbst aufgeschraubt haben. Das Bad können Sie weiter nutzen, nur die Heizung bleibt bis Donnerstag aus. Rufen Sie mich heute Abend zurück, ich bin bis einundzwanzig Uhr in der Wohnung nebenan. Morgen früh bin ich auf dem Amt und nicht erreichbar.",
        ],
        rf: {
          prompt: "Die Heizung wird morgen repariert.",
          correct: "falsch",
          explanation: "Morgen kommt niemand. Der Monteur ist am Donnerstag zwischen neun und zwölf da.",
        },
        mc: {
          prompt: "Wann kommt der Monteur?",
          a: "morgen",
          b: "heute Abend",
          c: "am Donnerstag zwischen neun und zwölf",
          correct: "c",
          explanation: "Der Termin ist Donnerstag zwischen neun und zwölf. Heute Abend soll die Mieterin nur zurückrufen.",
        },
      },
      {
        situation: "Sie hören Tipps im Radio.",
        speaker: { id: "c", name: "Herr Uwe Feldmann", gender: "m", role: "announcer" },
        scene: "radio",
        lines: [
          "Marktradio, Uwe Feldmann mit Tipps für den Wochenmarkt am Samstag auf dem Holzplatz. Kommen Sie früh: Um acht sind die Beeren noch da, um elf ist die gute Ware oft weg. Der Sonntag ist kein Markttag, die Stände bauen samstags um dreizehn ab und fegen den Platz. Bringen Sie eine eigene Tasche mit, Tüten gibt es nur noch an zwei Ständen und sie kosten extra. Der Käsewagen steht neu am Brunnen, nicht mehr an der Kirche. Bargeld ist sicherer, nicht jeder Stand nimmt Karte. Ein Konzert gibt es auf dem Platz nicht, nur den normalen Marktlärm und manchmal eine Ziehharmonika. Wir sehen uns am Samstag, nicht am Sonntag.",
        ],
        rf: {
          prompt: "Sie hören Tipps für ein Konzert.",
          correct: "falsch",
          explanation: "Die Tipps gelten dem Wochenmarkt. Ein Konzert findet auf dem Platz nicht statt.",
        },
        mc: {
          prompt: "Wann sind die Beeren noch zu haben?",
          a: "am Sonntag",
          b: "um acht",
          c: "um dreizehn",
          correct: "b",
          explanation: "Um acht sind die Beeren noch da. Um elf wird es knapp, um dreizehn bauen die Stände ab, sonntags ist kein Markt.",
        },
      },
      {
        situation: "Sie hören eine Durchsage am Bahnhof.",
        speaker: { id: "d", name: "Frau Lena Zurbriggen", gender: "f", role: "announcer", accent: "ch" },
        scene: "station",
        lines: [
          "Achtung auf Gleis vier, hier spricht Lena Zurbriggen. Der Regionalzug nach Hof, planmäßig sechzehn Uhr zwanzig, hat heute zwanzig Minuten Verspätung. Er fährt also gegen sechzehn Uhr vierzig ab und nicht zur gewohnten Minute. Der Grund ist eine Stellwerkstörung in Marktredwitz, nicht ein Defekt an diesem Zug. Reservierte Plätze bleiben gültig, bitte steigen Sie trotzdem zügig ein. Der Speisewagen fehlt heute, versorgen Sie sich am Kiosk auf dem Bahnsteig. Der Anschluss in Hof zum Nachtzug wird voraussichtlich gehalten, Sie müssen nicht umplanen. Wir bitten, die Türen freizuhalten und den Mittelgang nicht mit Koffern zu sperren.",
        ],
        rf: {
          prompt: "Der Zug nach Hof hat Verspätung.",
          correct: "richtig",
          explanation: "Der Zug hat zwanzig Minuten Verspätung wegen einer Stellwerkstörung.",
        },
        mc: {
          prompt: "Wie groß ist die Verspätung?",
          a: "zwanzig Minuten",
          b: "Anschluss in Hof",
          c: "Defekt an diesem Zug",
          correct: "a",
          explanation: "Die Verspätung beträgt zwanzig Minuten. Ein Defekt am Zug liegt nicht vor, der Anschluss wird gehalten.",
        },
      },
      {
        situation: "Sie hören eine Meldung im Radio.",
        speaker: { id: "e", name: "Herr Pirmin Hauser", gender: "m", role: "announcer" },
        scene: "radio",
        lines: [
          "Nachricht aus dem Rathaus zur Wahl am Freitag. Der Jugendrat wird neu gewählt. Wählen dürfen Jugendliche von vierzehn bis siebzehn Jahren, die in der Stadt gemeldet sind und am Freitag Zeit haben. Erwachsene ab achtzehn wählen hier nicht mit, für sie ist der Gemeinderat im Herbst zuständig. Die Wahl ist in der Aula der Gesamtschule, von zehn bis sechzehn Uhr, ein Ausweis ist mitzubringen. Gewählt werden neun Sitze, nicht drei, wie in einem früheren Entwurf. Die Kandidatinnen stellen sich am Mittwoch in der großen Pause vor. Das Ergebnis steht am Freitagabend auf der städtischen Seite, nicht erst in der Wochenzeitung.",
        ],
        rf: {
          prompt: "Sie hören eine Meldung über eine Wahl.",
          correct: "richtig",
          explanation: "Die Meldung erklärt die Wahl des Jugendrats am Freitag.",
        },
        mc: {
          prompt: "Wer darf bei dieser Wahl abstimmen?",
          a: "Erwachsene ab achtzehn",
          b: "nur drei Sitze",
          c: "Jugendliche von vierzehn bis siebzehn",
          correct: "c",
          explanation: "Wahlberechtigt sind Jugendliche von vierzehn bis siebzehn. Erwachsene wählen den Gemeinderat, drei Sitze waren nur ein alter Entwurf.",
        },
      },
    ],
  },
  t2: {
    situation: "Sie nehmen an einer Führung in einer Glasbläserei im Bayerischen Wald teil.",
    speaker: { id: "lindner", name: "Herr Xaver Lindner", gender: "m", role: "character" },
    lines: [
      "Grüß Gott, ich bin Xaver Lindner und führe Sie heute durch unsere Glasbläserei. Die Werkstatt steht auf dem Hügel über dem Ort, nicht im Tal an der Straße und auch nicht im Museum in der Stadt. Der Weg vom Parkplatz ist kurz, aber er steigt an, nehmen Sie sich Zeit.",
      "Zum Preis, damit es gleich klar ist: Erwachsene zahlen fünfzehn Euro, Jugendliche zehn Euro, Kinder bis zwölf Jahre acht Euro. Familienkarten gibt es nicht. Bitte zahlen Sie an der Kasse vor der Tür, in der Halle selbst nehmen wir kein Geld an.",
      "Drinnen dürfen Sie nur zuschauen und danach kaufen. Selbst ein Glas blasen bieten wir in dieser Stunde nicht an, das ist ein Kurs am Samstag für vier Personen. Die Öfen anfassen ist verboten, das Glas darin hat über tausend Grad, auch der Rand ist heiß.",
      "Die Vorführung dauert vierzig Minuten, nicht eine Stunde und nicht den ganzen Nachmittag. Danach haben Sie Zeit im kleinen Laden. Wer den Bus um halb vier zurück ins Tal braucht, schafft den Einkauf noch, wenn wir pünktlich beginnen.",
      "Jetzt die Regel, auf die unser Service besteht: feste Schuhe und keine weiten Ärmel. Sandalen bleiben draußen, weite Ärmel binden Sie hoch oder ziehen eine Jacke aus. Kinderwagen bis an den Ofen stellen Sie bitte nicht ab, der Wagen bleibt im Vorraum. Fotos mit Blitz sind untersagt, ohne Blitz dürfen Sie von der markierten Linie aus fotografieren.",
      "Ich zeige Ihnen zuerst die Pfeife, dann die Form und am Ende den Kühlofen, in dem die Stücke langsam hart werden. Fragen stellen Sie nach jedem Abschnitt, nicht mitten im Drehen, da höre ich schlecht. Wer empfindlich auf Hitze reagiert, setzt sich auf die Bank an der Tür, dort ist es kühler.",
      "Im Laden finden Sie Trinkgläser, Kugeln für den Baum und ein paar Einzelstücke mit kleinen Fehlern, die günstiger sind. Einpacken tun wir in Papier, eine Tasche können Sie leihen und am Parkplatz in die Kiste legen. Karte und Bargeld nehmen wir dort beide.",
      "Wenn eine Schulklasse dabei ist, bleiben die Lehrkräfte bei den Kindern, ich kann nicht gleichzeitig erklären und auf jede Hand achten. Zum Schluss gibt es einen Blick in den Scherbenhof, dort wird Altglas sortiert und später wieder geschmolzen. Ich freue mich, wenn Sie leise zuschauen und die Hitze ernst nehmen.",
    ],
    items: [
      {
        prompt: "Wo steht die Werkstatt?",
        a: "im Tal an der Straße",
        b: "auf dem Hügel über dem Ort",
        c: "im Museum in der Stadt",
        correct: "b",
        explanation: "Die Werkstatt ist auf dem Hügel. Tal und Museum nennt der Führer nur als Orte, die es nicht sind.",
      },
      {
        prompt: "Was zahlen Erwachsene?",
        a: "fünfzehn Euro",
        b: "zehn Euro",
        c: "acht Euro",
        correct: "a",
        explanation: "Erwachsene zahlen fünfzehn Euro, Jugendliche zehn, Kinder acht.",
      },
      {
        prompt: "Was dürfen die Besucher in der Halle tun?",
        a: "selbst ein Glas blasen",
        b: "die Öfen anfassen",
        c: "nur zuschauen und danach kaufen",
        correct: "c",
        explanation: "In der Führung wird nur zugeschaut und danach eingekauft. Blasen und Anfassen sind ausgeschlossen.",
      },
      {
        prompt: "Wie lange dauert die Vorführung?",
        a: "eine Stunde",
        b: "vierzig Minuten",
        c: "den ganzen Nachmittag",
        correct: "b",
        explanation: "Die Vorführung dauert vierzig Minuten, nicht eine Stunde und nicht den Nachmittag.",
      },
      {
        prompt: "Welche Regel gilt in der Nähe des Ofens?",
        a: "feste Schuhe und keine weiten Ärmel",
        b: "Kinderwagen bis an den Ofen",
        c: "Fotos mit Blitz",
        correct: "a",
        explanation: "Pflicht sind feste Schuhe und keine weiten Ärmel. Kinderwagen und Blitz sind nicht erlaubt.",
      },
    ],
  },
  t3: {
    situation: "Sie sitzen in einem Schnellrestaurant und hören drei Jugendliche über eine Klassenfahrt streiten.",
    speakers: [
      { id: "aylin", name: "Aylin", gender: "f", role: "character" },
      { id: "ben", name: "Ben", gender: "m", role: "character" },
      { id: "pia", name: "Pia", gender: "f", role: "character" },
    ],
    lines: [
      { speaker: "aylin", text: "Könnt ihr aufhören, mit den Pommes zu werfen? Wir müssen die Klassenfahrt klären, Frau Brandt will die Liste morgen." },
      { speaker: "ben", text: "Ich bin immer noch für die Berge. Wandern, Hütte, kein Sand in den Schuhen. Das Meer ist doch jedes Jahr dasselbe." },
      { speaker: "pia", text: "Ben, die Klasse hat schon abgestimmt. Die Fahrt geht ans Meer, nicht in die Berge. Dein Vorschlag hat verloren, auch wenn er schöner klang." },
      { speaker: "aylin", text: "Genau. Zwölf Stimmen für die Küste, sieben für die Hütte. Damit ist es entschieden, wir schreiben nicht noch einmal ab." },
      { speaker: "ben", text: "Dann wenigstens am Freitag los, damit wir den Samstag ganz haben. Frau Brandt hat Freitag in der Stunde gesagt." },
      { speaker: "pia", text: "Das war nur ein Gedanke. Im Brief steht Donnerstag, Abfahrt um sieben am Schulhof. Freitag wäre zu spät für die Jugendherberge." },
      { speaker: "aylin", text: "Donnerstag bis Samstag, drei Tage, nicht ein Tagesausflug. Wer das noch für einen Ausflug hält, hat den Brief nicht gelesen." },
      { speaker: "ben", text: "Drei Tage am Meer ohne Wanderung. Na gut. Wer sammelt das Geld, du oder ich? Ich kann die Umschläge machen." },
      { speaker: "aylin", text: "Ich sammle das Geld, das habe ich Frau Brandt schon zugesagt. Du machst die Umschläge, aber anfassen tue ich die Scheine selbst." },
      { speaker: "pia", text: "Und die Einverständniserklärung habe ich schon abgegeben, gestern im Sekretariat. Meine Mutter hat unterschrieben, ohne zu meckern." },
      { speaker: "ben", text: "Meine liegt noch zu Hause. Ich dachte, wir geben sie alle zusammen am Freitag ab. Das war der Plan, oder?" },
      { speaker: "aylin", text: "Der Plan ist geplatzt. Abgabe ist morgen, Mittwoch, in der großen Pause. Wer freitags kommt, ist zu spät und fährt nicht mit." },
      { speaker: "pia", text: "Die Unterkunft ist die Jugendherberge direkt am Deich, Vierbettzimmer. Ein Hotel war zu teuer, das hat die Stufe abgelehnt." },
      { speaker: "ben", text: "Vier Betten, hoffentlich mit jemand Ruhigem. Ich schnarche nicht, das sagt jedenfalls mein Bruder, und der lügt nur manchmal." },
      { speaker: "aylin", text: "Wir essen hier zu Ende und gehen dann zur Bücherei, nicht noch nach Hause kochen. Der Topf zu Hause war die Idee von gestern, heute sind die Burger schon bestellt." },
      { speaker: "pia", text: "Gut. Ich hole noch Wasser. Ben, schreib deiner Mutter heute, nicht morgen früh in der Bahn. Sonst fehlt die Unterschrift." },
      { speaker: "ben", text: "Mache ich nach dem Essen. Und ich höre auf, von der Hütte zu reden. Die Berge heben wir uns für eine andere Fahrt auf, nicht für diese." },
      { speaker: "aylin", text: "Danke. Packliste kommt in die Gruppe: Regenjacke, feste Schuhe, keine Drohnen. Frau Brandt hat Drohnen ausdrücklich verboten." },
      { speaker: "pia", text: "Und Medikamente in einer Tüte mit Namen. Ich hatte letztes Jahr nichts dabei und habe gehustet wie ein Motor." },
      { speaker: "ben", text: "Dann ist Donnerstag der Tag, das Meer der Ort, Aylin das Geld und Pia schon fertig mit dem Zettel. Ich bin der mit der Hausaufgabe heute Abend." },
      { speaker: "aylin", text: "So ist es. Jetzt esst, bevor die Pommes kalt sind und wir uns über den nächsten Punkt streiten." },
      { speaker: "pia", text: "Einverstanden. Und niemand erzählt Frau Brandt, dass wir das im Schnellrestaurant geplant haben. Sie denkt, wir sitzen in der Aula." },
    ],
    items: [
      {
        prompt: "Die Klasse fährt ans Meer.",
        correct: "richtig",
        explanation: "Die Abstimmung ist für die Küste ausgegangen, nicht für die Berge.",
      },
      {
        prompt: "Die Abfahrt ist am Freitag.",
        correct: "falsch",
        explanation: "Freitag war nur ein Gedanke. Im Brief steht Donnerstag.",
      },
      {
        prompt: "Pia hat ihre Einverständniserklärung schon abgegeben.",
        correct: "richtig",
        explanation: "Pia hat den Zettel gestern im Sekretariat abgegeben.",
      },
      {
        prompt: "Ben sammelt das Geld für die Fahrt.",
        correct: "falsch",
        explanation: "Aylin sammelt das Geld. Ben wollte nur die Umschläge machen.",
      },
      {
        prompt: "Sie kochen nach dem Gespräch noch zu Hause.",
        correct: "falsch",
        explanation: "Das Kochen war der Plan von gestern. Heute essen sie bereits im Restaurant.",
      },
      {
        prompt: "Die Klasse übernachtet in einer Jugendherberge.",
        correct: "richtig",
        explanation: "Pia sagt, die Unterkunft sei die Jugendherberge am Deich.",
      },
      {
        prompt: "Die Fahrt dauert nur einen Tag.",
        correct: "falsch",
        explanation: "Es sind drei Tage, von Donnerstag bis Samstag, kein Tagesausflug.",
      },
    ],
  },
  t4: {
    situation: "Sie hören eine Diskussion im Radio. Die Sendung heißt Sport am Sonntag und fragt, ob Leistungssport für Kinder gut ist.",
    speakers: [
      { id: "mod", name: "Frau Jana Roth", gender: "f", role: "moderator" },
      { id: "stahl", name: "Herr Viktor Stahl", gender: "m", role: "guest" },
      { id: "timo", name: "Timo Albrecht", gender: "m", role: "guest" },
    ],
    options: [
      { id: "a", label: "Frau Roth" },
      { id: "b", label: "Herr Stahl" },
      { id: "c", label: "Timo Albrecht" },
    ],
    example: {
      prompt: "Ein Teil der Kinder trainiert in der Woche sehr viele Stunden.",
      correct: "a",
      explanation: "Frau Roth nennt bis zu acht Stunden Training in der Woche.",
    },
    lines: [
      { speaker: "mod", text: "Guten Morgen zu Sport am Sonntag. Ich bin Jana Roth. Heute geht es um Leistungssport für Kinder. Eine Zahl zum Anfang: In einigen Vereinen trainieren Kinder schon mit zwölf Jahren bis zu acht Stunden in der Woche, Wettkampf nicht mitgezählt. Bei mir sind der Trainer Viktor Stahl und Timo Albrecht, zwanzig Jahre alt, der seit dem zwölften Lebensjahr im Kader einer Mannschaft steht." },
      { speaker: "stahl", text: "Acht Stunden klingen nach viel, sind aber auf mehrere Einheiten verteilt. Wer begabt ist, sollte früh gefördert werden, sonst kommt die Technik zu spät. Ich meine nicht, dass jedes Kind in einen Kader muss. Ich meine die wenigen, bei denen Auge und Geduld schon da sind." },
      { speaker: "timo", text: "Bei mir waren es oft mehr als acht Stunden, und ich habe Freunde verloren, die samstags feiern wollten, während ich im Bus saß. Leistungssport kann Freundschaften kosten, das sage ich nicht als Vorwurf, sondern als Erfahrung. Manche sind geblieben, viele nicht." },
      { speaker: "mod", text: "Timo, Sie sind zwanzig und noch dabei. Eine zweite Zahl: Jeder fünfte Jugendliche in dieser Umfrage hört bis zum fünfzehnten Geburtstag wieder auf. Ist das ein Scheitern der Vereine oder ein normaler Wechsel?" },
      { speaker: "stahl", text: "Aufhören ist erlaubt. Was nicht normal sein darf, sind Schmerzen als Alltag. Schmerzen gehören nicht zum Alltag von Kindern, auch nicht, wenn ein Turnier naht. Wer humpelt und trotzdem aufläuft, wird von mir auf die Bank gesetzt, nicht gelobt." },
      { speaker: "timo", text: "Genau das hat mich gehalten, als ein anderer Trainer noch durchwinken wollte. Freude am Spiel ist wichtiger als frühe Siege. Ein Pokal mit zwölf hat mich eine Woche gefreut. Die Jahre danach haben gezählt, weil das Training noch ein Spiel war und keine Liste von Pflichten." },
      { speaker: "mod", text: "Punkt eins, die acht Stunden. Punkt zwei, jeder Fünfte hört auf. Ich lege Punkt drei dazu: Der Druck. Herr Stahl, kommt er aus dem Training oder aus dem Wohnzimmer?" },
      { speaker: "stahl", text: "Oft aus der Familie, nicht aus dem Verein. Eltern vergleichen Minuten und Aufstellungen in der Chatgruppe. Ich bitte sie dann zum Gespräch und sage, das Kind ist nicht ihr zweites Projekt. Der Verein kann Regeln setzen, die Küche zu Hause nicht immer." },
      { speaker: "timo", text: "Meine Eltern waren zum Glück leise. Was mich gerettet hat, war ein freier Tag. Mindestens ein Tag ohne Training ist nötig, sonst wird der Körper und der Kopf dünn. Bei mir war das der Montag, ohne Ball, ohne Video vom Spiel." },
      { speaker: "mod", text: "Die Stadt unterstützt die Vereine in diesem Jahr mit einer Million Euro, vor allem für Hallenzeiten und für ausgebildete Trainer. Das ist keine kleine Summe. Ich frage, ob öffentliches Geld frühe Auslese finanzieren soll oder lieber den Breitensport." },
      { speaker: "stahl", text: "Beides, aber nicht gegeneinander. Die Million hält die Halle abends offen, auch für die, die nie in einen Kader kommen. Wenn wir nur die Besten fördern, wird die Halle leer und der Nachwuchs auch. Breite zuerst, Spitze daraus, nicht umgekehrt." },
      { speaker: "timo", text: "Ich hätte ohne die Halle um neunzehn Uhr nie angefangen, weil die Schule bis sechzehn Uhr ging. Das Geld ist also nicht nur für Pokale. Es ist für das Licht und für einen Trainer, der Schmerzen ernst nimmt, nicht für eine Tabelle an der Wand." },
      { speaker: "mod", text: "Punkt vier, das Geld. Eine weitere Zahl: Zwölf Prozent der befragten Eltern sagen, ihr Kind trainiere gegen den eigenen Willen. Zwölf Prozent sind mir zu viele. Wie reagiert ein Trainer darauf?" },
      { speaker: "stahl", text: "Dann setzt man aus, mindestens vier Wochen, und redet ohne die Eltern im Raum. Ein Kind, das nicht will, wird bei mir nicht überredet. Wer später zurückkommt, ist willkommen. Wer nicht kommt, hat nichts verloren außer einer Stunde, die ihm nicht guttat." },
      { speaker: "timo", text: "So ein Gespräch hätte ich mit vierzehn gebraucht, nicht erst mit siebzehn, als ich schon selbst nein sagen konnte. Mit vierzehn nickt man, weil der Trainer und der Vater nicken. Eine Pause muss erlaubt sein, ohne dass der Platz an jemand anderen für immer geht." },
      { speaker: "mod", text: "Noch eine Zahl, dann der Schluss. In der Umfrage trainieren Mädchen im Schnitt zwei Stunden weniger als Jungen, obwohl sie ähnlich oft anfangen. Ich frage, ob der Verein die Stunden gerecht verteilt oder ob die Abmeldung bei Mädchen früher kommt." },
      { speaker: "stahl", text: "Bei mir trainieren Mädchen und Jungen gleich lang, wenn sie im selben Kader sind. Früher habe ich die Mädchen zu früh in eine Freizeitgruppe geschoben. Das war ein Fehler. Heute bleibt, wer bleiben will, unabhängig vom Geschlecht, und die Hallenzeit wird geteilt, nicht nach alter Gewohnheit verteilt." },
      { speaker: "timo", text: "In meiner Mannschaft waren wir lange nur Jungen. Die ersten Mädchen kamen mit fünfzehn und waren technisch weiter als wir, weil sie woanders ernst trainiert hatten. Wer sie nicht einlädt, verliert nicht nur Fairness, sondern auch Qualität. Das habe ich erst kapiert, als sie uns in einem Testspiel auseinandergenommen haben." },
      { speaker: "mod", text: "Ich fasse die Zahlen zusammen. Acht Stunden, jeder Fünfte bis fünfzehn, eine Million für die Vereine, zwölf Prozent gegen den eigenen Willen, und zwei Stunden Unterschied zwischen Mädchen und Jungen in der Umfrage. Leistungssport mit Kindern bleibt umstritten, auch nach diesem Gespräch. Danke Ihnen beiden, und einen sportlichen Sonntag." },
      { speaker: "stahl", text: "Danke. Mein letzter Satz: Fördern ja, verbrauchen nein. Ein Kind ist kein Kaderplatz, den man füllt, bis es leer ist." },
      { speaker: "timo", text: "Und meiner: Der Sport hat mich glücklich gemacht, solange ein Tag in der Woche mir gehörte. Ohne diesen Tag wäre ich mit sechzehn weg gewesen." },
    ],
    items: [
      {
        prompt: "Begabte Kinder sollte man nicht erst spät an die richtige Technik heranführen.",
        correct: "b",
        explanation: "Herr Stahl sagt, wer begabt ist, solle früh gefördert werden, sonst komme die Technik zu spät.",
      },
      {
        prompt: "Intensives Training kann dazu führen, dass Freundschaften wegfallen.",
        correct: "c",
        explanation: "Timo berichtet, er habe Freunde verloren, die samstags frei hatten.",
      },
      {
        prompt: "Dauerhafte Schmerzen dürfen bei Kindern kein normaler Zustand sein.",
        correct: "b",
        explanation: "Herr Stahl sagt, Schmerzen gehörten nicht zum Alltag von Kindern.",
      },
      {
        prompt: "Viele Jugendliche beenden den Leistungssport wieder, bevor sie erwachsen sind.",
        correct: "a",
        explanation: "Frau Roth nennt, dass jeder Fünfte bis zum fünfzehnten Geburtstag aufhört.",
      },
      {
        prompt: "Spaß am Spiel zählt mehr als frühe Titel.",
        correct: "c",
        explanation: "Timo sagt, Freude am Spiel sei wichtiger als frühe Siege.",
      },
      {
        prompt: "Überzogene Erwartungen kommen häufig von den Eltern.",
        correct: "b",
        explanation: "Herr Stahl sagt, der Druck komme oft aus der Familie, nicht aus dem Verein.",
      },
      {
        prompt: "Ohne mindestens einen trainingsfreien Tag wird die Belastung zu hoch.",
        correct: "c",
        explanation: "Timo hält mindestens einen Tag ohne Training für nötig.",
      },
      {
        prompt: "Vereine erhalten Geld aus öffentlichen Kassen.",
        correct: "a",
        explanation: "Frau Roth nennt eine Million Euro der Stadt für Hallenzeiten und Trainer.",
      },
    ],
  },
};

const lesen: GoetheB1Set["lesen"] = {
  t1: {
    title: "Neue Leute nebenan",
    body: "Im März ist neben mir eine Familie eingezogen, nicht eine Wohngemeinschaft von Studierenden, wie ich zuerst vom Schild im Flur gedacht hatte. Es sind zwei Erwachsene und zwei Kinder, eines im Kindergarten, eines in der zweiten Klasse. Die Kartons standen drei Tage im Hausflur, dann war der Aufzug wieder frei.\n\nAm ersten Samstag war es laut, Musik und ein Bohrer bis gegen neun. Unter der Woche ist es abends ruhig, die Kinder sind um acht im Bett. Ich hatte schon einen Zettel geschrieben und ihn dann nicht eingeworfen. Stattdessen habe ich einen Kuchen vorbeigebracht, einen einfachen Apfelkuchen, und die Tür ging sofort auf.\n\nDas Fahrradproblem im Keller war zwei Wochen lang ungelöst, weil vier Räder vor meiner Tür standen. Inzwischen gibt es ein neues Gestell an der Wand, die Nachbarn haben es selbst montiert, und mein Weg zur Waschküche ist frei. Wenn ich verreise, gießen sie die Pflanzen auf dem Balkon. Ich gieße ihre, wenn sie bei den Großeltern sind.\n\nAm Anfang hielt ich sie für unfreundlich, weil niemand grüßte. Sie hatten schlicht die Namen an den Klingeln nicht gelesen. Jetzt wissen wir, wer welchen Mülltag hat, und die Kinder klingeln, wenn ein Paket für mich unten steht. Ich würde die Wohnung nicht mehr tauschen wollen, nur der Bohrer am Samstagvormittag darf selten bleiben. Zum Kaffee letzte Woche haben sie erzählt, dass sie aus einer kleineren Stadt kommen und die Treppenhausregeln noch lernen. Ich habe ihnen den Müllplan aufgezeichnet, sie haben mir dafür einen Ersatzschlüssel für den Keller gegeben. Die Kinder heißen Mio und Sara, sie stellen die Schuhe jetzt unter die Bank, nicht mehr mitten in den Weg. Wenn der Aufzug wieder streikt, tragen wir die schweren Taschen gemeinsam, das haben wir schon einmal so gemacht. So ein Anfang ist mehr wert als ein perfekt stilles Haus, in dem niemand den Nachbarn kennt.",
    example: {
      prompt: "Neben der Autorin sind neue Nachbarn eingezogen.",
      correct: "richtig",
      explanation: "Sie beschreibt eine Familie, die im März neben ihr eingezogen ist.",
    },
    items: [
      {
        prompt: "In der Wohnung leben auch Kinder.",
        correct: "richtig",
        explanation: "Es sind zwei Kinder, eines im Kindergarten und eines in der zweiten Klasse.",
      },
      {
        prompt: "Eingezogen ist eine Wohngemeinschaft von Studierenden.",
        correct: "falsch",
        explanation: "Das hatte sie nur zuerst gedacht. Es ist eine Familie.",
      },
      {
        prompt: "Die Autorin hat den Nachbarn einen Kuchen gebracht.",
        correct: "richtig",
        explanation: "Sie hat einen Apfelkuchen vorbeigebracht.",
      },
      {
        prompt: "Die Wohnung ist an jedem Abend laut.",
        correct: "falsch",
        explanation: "Laut war der erste Samstag. Unter der Woche ist es abends ruhig.",
      },
      {
        prompt: "Die Nachbarn gießen ihre Pflanzen, wenn sie wegfährt.",
        correct: "richtig",
        explanation: "Wenn sie verreist, gießen die Nachbarn die Pflanzen auf dem Balkon.",
      },
      {
        prompt: "Die Fahrräder blockieren ihren Kellerweg noch immer.",
        correct: "falsch",
        explanation: "Ein neues Gestell hat den Weg zur Waschküche frei gemacht.",
      },
    ],
  },
  t2: {
    a: {
      title: "Mode, die schon jemandem gehört hat",
      body: "Im Laden Zweite Haut hängen keine neuen Kollektionen, sondern Mäntel, Hemden und Kleider, die andere Leute getragen haben. Die Inhaberin Nora Belz prüft jedes Stück auf Flecken und defekte Reißverschlüsse, bevor es an die Stange kommt. Was sie nicht nimmt, kommt nicht in den Müll, sondern in eine Kiste für ein Nähprojekt der Berufsschule.\n\nDer Laden ist dienstags bis samstags offen, sonntags dunkel, auch wenn in der Straße sonst diskutiert wird, ob Läden am Sonntag aufhaben dürfen. Preise stehen innen im Kragen, Handeln ist nicht vorgesehen. Einmal im Monat gibt es einen Abend, an dem man eigene Sachen bringt und gegen eine Nummer ein anderes Stück wählt. Geld wechselt dann nicht den Besitzer.\n\nBelz sagt, der Andrang sei im Herbst am größten, wenn Mäntel fehlen. Im Sommer ist es ruhiger, dafür kommen mehr Touristen, die einen Regenmantel für den Tag suchen. Eine Kundin hat ihren alten Mantel wiedererkannt und gelacht, statt ihn zurückzufordern. Der Laden will kein Museum für Kleider sein, sondern ein Ort, an dem ein gutes Stück ein zweites Leben bekommt, ohne dass jemand so tut, als sei es neu. Belz wäscht die Stücke nicht selbst, eine Wäscherei um die Ecke macht das zu einem festen Preis, der schon im Kragen steckt. Wer ein Kleid reservieren will, hat dafür zwei Tage Zeit, länger hängt es nicht hinten. Im Schaufenster steht immer nur ein Mantel, damit die Straße nicht wie ein Lager wirkt. Eine Schneiderin kommt donnerstags und setzt Knöpfe an, kostenlos, wenn der Laden das Stück verkauft hat. So bleibt die Ware brauchbar, ohne neu zu wirken.",
      items: [
        {
          prompt: "Was passiert mit Stücken, die der Laden nicht annimmt?",
          a: "Sie werden sofort weggeworfen.",
          b: "Sie gehen an ein Nähprojekt der Berufsschule.",
          c: "Sie werden sonntags trotzdem verkauft.",
          correct: "b",
          explanation: "Abgelehnte Stücke kommen in eine Kiste für das Nähprojekt, nicht in den Müll.",
        },
        {
          prompt: "Was gilt am Tauschabend?",
          a: "Man bezahlt den vollen Preis im Kragen.",
          b: "Der Laden hat sonntags geöffnet.",
          c: "Man tauscht ein eigenes Stück gegen ein anderes, ohne zu zahlen.",
          correct: "c",
          explanation: "Am Tauschabend wechselt kein Geld, man wählt gegen eine Nummer ein anderes Stück.",
        },
        {
          prompt: "Wann ist der Laden am stärksten besucht?",
          a: "Im Herbst, wenn Leute Mäntel suchen.",
          b: "Im Sommer den ganzen Tag.",
          c: "Nur sonntags.",
          correct: "a",
          explanation: "Belz sagt, der Andrang sei im Herbst am größten. Sonntags ist dunkel.",
        },
      ],
    },
    b: {
      title: "Der Streit um den offenen Sonntag",
      body: "Die Händlerinnen in der Marktstraße wollen viermal im Jahr sonntags öffnen, immer vor einem Feiertag, von zwölf bis siebzehn Uhr. Sie sagen, die Leute seien unter der Woche bei der Arbeit und samstags schon auf dem Weg zu Verwandten. Ein offener Sonntag solle den leeren Vormittag füllen und nicht zur Gewohnheit werden.\n\nDer Bäcker an der Ecke ist dagegen. Er arbeitet schon um vier Uhr und will den Sonntag für die Familie, nicht für eine zweite lange Schicht. Die Kirche in derselben Straße bittet darum, die Öffnung erst nach dem Gottesdienst beginnen zu lassen, also nicht vor zwölf. Das trifft sich mit dem Vorschlag der Händlerinnen.\n\nDie Stadt entscheidet im Juni. Bis dahin dürfen die Läden sonntags zu bleiben, Ausnahmen gibt es nur für den Kiosk am Bahnhof und die Apotheke im Notdienst. Eine Umfrage unter den Anwohnenden ergab ein knappes Ja, aber viele haben dazugeschrieben, dass es leise bleiben soll, ohne Lautsprecher vor der Tür. Ob vier Sonntage reichen oder ob daraus zwölf werden, steht in keinem Antrag. Genau davor haben die Gegner Angst. Die Händlerinnen haben zugesagt, keine Musik vor die Tür zu stellen und die Kartons bis siebzehn Uhr wieder im Lager zu haben. Der Bäcker bietet an, sonntags Brötchen nur bis elf zu verkaufen, wie bisher, und dann zu schließen, auch wenn die anderen Läden noch offen sind. Eine Anwohnerin hat geschrieben, sie wolle die Straße queren können, ohne zwischen Kunden hindurchzumüssen. Die Stadt will deshalb die Zahl der Stände begrenzen, nicht die der Läden im Haus. Bis Juni bleibt alles beim alten Rhythmus, und niemand soll schon Schilder drucken.",
      items: [
        {
          prompt: "Wie oft wollen die Händlerinnen im Jahr sonntags öffnen?",
          a: "Jeden Sonntag.",
          b: "Viermal, jeweils vor einem Feiertag.",
          c: "Nur an einem einzigen Sonntag im Juni.",
          correct: "b",
          explanation: "Sie wollen viermal im Jahr öffnen, immer vor einem Feiertag.",
        },
        {
          prompt: "Warum ist der Bäcker dagegen?",
          a: "Er will den Sonntag für die Familie behalten.",
          b: "Er hat sonntags schon jetzt geöffnet.",
          c: "Er findet zwölf Uhr zu spät.",
          correct: "a",
          explanation: "Er möchte den Sonntag für die Familie, nicht als zweite lange Schicht.",
        },
        {
          prompt: "Wer darf sonntags schon jetzt verkaufen?",
          a: "Alle Läden in der Marktstraße.",
          b: "Nur die Kirche nach dem Gottesdienst.",
          c: "Der Kiosk am Bahnhof und die Apotheke im Notdienst.",
          correct: "c",
          explanation: "Bis zur Entscheidung im Juni gelten Ausnahmen nur für Kiosk und Notdienst-Apotheke.",
        },
      ],
    },
  },
  t3: {
    ads: [
      { id: "a", title: "Grippeimpfung am Abend", body: "Die Praxis am Ring impft donnerstags von siebzehn bis neunzehn Uhr gegen Grippe, ohne vorherigen Termin. Willkommen sind Erwachsene, bitte Versichertenkarte mitbringen. Kinder unter zwölf impfen wir hier nicht, die gehören in die Kinderarztpraxis. Wer Fieber hat, kommt an einem anderen Tag. Der Einstich dauert wenige Minuten, danach warten Sie kurz im Flur. Eine Bescheinigung für den Arbeitgeber gibt es auf Wunsch. Parken Sie im Hof, die Straße ist abends voll." },
      { id: "b", title: "Rücken am Vormittag", body: "Der Kurs Rückenklar läuft acht Wochen lang, dienstags und donnerstags von neun bis zehn Uhr in der Turnhalle Süd. Sie brauchen eine kurze Bescheinigung vom Arzt, dass Sie mitmachen dürfen. Geübt werden Haltung, leichte Kraft und Dehnen, kein Wettkampf. Abends bieten wir den Kurs nicht an. Höchstens zwölf Personen. Die Reihe kostet neunzig Euro, Matten sind da. Anmeldung bis Freitag im Foyer, bar oder Karte." },
      { id: "c", title: "Essen im Einzelgespräch", body: "Die Beratungsstelle Kostbar bietet Ernährungsgespräche für eine Person, nicht für Gruppen. Termine am Nachmittag zwischen vierzehn und siebzehn Uhr, jeweils fünfzig Minuten. Wir sprechen über Einkauf, Kochen und Blutwerte, die Sie mitbringen. Ein Abendtermin ist derzeit nicht frei. Das erste Gespräch kostet vierzig Euro, die Kasse übernimmt es manchmal, fragen Sie vorher. Kinder kommen nur mit einem Elternteil, nicht allein. Anmeldung telefonisch, nicht nur per Mail." },
      { id: "d", title: "Zähne am Samstag", body: "Die Zahnreinigung in der Praxis Hellmund ist samstags von acht bis zwölf Uhr, nur mit Termin und auf eigene Rechnung. Die Kasse zahlt diesen Termin nicht. Eine Kontrolluntersuchung unter der Woche ist etwas anderes und hier nicht buchbar. Wir reinigen, polieren und zeigen die Bürste, behandelt wird kein akuter Schmerz. Bitte kommen Sie nicht mit einer dicken Schwellung, dann ist der Notdienst zuständig. Dauer etwa vierzig Minuten. Online buchen unter hellmund.example." },
      { id: "e", title: "Augen am Dienstag", body: "Der Sehtest im Bürgerhaus ist dienstags von zehn bis dreizehn Uhr kostenlos für Menschen ab sechzig. Jüngere zahlen fünfzehn Euro oder gehen zum Optiker. Eine Überweisung brauchen Sie nicht. Wir messen die Sehstärke und raten, ob eine ärztliche Untersuchung sinnvoll ist, wir stellen keine Brille her. Bitte alte Brille mitbringen, wenn Sie eine haben. Der Raum ist im ersten Stock, ein Aufzug ist da. Ohne Anmeldung, aber die Plätze sind begrenzt." },
      { id: "f", title: "Blut am Montag", body: "Das Rote Kreuz nimmt montags von acht bis zwölf Uhr Blutspenden im Gemeindesaal an. Spenden dürfen gesunde Erwachsene, die sich fit fühlen und ausgeruht sind. Wer erkältet ist, Schnupfen hat oder Antibiotika nimmt, wird abgewiesen und soll gesund wiederkommen. Essen Sie vorher normal, kommen Sie nicht nüchtern. Ein Ausweis ist Pflicht. Die Spende dauert mit Ruhepause etwa eine Stunde. Termin ist nicht nötig, der Eingang ist an der Rückseite." },
      { id: "g", title: "Rauchfrei am Abend", body: "Die Gruppe Rauchfrei trifft sich sechs Abende lang, immer mittwochs um neunzehn Uhr im Gesundheitsamt, Raum 4. Sie hören auf zu rauchen, mit Gesprächen und einem Plan, nicht mit einem Medikament aus dieser Gruppe. Ärztliche Mittel besprechen Sie getrennt. Die Reihe kostet dreißig Euro für alle sechs Abende. Wer nur einmal schnuppern will, zahlt nichts für den ersten Abend. Anmeldung bis Montag, die Gruppe hat zehn Plätze und ist kein Einzelcoaching." },
      { id: "h", title: "Schlaf an einem Abend", body: "Das Klinikum lädt zu einem kostenlosen Infoabend über Schlafen ein, einmalig am 12. Mai um achtzehn Uhr im Hörsaal. Es ist kein Kurs und keine Sprechstunde. Eine Ärztin erklärt Schlaf und Fragen, behandelt aber niemanden an diesem Abend. Eine Anmeldung ist nicht nötig, der Saal hat zweihundert Plätze. Wer eine Untersuchung möchte, bekommt danach einen Zettel mit der Ambulanznummer. Kinderbetreuung gibt es nicht. Der Abend ersetzt keinen Arztbesuch." },
      { id: "i", title: "Hören am Mittwoch", body: "Der Hörtest im Sanitätshaus ist mittwochs von vierzehn bis sechzehn Uhr für alle Altersgruppen. Der Raum muss still sein, deshalb nehmen wir nur eine Person gleichzeitig, keine Begleitung im Kabinett. Kosten dreißig Euro, ein Rezept senkt den Preis. Wir testen, wir verkaufen nicht im selben Termin ein Gerät. Bitte keine Musik im Ohr direkt davor. Termin unter hoertest.example. Akute Ohrenschmerzen gehören zur Praxis, nicht in diesen Test." },
      { id: "j", title: "Arznei bis an die Tür", body: "Die Apotheke Linde bringt werktags Medikamente zu Menschen, die das Haus nicht verlassen können. Der Botendienst läuft von neun bis sechzehn Uhr, nicht abends und nicht am Wochenende. Sie bestellen telefonisch mit der Verordnung, wir klingeln und geben die Tüte persönlich ab, nicht in den Briefkasten. Eine Gebühr von zwei Euro kommt dazu, viele Kassen erstatten sie. Kühlware sagen Sie bitte extra an. Der Dienst ist keine Pflege und keine Behandlung, nur die Lieferung." },
    ],
    example: {
      prompt: "Eine Erwachsene möchte donnerstagabends ohne Termin gegen Grippe geimpft werden.",
      correct: "a",
      explanation: "Die Praxis impft donnerstags am Abend ohne Termin, für Erwachsene.",
    },
    items: [
      {
        prompt: "Jemand hat Rückenschmerzen, eine ärztliche Bescheinigung und sucht einen Kurs am Vormittag.",
        correct: "b",
        explanation: "Rückenklar ist vormittags über acht Wochen und verlangt eine ärztliche Bescheinigung.",
      },
      {
        prompt: "Eine Person möchte nachmittags allein über Ernährung beraten werden.",
        correct: "c",
        explanation: "Kostbar bietet Einzelgespräche am Nachmittag, keine Gruppe.",
      },
      {
        prompt: "Ein gesunder Erwachsener möchte montags Blut spenden und ist nicht erkältet.",
        correct: "f",
        explanation: "Die Blutspende ist montags vormittags für gesunde Erwachsene.",
      },
      {
        prompt: "Jemand möchte abends in einer kleinen Gruppe mit dem Rauchen aufhören.",
        correct: "g",
        explanation: "Die Gruppe Rauchfrei trifft sich sechs Abende lang um neunzehn Uhr.",
      },
      {
        prompt: "Die Mutter kann die Wohnung nicht verlassen und braucht ihre Medikamente gebracht.",
        correct: "j",
        explanation: "Die Apotheke liefert werktags an Menschen, die das Haus nicht verlassen können.",
      },
      {
        prompt: "Eine Person über sechzig möchte dienstags kostenlos die Sehstärke prüfen lassen.",
        correct: "e",
        explanation: "Der Sehtest dienstags ist ab sechzig kostenlos.",
      },
      {
        prompt: "Jemand sucht eine Notoperation am Wochenende nach einem Unfall.",
        correct: "0",
        explanation: "Keine Anzeige bietet eine Operation. Zahnärztlicher Notdienst und Hörtest sind andere Leistungen.",
      },
    ],
  },
  t4: {
    question: "Soll es eine Steuer auf zuckerhaltige Getränke geben?",
    proposal:
      "Die Stadt schlägt eine Abgabe auf stark gezuckerte Getränke vor. Das Geld soll in Sportangebote an Schulen fließen. Wasser und ungesüßter Tee bleiben frei von der Abgabe. Der Vorschlag gilt für Läden und Automaten, nicht für das Glas zu Hause.",
    example: {
      name: "Katja Ried",
      body: "Ich trinke ohnehin Wasser. Wenn Limo teurer wird und der Schulhof dafür einen Kasten bekommt, finde ich das richtig. Ich wäre für die Abgabe.",
      correct: "ja",
      explanation: "Katja unterstützt die Abgabe und den Zweck für die Schulen.",
    },
    comments: [
      {
        name: "Farid Okon",
        body: "In der Pause sehe ich jeden Tag dieselben Flaschen. Eine Abgabe macht sie nicht verboten, nur weniger selbstverständlich. Das Geld für Sport an der Schule ist ein klarer Zweck, nicht ein Topf ohne Namen. Ich bin für den Vorschlag. Wasser muss dabei wirklich günstig bleiben, sonst trifft es die, die durstig sind und wenig Geld haben. Wenn das gesichert ist, soll die Abgabe kommen. Ein Automat, der nur Süßes anbietet, hat dann wenigstens einen Preis, der zum Nachdenken reicht.",
        correct: "ja",
        explanation: "Farid ist für die Abgabe, solange Wasser günstig bleibt.",
      },
      {
        name: "Helga Kruse",
        body: "Ich trinke abends ein süßes Glas und will nicht erzogen werden. Eine Steuer auf etwas, das legal ist, trifft alle gleich, auch Leute, die sich bewegen und maßhalten. Das Geld versickert erfahrungsgemäß nicht im Sport, sondern im Haushalt. Ich bin gegen den Vorschlag. Wer zu viel Zucker nimmt, kann das selbst merken, ohne dass die Flasche teurer wird. Schulen brauchen Sport, ja, aber aus dem normalen Etat, nicht aus dem Einkauf der Nachbarin.",
        correct: "nein",
        explanation: "Helga lehnt die Steuer ab und misstraut der Verwendung des Geldes.",
      },
      {
        name: "Levin Paul",
        body: "Ich arbeite im Getränkemarkt. Wenn die süße Ware teurer wird, kaufen die Leute mehr Wasser, das sehe ich schon bei kleinen Preisänderungen. Mein Umsatz leidet kurz, die Regale werden dafür leichter zu erklären. Ich bin für die Abgabe, auch wenn ich Flaschen verkaufe. Der Zweck Sport in der Schule überzeugt mich mehr als ein Plakat über gesunde Zähne. Automaten am Bahnhof sollten dieselbe Regel haben, sonst weichen alle dorthin aus.",
        correct: "ja",
        explanation: "Levin unterstützt die Abgabe trotz seiner Arbeit im Markt.",
      },
      {
        name: "Daria Weiss",
        body: "Eine Abgabe auf dem Papier und ein Sportfest irgendwann später, das reicht mir nicht. Solange nicht steht, welche Schule wie viel bekommt, ist der Vorschlag eine Kasse ohne Schlüssel. Ich stimme dagegen, bis die Verteilung öffentlich ist. Zucker zu besteuern kann sinnvoll sein, aber nicht als Versprechen ohne Liste. Lieber eine kleinere Abgabe mit einem sichtbaren Basketballkorb im Hof als eine große Summe, die niemand zuordnen kann. So, wie der Text jetzt ist, sage ich nein.",
        correct: "nein",
        explanation: "Daria ist dagegen, solange die Verteilung des Geldes unklar bleibt.",
      },
      {
        name: "Jonas Frei",
        body: "Mein Sohn trinkt die süße Limo, weil sie im Angebot neben der Kasse steht. Wenn sie ein Stück teurer ist und das Wasser auf Augenhöhe steht, greift er anders. Ich wäre für den Vorschlag und würde zu Hause trotzdem weiter selbst entscheiden, was im Kühlschrank steht. Die Abgabe ersetzt keine Erziehung, sie schiebt nur den Automaten zurecht. Das finde ich verhältnismäßig. Schulen mit wenig Gerät hätten endlich einen eigenen Topf, nicht nur eine Spendenliste zum Schulfest.",
        correct: "ja",
        explanation: "Jonas ist für die Abgabe als kleinen Schubs, nicht als Ersatz für Erziehung.",
      },
      {
        name: "Ruth Abel",
        body: "Ich habe wenig Geld und trinke die günstige süße Flasche, weil Wasser in Flaschen bei uns im Viertel teurer ist. Der Vorschlag sagt, Wasser bleibe frei von der Abgabe, aber frei von der Abgabe heißt nicht billig. Wenn das Leitungswasser in der Schule fehlt, bringt die Steuer nichts. Ich bin dagegen, bis es im Gebäude Trinkbrunnen gibt. Erst der Brunnen, dann der Preis. Sonst zahle ich mehr und die Kinder haben trotzdem nichts zu trinken.",
        correct: "nein",
        explanation: "Ruth ist dagegen, solange es keine günstigen Trinkbrunnen gibt.",
      },
      {
        name: "Emil Sand",
        body: "Als Sportlehrer sehe ich den Unterschied zwischen einem Hof mit Gerät und einem Hof ohne. Wenn die Abgabe wirklich bei uns ankommt und nicht in einer allgemeinen Kasse, bin ich dafür. Ich würde jedes Jahr öffentlich machen, was gekauft wurde, damit niemand raten muss. Unter dieser Bedingung sage ich ja. Zucker ist nicht das einzige Problem, aber es ist eines, das man an der Flasche sehen kann. Ein neuer Kasten Bälle wäre ein ehrlicher Gegenwert.",
        correct: "ja",
        explanation: "Emil ist als Sportlehrer für die Abgabe, wenn das Geld sichtbar ankommt.",
      },
    ],
  },
  t5: {
    title: "Garantiebedingungen für den Kopfhörer Klang",
    body: "Der Kopfhörer Klang hat eine Garantie von vierundzwanzig Monaten ab dem Kaufdatum auf dem Beleg. Ohne Beleg beginnt keine Frist, ein Foto der Verpackung reicht nicht. Die Garantie gilt für Fehler am Material und an der Elektronik, die bei normalem Gebrauch auftreten. Ein Kabelbruch an der beschriebenen Stelle tauschen wir. Kratzer, ein verlorenes Ohrpolster und Wasserschaden nach dem Tragen im Regen sind kein Garantiefall.\n\nDie Garantie erlischt, wenn das Gerät geöffnet wurde oder jemand anderes als der Werkskundendienst gelötet hat. Ein Sturz vom Tisch ist ein Unfall und kein Fehler des Herstellers. Bitte schicken Sie den Hörer mit Beleg und einer kurzen Beschreibung an die Adresse auf der Rechnung, nicht an das Geschäft, in dem Sie ihn gekauft haben, sofern dort nichts anderes an der Kasse stand.\n\nWir reparieren oder ersetzen. Geld zurück gibt es nur, wenn beides nicht möglich ist. Die Bearbeitung dauert in der Regel zehn Werktage, ein Leihgerät schicken wir nicht. Die Garantie verlängert sich nicht um die Zeit der Reparatur. Wer den Hörer im Sale gekauft hat, hat dieselbe Frist, der reduzierte Preis ändert nichts. Zubehör wie ein extra Kabel ist nur vier Wochen gedeckt, nicht vierundzwanzig Monate. Bewahren Sie den Hörer trocken auf und laden Sie ihn nur mit dem mitgelieferten Kabel. Ein anderes Netzteil kann die Elektronik beschädigen und gilt dann als Eingriff. Die Seriennummer innen in der Muschel muss lesbar bleiben, sonst können wir den Beleg nicht zuordnen. Wenn wir ersetzen, bekommen Sie ein gleiches Modell, kein neueres, sofern das alte noch gebaut wird. Ist es vergriffen, bieten wir ein gleichwertiges an und schreiben den Unterschied in die Antwort. Eine zweite Garantie auf das Ersatzgerät läuft nur für die restlichen Monate der ersten Frist, nicht für neue vierundzwanzig. Fragen vor dem Versand beantwortet der Kundendienst am Telefon, eine Werkstatt vor Ort haben wir nicht.",
    items: [
      {
        prompt: "Wie lang ist die Garantie auf den Hörer?",
        a: "Vier Wochen.",
        b: "Vierundzwanzig Monate ab Kaufdatum mit Beleg.",
        c: "Unbegrenzt, auch ohne Beleg.",
        correct: "b",
        explanation: "Der Hörer hat vierundzwanzig Monate ab dem Datum auf dem Beleg. Vier Wochen gelten nur für extra Kabel.",
      },
      {
        prompt: "Was ist ein Garantiefall?",
        a: "Ein Kabelbruch an der beschriebenen Stelle.",
        b: "Kratzer und ein verlorenes Polster.",
        c: "Wasserschaden nach Regen.",
        correct: "a",
        explanation: "Material und Elektronik, zum Beispiel der beschriebene Kabelbruch, sind gedeckt. Kratzer, Verlust und Wasser nicht.",
      },
      {
        prompt: "Wann erlischt die Garantie?",
        a: "Wenn der Hörer im Sale gekauft wurde.",
        b: "Wenn das Gerät geöffnet oder selbst gelötet wurde.",
        c: "Wenn die Reparatur zehn Tage dauert.",
        correct: "b",
        explanation: "Öffnen oder Löten durch jemand anderen als den Werkskundendienst beendet die Garantie. Der Sale ändert die Frist nicht.",
      },
      {
        prompt: "Wohin schickt man den Hörer?",
        a: "Immer zuerst an das Geschäft, in dem man ihn gekauft hat.",
        b: "An die Adresse auf der Rechnung, mit Beleg und Beschreibung.",
        c: "Ohne Beleg an irgendeinen Laden der Kette.",
        correct: "b",
        explanation: "Der Weg führt an die Adresse auf der Rechnung, mit Beleg und Beschreibung, nicht automatisch zurück ins Geschäft.",
      },
    ],
  },
};

const schreiben: GoetheB1Set["schreiben"] = {
  t1: {
    title: "E-Mail über das alte Fahrrad",
    situation: "Sie haben ein altes Fahrrad wieder fahrtüchtig gemacht. Schreiben Sie eine E-Mail an Ihren Freund Kenan. Schreiben Sie etwas zu allen drei Punkten.",
    bullets: ["wie Sie das Fahrrad repariert haben", "warum Sie kein neues gekauft haben", "Vorschlag, gemeinsam eine Tour zu fahren"],
    signals: [
      ["repar", "schlauch", "bremse", "kette", "werkstatt", "gerichtet"],
      ["neu", "kaufen", "geld", "schade", "alt", "lieber"],
      ["tour", "fahren", "ausflug", "samstag", "mitkommen", "vorschla"],
    ],
    structureHint: "Beginnen Sie mit einer Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
  },
  t2: {
    title: "Weniger Fleisch in der Kantine",
    situation: "Sie lesen einen Beitrag im Gästebuch der Betriebskantine. Schreiben Sie Ihre Meinung, etwa 80 Wörter. Gehen Sie auf den Beitrag ein.",
    post: {
      author: "Suna Berger",
      date: "2. Juni",
      time: "12:10",
      text: "Eine Kantine soll Menschen nicht erziehen. Wer mittags Fleisch will, soll Fleisch bekommen, und wer Gemüse will, ebenfalls. Ein fleischfreier Tag bevormundet erwachsene Leute, die selbst wissen, was sie essen. Ich zahle für ein Mittagessen, nicht für eine Belehrung über Klima und Gesundheit. Die Küche kann beides anbieten. Die Entscheidung bleibt bei mir, nicht bei einem Plan an der Tür.",
    },
    signals: [
      ["fleisch", "kantine", "essen"],
      ["gemüse", "gemuese", "vegetar", "tag"],
      ["weil", "denn", "finde", "meiner meinung", "glaube"],
      ["suna", "berger"],
    ],
  },
  t3: {
    title: "Nachricht an Frau Brandt",
    situation: "Ihr Kind war auf der Klassenfahrt krank. Schreiben Sie eine Nachricht an die Lehrerin Frau Brandt.",
    bullets: ["Dank, dass sie sich um Ihr Kind gekümmert hat", "kurz, was mit dem Kind war", "Frage, ob Kosten erstattet werden"],
    signals: [
      ["danke", "dank", "gekümmert", "gekuemmert", "betreut"],
      ["krank", "fieber", "arzt", "magenschmerzen", "erkält", "erkalt"],
      ["kosten", "geld", "erstatt", "zurück", "zurueck", "frage"],
    ],
  },
};

const sprechen: GoetheB1Set["sprechen"] = {
  t1: {
    title: "Gemeinsam planen",
    boxTitle: "Hilfe beim Umzug",
    situation: "Eine Freundin zieht um. Sie möchten mit Ihrer Partnerin die Hilfe planen. Planen Sie gemeinsam.",
    prompts: [
      "Wann helfen Sie, und wie lange?",
      "Wie transportieren Sie die schweren Sachen?",
      "Was soll die Freundin vorher einpacken?",
      "Wie organisieren Sie Pausen und etwas zu essen?",
    ],
    partnerName: "Nora",
    opener: "Hallo! Lea zieht am Samstag um. Sollen wir ihr zusammen helfen?",
  },
  t2: {
    topicA: {
      id: "waehlen-sechzehn",
      title: "Sollte man mit 16 wählen dürfen?",
      talk: [
        "Ich spreche über die Frage, ob man mit sechzehn wählen dürfen sollte. Zuerst sage ich, worum es geht, dann ein Beispiel, danach die Lage bei uns, dann Argumente dafür und dagegen, und am Ende meine Meinung.",
        "Mit sechzehn durfte ich noch nicht wählen, obwohl ich schon eine Petition für den Schulhof unterschrieben und in der Schülervertretung mitentschieden habe. Bei der Kommunalwahl habe ich Plakate gelesen und mich geärgert, dass meine Stimme nicht zählte. Meine Eltern sind gegangen, ich bin zu Hause geblieben.",
        "In meiner Stadt dürfen Jugendliche ab sechzehn bei manchen Wahlen schon mitmachen, bei anderen erst ab achtzehn. In den Schulen gibt es Projekte dazu, aber nicht in jeder Klasse. Viele Sechzehnjährige arbeiten nebenher, zahlen aber noch keine großen Steuern. Sie sind trotzdem von Bussen, Hallen und Ausbildungsplätzen betroffen.",
        "Dafür spricht, dass Entscheidungen junge Leute lange binden, beim Klima, bei der Schule, bei der Miete später. Dagegen spricht die Sorge, dass manche noch wenig vergleichen und leicht einem kurzen Spruch folgen. Ich finde, mit sechzehn sollte man bei Kommunal- und Landtagswahlen dürfen, wenn die Schulen vorher ernsthaft informieren, nicht nur einen Tag vorher.",
        "Mein Schluss: Mit sechzehn wählen ist kein Spiel, aber auch kein zu frühes Risiko, wenn die Information stimmt. Danke fürs Zuhören.",
      ],
    },
    topicB: {
      id: "sport-verein",
      title: "Macht Sport im Verein glücklicher als allein?",
      talk: [
        "Mein Thema ist die Frage, ob Sport im Verein glücklicher macht als Sport allein. Ich erkläre den Unterschied, erzähle ein Beispiel, beschreibe die Situation bei uns, nenne Vorteile und Nachteile und sage dann, was ich denke.",
        "Ich bin zwei Jahre allein gelaufen, morgens vor der Arbeit, mit Musik im Ohr. Das war ruhig und hat gut in den Kalender gepasst. Trotzdem habe ich im Winter oft ausgesetzt. Seit ich in einer kleinen Laufgruppe bin, gehe ich auch bei Regen, weil jemand an der Ecke wartet und mich sonst am Abend fragt.",
        "In meiner Stadt sind die Vereine am Abend voll, die Wege im Park auch. Allein zu trainieren ist billiger und freier, niemand schreibt vor, wie schnell man sein muss. Im Verein gibt es feste Zeiten, manchmal Ranglisten und Leute, die einen antreiben oder nerven. Beides sehe ich bei Freunden.",
        "Der Verein macht mich glücklicher, wenn die Gruppe freundlich ist und ein freier Tag bleibt. Allein macht mich der Sport glücklich, wenn ich Stille brauche. Ich glaube nicht, dass der Verein immer besser ist. Er ist besser gegen das Aufgeben. Allein ist besser gegen Druck. Wer beides mischen kann, hat aus meiner Sicht das meiste davon.",
        "Deshalb sage ich: Glück kommt nicht automatisch vom Vereinsausweis, sondern von Menschen, die einen nicht bewerten, und von Stunden, die man wirklich will. Danke, ich bin gespannt auf Ihre Erfahrung.",
      ],
    },
  },
  t3: {
    followups: {
      "waehlen-sechzehn": "Welche Themen sollten Schulen vor einer Wahl mit Sechzehnjährigen besprechen?",
      "sport-verein": "Was würden Sie tun, wenn der Verein mehr Druck macht, als Ihnen guttut?",
    },
  },
};

export const goetheB1Set: GoetheB1Set = { topics: GOETHE_B1_TOPICS[8], hoeren, lesen, schreiben, sprechen };
