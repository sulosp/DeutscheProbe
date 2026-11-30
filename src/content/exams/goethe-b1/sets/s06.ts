import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

const hoeren: GoetheB1Set["hoeren"] = {
  t1: {
    example: {
      situation: "Sie hören eine Nachricht vom Hotel auf der Mailbox.",
      speaker: { id: "bsp", name: "Frau Rike Salomon", gender: "f", role: "character" },
      scene: "phone",
      lines: [
        "Guten Tag, hier ist Rike Salomon von der Rezeption im Hotel Möwenkiez. Sie haben für Freitag ein Doppelzimmer angefragt. Das Doppelzimmer ist leider schon weg, aber ein Einzelzimmer mit Zustellbett ist noch frei. Der Preis beträgt neunundneunzig Euro inklusive Frühstück. Der Check-in beginnt um fünfzehn Uhr, nicht schon am Mittag. Bitte bestätigen Sie bis morgen zwölf Uhr, sonst geben wir das Zimmer weiter. Der Hafenbus hält direkt vor der Tür, ein Taxi brauchen Sie nicht. Hunde sind im Haus willkommen, Katzen nehmen wir nicht. Ich bin bis achtzehn Uhr an der Rezeption erreichbar und freue mich auf Ihren Anruf.",
      ],
      rf: {
        prompt: "Sie hören eine Nachricht zu einer Hotelbuchung.",
        correct: "richtig",
        explanation: "Die Rezeption antwortet auf eine Zimmeranfrage für Freitag.",
      },
      mc: {
        prompt: "Welches Zimmer kann das Hotel anbieten?",
        a: "das Doppelzimmer",
        b: "ein Einzelzimmer mit Zustellbett",
        c: "ein Taxi vor der Tür",
        correct: "b",
        explanation: "Das Doppelzimmer ist weg. Frei ist ein Einzelzimmer mit Zustellbett. Ein Taxi ist nicht nötig.",
      },
    },
    texts: [
      {
        situation: "Sie hören einen Wetterbericht im Radio.",
        speaker: { id: "a", name: "Herr Ole Voss", gender: "m", role: "announcer" },
        scene: "radio",
        lines: [
          "Hier ist der Wetterdienst mit dem Bericht für den Norden und den Süden. Heute bleibt es vormittags trocken, am Nachmittag kommt Regen von der Küste. Die Temperatur steigt auf siebzehn Grad. Der Wind wird stark, besonders auf den Inseln, dort sollten Spaziergänger die Mütze festhalten. Morgen früh klart es auf, und die Sonne zeigt sich bis zum Mittag. Im Süden bleibt es freundlich, dort werden fünfundzwanzig Grad erwartet. Gewitter gibt es nur in den Alpen, nicht an der See. Wer wandern will, packt eine Jacke ein. Die Pollenbelastung ist gering. In der Nacht sinkt das Thermometer auf neun Grad. Für die Schifffahrt gilt eine Warnung vor Böen.",
        ],
        rf: {
          prompt: "Sie hören einen Wetterbericht.",
          correct: "richtig",
          explanation: "Der Sprecher beschreibt Temperatur, Wind und Regen.",
        },
        mc: {
          prompt: "Was gilt heute für die Inseln?",
          a: "fünfundzwanzig Grad",
          b: "Gewitter in den Alpen",
          c: "Der Wind wird stark",
          correct: "c",
          explanation: "Auf den Inseln wird der Wind stark. Fünfundzwanzig Grad gelten im Süden, Gewitter nur in den Alpen.",
        },
      },
      {
        situation: "Sie rufen das Stadtbad an und hören eine Ansage.",
        speaker: { id: "b", name: "Frau Anja Pell", gender: "f", role: "announcer", accent: "at" },
        scene: "phone",
        lines: [
          "Stadtbad Moor, hier die Bandansage, mein Name ist Anja Pell. Heute Vormittag ist das Becken wegen einer Schulklasse geschlossen. Ab dreizehn Uhr ist der freie Schwimmbetrieb für alle Gäste offen. Am Abend ab achtzehn Uhr gehören die Bahnen dem Verein, Publikum hat dann keinen Zutritt. Die Sauna bleibt den ganzen Tag zu, weil die Technik geprüft wird. Die Wassertemperatur liegt bei sechsundzwanzig Grad. Kinder unter acht Jahren brauchen eine Begleitperson im Wasser. Der Eintritt kostet sechs Euro, die Zehnerkarte ist günstiger. Handtücher können Sie leihen, Badesachen nicht. Bitte bringen Sie eine Münze für das Schließfach mit.",
        ],
        rf: {
          prompt: "Man kann heute den ganzen Tag frei schwimmen.",
          correct: "falsch",
          explanation: "Vormittags ist das Becken geschlossen, abends trainiert der Verein.",
        },
        mc: {
          prompt: "Wann dürfen alle Gäste schwimmen?",
          a: "ab dreizehn Uhr",
          b: "am Abend ab achtzehn Uhr",
          c: "heute Vormittag",
          correct: "a",
          explanation: "Freies Schwimmen beginnt um dreizehn Uhr. Der Vormittag ist zu, der Abend gehört dem Verein.",
        },
      },
      {
        situation: "Sie hören Kulturtipps im Radio.",
        speaker: { id: "c", name: "Herr Linus Kälin", gender: "m", role: "announcer", accent: "ch" },
        scene: "radio",
        lines: [
          "Stadtradio Kultur, hier Linus Kälin mit den Tipps für die Nacht. Heute öffnen sieben Museen bis zwei Uhr. Beginnen Sie im Hafenmuseum, dort gibt es um einundzwanzig Uhr eine kurze Führung durch die Werftmodelle. Das Kunsthaus zeigt Lichtinstallationen, der Eintritt ist an diesem Abend frei. Im Naturkundemuseum sind die Werkstätten offen, aber nur mit festem Schuhwerk. Eine Straßenbahn verbindet die Häuser alle zwanzig Minuten, ein Sammelticket gilt für alle Türen. Die Garderobe ist Pflicht, große Taschen bleiben unten. Im Café des Kunsthauses gibt es Suppe bis Mitternacht. Fotografieren ohne Blitz ist erlaubt, ein Stativ nicht. Wir sehen uns in der Museumsnacht. Der Flohmarkt findet erst im Mai auf dem Feld statt.",
        ],
        rf: {
          prompt: "Sie hören Tipps für einen Flohmarkt.",
          correct: "falsch",
          explanation: "Die Tipps gelten der Museumsnacht. Der Flohmarkt ist erst im Mai.",
        },
        mc: {
          prompt: "Wo ist der Eintritt heute Abend frei?",
          a: "im Hafenmuseum",
          b: "im Kunsthaus",
          c: "im Naturkundemuseum",
          correct: "b",
          explanation: "Nur das Kunsthaus nennt einen freien Eintritt. Die anderen Häuser haben Programm, aber kein freies Ticket.",
        },
      },
      {
        situation: "Sie hören eine Durchsage am Hauptbahnhof.",
        speaker: { id: "d", name: "Frau Thea Bruck", gender: "f", role: "announcer" },
        scene: "station",
        lines: [
          "Achtung am Hauptbahnhof, eine Änderung für den Regionalzug nach Kiel. Die planmäßige Abfahrt ist vierzehn Uhr zwölf. Der Zug fährt heute nicht von Gleis sieben. Bitte gehen Sie zu Gleis zwölf, am anderen Ende der Halle, neben dem Bäcker. Gleis sieben bleibt für einen Güterzug reserviert und ist für Reisende gesperrt. Die Wagen stehen schon bereit. Der Zug hat etwa zehn Minuten Verspätung, die Anschlüsse in Neumünster warten. Reisende mit Fahrrädern nutzen den ersten Wagen, nicht den letzten. Reservierungen bleiben gültig. Bei Fragen hilft das Personal mit der roten Mütze. Der Aufzug zu Gleis zwölf ist in Betrieb.",
        ],
        rf: {
          prompt: "Der Zug nach Kiel fährt von Gleis sieben.",
          correct: "falsch",
          explanation: "Gleis sieben ist gesperrt. Der Zug fährt von Gleis zwölf.",
        },
        mc: {
          prompt: "Wohin sollen die Reisenden gehen?",
          a: "von Gleis sieben",
          b: "den ersten Wagen",
          c: "zu Gleis zwölf",
          correct: "c",
          explanation: "Der Einstieg ist an Gleis zwölf. Gleis sieben nimmt ein Güterzug.",
        },
      },
      {
        situation: "Sie hören eine Fundmeldung im Radio.",
        speaker: { id: "e", name: "Herr Gero Lind", gender: "m", role: "announcer" },
        scene: "radio",
        lines: [
          "Fundbüro im Radio, hier Gero Lind. Gestern gegen sechzehn Uhr wurde im Stadtbus der Linie neun eine rote Jacke abgegeben, Größe mittel, mit einem Schlüssel in der Tasche. Eine blaue Tasche aus derselben Linie wurde schon am Montag abgeholt und ist nicht mehr hier. Der Finder der Jacke möchte unbekannt bleiben. Abholen können Sie die rote Jacke bis Freitag im Fundbüro am Markt, Raum zwei, bitte mit einem Ausweis. Am Wochenende bleibt das Büro geschlossen. Beschreiben Sie den Schlüsselanhänger, sonst geben wir die Jacke nicht heraus. Eine Gebühr wird nicht verlangt. Wer die Jacke nicht erkennt, soll nicht anrufen.",
        ],
        rf: {
          prompt: "Die aktuelle Meldung betrifft eine blaue Tasche.",
          correct: "falsch",
          explanation: "Die blaue Tasche wurde schon abgeholt. Neu abgegeben wurde eine rote Jacke.",
        },
        mc: {
          prompt: "Was kann man noch abholen?",
          a: "eine rote Jacke",
          b: "eine blaue Tasche",
          c: "am Wochenende den Schlüssel",
          correct: "a",
          explanation: "Im Büro liegt die rote Jacke. Die blaue Tasche ist weg, am Wochenende ist geschlossen.",
        },
      },
    ],
  },
  t2: {
    situation: "Sie nehmen an einer Hafenrundfahrt in Hamburg teil.",
    speaker: { id: "klaasen", name: "Herr Enno Klaasen", gender: "m", role: "character" },
    lines: [
      "Moin und herzlich willkommen an Bord der Möwe. Ich bin Enno Klaasen und begleite Sie die nächsten neunzig Minuten durch den Hafen. Bleiben Sie bitte sitzen, bis ich den Start frei gebe, die Leinen sind noch nicht los.",
      "Wir legen an den Landungsbrücken ab, direkt unter der grünen Kuppel. Am Fischmarkt fahren wir nur vorbei, dort ist heute kein Halt und kein Markt. In der Speicherstadt sehen Sie die Backsteinhäuser von der Wasserseite, auch das ist ein Durchfahrtspunkt und nicht unser Start.",
      "Zum Ticket: Erwachsene zahlen achtzehn Euro, Kinder bis vierzehn Jahre zwölf Euro, und eine Familie mit zwei Erwachsenen und zwei Kindern zahlt vierzig Euro. Bitte lösen Sie das Ticket beim Matrosen am Gang, nicht erst im Café an Land.",
      "Im Preis enthalten ist der Audioguide in acht Sprachen, den Sie am Sitz finden. Ein Mittagessen gibt es an Bord nicht, nur Wasser und Kaffee an der kleinen Theke. Der Museumsbesuch in der alten Kaischleuse ist extra und findet nach der Fahrt statt, wer mag, kauft dort ein separates Ticket.",
      "Zuerst fahren wir an den Containerterminals vorbei. Die Kräne arbeiten auch sonntags, bitte halten Sie die Köpfe unter dem Deck, wenn wir dicht an die Kaje kommen. Die große Werft sehen Sie nur aus der Ferne, ein Anlegen ist dort verboten. Die Elbphilharmonie von innen besichtigen wir nicht, wir zeigen sie vom Wasser und nennen die Konzertzeiten.",
      "Wenn wir die niedrige Brücke erreichen, heißt die Regel: bei der Brücke sitzen bleiben, nicht aufstehen und nicht die Arme heben. Kinder bekommen Westen, Erwachsene holen sich eine Weste nur auf Wunsch an der Treppe. Drohnen an Bord starten ist untersagt, auch wenn der Ausblick schön wäre. Das ist Service und Sicherheit zugleich, die Crew achtet darauf.",
      "Unterwegs erzähle ich von den Barkassen, den Lotsen und dem Tidekalender. Das Wasser steigt heute am Nachmittag noch einen Meter. Fotografieren dürfen Sie überall, nur nicht in die Privatfenster der Hausboote hinein. Bei Fragen heben Sie die Hand, ich komme nach der Brücke zu Ihnen.",
      "Zum Schluss drehen wir eine Schleife an den Docklands und sind pünktlich zurück an den Landungsbrücken. Wer den Audioguide ausleiht, gibt ihn am Ausgang ab. Ich wünsche Ihnen eine ruhige Fahrt und einen klaren Blick auf die Kräne.",
    ],
    items: [
      {
        prompt: "Wo beginnt die Rundfahrt?",
        a: "an den Landungsbrücken",
        b: "am Fischmarkt",
        c: "in der Speicherstadt",
        correct: "a",
        explanation: "Das Schiff legt an den Landungsbrücken ab. Fischmarkt und Speicherstadt kommen später.",
      },
      {
        prompt: "Was zahlen Kinder?",
        a: "achtzehn Euro",
        b: "vierzig Euro",
        c: "zwölf Euro",
        correct: "c",
        explanation: "Kinder zahlen zwölf Euro. Achtzehn gilt für Erwachsene, vierzig für eine Familie.",
      },
      {
        prompt: "Was ist im Ticket enthalten?",
        a: "ein Mittagessen",
        b: "der Audioguide",
        c: "der Museumsbesuch",
        correct: "b",
        explanation: "Der Audioguide gehört zum Ticket. Essen und Museum kosten extra.",
      },
      {
        prompt: "Was sieht man auf der Fahrt aus der Nähe?",
        a: "die große Werft",
        b: "die Elbphilharmonie von innen",
        c: "die Containerterminals",
        correct: "c",
        explanation: "Die Fahrt führt dicht an den Containerterminals vorbei. Werft und Elbphilharmonie nur von weitem oder außen.",
      },
      {
        prompt: "Welche Regel gilt bei der niedrigen Brücke?",
        a: "bei der Brücke sitzen bleiben",
        b: "Westen nur für Erwachsene",
        c: "Drohnen an Bord starten",
        correct: "a",
        explanation: "Bei der Brücke bleiben alle sitzen. Westen sind zuerst für Kinder, Drohnen sind verboten.",
      },
    ],
  },
  t3: {
    situation: "Sie sitzen im Kino und hören ein Gespräch zwischen zwei Geschwistern.",
    speakers: [
      { id: "mira", name: "Mira", gender: "f", role: "character" },
      { id: "tom", name: "Tom", gender: "m", role: "character" },
    ],
    lines: [
      { speaker: "mira", text: "Tom, hast du an Mamas Geschenk gedacht? Ihr Geburtstag ist schon am Sonntag, und wir haben noch nichts in der Tasche." },
      { speaker: "tom", text: "Doch, ich habe heute in der Mittagspause ein Buch gekauft, den Roman, den sie im Radio genannt hat. Es ist schon eingepackt, mit der blauen Schleife." },
      { speaker: "mira", text: "Ich dachte, wir schenken einen Blumenstrauß vom Markt. Das hatten wir am Telefon so verabredet, oder nicht?" },
      { speaker: "tom", text: "Der Blumenladen hatte schon zu, als ich aus dem Büro kam. Aus dem Strauß wird diesmal nichts. Das Buch liegt bei mir im Rucksack." },
      { speaker: "mira", text: "Gut, dann bleibt es beim Buch. Bezahlst du das Geschenk, oder legen wir zusammen?" },
      { speaker: "tom", text: "Ich habe es schon bezahlt, sechzehn Euro. Du kannst das Popcorn übernehmen, das ist fair und leichter zu teilen." },
      { speaker: "mira", text: "Einverstanden. Und der Film heute, läuft der am Donnerstag noch einmal? Ich hätte den Termin gern verschoben." },
      { speaker: "tom", text: "Nein, unsere Karten gelten nur für heute, Samstag. Donnerstag ist die Vorstellung ausverkauft, da kommen wir nicht mehr rein." },
      { speaker: "mira", text: "Schade. Ich hätte die späte Vorstellung um zwanzig Uhr genommen, nach dem Essen bei Lena." },
      { speaker: "tom", text: "Zwanzig Uhr war weg. Ich habe Karten für achtzehn Uhr, Reihe acht, nicht Reihe eins. Vorne wollten wir sitzen, es gab aber nur weiter hinten Plätze." },
      { speaker: "mira", text: "Reihe acht ist in Ordnung, wenn niemand vor uns filmt. Hast du die Karten auf dem Handy oder ausgedruckt?" },
      { speaker: "tom", text: "Ausgedruckt, in meiner Jacke. Das Handy spinnt seit dem Update. Die Reservierung steht auf meinem Namen, nicht auf deinem." },
      { speaker: "mira", text: "Dann gehst du bitte vor. Ich hole noch zwei Wasser, die Schlange an der Theke ist kurz." },
      { speaker: "tom", text: "Warte, der Saal öffnet erst in zehn Minuten. Wir können das Buch kurz Mama zeigen, sie sitzt doch schon im Foyer, oder?" },
      { speaker: "mira", text: "Nein, Mama weiß nichts. Die Überraschung bleibt bis Sonntag. Heute ist nur unser Kinoabend, sie denkt, wir lernen." },
      { speaker: "tom", text: "Stimmt. Dann nichts verraten, wenn sie später anruft. Ich stelle das Telefon auf lautlos, nicht auf Flugmodus, falls die Oma schreibt." },
      { speaker: "mira", text: "Gut. Nach dem Film bringen wir das Buch zu mir, nicht zu dir, weil bei dir der Hund die Schleife zerlegt." },
      { speaker: "tom", text: "Einverstanden. Und am Sonntag um elf sind wir bei den Eltern, nicht erst zum Kaffee. Papa grillt, wir sollen Brot mitbringen." },
      { speaker: "mira", text: "Brot hole ich. Du trägst das Geschenk. Wenn wir Reihe acht wirklich haben, will ich vorher noch die Plätze prüfen." },
      { speaker: "tom", text: "Die Nummern stehen auf den Karten: achtzehn und neunzehn. Nicht Reihe eins, auch wenn das auf dem alten Plan so aussah." },
      { speaker: "mira", text: "Dann los. Und danke, dass du das Buch besorgt hast. Der Strauß wäre schön gewesen, aber zu ist zu." },
      { speaker: "tom", text: "Gern. Nächstes Jahr planen wir den Laden früher. Heute reicht das Buch, Mama liest sowieso schneller als wir." },
    ],
    items: [
      {
        prompt: "Die Geschwister haben ein Geschenk für die Mutter.",
        correct: "richtig",
        explanation: "Tom hat ein Buch für den Geburtstag der Mutter gekauft.",
      },
      {
        prompt: "Der Film, für den sie Karten haben, läuft am Donnerstag.",
        correct: "falsch",
        explanation: "Die Karten gelten für Samstag. Donnerstag ist ausverkauft.",
      },
      {
        prompt: "Tom hat die Kinokarten schon.",
        correct: "richtig",
        explanation: "Er hat Karten für achtzehn Uhr ausgedruckt in der Jacke.",
      },
      {
        prompt: "Mira bezahlt das Geschenk.",
        correct: "falsch",
        explanation: "Tom hat das Buch schon bezahlt. Mira übernimmt das Popcorn.",
      },
      {
        prompt: "Sie schenken einen Blumenstrauß.",
        correct: "falsch",
        explanation: "Der Blumenladen war zu. Sie schenken das Buch, der Strauß bleibt ein alter Plan.",
      },
      {
        prompt: "Das Buch ist bereits eingepackt.",
        correct: "richtig",
        explanation: "Tom sagt, das Buch sei mit einer blauen Schleife eingepackt.",
      },
      {
        prompt: "Ihre Plätze sind in Reihe eins.",
        correct: "falsch",
        explanation: "Sie sitzen in Reihe acht. Reihe eins war nur ein Wunsch.",
      },
    ],
  },
  t4: {
    situation: "Sie hören eine Radiodiskussion. Die Sendung heißt Kultur im Gespräch und fragt, ob junge Leute noch lesen.",
    speakers: [
      { id: "mod", name: "Frau Kira Sonnenberg", gender: "f", role: "moderator" },
      { id: "biblio", name: "Herr Otto Wiegand", gender: "m", role: "guest" },
      { id: "juna", name: "Juna Keller", gender: "f", role: "guest" },
    ],
    options: [
      { id: "a", label: "Frau Sonnenberg" },
      { id: "b", label: "Herr Wiegand" },
      { id: "c", label: "Juna Keller" },
    ],
    example: {
      prompt: "Viele Jugendliche lesen täglich, aber auf einem Bildschirm.",
      correct: "a",
      explanation: "Frau Sonnenberg nennt vierzig Prozent, die täglich auf dem Handy lesen.",
    },
    lines: [
      { speaker: "mod", text: "Guten Abend zu Kultur im Gespräch. Ich bin Kira Sonnenberg. Heute fragen wir, ob junge Leute noch lesen. Eine Zahl zum Start: Vierzig Prozent der Jugendlichen lesen nach einer städtischen Umfrage jeden Tag etwas, allerdings auf dem Handy, nicht im gedruckten Buch. Bei mir sind Herr Otto Wiegand aus der Stadtbibliothek und Juna Keller, neunzehn, die Bücher auf ihrem Kanal vorstellt." },
      { speaker: "juna", text: "Danke. Ich lese selbst abends auf dem Bildschirm, oft eine Stunde, bevor ich schlafe. Meine Freunde tun das auch, nur nennen sie es nicht Lesen, weil kein Papier dabei ist. Für mich zählt der Text, nicht der Einband." },
      { speaker: "biblio", text: "Papier bleibt wichtig, aber ich verteidige nicht nur Regale. Bibliotheken sind heute Treffpunkte. Leute kommen zum Lernen, zum Deutschgespräch und zur Beratung, nicht nur um einen Roman zu holen. Wer das Haus nur als Lager sieht, irrt sich." },
      { speaker: "mod", text: "Herr Wiegand, die Ausleihen sind in fünf Jahren um zwanzig Prozent gesunken. Das ist die zweite Zahl des Abends. Ist das der Beweis, dass niemand mehr liest, oder nur, dass die Form wechselt?" },
      { speaker: "juna", text: "Die Form wechselt. Was die Lust kaputt macht, ist oft die Pflichtlektüre in der Schule. Wenn ein Buch benotet wird, legen es viele weg und öffnen es nie wieder. Ich habe selbst so angefangen, Bücher zu meiden, bis ein Video mich neugierig gemacht hat." },
      { speaker: "biblio", text: "In unserer Vorlesestunde für Kinder ist jeden Mittwoch voll. Die Plätze sind zwei Wochen im Voraus weg. Das passt nicht zu der Geschichte, niemand lese mehr. Die Kleinen wollen zuhören, die Eltern bleiben danach noch im Haus." },
      { speaker: "mod", text: "Punkt eins: zwanzig Prozent weniger Ausleihen, aber volle Vorlesestunde. Punkt zwei ist die Frage, wer junge Leute zu einem langen Text bringt. Juna, reicht ein Kanal dafür?" },
      { speaker: "juna", text: "Bekannte Gesichter im Netz können ein Buch empfehlen, ohne den Zeigefinger zu heben. Wenn ich sage, dieser Roman hat mich wütend und glücklich gemacht, bestellen ihn Leute noch am selben Abend. Das ist Werbung, ja, aber es ist auch ein Gespräch." },
      { speaker: "biblio", text: "Empfehlungen freuen mich, solange danach ein Weg ins Haus bleibt. Wir stellen Listen neben die Auslage, auch Titel, die online bekannt wurden. Trotzdem brauche ich Orte, an denen es still ist. Nicht jeder liest gut in einer Bahn oder neben einem Video." },
      { speaker: "mod", text: "Die Stadt gibt in diesem Haushalt drei Millionen Euro für Bibliotheken aus, inklusive zwei neuer Zweigstellen. Das ist Zahl drei. Ist das zu viel, wenn die Ausleihe sinkt, Herr Wiegand?" },
      { speaker: "biblio", text: "Nein. Das Geld hält Häuser offen, in denen Menschen ohne teures Abo lernen. Drei Millionen klingen groß, geteilt durch die Besuche sind sie bescheiden. Wer nur die ausgeliehenen Bände zählt, übersieht die Hausaufgabenhilfe am Nachmittag." },
      { speaker: "juna", text: "Ich finde das Geld richtig, wenn die Häuser auch Steckdosen und lange Öffnung am Abend haben. Mit neunzehn kann ich um zehn Uhr morgens nicht in die Bibliothek. Ein stiller Saal bis zweiundzwanzig Uhr wäre für uns nützlicher als ein weiteres Regal mit Lexika." },
      { speaker: "mod", text: "Punkt drei, das Geld. Punkt vier, die Öffnungszeiten. Wir haben zwölf Schulbibliotheken in der Stadt, sieben davon ohne Personal am Nachmittag. Ich lege diese vierte Zahl dazu, damit wir nicht nur über die große Bibliothek in der Mitte reden." },
      { speaker: "biblio", text: "Genau dort verliert man Leser. Wenn um vierzehn Uhr zugesperrt wird, kommen die Schüler an der Tür nicht weiter. Ich möchte Personal in diesen zwölf Häusern, nicht nur einen schönen Neubau in der Mitte." },
      { speaker: "juna", text: "Und einen Account, der auf dem Handy funktioniert. Viele von uns haben keinen Drucker und keine Lust, eine Karte zu beantragen, die nur am Tresen gilt. Digital ausleihen ist Lesen, auch wenn Herr Wiegand das Papier vermisst." },
      { speaker: "biblio", text: "Ich vermisse das Papier nicht aus Trotz. Manche Texte liest man langsamer auf Papier, und langsam ist kein Fehler. Trotzdem baue ich die digitale Ausleihe aus. Beides muss nebeneinander stehen, sonst verlieren wir die, die umsteigen." },
      { speaker: "mod", text: "Eine fünfte Zahl, bevor wir schließen: In jeder zweiten Familie liest nach derselben Umfrage niemand mehr regelmäßig vor. Ich frage Sie beide, ob das die Bibliothek etwas angeht oder nur die Wohnungen." },
      { speaker: "juna", text: "Eltern sind abends müde, das kenne ich von zu Hause. Ich schicke meiner kleinen Schwester manchmal eine Sprachnachricht mit einer Seite aus dem Buch, das ich gerade lese. Das ist kein Ersatz fürs Nebeneinandersitzen, aber es ist mehr als gar nichts, und sie hört es im Bett." },
      { speaker: "biblio", text: "Genau dafür verleihen wir Lesetaschen mit drei Büchern und einer Anleitung für zehn Minuten am Abend. Familien holen sie ohne Termin ab. Wer vorlesen ungewohnt findet, bekommt damit einen Anfang, der nicht nach Unterricht aussieht und nichts kostet." },
      { speaker: "juna", text: "Solche Taschen würde ich auf dem Kanal zeigen, wenn sie hübsch und ehrlich sind. Nicht als Werbung der Stadt, sondern als Ding, das ich selbst ausprobiert habe. Dann bestellen die Leute nicht nur Romane, sie gehen auch ins Haus und holen Papier für die Kleinen." },
      { speaker: "biblio", text: "Kommen Sie vorbei, ich packe Ihnen eine Tasche. Und bringen Sie jemanden mit, der noch nie einen Ausweis hatte. Den machen wir in fünf Minuten, auch am Abend, wenn die Zweigstelle offen ist." },
      { speaker: "mod", text: "Ich fasse zusammen, ohne schon zu urteilen. Vierzig Prozent lesen täglich digital. Die Ausleihe sank um zwanzig Prozent. Drei Millionen stehen im Haushalt. Zwölf Schulbibliotheken sind oft geschlossen, wenn der Unterricht endet. Und jede zweite Familie liest kaum noch vor." },
      { speaker: "juna", text: "Wenn Sie mich fragen, lesen junge Leute noch. Sie lesen nur kürzer, öfter und an anderen Orten. Wer das nicht mitzählt, schreibt uns aus der Statistik und wundert sich danach über leere Säle." },
      { speaker: "biblio", text: "Leere Säle sehe ich vormittags, nicht am späten Nachmittag. Kommen Sie um siebzehn Uhr, dann ist jeder Stuhl besetzt. Die Frage ist nicht, ob gelesen wird, sondern ob wir die Tür offen haben, wenn die Leute können." },
      { speaker: "mod", text: "Damit endet Kultur im Gespräch. Die Zahlen wiederhole ich ein letztes Mal: vierzig, zwanzig, drei Millionen, zwölf. Schreiben Sie uns, wo Sie selbst lesen. Gute Nacht." },
    ],
    items: [
      {
        prompt: "Junge Leute lesen am Abend oft auf dem Bildschirm.",
        correct: "c",
        explanation: "Juna sagt, sie und ihre Freunde lesen abends auf dem Bildschirm.",
      },
      {
        prompt: "Bibliotheken sind längst auch Orte der Begegnung.",
        correct: "b",
        explanation: "Herr Wiegand nennt Bibliotheken Treffpunkte zum Lernen und für Gespräche.",
      },
      {
        prompt: "Es werden weniger Bücher ausgeliehen als früher.",
        correct: "a",
        explanation: "Frau Sonnenberg nennt zwanzig Prozent weniger Ausleihen in fünf Jahren.",
      },
      {
        prompt: "Benotete Schullektüre nimmt manchen die Freude am Lesen.",
        correct: "c",
        explanation: "Juna sagt, Pflichtlektüre mit Note verdirbt die Lust.",
      },
      {
        prompt: "Eine regelmäßige Stunde für kleine Kinder ist gut besucht.",
        correct: "b",
        explanation: "Herr Wiegand berichtet, die Vorlesestunde sei jeden Mittwoch voll.",
      },
      {
        prompt: "Personen aus dem Internet können andere zu einem Buch bringen.",
        correct: "c",
        explanation: "Juna beschreibt, dass Empfehlungen auf dem Kanal zu Bestellungen führen.",
      },
      {
        prompt: "Für Bibliotheken ist im städtischen Haushalt weiterhin eine große Summe vorgesehen.",
        correct: "a",
        explanation: "Frau Sonnenberg nennt drei Millionen Euro im aktuellen Haushalt.",
      },
      {
        prompt: "Es muss Räume geben, in denen man ungestört lesen kann.",
        correct: "b",
        explanation: "Herr Wiegand sagt, er brauche Orte, an denen es still ist.",
      },
    ],
  },
};

