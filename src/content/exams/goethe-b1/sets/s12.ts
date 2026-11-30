import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[12],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören eine Ansage am Telefon einer Tierarztpraxis.",
        speaker: { id: "bsp", name: "Frau Tibor", gender: "f", role: "announcer" },
        scene: "phone",
        lines: [
          "Guten Tag, hier ist die Praxis Tibor. Die Praxis ist heute geschlossen, Sie hören den Notdienst.",
          "Bis zweiundzwanzig Uhr behandelt die Klinik am Flussufer, nicht wir.",
          "Kommen Sie nur bei Atemnot, starken Blutungen oder dem Verdacht auf eine Vergiftung.",
          "Impfungen und Pflege der Krallen sind kein Notfall und warten bis morgen.",
          "Rufen Sie an, bevor Sie losfahren, damit ein Platz frei ist.",
          "Katzen bitte in einer Box, Hunde an der Leine.",
          "Bringen Sie den Impfpass mit, wenn Sie ihn finden.",
          "Der Notdienst kostet mehr als ein normaler Termin. Wir danken für Ihr Verständnis.",
        ],
        rf: {
          prompt: "Der Text ist ein Hinweis zum tierärztlichen Notdienst.",
          correct: "richtig",
          explanation: "Die Praxis ist zu und verweist auf die Notfallklinik.",
        },
        mc: {
          prompt: "Wobei soll man den Notdienst nutzen?",
          a: "bei einer Impfung",
          b: "bei Atemnot oder einer Vergiftung",
          c: "bei der Pflege der Krallen",
          correct: "b",
          explanation: "Genannt werden Atemnot, Blutungen und der Verdacht auf eine Vergiftung. Impfung und Krallenpflege warten.",
        },
      },
      texts: [
        {
          situation: "Sie hören eine Meldung im Radio.",
          speaker: { id: "a", name: "Herr Unruh", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Hochwasserwarnung für die Stadt: Der Fluss ist über die Ufer getreten.",
            "Keller sind in der Altstadt vollgelaufen, im Hügelviertel nicht.",
            "Es ist nicht die ganze Stadt betroffen, nur die Straßen nahe am Wasser.",
            "Die Schulturnhalle dient als Anlaufstelle für Menschen, die nicht zu Hause bleiben können.",
            "Fahren Sie nicht durch das Wasser, auch wenn es flach aussieht.",
            "Die Brücke am Markt bleibt bis Montag gesperrt, nicht nur bis heute Abend.",
            "Das Trinkwasser ist bisher in Ordnung. Kochen Sie trotzdem für Säuglinge ab.",
            "Weitere Meldungen geben wir jede Stunde.",
          ],
          rf: {
            prompt: "Die Brücke am Markt bleibt bis Montag gesperrt.",
            correct: "richtig",
            explanation: "Die Brücke ist bis Montag zu, nicht nur bis zum Abend.",
          },
          mc: {
            prompt: "Wo sind Keller vollgelaufen?",
            a: "im Hügelviertel",
            b: "in der ganzen Stadt",
            c: "in der Altstadt",
            correct: "c",
            explanation: "Betroffen ist die Altstadt nahe am Wasser. Das Hügelviertel nicht, und nicht die ganze Stadt.",
          },
        },
        {
          situation: "Sie hören eine Nachricht auf der Mailbox.",
          speaker: { id: "b", name: "Frau Beck", gender: "f", role: "character" },
          scene: "phone",
          lines: [
            "Hallo, hier ist Frau Beck aus dem zweiten Stock. Ich rufe an, weil du nicht zu Hause bist.",
            "Ein Paket für dich steht bei mir im Flur, nicht im Laden und nicht bei der Post.",
            "Es ist ein mittlerer Karton, kein Brief.",
            "Ich bin bis achtzehn Uhr da, am Vormittag war ich unterwegs.",
            "Bring bitte einen Ausweis mit, der Name auf dem Paket ist etwas verschmiert.",
            "Am Dienstag fahre ich zu meiner Schwester, dann kann ich nicht öffnen.",
            "Ruf kurz zurück, wenn achtzehn Uhr für dich zu knapp ist.",
          ],
          rf: {
            prompt: "Der Text ist eine Mailbox-Nachricht.",
            correct: "richtig",
            explanation: "Frau Beck spricht auf die Mailbox, weil niemand zu Hause ist.",
          },
          mc: {
            prompt: "Wo steht das Paket?",
            a: "bei Frau Beck im Flur",
            b: "im Laden",
            c: "bei der Post",
            correct: "a",
            explanation: "Das Paket steht bei Frau Beck im Flur. Laden und Post nennt sie nur, um sie auszuschließen.",
          },
        },
        {
          situation: "Sie hören Tipps im Radio.",
          speaker: { id: "c", name: "Herr Fass", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Tipps zum Weinfest am Flussufer.",
            "Eröffnet wird am Freitag um siebzehn Uhr, nicht am Sonntag und nicht am Samstagmorgen.",
            "Die große Probe der Gläser ist am Samstag am Nachmittag.",
            "Das Glas kostet zwei Euro Pfand, den Betrag gibt es an der Ausgabe zurück.",
            "Unter sechzehn Jahren gibt es keinen Wein, Saft ist kostenlos.",
            "Ein Shuttlebus fährt bis Mitternacht vom Bahnhof zum Fest und zurück.",
            "Bei Regen bleiben die Zelte stehen, das Fest fällt nicht aus.",
            "Bringen Sie eine Jacke mit, am Wasser wird es abends kühl.",
          ],
          rf: {
            prompt: "Das Fest fällt bei Regen aus.",
            correct: "falsch",
            explanation: "Bei Regen bleiben die Zelte stehen. Abgesagt wird nicht.",
          },
          mc: {
            prompt: "Wann wird das Fest eröffnet?",
            a: "am Sonntag",
            b: "am Freitag um siebzehn Uhr",
            c: "am Samstagmorgen",
            correct: "b",
            explanation: "Die Eröffnung ist am Freitag um siebzehn Uhr. Sonntag und Samstagmorgen werden verneint.",
          },
        },
        {
          situation: "Sie hören eine Durchsage im Supermarkt.",
          speaker: { id: "d", name: "Frau Gold", gender: "f", role: "announcer" },
          scene: "shop",
          lines: [
            "Liebe Kundinnen und Kunden, Kasse drei ist geschlossen.",
            "Die Selbstkasse nimmt nur die Karte, nicht bar und auch keinen Gutschein.",
            "Im Korb stehen höchstens zehn Artikel, sonst gehen Sie bitte an Kasse eins.",
            "Eine Geldbörse wurde an Kasse zwei gefunden und liegt jetzt bei der Information.",
            "Der Markt schließt heute um einundzwanzig Uhr, nicht um zweiundzwanzig Uhr.",
            "Frisches Brot gibt es noch an der Theke, bitte nicht in die Tiefkühltruhe legen.",
            "Wir danken für Ihren Einkauf und wünschen einen guten Nachhauseweg.",
          ],
          rf: {
            prompt: "Die gefundene Geldbörse liegt bei der Information.",
            correct: "richtig",
            explanation: "Sie wurde an Kasse zwei gefunden und liegt jetzt bei der Information.",
          },
          mc: {
            prompt: "Wie bezahlt man an der Selbstkasse?",
            a: "bar",
            b: "mit einem Gutschein",
            c: "nur mit der Karte",
            correct: "c",
            explanation: "Die Selbstkasse nimmt nur die Karte. Bar und Gutschein gehen dort nicht.",
          },
        },
        {
          situation: "Sie hören den Wetterbericht.",
          speaker: { id: "e", name: "Herr Imhof", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Hier ist der Wetterdienst mit dem Montag und dem Sonntag davor.",
            "Der Sonntag bleibt trocken, die Sonne zeigt sich am Nachmittag.",
            "Am Montag zieht ab Mittag Regen auf, zuerst im Westen, dann über der Stadt.",
            "Der Wind wird an der Küste stark, in der Stadt bleibt er mäßig.",
            "Schnee ist in dieser Höhe nicht dabei, auch nicht in der Nacht.",
            "Die Temperatur liegt um fünfzehn Grad.",
            "Für den Weg zur Arbeit am Montag reicht ein Schirm, eine dicke Winterjacke nicht.",
            "Das war der Blick auf den Wochenanfang, keine Meldung zu Zügen oder Straßen.",
          ],
          rf: {
            prompt: "Der Text ist eine Verkehrsmeldung.",
            correct: "falsch",
            explanation: "Es ist ein Wetterbericht. Züge und Straßen werden ausdrücklich nicht gemeldet.",
          },
          mc: {
            prompt: "Wie wird das Wetter am Montag?",
            a: "Regen ab Mittag",
            b: "Schnee in der Nacht",
            c: "den ganzen Tag trocken",
            correct: "a",
            explanation: "Am Montag kommt ab Mittag Regen. Trocken ist der Sonntag, Schnee gibt es nicht.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie hören eine Infoveranstaltung in einer Kletterhalle für Anfänger.",
      speaker: { id: "falk", name: "Herr Falk", gender: "m", role: "character" },
      lines: [
        "Willkommen in der Kletterhalle Nord, ich bin Falk und erkläre den Ablauf für Leute, die zum ersten Mal hier sind.",
        "Diese Stunde ist für Anfänger. Profis stören uns nicht, die haben eigene Zeiten am Abend.",
        "Kinder unter sechs Jahren nehmen wir in dieser Gruppe nicht mit, dafür gibt es samstags eine eigene Kinderstunde.",
        "Bringen Sie bequeme Kleidung mit, in der Sie die Arme heben können, keine weiten Schals.",
        "Lange Hosen sind besser als eine kurze Hose, die Wand scheuert.",
        "Kletterschuhe können Sie leihen, eigene Schuhe sind erlaubt, wenn sie fest sind und keine Straßenprofile haben.",
        "Den Helm stellen wir. Bitte keinen Fahrradhelm von zu Hause, der sitzt falsch.",
        "Ein Seil müssen Sie nicht kaufen. Das Seil gehört zur Halle und wird von uns geprüft.",
        "Die Infoveranstaltung läuft am Samstagmorgen um zehn, nicht am Freitagabend und auch nicht am Sonntagmittag.",
        "Wer den Freitagabend sucht, ist im Fortgeschrittenenkurs, der ist heute nicht unser Thema.",
        "Nach der Stunde können Sie duschen. Die Duschen sind im Untergeschoss, Handtuch bitte selbst mitbringen.",
        "Essen Sie nicht direkt vorher eine große Mahlzeit, ein Brot eine Stunde vorher reicht.",
        "Wasser dürfen Sie mitnehmen, Glasflaschen bleiben draußen.",
        "Wer Höhenangst hat, sagt das am Anfang. Wir bleiben dann an der niedrigen Wand und üben nur den Knoten.",
        "Der Knoten heißt Achter und wird jedes Mal kontrolliert, auch wenn Sie ihn schon können.",
        "Allein klettern ist verboten. Immer sichert eine zweite Person, die auf dem Boden bleibt.",
        "Handys bleiben in der Tasche. Wer filmt, hält das Seil nicht sicher.",
        "Die erste Stunde kostet fünfzehn Euro inklusive Leihschuhe, wenn Sie welche brauchen.",
        "Eine Mitgliedschaft müssen Sie heute nicht abschließen. Schauen Sie erst, ob Ihnen die Halle gefällt.",
        "Schmuck legen Sie ab, Ringe stören am Griff.",
        "Wenn Ihnen schwindlig wird, kommen Sie sofort runter, kein Heldentum an der obersten Markierung.",
        "Die Markierung in Blau ist für den Einstieg, Rot ist für Leute mit Erfahrung.",
        "Heute bleiben wir bei Blau.",
        "Am Ende gibt es zehn Minuten für Fragen und den Blick auf den Belegungsplan.",
        "Wer wiederkommen will, trägt sich in die Liste am Samstag ein, nicht per Zuruf im Treppenhaus.",
        "Ich wiederhole das Wichtigste: Anfänger, bequeme Kleidung, Schuhe leihen ist möglich, Samstagmorgen, und nach der Stunde dürfen Sie duschen.",
        "Ziehen Sie sich um, wir starten in fünf Minuten an der blauen Wand.",
      ],
      items: [
        {
          prompt: "Für wen ist diese Infoveranstaltung?",
          a: "für Profis",
          b: "für Anfänger",
          c: "für Kinder unter sechs Jahren",
          correct: "b",
          explanation: "Die Stunde ist für Anfänger. Profis haben andere Zeiten, Kinder unter sechs eine eigene Stunde.",
        },
        {
          prompt: "Was soll man mitbringen?",
          a: "einen Fahrradhelm",
          b: "ein eigenes Seil",
          c: "bequeme Kleidung",
          correct: "c",
          explanation: "Erwünscht ist bequeme Kleidung. Helm und Seil stellt die Halle.",
        },
        {
          prompt: "Wann findet der Einstieg statt?",
          a: "am Samstagmorgen",
          b: "am Freitagabend",
          c: "am Sonntagmittag",
          correct: "a",
          explanation: "Die Info läuft am Samstagmorgen. Der Freitagabend ist der Fortgeschrittenenkurs.",
        },
        {
          prompt: "Wie kommt man an Kletterschuhe?",
          a: "Man muss sie vorher kaufen.",
          b: "Man kann sie leihen.",
          c: "Man klettert barfuß.",
          correct: "b",
          explanation: "Kletterschuhe kann man leihen. Eigene feste Schuhe sind auch erlaubt.",
        },
        {
          prompt: "Was ist nach der Stunde möglich?",
          a: "ein Fahrradhelm",
          b: "ein Film über die Halle",
          c: "duschen",
          correct: "c",
          explanation: "Nach der Stunde kann man duschen. Das Handtuch bringt man selbst mit.",
        },
      ],
    },
    t3: {
      situation: "Sie hören ein Gespräch im Wartezimmer einer Arztpraxis. Eine Mutter spricht mit ihrer fünfzehnjährigen Tochter über Taschengeld und einen Nebenjob.",
      speakers: [
        { id: "roth", name: "Frau Roth", gender: "f", role: "character" },
        { id: "jule", name: "Jule", gender: "f", role: "character" },
      ],
      lines: [
        { speaker: "jule", text: "Wie lange dauert das noch? Ich bin fünfzehn und kann auch allein warten." },
        { speaker: "roth", text: "Es ist nur die Kontrolle für mein Knie, keine lange Geschichte. Wir sind in zwanzig Minuten draußen, und du kommst mit, weil der Bus danach nur einmal fährt." },
        { speaker: "jule", text: "Dann können wir über das Geld reden. Zwanzig Euro im Monat reichen nicht für den Ausflug im Sommer. Die Klasse fährt drei Tage weg, und ich will nicht die Einzige ohne Taschengeld für das Eis sein." },
        { speaker: "roth", text: "Das Taschengeld erhöhe ich nicht einfach so. Zwanzig Euro bleiben zwanzig Euro. Wenn du mehr willst, musst du einen Teil selbst verdienen, ohne die Schule zu verkürzen." },
        { speaker: "jule", text: "Ich will die Schule nicht abbrechen. Ich will samstags ein paar Stunden in der Bäckerei arbeiten, nicht abends und nicht in der Nacht. Vier Stunden, von acht bis zwölf." },
        { speaker: "roth", text: "Vier Stunden am Samstag kann ich mir vorstellen, wenn die Noten stabil bleiben. Sinken sie, ist der Job vorbei, nicht die Schule. Die Schule kommt zuerst." },
        { speaker: "jule", text: "Die Noten sind in Ordnung, Mathe ist mein schwächstes Fach, aber keine Fünf. Ich lerne unter der Woche, der Samstagvormittag ist frei, da schlafe ich sonst nur lange." },
        { speaker: "roth", text: "Lange schlafen ist auch etwas wert. Trotzdem: kein Job am Abend vor einer Arbeit, und kein Versprechen an die Bäckerei, dass du in den Ferien jede Woche da bist, ohne uns zu fragen." },
        { speaker: "jule", text: "Die Bäckerei hat noch nicht ja gesagt. Ich wollte dich zuerst fragen, nicht einfach unterschreiben. Frau Keller hat gesagt, sie braucht jemanden für die Theke, nicht für den Ofen." },
        { speaker: "roth", text: "Theke ist in Ordnung, Ofen wäre zu früh und zu heiß. Das Geld aus dem Job gehört dir für den Ausflug, das Taschengeld bleibt für den normalen Monat, Bus und Heft." },
        { speaker: "jule", text: "Also wird das Taschengeld nicht verdoppelt. Schade, aber der Samstag ist mir wichtiger. Kann ich das schon nächste Woche probieren?" },
        { speaker: "roth", text: "Nächste Woche ist die Klassenarbeit in Mathe. Da bleibst du zu Hause und lernst. Der erste Samstag in der Bäckerei ist der danach, nicht vorher." },
        { speaker: "jule", text: "Einverstanden. Und wenn Frau Keller mich nur für zwei Stunden will, nehme ich das auch. Hauptsache, ich bin nicht nur die Tochter, die fragt." },
        { speaker: "roth", text: "Du bist die Tochter, die fragt, und das ist richtig so. Einen Nachtjob oder etwas in einer Bar gibt es mit fünfzehn bei uns nicht. Darüber reden wir nicht noch einmal." },
        { speaker: "jule", text: "Hatte ich auch nicht vor. Ich will Brötchen in Tüten packen und höflich sein. Das kann ich. Mein Freund aus der Klasse trägt Zeitungen aus, das will ich nicht, es ist zu früh und zu dunkel." },
        { speaker: "roth", text: "Gut, dass du das selbst sagst. Ich rufe Frau Keller morgen an, nicht du allein, beim ersten Mal will ich die Zeiten hören. Danach kannst du selbst absagen, wenn du krank bist." },
        { speaker: "jule", text: "Ruf an. Sag bitte, dass ich pünktlich bin. Und der Ausflug ist im Juli, nicht nächsten Montag, ich habe noch Zeit zu sparen." },
        { speaker: "roth", text: "Juli ist realistisch, wenn du wirklich vier Samstage durchhältst. Ich lege das Geld nicht aus. Du zahlst deinen Anteil selbst, das ist der Sinn." },
        { speaker: "jule", text: "Die Arzthelferin hat gewunken. Geh du rein, ich warte und rechne schon mal, wie viele Samstage das sind. Vier Stunden mal ein bisschen Lohn, das wird knapp, aber ehrlich." },
        { speaker: "roth", text: "Rechne leise. Und lass das Handy in der Tasche, hier hängen Schilder. Wenn ich rauskomme, entscheiden wir den Satz, den ich Frau Keller sage, gemeinsam." },
      ],
      items: [
        { prompt: "Jule ist fünfzehn Jahre alt.", correct: "richtig", explanation: "Sie sagt selbst, sie sei fünfzehn." },
        { prompt: "Die Mutter möchte, dass Jule die Schule abbricht.", correct: "falsch", explanation: "Die Schule kommt zuerst. Ein Abbruch ist nicht das Ziel." },
        { prompt: "Ein Job am Samstagvormittag ist für beide denkbar.", correct: "richtig", explanation: "Vier Stunden am Samstag in der Bäckerei kann sich die Mutter vorstellen." },
        { prompt: "Das Taschengeld wird verdoppelt.", correct: "falsch", explanation: "Zwanzig Euro bleiben zwanzig Euro. Verdient wird zusätzlich." },
        { prompt: "Jule arbeitet schon nachts in einer Bar.", correct: "falsch", explanation: "Einen Nachtjob gibt es nicht. Sie will nur samstags an der Theke helfen." },
        { prompt: "Der Job hängt auch an stabilen Noten.", correct: "richtig", explanation: "Wenn die Noten sinken, ist der Job vorbei." },
        { prompt: "Der Klassenausflug ist schon nächsten Montag.", correct: "falsch", explanation: "Der Ausflug ist im Juli. Nächsten Samstag ist zuerst die Mathearbeit." },
      ],
    },
    t4: {
      situation: "Sie hören eine Diskussion in der Sendung Geld und Co. Es geht um Bargeld und Karte.",
      speakers: [
        { id: "benz", name: "Herr Benz", gender: "m", role: "moderator" },
        { id: "salm", name: "Frau Salm", gender: "f", role: "guest" },
        { id: "tom", name: "Tom", gender: "m", role: "guest" },
      ],
      options: [
        { id: "a", label: "Herr Benz" },
        { id: "b", label: "Frau Salm" },
        { id: "c", label: "Tom" },
      ],
      example: {
        prompt: "Die Zuhörenden werden zur Sendung begrüßt.",
        correct: "a",
        explanation: "Herr Benz eröffnet Geld und Co. und heißt das Publikum willkommen.",
      },
      lines: [
        { speaker: "benz", text: "Guten Tag, hier ist Geld und Co. Ich bin Martin Benz und freue mich, dass Sie zuhören. Heute fragen wir, ob das Portemonnaie noch Münzen braucht oder ob die Karte reicht. Anrufe nehmen wir erst ab halb zwölf an, vorher hören Sie die beiden Gäste in Ruhe." },
        { speaker: "salm", text: "Ich berate in einer Bank Jugendliche und ihre Familien, nicht nur Firmen. Eine Karte ist praktischer, wenn man sie verliert: Man kann sie sperren. Bargeld, das aus der Tasche fällt, ist weg. Trotzdem rate ich nicht dazu, zu Hause gar kein Bargeld mehr zu haben." },
        { speaker: "tom", text: "Ich bin sechzehn und Schüler. Ich mag Bargeld, weil ich sehe, wie es weniger wird. Auf dem Display steht nur eine Zahl, die fühlt sich nicht wie Geld an. Wenn die Münzen weg sind, höre ich auf. Das hat mir schon ein paar unnütze Käufe erspart." },
        { speaker: "benz", text: "Frau Salm, kosten die Automaten die jungen Leute etwas, oder ist das Abheben umsonst?" },
        { speaker: "salm", text: "Am Automaten der eigenen Bank ist das Abheben oft kostenlos. An fremden Geräten kann eine Gebühr entstehen, manchmal zwei Euro für einen kleinen Betrag. Wer das nicht liest, zahlt Lehrgeld. Ich sage den Leuten: einmal in der Woche abheben, nicht dreimal am Tag an irgendeinem Kasten." },
        { speaker: "tom", text: "Meine Eltern haben mir eine Karte gegeben, das Limit ist niedrig, fünfzig Euro in der Woche. Mehr geht nicht durch, und das ist absichtlich so. Ich finde das nicht gemein. Ich finde es klar. Wenn ich mehr brauche, muss ich fragen, nicht einfach ziehen." },
        { speaker: "benz", text: "In der Schule gibt es inzwischen Kantinen, die nur noch die Karte nehmen. Wie geht das aus, wenn das Guthaben leer ist?" },
        { speaker: "tom", text: "Dann stehe ich mit dem Tablett da und muss es zurückstellen. Das ist mir letzte Woche passiert, weil ich den Kontostand nicht geprüft hatte. Bargeld in der Hosentasche hätte die Suppe gerettet. Seitdem liegt ein Fünf-Euro-Schein im Etui, nur für die Mensa." },
        { speaker: "salm", text: "Genau so ein Mischmodell empfehle ich. Nicht nur Münzen, nicht nur Plastik. Ein kleiner Notgroschen im Portemonnaie und die Karte für alles, was man später nachvollziehen will. Wer beides kann, gerät seltener in die peinliche Schlange." },
        { speaker: "benz", text: "Hörerinnen und Hörer, die anrufen möchten, warten bitte bis halb zwölf. Vorher ist die Leitung bewusst zu, damit die Argumente nicht in zwanzig Sekunden untergehen." },
        { speaker: "tom", text: "Meine Klasse ist gespalten. Die einen finden Münzen altmodisch und langsam an der Kasse. Die anderen, wie ich, wollen sehen, was sie ausgeben. Langsam ist nicht immer dumm. Langsam heißt, ich denke eine Sekunde länger." },
        { speaker: "salm", text: "Die Übersicht auf der Karte ist der große Gewinn für Familien. Man sieht am Monatsende, wo das Geld hinging, ohne Zettel zu sammeln. Wer das mit den Kindern anschaut, führt ein besseres Gespräch als mit dem Satz: Du gibst zu viel aus." },
        { speaker: "benz", text: "Nach einer kurzen Musik nennen wir noch einmal die Uhrzeit für die Anrufe. Die nächste Sendung von Geld und Co. fragt, wie man für ein Fahrrad spart, nicht noch einmal nur über Plastik und Papier." },
        { speaker: "salm", text: "Sparen gelingt leichter, wenn der Betrag automatisch auf ein zweites Konto geht, am Tag nach dem Geldeingang. Wer erst am Monatsende schaut, was übrig ist, spart meist nichts. Das gilt für sechzehn und für sechzig." },
        { speaker: "tom", text: "Ich lege das Geld für das Fahrrad in eine Dose, nicht auf ein zweites Konto, weil ich die Dose auf dem Schreibtisch sehe. Das ist mein System. Die Karte nutze ich für den Copyshop und für die Fahrkarte, nicht für Süßigkeiten." },
        { speaker: "benz", text: "Zwei Systeme, ein Ziel. Frau Salm, was soll ein sechzehnjähriger Mensch auf keinen Fall tun?" },
        { speaker: "salm", text: "Die Geheimzahl nicht auf die Karte schreiben und sie niemandem aus der Klasse nennen, auch nicht der besten Freundin. Wer die Zahl weitergibt, hat die Kontrolle abgegeben. Und keine Ratenzahlung für Kopfhörer, das wird teurer, als der Preis im Schaufenster vermuten lässt." },
        { speaker: "tom", text: "Die Zahl steht bei mir nicht auf der Karte. Die steht im Kopf, und manchmal zu unsicher, dann rufe ich meine Mutter an und nicht einen Mitschüler. Das habe ich einmal falsch gemacht und die Karte danach sperren lassen. Seitdem bin ich vorsichtiger." },
        { speaker: "benz", text: "Danke, dass Sie das so offen sagen. Wir bleiben heute ohne Anrufe aus dem Publikum bis zur genannten Uhr. Halb zwölf ist der Start, nicht früher." },
        { speaker: "salm", text: "Noch ein Satz an die Eltern: Geben Sie nicht heimlich mehr frei, wenn Sie ein Limit vereinbart haben. Sonst lernt niemand, mit der Grenze zu leben. Ein Gespräch am Küchentisch ist besser als ein stilles Aufladen." },
        { speaker: "tom", text: "Und an die Schüler: Zählt abends die Münzen, auch wenn es uncool aussieht. Ich mache das sonntags. Wer nur auf die App schaut, übersieht die kleinen Beträge, die sich summieren." },
        { speaker: "benz", text: "Damit haben wir die Mitte gefunden: Karte mit Limit, ein Schein für den Notfall, und niemand gibt die Geheimzahl weiter. Ich danke Ihnen beiden." },
        { speaker: "salm", text: "Danke für die Einladung. Wer unsicher ist, soll in die Beratung kommen, bevor ein Dispo zur Gewohnheit wird. Fragen sind kostenlos, Schulden später nicht." },
        { speaker: "tom", text: "Danke auch. Ich nehme weiter Münzen mit in die Schule und die Karte für die Fahrkarte. Beides passt in eine Hosentasche, wenn man nicht noch drei unnötige Apps öffnet." },
        { speaker: "benz", text: "Das war Geld und Co. Nächste Woche sprechen wir übers Sparen für ein Fahrrad, wie angekündigt. Bis dahin einen bewussten Blick ins Portemonnaie." },
        { speaker: "tom", text: "Und zählt das Wechselgeld, bevor ihr den Laden verlasst. Das ist kein Misstrauen, das ist Rechnen." },
      ],
      items: [
        { prompt: "Eine verlorene Karte lässt sich sperren, verlorenes Bargeld nicht.", correct: "b", explanation: "Frau Salm stellt genau diesen Unterschied heraus." },
        { prompt: "Er gibt ungern aus, wenn er sieht, dass die Münzen weniger werden.", correct: "c", explanation: "Tom mag Bargeld, weil er merkt, wie es weniger wird." },
        { prompt: "An fremden Automaten kann eine Gebühr anfallen.", correct: "b", explanation: "Frau Salm warnt vor Gebühren an fremden Geräten." },
        { prompt: "Seine Karte hat bewusst eine niedrige Wochengrenze.", correct: "c", explanation: "Tom beschreibt ein Limit von fünfzig Euro in der Woche." },
        { prompt: "Anrufe sind erst am späten Vormittag möglich.", correct: "a", explanation: "Herr Benz öffnet die Leitungen ab halb zwölf." },
        { prompt: "Sie rät zu einem Nebeneinander von Karte und einem kleinen Bargeldbetrag.", correct: "b", explanation: "Frau Salm empfiehlt ein Mischmodell, nicht nur Münzen und nicht nur Plastik." },
        { prompt: "In der Mensa ist er ohne Guthaben auf der Karte schon einmal nicht zum Essen gekommen.", correct: "c", explanation: "Tom musste das Tablett zurückstellen, weil er den Kontostand nicht geprüft hatte." },
        { prompt: "Die nächste Folge handelt vom Sparen auf ein Fahrrad.", correct: "a", explanation: "Herr Benz kündigt an, dass es nächste Woche ums Sparen für ein Fahrrad geht." },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Der Chor am Donnerstag",
      body: `Ich habe mit zweiunddreißig angefangen zu singen, nicht als Kind im Schulchor. Der Anlass war prosaisch: Eine Kollegin hat mich mitgezogen, weil am Donnerstag noch ein Platz in der zweiten Stimme frei war. Ich konnte Noten nicht lesen. Ich konnte den Ton halten, wenn jemand neben mir lauter war als ich.

Die erste Probe war peinlich und schön zugleich. Wir standen in einem Gemeindesaal, der nach Bohnerwachs roch, und die Leiterin hat uns den Einsatz mit der Hand gezeigt, nicht mit einem strengen Blick. Nach vierzig Minuten hatte ich Durst und das Gefühl, zu einer Gruppe zu gehören, die mich nicht nach dem Beruf fragte.

Geprobt wird donnerstags von neunzehn bis zwanzig Uhr dreißig. Wer zweimal fehlt, schreibt eine kurze Nachricht, mehr Kontrolle gibt es nicht. Auftritte haben wir zweimal im Jahr, im Advent und im Frühsommer auf dem Hof. Dazwischen singen wir für uns. Das reicht mir. Ich will keine Karriere auf der Bühne und keinen Soloabend.

Noten lerne ich langsam mit einer App, zehn Minuten am Sonntag, nicht statt der Probe. Die Leiterin sagt, das Ohr komme vor dem Blatt. Ich glaube ihr, weil ich inzwischen höre, wenn ich zu tief einsetze, ohne dass mich jemand anstupst.

Mein Mann findet das Hobby laut und kommt trotzdem zum Sommerauftritt. Unsere Tochter sagt, ich sei danach besser gelaunt. Das ist vermutlich übertrieben, aber der Donnerstag ist der Tag, an dem ich das Handy in die Tasche stecke und eine Stunde lang nur auf einen gemeinsamen Ton achte. Diesen Platz gebe ich nicht wieder her, auch wenn die zweite Stimme manchmal immer noch wackelt. Der Saal ist kein Konzertsaal, aber er reicht, um einmal in der Woche jemand anders zu sein als die Person am Schreibtisch. Manchmal wackelt der Einsatz, und trotzdem gehe ich hin.`,
      example: {
        prompt: "Die Autorin singt seit der Schulzeit im Chor.",
        correct: "falsch",
        explanation: "Sie hat mit zweiunddreißig angefangen, nicht als Kind im Schulchor.",
      },
      items: [
        { prompt: "Am Anfang konnte sie keine Noten lesen.", correct: "richtig", explanation: "Sie schreibt, sie habe Noten nicht lesen können, den Ton aber gehalten." },
        { prompt: "Die Probe ist donnerstags am Abend.", correct: "richtig", explanation: "Geprobt wird donnerstags von neunzehn bis zwanzig Uhr dreißig." },
        { prompt: "Sie möchte eine Solokarriere auf der Bühne.", correct: "falsch", explanation: "Sie will keine Karriere und keinen Soloabend. Auftritte gibt es zweimal im Jahr für die Gruppe." },
        { prompt: "Wer fehlt, muss ein langes Attest abgeben.", correct: "falsch", explanation: "Es genügt eine kurze Nachricht, mehr Kontrolle gibt es nicht." },
        { prompt: "Die App ersetzt für sie die Probe.", correct: "falsch", explanation: "Die App nutzt sie sonntags zehn Minuten, nicht statt der Probe." },
        { prompt: "Ihr Mann kommt zum Auftritt im Sommer.", correct: "richtig", explanation: "Er findet das Hobby laut und kommt trotzdem zum Sommerauftritt." },
      ],
    },
    t2: {
      a: {
        title: "Training vor dem Bildschirm",
        body: `Der Verein Bildkante trainiert nicht auf dem Rasen, sondern in einem Raum mit acht Rechnern und einem Sofa, das niemand wirklich bequem findet. Gespielt wird ein Mannschaftsspiel, dreimal die Woche, zwei Stunden, mit einer Pause, in der die Fenster aufgemacht werden. Aufgenommen wird erst ab vierzehn Jahren, und auch dann nur mit einer Einverständniserklärung der Eltern.

Trainerin Polat behandelt die Stunde wie anderes Training. Handys liegen in einer Kiste, nicht auf dem Tisch. Wer zu spät kommt, sitzt die erste Runde aus und schaut zu. Geschrien wird nicht, auch wenn ein Spiel verloren geht. Nach der Stunde schreibt jede Person einen Satz: Was habe ich gesehen, was mache ich beim nächsten Mal anders.

Der Verein will ausdrücklich keine Profikarriere versprechen. Zwei Mitglieder sind im letzten Jahr zu einem größeren Team gewechselt, die meisten bleiben hier, weil die Schule oder die Ausbildung zuerst kommt. Turniere am Wochenende sind freiwillig. Wer eine Klassenarbeit hat, sagt ab, ohne sich zu rechtfertigen.

Eltern dürfen einmal im Monat zuschauen, nicht jede Stunde. Polat sagt, Zuschauen mache die Finger steif. Geld kostet der Beitrag dreißig Euro im Monat, die Rechner gehören dem Verein. Eigene Geräte sind nicht erwünscht, weil die Bedingungen sonst ungleich werden. Wer mitmachen will, kommt zum Schnupperabend am ersten Mittwoch im Monat und bleibt danach, wenn der Platz und die Geduld reichen. Die Warteliste ist kurz, aber sie existiert.`,
        items: [
          {
            prompt: "Ab welchem Alter nimmt der Verein auf?",
            a: "ab zehn Jahren ohne Rücksprache",
            b: "ab vierzehn Jahren mit Einverständnis der Eltern",
            c: "nur volljährige Profis",
            correct: "b",
            explanation: "Aufgenommen wird ab vierzehn, mit Einverständniserklärung der Eltern.",
          },
          {
            prompt: "Was passiert, wenn jemand zu spät kommt?",
            a: "Die Person wird sofort vom Verein ausgeschlossen.",
            b: "Sie sitzt die erste Runde aus.",
            c: "Sie darf das eigene Gerät anschließen.",
            correct: "b",
            explanation: "Wer zu spät kommt, schaut die erste Runde nur zu.",
          },
          {
            prompt: "Wozu verpflichtet der Verein die Mitglieder nicht?",
            a: "zu einer Profikarriere",
            b: "zu einer Pause mit offenem Fenster",
            c: "dazu, Handys in eine Kiste zu legen",
            correct: "a",
            explanation: "Eine Profikarriere wird ausdrücklich nicht versprochen. Die meisten bleiben wegen Schule oder Ausbildung.",
          },
        ],
      },
      b: {
        title: "Brot um halb drei",
        body: `An der Ecke der Nachtbuslinie steht seit März ein Automat, der Brot verkauft, wenn die Bäckerei längst dunkel ist. Die Scheiben sind aus dem Morgen, nicht frisch aus dem Ofen um halb drei. Das steht in großen Buchstaben auf der Klappe, damit niemand eine warme Kruste erwartet.

Bezahlt wird nur mit Karte oder mit dem Chip auf dem Handy. Münzen nimmt der Automat nicht, dafür ist der Schlitz zu oft verstopft gewesen. Ein Brot kostet zwei Euro achtzig, ein süßes Stück eins fünfzig. Die Quittung kommt auf das Display, nicht auf Papier. Wer eine Rechnung für die Firma braucht, ist hier falsch.

Gefüllt wird der Automat um achtzehn Uhr von der Bäckerei zwei Straßen weiter. Was um sechs Uhr morgens noch liegt, geht zurück und nicht in den Verkauf des nächsten Abends. Einmal war der Automat leer, weil ein Fest die ganze Charge gekauft hatte. Seitdem steht ein Zettel daneben: Bitte nur nehmen, was ihr heute esst.

Die Nachbarschaft streitet wenig. Manche finden den Kasten hässlich, andere sind froh, nach der Spätschicht nicht hungrig in die Wohnung zu kommen. Die Bäckerei selbst verliert nach eigenen Worten keine Morgenkunden. Wer um sieben ein Gespräch und einen Kaffee will, kommt weiter an die Theke. Der Automat ist der Notnagel, nicht der Ersatz für die Schlange am Samstag. Wer ein Gespräch will, kommt weiter an die Theke und nicht an die Klappe.`,
        items: [
          {
            prompt: "Wie frisch ist das Brot im Automaten?",
            a: "Es kommt um halb drei direkt aus dem Ofen.",
            b: "Es ist vom Morgen und nicht ofenfrisch in der Nacht.",
            c: "Es wird erst am nächsten Abend gebacken.",
            correct: "b",
            explanation: "Die Scheiben sind vom Morgen. Der Automat verspricht keine warme Kruste um halb drei.",
          },
          {
            prompt: "Wie kann man bezahlen?",
            a: "nur mit Münzen",
            b: "mit Karte oder mit dem Handy",
            c: "mit einer Rechnung an die Firma",
            correct: "b",
            explanation: "Der Automat nimmt Karte oder den Chip auf dem Handy, keine Münzen und keine Firmenrechnung.",
          },
          {
            prompt: "Was passiert mit Brot, das morgens noch liegt?",
            a: "Es wird am nächsten Abend wieder verkauft.",
            b: "Es bleibt eine Woche im Kasten.",
            c: "Es geht an die Bäckerei zurück.",
            correct: "c",
            explanation: "Was um sechs Uhr morgens noch liegt, geht zurück und nicht in den nächsten Abendverkauf.",
          },
        ],
      },
    },
    t3: {
      ads: [
        { id: "a", title: "Schwimmen für Anfänger", body: "Erwachsene, die noch unsicher sind, üben dienstags von zwanzig bis einundzwanzig Uhr im Stadtbad. Die Gruppe hat acht Plätze, eine Lehrkraft ist im Wasser. Kraulen kommt später, zuerst Atem und Lage. Der Kurs dauert sechs Wochen und kostet siebzig Euro. Badekappe ist Pflicht, eine Brille können Sie leihen. Kinder nehmen an diesem Kurs nicht teil." },
        { id: "b", title: "Yoga am Morgen", body: "Mittwochs von sieben bis acht Uhr, auf der Matte, ohne Geräte. Geeignet für Leute, die vor der Arbeit eine ruhige Stunde wollen. Vorkenntnisse sind nicht nötig, die Übungen lassen sich abwandeln. Bitte eigene Matte mitbringen, der Raum leiht keine. Zehn Euro pro Morgen oder siebzig für acht Termine. Der Kurs ist ab achtzehn Jahren." },
        { id: "c", title: "Klettern schnuppern", body: "Sonntags von zehn bis zwölf die niedrige Wand, für Menschen ab sechzehn Jahren ohne Erfahrung. Schuhe und Gurt leihen wir aus, ein Sichernder aus dem Verein ist dabei. Die Stunde kostet fünfzehn Euro. Eine Mitgliedschaft ist nicht nötig. Profis und Wettkampfgruppen trainieren an diesem Tag nicht mit uns. Bitte lange Hose." },
        { id: "d", title: "Fußball der F-Jugend", body: "Kinder von sieben bis neun Jahren trainieren freitags um sechzehn Uhr auf dem Rasenplatz. Eltern bleiben am Rand, sie coachen nicht mit. Schienbeinschoner sind Pflicht, ein Trikot stellt der Verein nach dem Probetraining. Der Beitrag beträgt zwölf Euro im Monat. Anmeldung über die Geschäftsstelle, nicht über den Platzwart." },
        { id: "e", title: "Tanzen zu zweit", body: "Standardtänze für Paare, donnerstags von neunzehn bis zwanzig Uhr dreißig. Einzelpersonen können wir nicht aufnehmen, weil jede Figur einen Partner braucht. Der Saal ist im Kulturhaus, ebenerdig. Acht Abende kosten neunzig Euro pro Paar, nicht pro Person. Vorkenntnisse sind willkommen, aber nicht Bedingung. Bitte Schuhe mit glatter Sohle." },
        { id: "f", title: "Laufen ohne Uhrzwang", body: "Eine lockere Gruppe trifft sich montags um achtzehn Uhr am Parktor und läuft vierzig Minuten in einem Tempo, bei dem man noch sprechen kann. Es gibt keine Mitgliedschaft und keine Zeitnahme. Danach trinken manche noch Wasser auf der Bank. Kostenlos, eine Spende für die Warnwesten ist freiwillig. Bei Gewitter fällt der Lauf aus, eine Nachricht steht dann am Tor." },
        { id: "g", title: "Tennis am Vormittag", body: "Platz zwei ist dienstags und donnerstags von neun bis elf für freie Spiele reserviert, nicht für eine Trainerstunde. Sie bringen den eigenen Schläger mit, Bälle liegen in einer Kiste. Die Stunde Platzmiete kostet acht Euro pro Person, bar an der Hütte. Eine Trainerin ist vormittags nicht da. Anmeldung einen Tag vorher, sonst ist der Platz an den Verein vergeben." },
        { id: "h", title: "Gymnastik ab sechzig", body: "Montags um zehn im kleinen Saal, für Menschen ab sechzig Jahren. Wir üben Gleichgewicht, keine Sprünge und keine Geräte über Kopf. Eine Stunde kostet fünf Euro. Turnschuhe mit heller Sohle sind Pflicht. Die Leiterin ist Physiotherapeutin, ersetzt aber keinen Arzttermin. Anmeldung ist nicht nötig, kommen Sie zehn Minuten früher, die Matten liegen im Schrank." },
        { id: "i", title: "Selbstverteidigung", body: "Ein Wochenendkurs, Samstag und Sonntag, für Erwachsene ab achtzehn. Geübt werden einfache Abwehr und lautes Hilfeholen, kein Wettkampf. Bequeme Kleidung, keine Schuhe mit Absatz. Der Kurs kostet einhundertzehn Euro inklusive einer kleinen Broschüre. Vorkenntnisse sind nicht nötig. Die Gruppe hat zwölf Plätze. Bitte keine Kameras, die Übungen bleiben im Raum." },
        { id: "j", title: "Rudern auf dem See", body: "Anfänger ab sechzehn lernen samstags um neun das sichere Sitzen im Boot. Schwimmen müssen Sie können, eine Weste leihen wir. Der Kurs dauert vier Samstage und kostet einhundert Euro. Bei starkem Wind bleiben die Boote im Schuppen, der Termin wird nachgeholt. Ein eigenes Boot ist nicht nötig. Treffpunkt ist der Steg, nicht die Schwimmhalle." },
      ],
      example: {
        prompt: "Ich bin erwachsen und möchte endlich schwimmen lernen, am besten abends nach der Arbeit.",
        correct: "a",
        explanation: "Der Anfängerkurs im Stadtbad ist dienstags abends und nimmt keine Kinder auf.",
      },
      items: [
        { prompt: "Ich möchte vor der Arbeit eine ruhige Stunde auf der Matte, ohne Vorkenntnisse.", correct: "b", explanation: "Yoga ist mittwochs früh, ohne Vorkenntnisse und ohne Geräte." },
        { prompt: "Ich bin siebzehn, war noch nie klettern und suche einen günstigen Schnuppertermin am Sonntag.", correct: "c", explanation: "Die Schnupperstunde ist sonntags, ab sechzehn, ohne Mitgliedschaft, für fünfzehn Euro." },
        { prompt: "Mein Sohn ist acht und soll im Verein Fußball spielen, freitags nach der Schule.", correct: "d", explanation: "Die F-Jugend ist für Sieben- bis Neunjährige und trainiert freitags um sechzehn Uhr." },
        { prompt: "Wir sind ein Paar und möchten zusammen Standardtänze lernen.", correct: "e", explanation: "Der Tanzkurs nimmt nur Paare auf und übt Standardtänze." },
        { prompt: "Ich möchte montags nach der Arbeit locker laufen, ohne Mitgliedschaft und ohne Zeitnahme.", correct: "f", explanation: "Die Laufgruppe trifft sich montags um achtzehn Uhr, kostenlos und ohne Zeitnahme." },
        { prompt: "Ich möchte reiten lernen, am besten auf einem Pferd im Wald, einmal pro Woche.", correct: "0", explanation: "Keine Anzeige bietet Reiten. Rudern, Laufen und die anderen Kurse sind andere Sportarten." },
        { prompt: "Ich bin zweiundsechzig und suche eine ruhige Gymnastik am Vormittag ohne Sprünge.", correct: "h", explanation: "Die Gymnastik ab sechzig ist montags um zehn und übt Gleichgewicht ohne Sprünge." },
      ],
    },
    t4: {
      question: "Sollen Betriebe mindestens zwei Tage Homeoffice zur Pflicht machen?",
      proposal: "Betriebe mit Büroarbeit sollen mindestens zwei Homeoffice-Tage pro Woche vorschreiben, nicht nur erlauben. Wer will, darf öfter kommen. Die Pflicht soll den Stillstand beenden, bei dem nur die Lautesten einen Platz zu Hause bekommen.",
      example: {
        name: "Kenan",
        body: "Ich bin dafür, dass zwei Tage Pflicht werden. Bei uns darf man fragen, und dann sagt die Leitung meist nein, ohne Grund. Eine Pflicht würde das Gespräch umdrehen. Wer ins Büro will, kann ja an den anderen Tagen kommen.",
        correct: "ja",
        explanation: "Kenan will die zwei Tage als Pflicht, damit nicht nur nach Gutdünken entschieden wird.",
      },
      comments: [
        { name: "Frau Hell", body: "Ja, macht es zur Pflicht. In unserer Abteilung bekommen die Leute Homeoffice, die am lautesten fragen, und die anderen sitzen jeden Tag im Großraum. Zwei feste Tage wären gerecht und planbar. Wer lieber im Büro ist, soll das an den restlichen Tagen tun. Eine reine Erlaubnis hat bei uns nichts verändert, deshalb braucht es jetzt eine klare Regel.", correct: "ja", explanation: "Frau Hell ist für die Pflicht, weil die freiwillige Lösung ungerecht bleibt." },
        { name: "Herr Ott", body: "Ich bin dagegen. Eine Pflicht zu Hause ist auch ein Zwang. Manche Wohnungen haben keinen ruhigen Tisch, und manche Menschen wollen die Kollegen sehen. Erlauben ja, vorschreiben nein. Wer zwei Tage will, soll sie beantragen können, ohne dass alle denselben Kalender bekommen. Der Vorschlag tut so, als sei jede Wohnung ein Büro.", correct: "nein", explanation: "Herr Ott lehnt die Pflicht ab und will nur eine Erlaubnis." },
        { name: "Sonia", body: "Dafür. Ich spare an zwei Tagen den vollen Bus und bin pünktlicher bei den Aufgaben, weil niemand neben mir telefoniert. Die Firma spart nebenbei Fläche, auch wenn das nicht mein Hauptgrund ist. Zwei Tage Pflicht würden endlich auch den Leuten helfen, die sich nicht trauen zu fragen. Mehr als zwei würde ich nicht verordnen.", correct: "ja", explanation: "Sonia unterstützt zwei Pflichttage und nicht mehr." },
        { name: "Herr Pauli", body: "Nein. In der Werkstatt kann niemand von zu Hause schweißen, und eine Regel nur für die Büros spaltet den Betrieb. Lieber gleiche Zuschüsse für die Fahrt als ein Privileg für Bildschirmarbeit. Der Vorschlag klingt modern und vergisst die Hälfte der Belegschaft. So würde ich im Betriebsrat nicht zustimmen. Die Werkstatt darf nicht unsichtbar werden.", correct: "nein", explanation: "Herr Pauli ist dagegen, weil die Pflicht die Werkstatt ausgrenzt." },
        { name: "Frau Idris", body: "Ich stimme zu. Als Beraterin sehe ich Leute, die nur dann in Ruhe essen, wenn sie nicht in der Kantine zwischen zwei Terminen stehen. Zwei Tage zu Hause sind kein Faulenzen, wenn die Ziele klar sind. Die Pflicht nimmt der Führung die Ausrede, es sei organisatorisch unmöglich. Genau diese Ausrede höre ich zu oft.", correct: "ja", explanation: "Frau Idris ist für die Pflicht und nennt klare Ziele als Bedingung." },
        { name: "Tim", body: "Ja, aber mit einem stillen Raum im Betrieb für die Tage, an denen die Wohnung nicht geht. Die Pflicht auf zwei Tage finde ich richtig, weil bei uns sonst immer dieselben Personen zu Hause sitzen. Ich selbst wohne eng und würde einen der Tage im Büro tauschen wollen. Der Vorschlag erlaubt das, wenn ich den Text richtig lese.", correct: "ja", explanation: "Tim ist für die zwei Pflichttage und nutzt die Möglichkeit, öfter ins Büro zu kommen." },
        { name: "Frau Kranz", body: "Dagegen in dieser Schärfe. Zwei Tage als Recht, das man einfordern kann, wäre klug. Zwei Tage als Pflicht, auch wenn jemand das Büro braucht, ist mir zu hart. Der Vorschlag verwechselt ein Recht mit einem Muss. Ich würde für das Recht stimmen und gegen den vorliegenden Text. So ist er nicht zustimmungsfähig.", correct: "nein", explanation: "Frau Kranz will ein Recht auf Homeoffice, nicht die Pflicht, und lehnt den Vorschlag ab." },
      ],
    },
    t5: {
      title: "Mietbedingungen Radstation Quell",
      body: `Die Radstation Quell verleiht Fahrräder und ein paar Lastenräder. Wer die Bedingungen kennt, steht nicht nach einer Stunde ohne Licht da.

Verliehen wird an Personen ab achtzehn Jahren, mit Ausweis. Jugendliche von vierzehn bis siebzehn bekommen ein Rad nur zusammen mit einer erwachsenen Person, die den Vertrag unterschreibt. Jünger leihen wir nicht aus.

Die Station ist von acht bis zwanzig Uhr geöffnet, sonntags nur bis achtzehn Uhr. Eine Rückgabe nach zwanzig Uhr ist möglich in die Nachtbox, wenn Sie die Box am Tag freigeschaltet haben. Einfach vor die Tür stellen gilt als nicht zurückgegeben.

Ein Stadtrad kostet zwei Euro je angefangene Stunde oder zwölf Euro für den ganzen Tag bis zur Schließung. Das Lastenrad kostet der doppelte Preis und muss am selben Tag zurück sein, eine Übernachtung damit gibt es nicht. Helme leihen wir kostenlos, sie sind nicht Pflicht, aber empfohlen.

Das Rad ist unversichert gegen Diebstahl, wenn Sie es unverschlossen stehen lassen. Mit dem mitgegebenen Schloss und einem festen Gegenstand, Laterne oder Bügel, haften Sie nur bis fünfzig Euro, sofern Sie den Schlüssel nicht verlieren. Den Schlüsselverlust melden Sie sofort, sonst bleibt das Rad auf Ihren Namen gebucht.

Eine Panne melden Sie der Station, Sie reparieren nicht selbst am Reifen. Wir tauschen das Rad oder holen Sie im Stadtgebiet ab, nicht außerhalb der Stadtgrenze. Private Ausflüge ins Umland sind erlaubt, die Abholung dort aber nicht.

Bei Regen fahren Sie auf eigene Entscheidung. Die Bremsen prüfen Sie vor der Abfahrt laut und sagen Bescheid, wenn sie quietschen. Wer zweimal ein Rad beschädigt zurückbringt, ohne Bescheid zu sagen, wird nicht mehr beliefert.`,
      items: [
        {
          prompt: "Wer darf allein ein Rad leihen?",
          a: "jede Person ab vierzehn",
          b: "Personen ab achtzehn mit Ausweis",
          c: "nur Mitglieder eines Vereins",
          correct: "b",
          explanation: "Allein leihen dürfen Personen ab achtzehn mit Ausweis. Jüngere nur zusammen mit einer erwachsenen Person.",
        },
        {
          prompt: "Was kostet ein Stadtrad für den ganzen Tag?",
          a: "zwei Euro",
          b: "zwölf Euro",
          c: "den doppelten Lastenradpreis",
          correct: "b",
          explanation: "Der ganze Tag kostet zwölf Euro. Zwei Euro ist der Preis je angefangene Stunde.",
        },
        {
          prompt: "Was gilt beim Diebstahl?",
          a: "Die Station haftet immer voll.",
          b: "Ohne Schloss haften Sie selbst, mit Schloss ist die Haftung begrenzt.",
          c: "Der Diebstahl ist ausgeschlossen, weil die Räder geortet sind.",
          correct: "b",
          explanation: "Unverschlossen haften Sie. Mit dem mitgegebenen Schloss ist die Haftung auf fünfzig Euro begrenzt, wenn der Schlüssel da ist.",
        },
        {
          prompt: "Was tun Sie bei einer Panne?",
          a: "Sie melden sie der Station und reparieren den Reifen nicht selbst.",
          b: "Sie flicken den Reifen selbst und fahren weiter.",
          c: "Sie stellen das Rad vor die Tür und gehen.",
          correct: "a",
          explanation: "Pannen meldet man der Station. Selbst am Reifen reparieren ist nicht vorgesehen.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "Der vergessene Geburtstag",
      situation: "Eine Freundin hat Ihren Geburtstag vergessen. Schreiben Sie ihr. Reagieren Sie darauf, beschreiben Sie, wie Ihr Tag war, und schlagen Sie ein Treffen vor.",
      bullets: ["Reagieren Sie darauf, dass sie den Geburtstag vergessen hat.", "Beschreiben Sie, wie Ihr Tag war.", "Schlagen Sie ein Treffen vor."],
      signals: [
        ["vergessen", "geburtstag", "schade", "egal", "nicht schlimm"],
        ["tag", "kuchen", "familie", "arbeit", "feier"],
        ["treffen", "kaffee", "wann", "nächste", "naechste"],
      ],
      structureHint: "Schreiben Sie eine Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
    },
    t2: {
      title: "Erreichbar im Urlaub",
      situation: "In einem Gästebuch lesen Sie den folgenden Beitrag. Schreiben Sie Ihre Meinung dazu, etwa 80 Wörter.",
      post: {
        author: "Nora B.",
        date: "9. Juli",
        time: "22:15",
        text: "Im Urlaub sollte man nicht erreichbar sein müssen. Trotzdem erwarten viele Chefs, dass man Mails liest und am Abend noch antwortet. Dann ist der Urlaub nur ein anderer Ort für dieselbe Arbeit. Wer wirklich frei hat, schaltet das Diensttelefon aus und sagt das vorher klar.",
      },
      signals: [
        ["meinung", "finde", "dafür", "dagegen", "stimme"],
        ["urlaub", "mail", "chef", "erreichbar", "telefon"],
        ["beispiel", "bei uns", "arbeit", "abend", "kollege"],
        ["vorschlag", "sollte", "besser", "vertretung", "aus"],
      ],
    },
    t3: {
      title: "Termin absagen",
      situation: "Sie können einen Termin in der Zahnarztpraxis nicht wahrnehmen. Schreiben Sie eine Nachricht. Sagen Sie den Termin ab und schlagen Sie einen neuen vor.",
      bullets: ["Sagen Sie den Termin ab.", "Nennen Sie kurz den Grund.", "Schlagen Sie einen neuen Termin vor."],
      signals: [
        ["absagen", "termin", "nicht kommen", "ausfallen"],
        ["grund", "dienstreise", "krank", "schule", "arbeit"],
        ["neu", "vorschlag", "montag", "dienstag", "uhr"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Hilfe für die Nachbarin",
      boxTitle: "Hilfe für eine ältere Nachbarin planen",
      situation: "Eine ältere Nachbarin braucht im Alltag Unterstützung. Planen Sie mit Ihrer Partnerin, wie Sie helfen können.",
      prompts: ["Wobei können wir helfen?", "Wann haben wir Zeit?", "Wen bitten wir noch mitzumachen?", "Wie sprechen wir die Nachbarin an?"],
      partnerName: "Mara",
      opener: "Frau Lehmann tut sich mit den Einkäufen schwer. Sollen wir ihr feste Tage anbieten oder erst einmal nur fragen?",
    },
    t2: {
      topicA: {
        id: "kleidung",
        title: "Sollte man Kleidung lieber gebraucht kaufen?",
        talk: [
          "Sollte man Kleidung lieber gebraucht kaufen? Ich stelle die Frage vor, erzähle ein Beispiel, beschreibe die Lage bei uns, nenne Vorteile und Nachteile und sage am Ende meine Meinung.",
          "Letztes Jahr habe ich einen Mantel auf einem Flohmarkt gekauft, für zwanzig Euro, fast neu. Er hat den Winter gehalten. Einmal habe ich aber auch eine Jacke gekauft, an der der Reißverschluss schon in der ersten Woche kaputt war. Seitdem prüfe ich Nähte und Verschlüsse, bevor ich zahle.",
          "In meiner Stadt gibt es Secondhandläden und Tauschregale in der Bibliothek. Viele junge Leute kaufen dort, weil neue Sachen teuer sind. Manche haben Vorbehalte wegen der Hygiene oder weil die Größen durcheinanderliegen. Die großen Ketten werben trotzdem weiter mit immer neuen Kollektionen.",
          "Gebraucht zu kaufen spart Geld und Ressourcen, und gute Stücke halten oft länger als billige neue Ware. Der Nachteil ist die Suche und das Risiko, etwas Kaputtes zu übersehen. Ich finde, man sollte Kleidung zuerst gebraucht suchen und nur neu kaufen, wenn es nichts Passendes gibt, zum Beispiel bei Schuhen, die wirklich sitzen müssen.",
          "So bleibt der Schrank kleiner und ehrlicher. Danke fürs Zuhören.",
        ],
      },
      topicB: {
        id: "ganztag",
        title: "Sind Ganztagsschulen besser?",
        talk: [
          "Sind Ganztagsschulen besser? Ich nenne das Thema, eine Erfahrung, die Situation bei uns, Vorteile und Nachteile, und zum Schluss meine Meinung.",
          "Eine Freundin war auf einer Ganztagsschule und hatte nachmittags Werkstatt, Sport und eine Stunde für die Hausaufgaben. Sie kam später nach Hause, aber die Aufgaben waren meist erledigt. Ich war auf einer Halbtagsschule und hatte die Nachmittage frei, dafür oft Stress am Abend mit den Heften.",
          "In meiner Stadt gibt es beides. Manche Eltern brauchen den Ganztag, weil sie arbeiten. Andere wollen, dass die Kinder nachmittags im Verein sind oder bei den Großeltern. Nicht jede Schule hat genug Räume und Personal für ein gutes Programm, dann wird aus dem Ganztag nur Aufsicht.",
          "Besser ist der Ganztag, wenn das Programm freiwillig in Teilen bleibt, das Essen in Ordnung ist und Zeit für Ruhe bleibt. Schlechter ist er, wenn die Kinder nur länger sitzen und müde werden. Ich finde Ganztagsschulen dann besser, wenn sie wirklich fördern und nicht nur die Zeit füllen. Ein Zwang für alle Familien wäre mir zu hart.",
          "Die Wahl zwischen einem guten Ganztag und einem guten Nachmittag außerhalb der Schule sollte bleiben. Danke, das war mein Vortrag.",
        ],
      },
    },
    t3: {
      followups: {
        kleidung: "Du würdest Schuhe oft neu kaufen. Gilt das auch für Jacken, oder suchst du die immer zuerst gebraucht?",
        ganztag: "Du willst keinen Zwang für alle Familien. Was müsste ein Ganztag bieten, damit du ihn gut findest?",
      },
    },
  },
};