const lesen: GoetheB1Set["lesen"] = {
  t1: {
    title: "Mit dem Rad an der Donau",
    body: "Im Juni bin ich fünf Tage mit dem Fahrrad an der Donau gefahren, von Passau bis nach Wien. Gestartet bin ich nicht in Ulm, obwohl viele den Weg dort beginnen. Mein Rad war ein geliehenes Tourenrad mit Gepäcktaschen, nicht mein altes Stadtrad. Die erste Etappe war lang und sonnig, ich habe abends nur noch gegessen und bin ins Bett gefallen.\n\nAm zweiten Tag hat es den ganzen Vormittag geregnet. Die Jacke war zu dünn, aber der Weg blieb klar markiert. Geschlafen habe ich zweimal im Zelt auf einem Campingplatz und dreimal in kleinen Pensionen. Ein Hotel mit Frühstücksbuffet gab es nur in der letzten Nacht, weil ich den Zug am Morgen nicht verpassen wollte.\n\nAm dritten Tag ist der Gepäckträger gebrochen. Eine Werkstatt im Ort hat ihn in einer Stunde gerichtet. Den Zug habe ich nur für diese eine Verbindung genutzt, achtzehn Kilometer, nicht für den Rest der Reise. Danach lief das Rad wieder ruhig. Die Fähren über den Fluss waren pünktlich und kosteten wenig. Unterwegs habe ich mit zwei anderen Radlern aus Bremen gesprochen, die dieselbe Route in der Gegenrichtung fuhren. Wir haben uns die schattigen Stellen gezeigt und abends eine Suppe geteilt. Ein Campingplatz hatte keine freien Wiesen mehr, die Pension daneben aber ein Einzelzimmer unter dem Dach. Das Frühstück war nur Brot und Käse, genau richtig vor der nächsten Etappe. Die Beschilderung war an den Abzweigungen doppelt, einmal zum Damm und einmal durch den Ort. Ich bin fast immer am Wasser geblieben.\n\nFür Anfänger ist die Strecke gut geeignet, weil sie fast immer flach am Wasser bleibt. Steile Berge gibt es nicht, nur den Wind von vorn. Ich würde die Tour wieder machen, aber mit einer besseren Jacke und einem freien Tag in der Mitte. Fünf Tage waren schön und knapp. Zwei Wochen hätte ich nicht frei bekommen.",
    example: {
      prompt: "Die Autorin ist mit dem Fahrrad an der Donau gefahren.",
      correct: "richtig",
      explanation: "Sie beschreibt eine fünftägige Radtour von Passau nach Wien.",
    },
    items: [
      {
        prompt: "Die Tour hat in Ulm begonnen.",
        correct: "falsch",
        explanation: "Der Start war in Passau, nicht in Ulm.",
      },
      {
        prompt: "Am zweiten Tag hat es geregnet.",
        correct: "richtig",
        explanation: "Am zweiten Tag regnete es den ganzen Vormittag.",
      },
      {
        prompt: "Sie hat nur in Hotels übernachtet.",
        correct: "falsch",
        explanation: "Sie schlief zweimal im Zelt und dreimal in Pensionen, nur zuletzt im Hotel.",
      },
      {
        prompt: "Nach der Reparatur ist sie den Rest der Strecke mit dem Zug gefahren.",
        correct: "falsch",
        explanation: "Der Zug ersetzte nur achtzehn Kilometer. Danach fuhr sie wieder Rad.",
      },
      {
        prompt: "Die Strecke ist auch für Anfänger passend.",
        correct: "richtig",
        explanation: "Sie nennt die flache Strecke am Wasser geeignet für Anfänger.",
      },
      {
        prompt: "Die Reise hat zwei Wochen gedauert.",
        correct: "falsch",
        explanation: "Die Tour dauerte fünf Tage. Zwei Wochen hatte sie nicht frei.",
      },
    ],
  },
  t2: {
    a: {
      title: "Insekten auf dem Mittagsteller",
      body: "Die Kantine der Firma Holm und Söhne hat im März einen Monat lang Burger mit Mehlwürmern angeboten, immer dienstags neben dem normalen Menü. Niemand musste zugreifen. Von zweihundert Beschäftigten haben etwa sechzig den Burger wenigstens einmal probiert. Viele waren neugierig, manche haben nach dem ersten Bissen abgebrochen.\n\nDie Küchenchefin Lea Vogt sagt, der Geschmack sei nussig, das Problem sei die Vorstellung. Deshalb stand auf dem Schild zuerst das Wort Burger und erst danach die Zutat. Eine Schule in der Nachbarschaft hat dieselben Burger ausdrücklich abgelehnt. Die Elternvertretung wollte keine Insekten im Essen der Kinder, auch nicht als Versuch.\n\nIn der Firma geht der Test weiter, aber nicht mehr jeden Dienstag. Ab Mai gibt es den Burger einmal im Monat, und die Küche veröffentlicht die Zahl der Teller. Fleisch bleibt auf der Karte. Vogt hofft, dass die Scheu sinkt, wenn das Gericht nicht mehr wie eine Mutprobe wirkt. Die Stadt fördert den Versuch mit einem kleinen Betrag für Information, nicht für Werbung. Wer allergisch auf Schalentiere reagiert, soll den Burger meiden, das steht jetzt groß an der Theke. Auf jedem Tablett liegt eine kleine Karte, auf der man ankreuzen kann, ob der Burger noch einmal kommen soll. Die Karten wandern abends in eine Kiste, nicht in die Personalakte. Der Preis ist derselbe wie beim Rind, damit niemand aus Neugier mehr zahlt. In der Kantine hängt außerdem ein Foto der Zucht, ohne große Versprechen. Vogt sagt, sie wolle kein Spektakel, sondern ein normales Mittagessen, das man auch ignorieren darf. Die Schicht am Band hat den Burger häufiger genommen als die Verwaltung, das hat sie überrascht.",
      items: [
        {
          prompt: "Wie oft lief der erste Test?",
          a: "Ein ganzes Jahr lang jeden Tag.",
          b: "Einen Monat lang an jedem Dienstag.",
          c: "Nur an einem einzigen Tag.",
          correct: "b",
          explanation: "Im März gab es den Burger einen Monat lang immer dienstags.",
        },
        {
          prompt: "Wer hat die Burger abgelehnt?",
          a: "Die gesamte Belegschaft der Firma.",
          b: "Die Küchenchefin.",
          c: "Eine Schule in der Nachbarschaft.",
          correct: "c",
          explanation: "Die Elternvertretung der Nachbarschule wollte keine Insekten im Kinderessen.",
        },
        {
          prompt: "Was gilt in der Firma ab Mai?",
          a: "Der Burger kommt nur noch einmal im Monat.",
          b: "Der Burger ersetzt das Fleisch ganz.",
          c: "Der Versuch wird abgebrochen.",
          correct: "a",
          explanation: "Ab Mai gibt es den Burger einmal im Monat. Fleisch bleibt auf der Karte.",
        },
      ],
    },
    b: {
      title: "Der Wochenmarkt in der App",
      body: "Seit April können Menschen in zwei Stadtteilen den Samstagsmarkt schon am Donnerstag über eine App bestellen. Sie wählen Brot, Käse und Gemüse, bezahlen digital und holen die Tüte am Samstag an einem extra Tisch auf dem Platz ab. Nach Hause geliefert wird nicht. Der Markt bleibt ein Ort, nur die Schlange an der Kasse wird kürzer.\n\nViele Höfe waren am Anfang skeptisch. Sie fürchteten, ältere Kunden ohne Smartphone würden wegbleiben. Deshalb sitzt jeden Samstag eine Helferin am Tisch und bestellt auf Wunsch mit. Wer bar zahlen will, kann das weiter an den normalen Ständen tun. Die App nimmt eine kleine Gebühr, zwei Prozent, die der Hof trägt, nicht der Kunde.\n\nDie Stadt wertet den Versuch nach drei Monaten aus. Erst wenn die zwei Stadtteile zufrieden sind, kommen weitere Viertel dazu. Ein Händler sagt, er spare Zeit, weil große Bestellungen schon gepackt seien. Eine Kundin vermisst das Probieren vor dem Kauf. Beides steht im Bericht, den der Marktmeister im Juli vorlegen will. Bis dahin bleibt die App freiwillig. Der Bäcker am Eckstand packt die Bestellungen in Papiertüten mit dem Vornamen, nicht mit der Wohnung. Wer die Tüte bis zehn Uhr nicht abholt, kann sie bis Mittag noch nehmen, danach verteilt der Marktmeister sie an die Tafel. Eine Kundin ohne Smartphone hat der Helferin diktiert, was sie immer kauft, und kommt nun trotzdem selbst zum Probieren. Der Marktmeister notiert Beschwerden in ein Heft, nicht nur in der App. Strom für den Abholtisch kommt aus einer Box, die nachts im Container steht. So bleibt der Platz abends leer und morgens wieder ein normaler Markt.",
      items: [
        {
          prompt: "Wie bekommen die Kunden die bestellte Ware?",
          a: "Sie wird nach Hause geliefert.",
          b: "Sie holen sie am Samstag auf dem Markt ab.",
          c: "Sie bekommen sie schon am Donnerstag per Post.",
          correct: "b",
          explanation: "Die Tüte wird am Samstag an einem Tisch auf dem Platz abgeholt.",
        },
        {
          prompt: "Was war eine Sorge der Höfe?",
          a: "Ältere Kunden ohne Smartphone könnten fernbleiben.",
          b: "Der Marktplatz sei zu klein für Stände.",
          c: "Die Gebühr müsse der Kunde zahlen.",
          correct: "a",
          explanation: "Die Höfe fürchteten um Kundschaft ohne Smartphone. Die Gebühr trägt der Hof.",
        },
        {
          prompt: "Wie weit reicht der Versuch bisher?",
          a: "Über die ganze Stadt.",
          b: "Nur über einen einzigen Stand.",
          c: "Über zwei Stadtteile.",
          correct: "c",
          explanation: "Die App gilt in zwei Stadtteilen. Weitere Viertel kommen erst nach der Auswertung.",
        },
      ],
    },
  },
  t3: {
    ads: [
      { id: "a", title: "Chor ohne Vorsingen", body: "Der Abendchor probt dienstags von neunzehn bis zwanzig Uhr dreißig im Gemeindehaus an der Linde. Erwachsene sind willkommen, ein Vorsingen gibt es nicht. Wir singen Volkslieder und leichte Popsätze, Noten können Sie lesen oder nur zuhören und nachsingen. Die erste Stunde ist kostenlos, danach zwölf Euro im Monat. Kinder unter sechzehn verweisen wir an den Jugendchor. Ferien proben wir nicht. Einfach dienstags vorbeikommen, eine Mail ist nicht nötig." },
      { id: "b", title: "Schach am Sonntag", body: "Der Schachtreff trifft sich jeden Sonntag von zehn bis zwölf in der Bibliothek am Markt, Raum der Kinderetage. Mitspielen kann, wer mindestens zehn Jahre alt ist. Anfänger bekommen eine kurze Erklärung, Turniere spielen wir nur einmal im Quartal. Der Treff ist kostenlos, Figuren stehen bereit. Erwachsene ohne Kind dürfen auch kommen. Sonntags ist die Bibliothek sonst zu, wir haben einen eigenen Schlüssel. Anmeldung am ersten Sonntag im Monat bei Frau Kegel." },
      { id: "c", title: "Klettern im Fels", body: "Die Seilgruppe fährt samstags ins Mittelgebirge und klettert draußen, nicht in der Halle. Teilnehmen können nur Menschen mit eigener Sicherungserfahrung und Helm. Anfänger und Kinder nehmen wir aus Sicherheitsgründen nicht mit. Treffpunkt ist sechs Uhr am Parkplatz Nord, Rückkehr gegen achtzehn Uhr. Die Fahrt im Vereinsbus kostet fünfzehn Euro. Eigenes Material ist Pflicht. Wer zum ersten Mal kommt, schickt vorher ein kurzes Video von einer Sicherung." },
      { id: "d", title: "Bahnen am Morgen", body: "Der Schwimmverein öffnet dienstags und donnerstags von sechs bis sieben Uhr früh zwei Bahnen nur für Mitglieder. Das Training ist für Erwachsene, die gleich danach zur Arbeit gehen. Kinderkurse laufen abends, nicht in dieser Zeit. Mitgliedschaft kostet dreißig Euro im Monat inklusive Bad. Wer schnarchen will, ist falsch, wir schwimmen zügig. Schnuppern geht einmal mit. Treffpunkt ist die Liegewiese, nicht die Sauna." },
      { id: "e", title: "Foto am Sonntag", body: "Der Fotospaziergang ist für Anfänger und findet einmal im Monat sonntags um elf Uhr in der Innenstadt statt. Wir üben Licht und Bildausschnitt mit dem Handy oder einer kleinen Kamera. Erfahrung ist nicht nötig, ein teures Gerät auch nicht. Die Gruppe hat höchstens zwölf Leute. Drei Stunden kosten acht Euro für den Abschlusskaffee. Treffpunkt ist der Brunnen am Rathaus. Profis mit Studioaufträgen vermitteln wir nicht." },
      { id: "f", title: "Garten mit Parzelle", body: "Der Kleingartenverein vergibt freie Parzellen an neue Mitglieder. Die Beete liegen an der Bahnlinie, Wasser und ein Schuppen sind da. Mitmachen kann, wer mittwochs am Nachmittag zur Gartenrunde kommt und selbst jäten will. Die Pacht kostet achtzig Euro im Jahr plus eine Stunde Gemeinschaftsarbeit im Monat. Wir bauen Gemüse an, keine Zierflächen nur zum Anschauen. Kinder sind willkommen, Hunde bleiben an der Leine. Besichtigung jeden Mittwoch um sechzehn Uhr am Tor." },
      { id: "g", title: "Theater ab vierzehn", body: "Die Bühnenjugend probt freitags von siebzehn bis neunzehn Uhr im Keller des Kulturhauses. Mitmachen können Jugendliche von vierzehn bis achtzehn Jahren. Erwachsene spielen in einem anderen Ensemble am Montag. Wir arbeiten an einem Stück für den Juni, Text lernen gehört dazu. Der Beitrag ist zwanzig Euro im Halbjahr. Keine Vorkenntnisse, aber zuverlässige Anwesenheit. Anmeldung beim Probenleiter bis Ende der Woche, danach ist die Rolle vergeben." },
      { id: "h", title: "Laufen im Park", body: "Die Laufgruppe trifft sich dienstags um neunzehn Uhr am Parkeingang Süd. Alle Tempi sind erlaubt, wir teilen uns nach der ersten Runde in drei Gruppen. Distanz ist fünf oder acht Kilometer, nicht mehr. Kinder unter zwölf laufen nur mit einer erwachsenen Begleitung. Der Treff ist kostenlos. Bei Gewitter sagen wir auf der Vereinsseite ab. Neue laufen einfach mit, eine Mitgliedskarte gibt es nach dem dritten Mal." },
      { id: "i", title: "Kochen am Sonntag", body: "Der Kochtopf trifft sich jeden ersten Sonntag im Monat von fünfzehn bis achtzehn Uhr in der Lehrküche der Volkshochschule. Wir kochen ein Gericht aus einem anderen Land, Zutaten bringen alle nach Liste mit. Der Platz kostet zehn Euro für Energie und Spüli. Vorkenntnisse sind nicht nötig, aber die Liste ist Pflicht. Kinder unter sechzehn kochen nicht mit, weil die Herde eng stehen. Anmeldung bis Freitag, höchstens zehn Personen." },
      { id: "j", title: "Spiele am Donnerstag", body: "Der Spieleabend im Café Kiesel ist donnerstags von achtzehn bis einundzwanzig Uhr und ausdrücklich für Familien. Wir haben Brettspiele für Kinder ab sechs und für Erwachsene, kein Computer. Der Eintritt ist frei, Getränke zahlt jeder selbst. Eine Anmeldung ist nicht nötig, der große Tisch steht hinten. Wer nur Karten spielen will, findet eine zweite Runde ab neunzehn Uhr. Lautstärke bitte so, dass die Gäste am Fenster noch reden können." },
    ],
    example: {
      prompt: "Eine Erwachsene möchte unter der Woche abends singen, ohne vorher vorzusingen.",
      correct: "a",
      explanation: "Der Abendchor probt dienstags, für Erwachsene, ohne Vorsingen.",
    },
    items: [
      {
        prompt: "Ein elfjähriges Kind möchte sonntags Schach lernen.",
        correct: "b",
        explanation: "Der Schachtreff ist sonntags und ab zehn Jahren in der Bibliothek.",
      },
      {
        prompt: "Jemand ohne Erfahrung möchte einmal im Monat in der Stadt fotografieren üben.",
        correct: "e",
        explanation: "Der Fotospaziergang ist monatlich, in der Innenstadt und für Anfänger.",
      },
      {
        prompt: "Eine Familie sucht donnerstags einen Ort für Brettspiele mit Kindern.",
        correct: "j",
        explanation: "Der Spieleabend im Café Kiesel ist donnerstags und für Familien.",
      },
      {
        prompt: "Eine Sechzehnjährige möchte freitags Theater spielen.",
        correct: "g",
        explanation: "Die Bühnenjugend probt freitags für Jugendliche von vierzehn bis achtzehn.",
      },
      {
        prompt: "Jemand möchte eine eigene Beetfläche und mittwochs mit anderen gärtnern.",
        correct: "f",
        explanation: "Der Kleingartenverein vergibt Parzellen und trifft sich mittwochs.",
      },
      {
        prompt: "Eine Berufstätige sucht frühes Schwimmtraining vor der Arbeit.",
        correct: "d",
        explanation: "Der Schwimmverein trainiert dienstags und donnerstags von sechs bis sieben Uhr für Erwachsene.",
      },
      {
        prompt: "Ein Vater sucht einen Fußballverein für seinen achtjährigen Sohn.",
        correct: "0",
        explanation: "Keine Anzeige bietet Fußball. Laufen und Klettern sind andere Sportarten und passen nicht zum Alter oder zur Erfahrung.",
      },
    ],
  },
  t4: {
    question: "Sollen Hunde an einem festen Tag mit ins Büro dürfen?",
    proposal:
      "Die Firma Netzblatt schlägt einen Hundetag vor. An jedem Mittwoch dürfen Beschäftigte einen ruhigen Hund mit an den Schreibtisch bringen. Andere Tage bleiben ohne Tiere. Allergiker sollen an dem Tag ins Homeoffice wechseln können.",
    example: {
      name: "Bela Krug",
      body: "Ich würde den Mittwoch sofort nutzen. Mein Hund ist ruhig, und ich bleibe länger konzentriert, wenn ich mittags nicht nach Hause rasen muss. Die Homeoffice-Lösung für Allergiker finde ich fair.",
      correct: "ja",
      explanation: "Bela will den Hundetag nutzen und findet die Ausnahme fair.",
    },
    comments: [
      {
        name: "Tina Scholl",
        body: "Ich arbeite im Großraumbüro und habe selbst einen kleinen Hund, der unter dem Tisch schläft. Ein fester Tag ist besser als ein Durcheinander, bei dem jeden Tag jemand ein Tier mitbringt. Allergiker ins Homeoffice zu lassen, ist ein guter Ausgleich. Ich bin für den Vorschlag und würde den Mittwoch fest einplanen. Wer seinen Hund nicht ruhig halten kann, sollte freiwillig zu Hause bleiben. So eine Regel kann man nach zwei Monaten prüfen und dann behalten oder stoppen.",
        correct: "ja",
        explanation: "Tina unterstützt den festen Hundetag und die Homeoffice-Lösung.",
      },
      {
        name: "Armin Holz",
        body: "Ich nieste schon, wenn im Flur ein Hund war. Homeoffice ist bei mir nicht immer möglich, weil ich Unterlagen im Tresor brauche. Ein Mittwoch mit mehreren Tieren würde mich ausschließen. Der Vorschlag klingt freundlich, trifft aber die Menschen, die nicht ausweichen können. Ich bin dagegen. Besser bleibt das Büro ohne Tiere, und wer den Hund nicht allein lassen will, nimmt einen anderen Arbeitstag zu Hause. Das muss nicht die ganze Etage mitentscheiden.",
        correct: "nein",
        explanation: "Armin kann nicht ins Homeoffice und lehnt den Hundetag ab.",
      },
      {
        name: "Gül Petersen",
        body: "Als Teamleitung sehe ich, dass manche nach dem Spaziergang pünktlicher und ruhiger sind. Ein Tag in der Woche ist überschaubar, wir können die Sitzungen mit Kunden auf den Dienstag legen. Ich wäre für den Versuch, wenn eine Ansprechperson im Haus auf Streit reagiert. Nach einem Quartal sollten alle anonym abstimmen. Bis dahin halte ich den Vorschlag für einen fairen Test, nicht für eine dauernde Pflicht. Wer nicht mitmacht, muss keinen Hund streicheln.",
        correct: "ja",
        explanation: "Gül ist für einen befristeten Versuch mit späterer Abstimmung.",
      },
      {
        name: "Peer Lenz",
        body: "Ich habe Angst vor Hunden, auch vor kleinen. Eine Regel, die mich jeden Mittwoch in ein Zimmer mit Tieren setzt oder ins Homeoffice drängt, finde ich keine freie Wahl. Der Vorschlag verschiebt das Problem nur. Ich stimme dagegen. Netzblatt sollte den Menschen die Sorge lassen und nicht die Mehrheit über die Minderheit stellen. Ein Büro ist kein Garten. Wer Gesellschaft für das Tier sucht, findet sie im Park in der Pause, nicht unter meinem Stuhl.",
        correct: "nein",
        explanation: "Peer hat Angst vor Hunden und lehnt die Regel ab.",
      },
      {
        name: "Noor Abdel",
        body: "Ich komme mit dem Zug und könnte den Hund nicht sinnvoll mitnehmen. Trotzdem finde ich den Tag richtig für Kolleginnen, die nebenan wohnen. Mich stört das nicht, solange die Gänge frei bleiben und niemand bellt während der Telefonate. Ich wäre also für den Vorschlag, auch wenn ich ihn selbst nicht nutze. Wichtig ist nur, dass Besprechungen mit Gästen hundefrei bleiben. Das kann man auf den Kalender schreiben. Alles andere ist Gewöhnung.",
        correct: "ja",
        explanation: "Noor unterstützt den Tag, obwohl sie den Hund nicht mitbringt.",
      },
      {
        name: "Heide Brunn",
        body: "Ein Tag klingt harmlos und wird schnell zur Gewohnheit. Danach wollen Leute auch den Donnerstag, und plötzlich ist das Büro ein Zwinger. Ich habe schon in einer Firma gearbeitet, in der das so lief. Die Konzentration litt, die Reinigung wurde teurer. Ich bin gegen den Anfang, weil der Anfang selten das Ende bleibt. Wer seinen Hund liebt, soll ihm zu Hause einen guten Platz geben. Arbeit und Tier halte ich getrennt, und dabei bleibe ich.",
        correct: "nein",
        explanation: "Heide lehnt den Hundetag ab, weil sie eine Ausweitung fürchtet.",
      },
      {
        name: "Jonas Frei",
        body: "Ich teile mir die Pflege eines Hundes mit meiner Schwester. Der Mittwoch wäre genau der Tag, an dem ich ihn sonst allein lassen müsste. Wenn Netzblatt das erlaubt und Allergiker ausweichen können, gewinnt das Team eine ruhigere Kollegin, nämlich mich. Ich bin für den Vorschlag und würde eine kurze Vereinbarung unterschreiben: Leine im Flur, Decke am Platz, kein Futter auf dem Teppich. Das ist machbar und konkret, nicht nur eine nette Idee.",
        correct: "ja",
        explanation: "Jonas will den Mittwoch nutzen und ist für klare Regeln.",
      },
    ],
  },
  t5: {
    title: "Regeln im Freibad Sonnental",
    body: "Das Freibad Sonnental öffnet im Juli und August täglich von acht bis zwanzig Uhr. Im Mai und Juni nur von zehn bis achtzehn Uhr, und nur bei Temperaturen über achtzehn Grad. Bei Gewitter schließt das Bad sofort, auch wenn die Sonne danach wieder scheint. Die Kasse entscheidet, wann wieder geöffnet wird. Eintritt, der schon gezahlt ist, gilt dann am nächsten Öffnungstag, nicht als Geld zurück.\n\nDas große Becken ist von acht bis neun Uhr den Vereinen vorbehalten. Danach schwimmt das Publikum. Die zwei äußeren Bahnen bleiben aber den zügigen Schwimmern, Queren ist dort verboten. Die Rutsche dürfen Kinder erst ab acht Jahren und ab einer Körpergröße von einem Meter zwanzig nutzen. Kleinere Kinder bleiben im Planschbecken, eine Aufsichtsperson muss im Wasser bei ihnen sein.\n\nEssen ist nur auf der Liegewiese erlaubt, nicht im Becken und nicht auf der Rutsche. Glasflaschen sind im ganzen Bad verboten, Dosen bitte wieder mitnehmen. Schließfächer brauchen eine Zweieuromünze, die Sie zurückbekommen. Wertsachen gehören nicht in die Tasche am Beckenrand. Hunde bleiben draußen, auch kleine. Die Sonnenterrasse der Cafeteria gehört zum Bad, wer nur Kaffee trinken will, zahlt trotzdem Eintritt. Rettungsschwimmer haben das letzte Wort, auch wenn eine Gruppe protestiert. Musik aus eigenen Lautsprechern ist untersagt, Kopfhörer sind erlaubt. Sonnenschirme dürfen nur auf der Wiese stehen, nicht am Beckenrand, damit die Sicht der Aufsicht frei bleibt. Gruppen ab fünfzehn Personen melden sich am Vortag an der Kasse an, sonst kann der Einlass sie abweisen, wenn die Liegewiese voll ist. Verlorene Sachen liegen bis zum Sonntagabend in einer Kiste am Ausgang. Barfuß in der Cafeteria ist nicht erlaubt, dort gelten Schuhe oder Badeschlappen. Die Duschen schließen zwanzig Minuten nach dem letzten Pfeifen, damit das Personal noch nachschauen kann.",
    items: [
      {
        prompt: "Wann hat das Bad im Mai auf?",
        a: "Täglich von acht bis zwanzig Uhr.",
        b: "Von zehn bis achtzehn Uhr, wenn es warm genug ist.",
        c: "Nur am Wochenende.",
        correct: "b",
        explanation: "Im Mai und Juni gilt zehn bis achtzehn Uhr und nur über achtzehn Grad.",
      },
      {
        prompt: "Wem gehört das große Becken am frühen Morgen?",
        a: "Den Vereinen, bis neun Uhr.",
        b: "Nur den Kindern im Schwimmkurs.",
        c: "Den Gästen der Cafeteria.",
        correct: "a",
        explanation: "Von acht bis neun Uhr ist das große Becken den Vereinen vorbehalten.",
      },
      {
        prompt: "Wer darf die Rutsche benutzen?",
        a: "Alle Kinder, wenn eine Aufsicht dabei ist.",
        b: "Nur Erwachsene.",
        c: "Kinder ab acht Jahren und ab einer bestimmten Größe.",
        correct: "c",
        explanation: "Die Rutsche gilt ab acht Jahren und ab einem Meter zwanzig.",
      },
      {
        prompt: "Was gilt für Glasflaschen?",
        a: "Sie sind auf der Liegewiese erlaubt.",
        b: "Sie sind im ganzen Bad verboten.",
        c: "Sie gehören in die Schließfächer.",
        correct: "b",
        explanation: "Glasflaschen sind im ganzen Bad verboten. Essen nur auf der Liegewiese.",
      },
    ],
  },
};

const schreiben: GoetheB1Set["schreiben"] = {
  t1: {
    title: "E-Mail über die neue Stelle",
    situation: "Sie haben eine neue Arbeit begonnen. Schreiben Sie eine E-Mail an Ihren Freund Cem. Schreiben Sie etwas zu allen drei Punkten.",
    bullets: ["was Sie bei der neuen Arbeit tun", "wie die Kolleginnen und Kollegen sind", "Vorschlag, sich am Wochenende zu treffen"],
    signals: [
      ["arbeit", "stelle", "büro", "job", "aufgabe"],
      ["kolleg", "team", "nett", "freundlich", "chef"],
      ["wochenende", "samstag", "sonntag", "treffen", "kaffee", "vorschla"],
    ],
    structureHint: "Beginnen Sie mit einer Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
  },
  t2: {
    title: "Smartphones für Kinder unter zwölf",
    situation: "Sie lesen einen Beitrag im Gästebuch einer Elternseite. Schreiben Sie Ihre Meinung, etwa 80 Wörter. Gehen Sie auf den Beitrag ein.",
    post: {
      author: "Leila Kranz",
      date: "4. April",
      time: "07:55",
      text: "Kinder unter zwölf brauchen ein eigenes Smartphone, und zwar aus Sicherheitsgründen. Mein Sohn fährt allein zur Schule, und ich will ihn erreichen, wenn der Bus ausfällt oder er sich verläuft. Ein einfaches Handy ohne Internet reicht mir nicht, weil die Klassengruppe nur in einer App schreibt. Wer das verbieten will, kennt den Weg zur Schule nicht. Lieber klare Regeln als ein Kind ohne Kontakt.",
    },
    signals: [
      ["smartphone", "handy", "telefon"],
      ["kind", "schule", "sicher"],
      ["weil", "denn", "finde", "meiner meinung", "glaube"],
      ["leila", "kranz"],
    ],
  },
  t3: {
    title: "Nachricht an die Sprachschule",
    situation: "Sie möchten Ihren Deutschkurs wechseln. Schreiben Sie eine Nachricht an die Sprachschule Morgenlicht.",
    bullets: ["aus welchem Kurs Sie wechseln möchten", "welchen Kurs Sie stattdessen besuchen wollen", "Frage nach Kursen am Abend"],
    signals: [
      ["kurs", "wechsel", "gruppe"],
      ["statt", "lieber", "möchte", "moechte", "abend", "vormittag"],
      ["abend", "abends", "uhr", "gibt es", "frage"],
    ],
  },
};

const sprechen: GoetheB1Set["sprechen"] = {
  t1: {
    title: "Gemeinsam planen",
    boxTitle: "Eine Überraschung zum Geburtstag",
    situation: "Sie möchten mit Ihrer Partnerin eine Geburtstagsüberraschung für Ihre Lehrerin planen. Planen Sie gemeinsam.",
    prompts: [
      "Wann und wo soll die Überraschung stattfinden?",
      "Wen laden Sie ein?",
      "Welches Geschenk oder welches Essen organisieren Sie?",
      "Wie sorgen Sie dafür, dass die Lehrerin nichts vorher erfährt?",
    ],
    partnerName: "Nora",
    opener: "Hallo! Unsere Lehrerin hat nächste Woche Geburtstag. Wollen wir eine Überraschung planen?",
  },
  t2: {
    topicA: {
      id: "nebenjob",
      title: "Brauchen Jugendliche einen Nebenjob?",
      talk: [
        "Ich spreche darüber, ob Jugendliche einen Nebenjob brauchen. Zuerst sage ich, was ich unter Nebenjob verstehe, dann kommt ein Beispiel, danach die Lage bei uns, dann Vorteile und Nachteile, und am Ende meine Meinung.",
        "Mit sechzehn habe ich samstags in einem Bäcker Brötchen verkauft. Ich habe gelernt, pünktlich zu sein und höflich zu bleiben, auch wenn die Schlange lang war. Das Geld ging für die Fahrkarte und manchmal ins Kino. Die Schule litt in einer Phase, weil ich abends zu müde zum Wiederholen war.",
        "In meiner Stadt suchen Cafés und Supermärkte oft Schüler für den Abend und das Wochenende. Manche Familien brauchen das Geld wirklich. Andere Jugendliche arbeiten, obwohl zu Hause genug da ist, weil sie unabhängig sein wollen. Die Schulen erinnern daran, dass der Nebenjob nicht die Hausaufgaben ersetzen darf.",
        "Ein Vorteil ist die Erfahrung mit Geld, Zeit und Kunden. Ein Nachteil ist Stress vor Prüfungen und weniger Schlaf. Ich finde einen kleinen Job gut, wenn die Stunden begrenzt sind, etwa ein Nachmittag in der Woche. Einen Job, der jeden Abend füllt, brauchen Jugendliche nicht, und er kann der Schule schaden.",
        "Mein Schluss: Ein Nebenjob kann helfen, er ist aber kein Muss für alle. Danke fürs Zuhören. Ich höre gern, wie das bei Ihnen war.",
      ],
    },
    topicB: {
      id: "auto-innenstadt",
      title: "Sollte das Auto aus der Innenstadt verschwinden?",
      talk: [
        "Mein Thema ist die Frage, ob das Auto aus der Innenstadt verschwinden sollte. Ich erkläre den Gedanken, gebe ein Beispiel, beschreibe unsere Stadt, nenne Plus und Minus und sage dann meine Meinung.",
        "Letzten Sommer war eine Straße bei uns vier Wochen für Autos zu, weil das Pflaster neu gemacht wurde. Ich bin zu Fuß zum Bäcker gegangen und habe zum ersten Mal die Fassaden wirklich gesehen. Die Lieferwagen durften morgens trotzdem durch. Am Anfang habe ich mich geärgert, nach einer Woche fand ich es ruhiger.",
        "Unsere Innenstadt hat enge Gassen, einen Ring für den Verkehr und viele Läden, die auf Kundschaft mit dem Auto hoffen. Busse fahren oft, aber abends seltener. Ältere Menschen sagen, ohne Auto kämen sie nicht mehr zum Arzt in der Mitte. Junge Leute wünschen sich mehr Platz für Räder.",
        "Ohne Autos wird die Luft besser und der Platz sicherer für Kinder. Das ist der große Vorteil. Der Nachteil trifft Leute, die schwer tragen, weit draußen wohnen oder im Schichtdienst sind, wenn kein Bus mehr fährt. Ich finde, das private Auto muss nicht bis vor jede Tür, aber Lieferverkehr, Arzt und Menschen mit Behinderung brauchen eine Ausnahme.",
        "Deshalb sollte das Auto aus den engen Gassen verschwinden, nicht aus der ganzen Stadt auf einen Schlag. Danke. Ich bin neugierig auf Ihre Lösung.",
      ],
    },
  },
  t3: {
    followups: {
      nebenjob: "Wie viele Stunden in der Woche finden Sie für einen Schüler noch vertretbar?",
      "auto-innenstadt": "Was sollte die Stadt den Menschen anbieten, die nicht mehr mit dem Auto in die Mitte fahren dürfen?",
    },
  },
};

export const goetheB1Set: GoetheB1Set = { topics: GOETHE_B1_TOPICS[6], hoeren, lesen, schreiben, sprechen };
