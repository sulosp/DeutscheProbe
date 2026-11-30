import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[15],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören eine Nachricht aus der Stadtbibliothek.",
        scene: "radio",
        speaker: { id: "bsp", name: "Frau Lind", gender: "f", role: "announcer" },
        lines: [
          "Die Stadtbibliothek ändert ab nächster Woche ihre Zeiten.",
          "Donnerstags bleibt das Haus bis zwanzig Uhr geöffnet, bisher war um achtzehn Uhr Schluss.",
          "Am Sonntag bleibt die Bibliothek geschlossen, auch in den Ferien.",
          "Der neue Leseraum für Jugendliche öffnet nicht diese Woche, sondern erst nächsten Monat.",
          "Der Workshop am Samstag ist bereits voll, eine Warteliste liegt an der Information.",
          "Donnerstags können Sie bis zwanzig Uhr Medien zurückgeben und neue ausleihen.",
          "Die Kinderbibliothek schließt weiter um siebzehn Uhr, dort ändert sich nichts.",
          "Bitte bringen Sie den Ausweis mit.",
          "Eine Verlängerung per Telefon ist nur bis achtzehn Uhr möglich.",
          "Fragen beantwortet die Information auch per Mail, bitte nennen Sie Ihre Lesernummer.",
        ],
        rf: {
          prompt: "Die Bibliothek hat am Sonntag geöffnet.",
          correct: "falsch",
          explanation: "Am Sonntag bleibt die Bibliothek geschlossen. Neu ist die längere Öffnung am Donnerstag.",
        },
        mc: {
          prompt: "Wann gilt die neue längere Öffnungszeit?",
          a: "am Sonntag",
          b: "erst nächsten Monat",
          c: "donnerstags bis zwanzig Uhr",
          correct: "c",
          explanation: "Donnerstags ist bis zwanzig Uhr geöffnet. Sonntag bleibt zu. Erst nächsten Monat öffnet der Leseraum, nicht die Abendöffnung.",
        },
      },
      texts: [
        {
          situation: "Sie hören eine Ansage am Telefon einer Kinderarztpraxis.",
          scene: "phone",
          speaker: { id: "a", name: "Herr Senn", gender: "m", role: "announcer" },
          lines: [
            "Hier ist die Praxis Doktor Senn, Sie hören die Ansage am Telefon.",
            "Der Arzt ist krank, deshalb fallen alle Termine am Dienstag aus.",
            "Bitte kommen Sie am Dienstag nicht vorbei, auch nicht ohne Termin.",
            "Am Mittwoch behandeln wir wie gewohnt ab acht Uhr.",
            "Impfungen gibt es nur am Vormittag.",
            "Eine Impfung am Abend bieten wir in dieser Woche nicht an.",
            "Bringen Sie bitte das gelbe Heft mit, das Schulzeugnis brauchen wir nicht.",
            "Rezepte, die schon fertig sind, liegen ab Mittwoch an der Theke.",
            "In dringenden Fällen wenden Sie sich an den ärztlichen Bereitschaftsdienst, die Nummer steht auf unserer Seite.",
            "Diese Ansage gilt bis Dienstagabend und wird danach gelöscht.",
          ],
          rf: {
            prompt: "Die Termine am Dienstag fallen aus.",
            correct: "richtig",
            explanation: "Weil der Arzt krank ist, fallen alle Termine am Dienstag aus.",
          },
          mc: {
            prompt: "Was sollen die Eltern mitbringen?",
            a: "das Schulzeugnis",
            b: "eine Impfung am Abend",
            c: "das gelbe Heft",
            correct: "c",
            explanation: "Mitgebracht werden soll das gelbe Heft. Das Schulzeugnis ist nicht nötig, und eine Impfung am Abend gibt es nicht.",
          },
        },
        {
          situation: "Sie hören einen Wetterbericht aus Österreich.",
          scene: "radio",
          speaker: { id: "b", name: "Frau Aigner", gender: "f", role: "announcer", accent: "at" },
          lines: [
            "Guten Tag aus Salzburg, hier ist der Wetterbericht für Österreich.",
            "Am Vormittag zieht Regen über die Stadt, aber nicht am ganzen Nachmittag.",
            "Am Nachmittag scheint die Sonne, die Straßen trocknen schnell.",
            "Schnee fällt erst oberhalb von tausend Metern.",
            "In der Stadt schneit es nicht, auch nicht in den höheren Vierteln.",
            "Der Wind bleibt schwach, an den Seen ist er etwas frischer.",
            "Die Temperaturen erreichen zwölf Grad im Flachland und vier Grad auf den Almen.",
            "Morgen kann es wieder regnen, ein Sturm ist nicht gemeldet.",
            "Nehmen Sie für den Vormittag eine Jacke mit, am Nachmittag reicht ein Pullover.",
            "Der nächste Bericht kommt um achtzehn Uhr, direkt nach den Nachrichten.",
          ],
          rf: {
            prompt: "Der Text ist eine Wettervorhersage.",
            correct: "richtig",
            explanation: "Frau Aigner spricht einen Wetterbericht aus Salzburg, mit Regen, Sonne und Schnee.",
          },
          mc: {
            prompt: "Wie wird der Nachmittag in Salzburg?",
            a: "Regen am ganzen Nachmittag",
            b: "Sonne am Nachmittag",
            c: "Schnee in der Stadt",
            correct: "b",
            explanation: "Am Nachmittag scheint die Sonne. Regen liegt am Vormittag, Schnee nur in den Bergen, nicht in der Stadt.",
          },
        },
        {
          situation: "Sie hören eine Nachricht auf Ihrer Mailbox.",
          scene: "phone",
          speaker: { id: "c", name: "Remo", gender: "m", role: "character", accent: "ch" },
          lines: [
            "Hallo, hier ist Remo, ich spreche auf deine Mailbox.",
            "Ich schaffe die Präsentation morgen nicht, weil die Bahn streikt und ich nicht in die Stadt komme.",
            "Kannst du die Grafiken vorstellen?",
            "Die Datei liegt im gemeinsamen Ordner, Folie drei ist die wichtige mit den Zahlen.",
            "Das Treffen absagen müssen wir nicht, es bleibt um zehn Uhr im Besprechungsraum.",
            "Eine Bahnkarte kaufen brauchst du nicht, du bist ja schon vor Ort.",
            "Ich wähle mich um halb zehn kurz ein, falls das Netz im Zug hält.",
            "Bitte drucke die letzte Folie einmal aus, der Beamer war gestern unzuverlässig.",
            "Danke, dass du einspringst, ich revanchiere mich bei der nächsten Runde.",
            "Wenn etwas unklar ist, schreib mir eine kurze Nachricht, ich lese sie unterwegs.",
          ],
          rf: {
            prompt: "Der Text ist eine Mailboxnachricht.",
            correct: "richtig",
            explanation: "Remo sagt am Anfang, dass er auf die Mailbox spricht.",
          },
          mc: {
            prompt: "Worum bittet Remo die Kollegin?",
            a: "die Grafiken vorstellen",
            b: "das Treffen absagen",
            c: "eine Bahnkarte kaufen",
            correct: "a",
            explanation: "Remo bittet darum, die Grafiken vorzustellen. Das Treffen bleibt, und eine Bahnkarte muss die Kollegin nicht kaufen.",
          },
        },
        {
          situation: "Sie hören eine Durchsage in einem Kaufhaus.",
          scene: "shop",
          speaker: { id: "d", name: "Frau Sen", gender: "f", role: "announcer" },
          lines: [
            "Liebe Kundinnen und Kunden, am Samstag um fünfzehn Uhr verlosen wir im Lichthof ein Fahrrad.",
            "Mitmachen kann, wer einen Kassenbon von heute vorzeigt.",
            "Eine Quittung von letzter Woche gilt nicht, auch nicht ein Foto vom Bon.",
            "Ein Fahrrad aus dem Keller nehmen wir nicht als Einsatz, der Preis ist neu und steht schon in der Halle.",
            "Kinder dürfen mit den Eltern teilnehmen, allein aber nicht.",
            "Die Ziehung ist öffentlich.",
            "Sie müssen nicht anwesend sein, wenn Ihr Name auf dem Bon steht, wir rufen an.",
            "Der Hauptpreis ist das Fahrrad, eine Reise verlosen wir diesmal nicht.",
            "Pro Person reicht ein Bon, bitte schreiben Sie Telefonnummer und Namen leserlich auf die Rückseite.",
            "Wir freuen uns auf Sie im Lichthof und wünschen bis dahin einen schönen Einkauf.",
          ],
          rf: {
            prompt: "Der Hauptpreis ist eine Reise.",
            correct: "falsch",
            explanation: "Verlost wird ein Fahrrad. Eine Reise gibt es diesmal nicht.",
          },
          mc: {
            prompt: "Was braucht man für die Teilnahme?",
            a: "eine Quittung von letzter Woche",
            b: "einen Kassenbon von heute",
            c: "ein Fahrrad aus dem Keller",
            correct: "b",
            explanation: "Nötig ist ein Kassenbon von heute. Eine Quittung von letzter Woche gilt nicht, und ein eigenes Fahrrad ist kein Einsatz.",
          },
        },
        {
          situation: "Sie hören Tipps zu einem Laternenfest.",
          scene: "radio",
          speaker: { id: "e", name: "Herr Widmer", gender: "m", role: "announcer" },
          lines: [
            "Zum Laternenfest am Samstag ein paar Tipps aus der Redaktion.",
            "Wir treffen uns um achtzehn Uhr am Fluss, dort stehen schon Bänke.",
            "Wer keine Laterne hat, kauft eine am Stand, mitgebrachte Laternen sind willkommen.",
            "Der Umzug startet an der Brücke, nicht am Bahnhof und nicht im Kaufhaus.",
            "Bei starkem Wind fällt nur das offene Feuer aus, der Spaziergang bleibt.",
            "Warme Jacken sind sinnvoll, Decken gibt es an den Ständen nicht.",
            "Die Straße am Fluss ist für Autos gesperrt, kommen Sie zu Fuß oder mit der Bahn bis zur Brücke.",
            "Heiße Getränke gibt es ab siebzehn Uhr, bitte bringen Sie einen Becher mit, wir sparen Becher aus Pappe.",
            "Das Fest endet gegen zwanzig Uhr am selben Platz, an dem es begonnen hat.",
            "Mehr zum Programm steht auf der Seite der Stadt, wir wiederholen die Tipps morgen früh.",
          ],
          rf: {
            prompt: "Der Text ist ein Verkehrsfunk.",
            correct: "falsch",
            explanation: "Es sind Tipps zum Laternenfest. Eine Verkehrsmeldung über Staus ist das nicht.",
          },
          mc: {
            prompt: "Wo startet der Umzug?",
            a: "am Bahnhof",
            b: "im Kaufhaus",
            c: "an der Brücke",
            correct: "c",
            explanation: "Der Umzug startet an der Brücke. Bahnhof und Kaufhaus werden nur genannt, um sie auszuschließen.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie hören eine Führung im Zeppelin-Museum. Die Museumsleiterin erklärt den Rundgang.",
      speaker: { id: "reber", name: "Frau Reber", gender: "f", role: "character" },
      lines: [
        "Herzlich willkommen im Zeppelin-Museum, ich bin Frau Reber und führe Sie die nächste Stunde.",
        "Treffpunkt für verspätete Gäste ist die Kasse, dort bekommen sie noch einen Plan.",
        "Unsere Gruppe startet nicht an der Kasse, sondern in der Halle, direkt unter dem großen Gerüst.",
        "Das Kaffeehaus neben der Halle hat heute geschlossen, dort warten wir also nicht.",
        "Bitte bleiben Sie auf dem markierten Weg, der Boden ist an zwei Stellen frisch gestrichen.",
        "Gleich zu Beginn dürfen Sie den großen Zeppelin am Boden betreten, die Kabine ist original eingerichtet.",
        "Ein fliegendes Luftschiff besteigen wir nicht, keines unserer Schiffe hebt heute ab.",
        "Das Modell im Filmraum sehen wir erst am Schluss, und es bleibt hinter Glas, hineinsteigen kann niemand.",
        "In der Kabine dürfen Sie fotografieren, aber ohne Blitz, die Stoffe sind empfindlich.",
        "Mit Blitz in der Kabine löschen die Aufsichten sofort das Bild, bitte respektieren Sie das.",
        "Ein Stativ auf der Treppe ist verboten, die Stufen sind eng und andere Gäste wollen vorbei.",
        "Wer ein Foto von der ganzen Halle möchte, findet draußen einen besseren Platz auf der Wiese.",
        "Um vierzehn Uhr beginnt ein Workshop für Kinder im Studio, der ist seit Tagen ausgebucht.",
        "Der Shop bis sechzehn Uhr hat noch Kapazität, dort können Sie warten, Plätze im Workshop werden dadurch nicht frei.",
        "Frei sind dagegen Sitze beim Vortrag um fünfzehn Uhr im kleinen Saal, eine Anmeldung ist nicht nötig.",
        "Der Vortrag dauert vierzig Minuten und erklärt, wie die Hülle genäht wurde.",
        "Danach haben Sie zehn Minuten für Fragen, ich bleibe dafür im Saal.",
        "Bitte fassen Sie die Instrumente in der Kabine nicht an, auch wenn sie aussehen wie Dekoration.",
        "Taschen größer als ein Rucksack geben Sie an der Garderobe ab, der Service ist kostenlos.",
        "Am Ende des Rundgangs bringe ich Sie zum Museumstor.",
        "Ein Bus ab dem Museumstor fährt um sechzehn Uhr dreißig zum Bahnhof und hält nur einmal unterwegs.",
        "Der Fußweg von fünfundzwanzig Minuten ist möglich, aber entlang einer Straße ohne Bürgersteig, das rate ich mit Kindern nicht.",
        "Eine Fahrt mit dem Museumsschiff gibt es heute nicht, das Schiff liegt in der Werft.",
        "Fahrkarten für den Bus kaufen Sie beim Fahrer, das Museumsticket gilt dort nicht.",
        "Wenn Sie den Vortrag auslassen, erreichen Sie den Bus trotzdem, ich stelle die Uhrzeit noch einmal an die Tür.",
        "Im Shop gibt es Bücher und kleine Modelle, Drohnen und große Koffer bitte nicht im Saal öffnen.",
        "Bei Regen bleiben wir in der Halle, der Außenrundgang um die Wiese fällt dann aus.",
        "Ich wünsche Ihnen eine spannende Stunde und sammle Sie in zehn Minuten an der Treppe zur Kabine wieder ein.",
      ],
      items: [
        {
          prompt: "Wo trifft sich die geführte Gruppe zum Start?",
          a: "an der Kasse",
          b: "im Kaffeehaus",
          c: "in der Halle",
          correct: "c",
          explanation: "Die Gruppe startet in der Halle. Die Kasse ist nur für Verspätete, das Kaffeehaus hat geschlossen.",
        },
        {
          prompt: "Was dürfen die Besucher betreten?",
          a: "den großen Zeppelin am Boden",
          b: "ein fliegendes Luftschiff",
          c: "das Modell im Filmraum",
          correct: "a",
          explanation: "Betreten werden darf der große Zeppelin am Boden. Ein fliegendes Luftschiff hebt nicht ab, das Modell bleibt hinter Glas.",
        },
        {
          prompt: "Wie darf man in der Kabine fotografieren?",
          a: "mit Blitz in der Kabine",
          b: "ohne Blitz in der Kabine",
          c: "mit Stativ auf der Treppe",
          correct: "b",
          explanation: "Erlaubt ist ein Foto ohne Blitz. Blitz und Stativ auf der Treppe sind verboten.",
        },
        {
          prompt: "Wofür gibt es noch freie Plätze?",
          a: "Workshop für Kinder",
          b: "Shop bis sechzehn Uhr",
          c: "Vortrag um fünfzehn Uhr",
          correct: "c",
          explanation: "Frei sind die Sitze beim Vortrag um fünfzehn Uhr. Der Workshop für Kinder ist ausgebucht. Der Shop ist kein Programmpunkt mit Sitzplätzen.",
        },
        {
          prompt: "Wie kommt man danach zum Bahnhof?",
          a: "Bus ab dem Museumstor",
          b: "Fußweg von fünfundzwanzig Minuten",
          c: "Fahrt mit dem Museumsschiff",
          correct: "a",
          explanation: "Empfohlen wird der Bus ab dem Museumstor. Der Fußweg ist unangenehm, das Museumsschiff liegt in der Werft.",
        },
      ],
    },
    t3: {
      situation: "In einem Café in Basel sprechen ein Großvater und sein Enkel über den Führerschein mit siebzehn.",
      speakers: [
        { id: "egli", name: "Herr Egli", gender: "m", role: "character", accent: "ch" },
        { id: "levin", name: "Levin", gender: "m", role: "character" },
      ],
      lines: [
        { speaker: "egli", text: "Schön, dass du in Basel vorbeikommst. Der Kaffee hier ist stark, und der Tisch am Fenster ist noch frei, wie du es magst." },
        { speaker: "levin", text: "Danke, Großvater. Ich wollte mit dir über den Führerschein reden, bevor ich der Fahrschule endgültig zusagen." },
        { speaker: "egli", text: "Du bist jetzt siebzehn, oder? Letzten Monat hast du mir das am Telefon noch so gesagt, mit diesem stolzen Ton." },
        { speaker: "levin", text: "Ja, ich bin seit drei Wochen siebzehn. Bei uns darf ich mit einer Begleitperson anfangen, allein fahren darf ich noch nicht." },
        { speaker: "egli", text: "Mit siebzehn hinter dem Steuer finde ich nicht zu früh, wenn ein Erwachsener daneben sitzt und ruhig bleibt. Allein in die Stadt würde ich dich noch nicht schicken." },
        { speaker: "levin", text: "Genau so ist die Regel. Ich habe die Fahrschule schon angemeldet. Der Vertrag liegt zu Hause, zehn Theorieabende sind fest gebucht." },
        { speaker: "egli", text: "Und die Prüfung? Am Telefon klang es, als stünde sie schon nächste Woche im Kalender." },
        { speaker: "levin", text: "Nein. Die Theorieprüfung ist erst in einem Monat. Nächste Woche ist nur der erste Unterricht, noch keine Prüfung und noch kein Bogen." },
        { speaker: "egli", text: "Gut. Mein altes Auto steht in der Garage und ist versichert. Damit können wir auf dem leeren Parkplatz üben, bevor ihr auf die Landstraße geht." },
        { speaker: "levin", text: "Das wäre toll. Die Fahrschule hat eigene Wagen für die bezahlten Stunden, aber dazwischen fehlt mir die Übung. Dein Auto wäre genau der fehlende Teil." },
        { speaker: "egli", text: "Weiß deine Mutter Bescheid? Ich will am Sonntag keinen Streit, nur weil ich ja gesagt habe, bevor sie gefragt wurde." },
        { speaker: "levin", text: "Ich muss sie noch fragen. Sie weiß nur, dass ich darüber nachdenke. Eine Zusage von ihr habe ich nicht, auch keine Absage." },
        { speaker: "egli", text: "Dann ruf sie heute Abend an. Wenn sie nein sagt, übe ich nicht heimlich mit dir. Das wäre unfair ihr gegenüber und auch dir." },
        { speaker: "levin", text: "Mache ich. Sie hat vor allem Angst vor der Autobahn, nicht vor einem leeren Parkplatz. Vielleicht reicht ihr das als erster Schritt." },
        { speaker: "egli", text: "Auf die Autobahn fahren wir in den ersten Wochen sowieso nicht. Erst Spiegel, Blinker und langsames Anfahren, immer bei Tageslicht." },
        { speaker: "levin", text: "Der Kellner hat gesagt, wir können sitzen bleiben. Die Küche geht erst um neun zu. Wir müssen also nicht in zehn Minuten aufbrechen." },
        { speaker: "egli", text: "Dann bestelle ich noch einen Kaffee und du ein Stück Kuchen. Hast du den Ausweis dabei oder liegt er im Hotel?" },
        { speaker: "levin", text: "Der Ausweis ist im Hotel. Für die Anmeldung hat eine Kopie gereicht, das Original brauche ich erst zur Prüfung in einem Monat." },
        { speaker: "egli", text: "Ich zahle dir die ersten zehn Fahrstunden. Den Rest sparst du von deinem Samstagsjob. Ein komplettes Paket bis zur Prüfung übernehme ich nicht." },
        { speaker: "levin", text: "Das ist mehr als genug. Ich lege den Lohn vom Kiosk zurück, dann reicht es bis zum Sommer, ohne dass ich Mama bitten muss." },
        { speaker: "egli", text: "Wenn du ungeduldig wirst, erinnerst du dich an diesen Tisch. Langsam ankommen ist besser, als jemanden zu erschrecken." },
        { speaker: "levin", text: "Abgemacht. Ich frage Mama heute an und schicke dir morgen, was sie sagt. Danke für den Kaffee und für das Angebot mit dem Auto." },
      ],
      items: [
        {
          prompt: "Levin ist bereits siebzehn.",
          correct: "richtig",
          explanation: "Levin sagt, dass er seit drei Wochen siebzehn ist.",
        },
        {
          prompt: "Der Großvater findet siebzehn zum Fahren zu früh.",
          correct: "falsch",
          explanation: "Herr Egli findet siebzehn nicht zu früh, solange ein Erwachsener daneben sitzt.",
        },
        {
          prompt: "Levin hat sich schon bei der Fahrschule angemeldet.",
          correct: "richtig",
          explanation: "Er hat die Fahrschule angemeldet, der Vertrag und zehn Theorieabende sind fest.",
        },
        {
          prompt: "Die Theorieprüfung ist schon nächste Woche.",
          correct: "falsch",
          explanation: "Die Theorieprüfung ist erst in einem Monat. Nächste Woche ist nur der erste Unterricht.",
        },
        {
          prompt: "Sie wollen mit dem Auto des Großvaters üben.",
          correct: "richtig",
          explanation: "Herr Egli bietet sein Auto für Übungen auf dem Parkplatz an, und Levin nimmt das Angebot an.",
        },
        {
          prompt: "Die Mutter hat dem Führerschein schon zugestimmt.",
          correct: "falsch",
          explanation: "Levin muss seine Mutter noch fragen. Eine Zusage von ihr hat er nicht.",
        },
        {
          prompt: "Die beiden müssen das Café in zehn Minuten verlassen.",
          correct: "falsch",
          explanation: "Der Kellner hat gesagt, sie können bleiben. Die Küche schließt erst um neun.",
        },
      ],
    },
    t4: {
      situation: "Sie hören die Radiosendung Unterwegs. Es geht um begleitetes Fahren ab siebzehn.",
      speakers: [
        { id: "quast", name: "Herr Quast", gender: "m", role: "moderator" },
        { id: "seidel", name: "Frau Seidel", gender: "f", role: "guest" },
        { id: "idris", name: "Frau Idris", gender: "f", role: "guest" },
      ],
      options: [
        { id: "a", label: "Herr Quast" },
        { id: "b", label: "Frau Seidel" },
        { id: "c", label: "Frau Idris" },
      ],
      example: {
        prompt: "Mein Sohn fährt seit vier Monaten mit mir.",
        correct: "c",
        explanation: "Frau Idris sagt, dass ihr Sohn seit vier Monaten mit ihr fährt.",
      },
      lines: [
        { speaker: "quast", text: "Guten Abend zu Unterwegs, ich bin Herr Quast. Heute sprechen wir über begleitetes Fahren ab siebzehn. Bei mir sind die Fahrlehrerin Frau Seidel und Frau Idris, Mutter eines Fahranfängers. Willkommen im Studio." },
        { speaker: "idris", text: "Danke, Herr Quast. Mein Sohn fährt seit vier Monaten mit mir, meistens abends nach dem Training, kurze Strecken durch unser Viertel, noch nie allein." },
        { speaker: "seidel", text: "Ich bin Frau Seidel und begleite solche Paare in der Fahrschule. Eine Sache wird oft vergessen: Nachtfahrten müssen ins Begleitheft eingetragen werden. Ohne diese Zeilen erkennt die Behörde die Übung später nicht an." },
        { speaker: "idris", text: "Auf der Autobahn bin ich nervös, diese Strecken fährt mein Mann. Ich bleibe bei Tempo dreißig und bei Kreisverkehren, er übernimmt die langen geraden Stücke, wenn wir die Großeltern besuchen." },
        { speaker: "quast", text: "Damit die Hörerinnen und Hörer die Lage kennen: Heute Morgen kamen mehr als vierzig Anrufe zu diesem Thema. Viele fragen, ob siebzehn zu jung sei oder genau richtig." },
        { speaker: "seidel", text: "Die ersten Fahrten allein sind gefährlicher als mit einer erwachsenen Person daneben. Der Beifahrer bremst nicht mit dem Fuß, aber mit einem Satz, und dieser Satz fehlt, wenn das Heft voll ist und niemand mehr mitfährt." },
        { speaker: "idris", text: "Die Versicherung wurde günstiger, nachdem wir mit dem begleiteten Fahren angefangen haben. Nicht um die Hälfte, aber spürbar, der Brief kam im März und hat die Diskussion zu Hause beruhigt." },
        { speaker: "seidel", text: "Theorie ersetzt keine Übung im Regen. Wer jede Tafel im Kurs kennt und bei Nässe noch nie gebremst hat, erschrickt auf der ersten echten Kreuzung. Deshalb lege ich nasse Tage nicht auf einen anderen Termin." },
        { speaker: "quast", text: "Ich würde das Alter nicht unter siebzehn senken. Sechzehn mag in manchen Ländern üblich sein, bei uns reichen die Straßen und der Schulweg als Argument dafür nicht aus." },
        { speaker: "idris", text: "Mein Sohn kontrolliert die Spiegel genauer, seit die Fahrlehrerin ihn dafür gelobt hat. Vorher warf er nur einen kurzen Blick, jetzt sagt er die Spiegel laut an, und ich kann mitzählen." },
        { speaker: "seidel", text: "Lob an der richtigen Stelle wirkt stärker als ein langes Schimpfen nach dem Einparken. Ich markiere im Heft, was schon sitzt, nicht nur die Fehler, sonst verliert die Familie die Geduld." },
        { speaker: "quast", text: "Einige Anrufer sorgen sich um teure Schäden am Familienwagen. Lohnt sich ein altes Auto nur für diese Monate, oder nimmt man den neuen Wagen und zittert?" },
        { speaker: "idris", text: "Wir üben mit dem älteren Wagen meines Bruders. Der neue bleibt in der Garage, bis die Prüfung vorbei ist. Kratzer am Übungsauto regen niemanden so auf wie eine Delle im Alltagswagen." },
        { speaker: "seidel", text: "Ein bekanntes Auto ist am Anfang hilfreich, weil Sitz und Spiegel gleich bleiben. Wer jede Stunde ein anderes Fahrzeug bekommt, lernt das Umschauen langsamer, das sehe ich in den Protokollen." },
        { speaker: "quast", text: "In der Sendung letzte Woche ging es um Fahrradstraßen. Heute bleiben wir beim Auto, aber der Konflikt ist ähnlich: Wer hat Platz, und wer muss zurückstecken?" },
        { speaker: "idris", text: "Mein Sohn wird auf dem Fahrrad ungeduldig, wenn ein Auto zu dicht überholt. Seit er selbst lenkt, hält er mehr Abstand. Diese Einsicht hätte ich ihm mit Reden nicht so schnell gegeben." },
        { speaker: "seidel", text: "Genau solche Transfers wünsche ich mir. Wer einmal selbst eingeordnet hat, hupt seltener. Das ist kein automatischer Charakter, aber eine Chance, wenn die Begleitperson nicht selbst schreit." },
        { speaker: "quast", text: "Frau Idris, wie oft pro Woche setzen Sie sich wirklich ins Auto, nicht nur auf dem Papier?" },
        { speaker: "idris", text: "Zweimal, dienstags und samstags, jeweils eine halbe Stunde. Mehr schafft mein Rücken nicht, und mehr würde meinem Sohn auch nicht guttun, weil die Schule voll ist." },
        { speaker: "seidel", text: "Zweimal regelmäßig ist besser als ein langer Sonntag im Monat. Die kurzen Wiederholungen bleiben im Kopf, ein Marathon am Stück macht nur müde und gereizt." },
        { speaker: "quast", text: "Viele schreiben uns, die Begleitperson sei nach der Arbeit zu müde. Ist das ein Grund, das Modell aufzugeben, oder nur ein Hinweis, die Uhrzeit klüger zu wählen?" },
        { speaker: "seidel", text: "Müdigkeit ist ein echtes Risiko. Ich rate zu Fahrten am frühen Abend, nicht nach einer Nachtschicht. Wer gähnt, soll den Schlüssel abgeben, auch wenn der Plan noch zwanzig Minuten übrig hat." },
        { speaker: "idris", text: "Genau deshalb bleiben wir bei der halben Stunde. Wenn ich merke, dass ich ungeduldig werde, fahren wir nach Hause und tragen die Runde trotzdem ins Heft, mit dem Vermerk abgebrochen." },
        { speaker: "quast", text: "Ein Hörer aus dem Umland fragt, ob Landstraßen ohne Beleuchtung überhaupt zum Üben taugen oder ob man sie ganz meiden sollte." },
        { speaker: "seidel", text: "Unbeleuchtete Strecken gehören ans Ende, nicht an den Anfang. Erst die bekannte Ortsdurchfahrt, dann die dunkle Straße, und immer mit einer Person, die die Strecke selbst sicher fahren könnte." },
        { speaker: "idris", text: "Wir haben eine dunkle Allee einmal probiert und sind nach zwei Minuten umgekehrt. Das war keine Niederlage, sondern die richtige Entscheidung, und mein Sohn hat das selbst ausgesprochen." },
        { speaker: "seidel", text: "Diese Selbstkorrektur wiegt mehr als eine perfekte Runde. Ich würde sie im Heft positiv vermerken, damit die Familie sie nicht als verlorene Zeit abtut." },
        { speaker: "quast", text: "Damit sind die praktischen Grenzen benannt. Ich bleibe bei siebzehn als Untergrenze und bei der Bitte, ehrlich einzutragen, was wirklich gefahren wurde, statt Lücken schönzurechnen." },
        { speaker: "quast", text: "Zum Schluss eine Bitte an die Hörerinnen und Hörer: Schreiben Sie uns, ob Sie als Begleitperson mitfahren würden. Wir lesen eine Auswahl am Freitag vor." },
        { speaker: "idris", text: "Und an die Jugendlichen: Fragt, bevor ihr die Schlüssel nehmt. Ein klares Ja am Küchentisch ist mehr wert als eine heimliche Runde um den Block." },
        { speaker: "seidel", text: "Ich lege die Merkblätter morgen auf unsere Seite, inklusive einer Zeile zum Regen und zum Heft. Wer sie ausdruckt, spart sich die Diskussion im Auto." },
        { speaker: "quast", text: "Das war Unterwegs. Nächste Woche geht es um Nachtbusse in der Region. Danke, Frau Seidel, danke, Frau Idris, und eine ruhige Fahrt nach Hause." },
      ],
      items: [
        {
          prompt: "Nachtfahrten müssen ins Begleitheft eingetragen werden.",
          correct: "b",
          explanation: "Frau Seidel weist darauf hin, dass Nachtfahrten ins Begleitheft gehören.",
        },
        {
          prompt: "Auf der Autobahn fährt lieber mein Mann, weil ich dort nervös bin.",
          correct: "c",
          explanation: "Frau Idris sagt, dass sie auf der Autobahn nervös ist und diese Strecken ihr Mann fährt.",
        },
        {
          prompt: "Heute Morgen kamen mehr als vierzig Anrufe zu diesem Thema.",
          correct: "a",
          explanation: "Herr Quast berichtet von mehr als vierzig Anrufen am Morgen.",
        },
        {
          prompt: "Die ersten Fahrten allein sind gefährlicher als mit einer erwachsenen Person daneben.",
          correct: "b",
          explanation: "Das sagt Frau Seidel über den Unterschied zwischen Allein- und Begleitfahrten.",
        },
        {
          prompt: "Die Versicherung wurde günstiger, seit wir begleitet fahren.",
          correct: "c",
          explanation: "Frau Idris erzählt, dass die Versicherung günstiger wurde, nachdem sie mit dem begleiteten Fahren begonnen haben.",
        },
        {
          prompt: "Theorie ersetzt keine Übung im Regen.",
          correct: "b",
          explanation: "Frau Seidel besteht darauf, dass Theorie die Übung im Regen nicht ersetzt.",
        },
        {
          prompt: "Ich würde das Alter nicht unter siebzehn senken.",
          correct: "a",
          explanation: "Herr Quast sagt, er würde das Alter nicht unter siebzehn senken.",
        },
        {
          prompt: "Mein Sohn kontrolliert die Spiegel genauer, seit er dafür gelobt wurde.",
          correct: "c",
          explanation: "Frau Idris beschreibt, dass ihr Sohn die Spiegel genauer kontrolliert, seit die Fahrlehrerin ihn gelobt hat.",
        },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Sieben Tage zwischen Kühen und Frühstücksbroten",
      body: `Im letzten Sommer war ich eine Woche auf einem Hof im Allgäu, nicht als Kind bei den Großeltern, sondern als erwachsene Besucherin mit festem Bett und festem Preis. Die Bäuerin hatte über eine Plattform Gäste gesucht, die morgens mit anpacken und nachmittags frei haben. Ich habe mich gemeldet, weil ich die Stadt für ein paar Tage loswerden wollte.

Am zweiten Morgen durfte ich einmal eine Kuh melken. Es war unbequem, die Hände taten weh, und die Bäuerin hat das meiste selbst zu Ende geführt. Trotzdem bleibt es die Szene, die ich zuerst erzähle. Geritten bin ich nicht. Pferde machen mir Angst, und niemand hat mich gedrängt, in den Sattel zu steigen. Wer reiten wollte, konnte das gegen Aufpreis, ich habe abgelehnt.

Das Frühstück für die anderen Gäste habe ich mit vorbereitet: Brot schneiden, Eier kochen, Krüge auf den langen Tisch stellen. Danach war ich frei, bis zum Abendessen. Das WLAN war schwach, das hat mir besser gefallen als gedacht. Abends saßen wir auf der Bank und haben nicht auf Bildschirme geschaut.

Bezahlt habe ich den Aufenthalt ganz normal, es war kein kostenloser Arbeitseinsatz. Dafür war das Zimmer ruhig. Ich habe im Gästezimmer über der Milchkammer geschlafen, nicht im Heu und nicht im Wohnzimmer der Familie. Die drei Kinder des Hofs haben mich neugierig ausgefragt und mir den Weg zur Quelle gezeigt.

Im nächsten Sommer möchte ich wiederkommen, diesmal vielleicht zehn Tage. Im Winter lasse ich es, das Zimmer ist dann kalt und der Hof hat geschlossen. Die Woche hat mir gereicht, um zu merken, dass ich Stadtmensch bleibe und trotzdem den Geruch von warmem Brot vermisse, sobald ich wieder auf dem Bahnsteig stehe. Die Bäuerin hat mir zum Abschied ein Glas Honig mitgegeben. Es steht jetzt in meiner Stadtküche und erinnert mich an die Bank vor dem Haus.`,
      example: {
        prompt: "Der Aufenthalt liegt in der Kindheit der Autorin.",
        correct: "falsch",
        explanation: "Sie war im letzten Sommer als Erwachsene auf dem Hof, nicht als Kind.",
      },
      items: [
        {
          prompt: "Sie hat einmal eine Kuh gemolken.",
          correct: "richtig",
          explanation: "Am zweiten Morgen durfte sie einmal eine Kuh melken.",
        },
        {
          prompt: "Sie ist auf dem Hof geritten.",
          correct: "falsch",
          explanation: "Sie ist nicht geritten, weil sie Angst vor Pferden hat.",
        },
        {
          prompt: "Sie hat beim Frühstück für die Gäste mitgeholfen.",
          correct: "richtig",
          explanation: "Sie hat das Frühstück mit vorbereitet, unter anderem Brot und Eier.",
        },
        {
          prompt: "Der Aufenthalt hat nichts gekostet.",
          correct: "falsch",
          explanation: "Sie hat den Aufenthalt normal bezahlt. Es war kein kostenloser Arbeitseinsatz.",
        },
        {
          prompt: "Sie möchte im nächsten Sommer wieder auf den Hof.",
          correct: "richtig",
          explanation: "Sie schreibt, dass sie im nächsten Sommer wiederkommen möchte.",
        },
        {
          prompt: "Sie hat im Gästezimmer geschlafen.",
          correct: "richtig",
          explanation: "Sie hat im Gästezimmer über der Milchkammer geschlafen, nicht im Heu.",
        },
      ],
    },
    t2: {
      a: {
        title: "Wenn die vierte Klasse das Wasser noch nicht kennt",
        body: `Eine Umfrage der Stadt zeigt ein stilles Loch im Stundenplan. An mehreren Grundschulen gibt es kein Schwimmbad in der Nähe, und der Bus dorthin frisst die ganze Doppelstunde. So kommen Kinder mit fehlenden Schwimmkenntnissen bis in Klasse vier, manche können sich im tiefen Becken nicht über Wasser halten.

Ein eigenes Bad an jeder Schule wäre die einfache Antwort und ist zugleich unrealistisch. Das mobile Becken, das die Verwaltung vor zwei Jahren auf den Schulhof stellen wollte, ist am Geld gescheitert. Die Miete für den Sommer überstieg das, was der Stadtrat freigeben wollte. Ein Elternbrief hat das Projekt erklärt, gescheitert ist aber nicht der Brief, sondern das Becken.

Der Sportverein bietet einen Samstagskurs an, doch von zu vielen freien Plätzen kann keine Rede sein. Zwanzig Kinder stehen auf der Liste, der Kurs ist voll. Eltern schreiben der Schule, sie wollten keinen Unterricht nur am Samstag. Sie wollen Schwimmen in der Schulzeit, fest im Plan, mit einer Lehrkraft und einem Bus, der pünktlich zurück ist. Gar keinen Schwimmunterricht will niemand von ihnen. Die Stadt prüft jetzt, ob zwei benachbarte Schulen sich ein Bad teilen und die Stunden in den Vormittag legen können. Bis zum Herbst sollen sie einen gemeinsamen Plan vorlegen. Darin muss stehen, welche Klasse wann ins Bad fährt und wer die Aufsicht im Bus übernimmt. Ohne diesen Plan bleibt die Umfrage nur eine Zahl auf Papier, und die Kinder stehen weiter am Beckenrand.`,
        items: [
          {
            prompt: "Was stellt die Umfrage fest?",
            a: "fehlende Schwimmkenntnisse bis Klasse vier",
            b: "ein eigenes Bad an jeder Schule",
            c: "zu viele freie Plätze im Verein",
            correct: "a",
            explanation: "Kinder kommen mit fehlenden Schwimmkenntnissen bis in Klasse vier. Ein eigenes Bad an jeder Schule gibt es nicht, und der Verein hat keine freien Plätze übrig.",
          },
          {
            prompt: "Was ist am Geld gescheitert?",
            a: "das mobile Becken",
            b: "der Samstagskurs",
            c: "der Elternbrief",
            correct: "a",
            explanation: "Gescheitert ist das mobile Becken. Der Samstagskurs läuft, und der Elternbrief hat das Projekt nur erklärt.",
          },
          {
            prompt: "Was wünschen sich die Eltern?",
            a: "Unterricht nur am Samstag",
            b: "Schwimmen in der Schulzeit",
            c: "keinen Schwimmunterricht",
            correct: "b",
            explanation: "Die Eltern wollen Schwimmen in der Schulzeit, nicht nur am Samstag, und sie wollen den Unterricht nicht abschaffen.",
          },
        ],
      },
      b: {
        title: "Bilder im Flur, kein Ersatz für die Behandlung",
        body: `Im städtischen Krankenhaus hängen seit dem Frühjahr neue Bilder in den langen Fluren. Gemalt haben Patientinnen und lokale Künstler, nicht teure Galerien und nicht die Krankenhausküche. Die Werke sind nicht zu verkaufen. Ein kleines Schild nennt den Namen und manchmal die Station, auf der das Bild entstanden ist.

Eine kleine Befragung auf den Stationen zeigt zwei einfache Effekte. Besucher finden Wege leichter, weil eine gelbe Brücke oder ein roter Stuhl als Merkpunkt dient. Und viele sagen, die Bilder können die Angst etwas senken, bevor sie in den Behandlungsraum gehen. Medizin ersetzen kann das Projekt nicht. Niemand behauptet, ein Aquarell heile eine Entzündung oder mache eine Spritze überflüssig.

Das Geld kommt aus einer Stiftung, die Kunst im öffentlichen Raum fördert. Aus höheren Essenspreisen wird nichts finanziert, die Cafeteria hat ihre Preise nicht angehoben. Einen Verkauf der Bilder gibt es nicht, auch nicht zugunsten der Stiftung. Mittwochs malen Kinder in einem Nebenraum, die Bilder wandern danach in denselben Flur. Auch die Nachtschicht sieht sie, wenn die Gänge sonst nur noch grau wären. Die Pflegedienstleitung bittet darum, die Rahmen nicht zu verrücken, damit die Wege Merkpunkte bleiben. Einmal im Monat führt eine freiwillige Gruppe neue Besucher an den Bildern vorbei und erklärt die Merkpunkte. Die Führung dauert zehn Minuten und ersetzt keine Anmeldung an der Rezeption. Wer einen Rahmen schief hängt, meldet das der Technik, statt selbst zu bohren. So bleibt der Flur ein Wegweiser und kein Lager für Poster.`,
        items: [
          {
            prompt: "Wer hat die Bilder gemalt?",
            a: "teure Galerien",
            b: "Patientinnen und lokale Künstler",
            c: "die Krankenhausküche",
            correct: "b",
            explanation: "Gemalt haben Patientinnen und lokale Künstler. Galerien und die Küche sind nicht die Urheber.",
          },
          {
            prompt: "Was leistet das Projekt nicht?",
            a: "Wege leichter finden",
            b: "Angst etwas senken",
            c: "Medizin ersetzen",
            correct: "c",
            explanation: "Medizin ersetzen kann das Projekt nicht. Wege finden und die Angst etwas senken werden als Wirkungen genannt.",
          },
          {
            prompt: "Woher kommt das Geld für die Bilder?",
            a: "aus einer Stiftung",
            b: "aus höheren Essenspreisen",
            c: "aus dem Verkauf der Bilder",
            correct: "a",
            explanation: "Das Geld kommt aus einer Stiftung. Die Essenspreise wurden nicht erhöht, und die Bilder werden nicht verkauft.",
          },
        ],
      },
    },
    t3: {
      ads: [
        {
          id: "a",
          title: "Bootstag auf dem See",
          body: "Ein Tagesausflug mit dem Ausflugsschiff über den ganzen See, Abfahrt neun Uhr am Steg, Rückkehr gegen siebzehn Uhr. Der Preis beträgt zweiunddreißig Euro, Kinder unter sechs fahren frei. Ein Imbiss ist an Bord, Fahrräder dürfen nicht mit. Die Fahrt fällt bei Sturm aus, der Betrag wird dann erstattet. Tickets gibt es am Steg und online bis zum Vorabend. Eine Führung an Land ist nicht enthalten, Sie bleiben auf dem Wasser.",
        },
        {
          id: "b",
          title: "Burg am Vormittag",
          body: "Geführte Burgbesichtigung nur am Vormittag, Treffpunkt zehn Uhr am Tor, Ende gegen halb eins. Die Führung kostet vierzehn Euro plus Eintritt. Feste Schuhe sind nötig, der Hof ist uneben. Nachmittage bieten wir auf der Burg nicht an, das Tor schließt dann für Gruppen. Kinder ab acht sind willkommen, Kinderwagen schaffen die Treppe nicht. Anmeldung bis zum Vortag, die Gruppe hat höchstens zwanzig Plätze.",
        },
        {
          id: "c",
          title: "Radtour am Fluss",
          body: "Geführte Radtour entlang des Flusses, samstags von zehn bis fünfzehn Uhr, etwa fünfunddreißig Kilometer mit Pausen. Sie brauchen ein eigenes Fahrrad, Leihgeräte haben wir nicht. Der Guide fährt vorn, ein zweiter Helfer hinten. Helm ist Pflicht. Die Tour kostet achtzehn Euro ohne Verpflegung, ein Picknick legen wir am Wehr ein. Bei Gewitter verschieben wir auf den nächsten Samstag. Anmeldung mit Rahmenhöhe Ihres Rads.",
        },
        {
          id: "d",
          title: "Bergwanderung",
          body: "Tageswanderung auf den Kamm, Treffpunkt sieben Uhr am Bahnhof, Rückkehr am späten Nachmittag. Gute Schuhe und eine Jacke sind Pflicht, die Strecke ist steinig und nicht für kleine Kinder geeignet. Hunde an der Leine sind erlaubt. Die Teilnahme kostet zwölf Euro, das Ticket für die Bergbahn zahlen Sie selbst. Bei Nebel kürzen wir die Route. Bitte melden Sie sich an, damit wir die Gruppe bei zwölf Personen schließen.",
        },
        {
          id: "e",
          title: "Thermaltag für Erwachsene",
          body: "Ein Tag im Thermalbad nur für Erwachsene ab achtzehn, Einlass ab neun Uhr, Ruhe ab zweiundzwanzig Uhr. Der Tarif beträgt neunundzwanzig Euro inklusive Liegestuhl, Handtuch extra. Kinder und Jugendliche haben keinen Zutritt, auch nicht mit den Eltern. Sportkurse bieten wir an diesem Tag nicht an, es geht um Wärme und Ruhe. Essen gibt es im Badrestaurant. Karten online, vor Ort nur Restkarten.",
        },
        {
          id: "f",
          title: "Abendspaziergang durch die Altstadt",
          body: "Geführter Spaziergang am Abend, donnerstags von neunzehn bis zwanzig Uhr dreißig, Treffpunkt am Brunnen. Wir gehen zu Fuß, Fahrräder und Rollschuhe stören die Gruppe. Der Beitrag beträgt neun Euro, bei Regen findet der Gang unter den Arkaden statt. Themen sind Höfe, Gassen und eine alte Bäckerei, keine Burg und kein Museum. Höchstens fünfzehn Personen, Anmeldung am selben Tag noch möglich, solange Plätze frei sind.",
        },
        {
          id: "g",
          title: "Zoo mit Zugticket",
          body: "Familienkarte für den Zoo inklusive Hin- und Rückfahrt mit dem Zug ab dem Hauptbahnhof. Abfahrt neun Uhr fünfzehn, das Ticket gilt den ganzen Tag, auch für den späteren Zug. Kinder ab vier zahlen einen ermäßigten Preis, unter vier frei. Der Weg im Zoo ist eben und für Kinderwagen geeignet. Die Karte kostet für zwei Erwachsene und zwei Kinder vierundfünfzig Euro. Andere Ausflüge sind damit nicht verbunden, nur Zoo und Zug.",
        },
        {
          id: "h",
          title: "Töpfern auf dem Land",
          body: "Tagesworkshop Töpfern in einer Scheune, von zehn bis sechzehn Uhr, Lehm und Schürze stellen wir. Sie formen eine Schale und glasieren sie, der Brand erfolgt später, die Abholung nach zwei Wochen. Vorkenntnisse sind nicht nötig. Der Preis beträgt fünfundvierzig Euro inklusive Material. Eine Übernachtung gibt es nicht. Die Scheune ist mit dem Bus erreichbar, Fahrräder können Sie am Hof abstellen. Bitte melden Sie sich eine Woche vorher an.",
        },
        {
          id: "i",
          title: "Bus zum Weihnachtsmarkt",
          body: "Nur im Dezember: Busfahrt zum Weihnachtsmarkt der Nachbarstadt, Abfahrt samstags um vierzehn Uhr am ZOB, Rückfahrt um zwanzig Uhr. Die Fahrt kostet sechzehn Euro, der Eintritt auf den Markt ist frei. Wir halten einmal an einer Raststätte. Im Januar und im Sommer fährt dieser Bus nicht. Plätze für Rollstühle bitte bei der Buchung nennen. Warme Kleidung ist sinnvoll, der Bus selbst ist geheizt. Tickets nur im Vorverkauf im Reisebüro am ZOB.",
        },
        {
          id: "j",
          title: "Museumsinsel barrierefrei",
          body: "Tageskarte für drei Häuser auf der Museumsinsel, Aufzug in jedem Haus, Wege ohne Stufen zwischen den Eingängen. Die Karte kostet neunzehn Euro, Audioguide inklusive. Geöffnet dienstags bis sonntags von zehn bis achtzehn Uhr, montags zu. Führungen gibt es um elf Uhr, sie sind nicht im Preis enthalten. Fahrräder bleiben in der Tiefgarage, der Weg im Museum ist ruhig. Kinder unter zwölf haben freien Eintritt mit einer erwachsenen Begleitung.",
        },
      ],
      example: {
        prompt: "Sie möchten einen ganzen Tag auf einem Schiff über den See fahren.",
        correct: "a",
        explanation: "Der Bootstag fährt über den ganzen See und ist als Tagesausflug beschrieben.",
      },
      items: [
        {
          prompt: "Sie möchten am Vormittag eine Burg mit Führung besichtigen und sind um zehn Uhr frei.",
          correct: "b",
          explanation: "Die Burgführung beginnt um zehn Uhr und endet am Vormittag.",
        },
        {
          prompt: "Sie haben ein eigenes Fahrrad und möchten damit geführt am Fluss entlang fahren.",
          correct: "c",
          explanation: "Die Radtour verlangt ein eigenes Fahrrad und führt am Fluss entlang.",
        },
        {
          prompt: "Sie möchten einen Fallschirmsprung buchen und dafür eine Lizenz machen.",
          correct: "0",
          explanation: "Keine Anzeige bietet Fallschirm oder eine Lizenz dafür an.",
        },
        {
          prompt: "Sie fahren mit zwei kleinen Kindern und möchten den Zoo besuchen, die Zugfahrt soll im Preis sein.",
          correct: "g",
          explanation: "Die Familienkarte enthält Zoo und Zug und ist für Kinderwagen geeignet.",
        },
        {
          prompt: "Sie sind erwachsen und möchten einen Tag nur im Thermalbad verbringen, ohne Sportkurs.",
          correct: "e",
          explanation: "Der Thermaltag ist für Erwachsene und enthält keine Sportkurse.",
        },
        {
          prompt: "Sie möchten im Dezember mit dem Bus zu einem Weihnachtsmarkt fahren.",
          correct: "i",
          explanation: "Der Bus zum Weihnachtsmarkt fährt nur im Dezember.",
        },
        {
          prompt: "Sie möchten abends zu Fuß durch die Altstadt gehen, ohne Fahrrad.",
          correct: "f",
          explanation: "Der Abendspaziergang führt zu Fuß durch die Altstadt und nimmt keine Fahrräder mit.",
        },
      ],
    },
    t4: {
      question: "Sollte die Stadt sonntags Autos in der Innenstadt verbieten?",
      proposal:
        "Ein Vorschlag der Bezirksgruppe: Sonntags dürfen private Autos nicht in die Innenstadt fahren. Busse, Bahnen, Fahrräder und Einsatzfahrzeuge bleiben erlaubt. Werktags ändert sich nichts. Die Regel soll ein Jahr lang probiert werden.",
      example: {
        name: "Herr Palu",
        body: "Ich bin dagegen. Mein Laden am Rand der Fußgängerzone lebt sonntags von Leuten, die mit dem Auto aus den Dörfern kommen und auf dem Weg zum Familientisch noch Blumen kaufen. Ein Verbot schickt sie in die Fachmärkte an der Umgehungsstraße. Busse fahren dorthin sonntags kaum. Ich würde einen teureren Parkplatz akzeptieren, aber keine geschlossene Zufahrt. Deshalb lehne ich den Versuch ab, auch wenn die Luft mich selbst stört.",
        correct: "nein",
        explanation: "Herr Palu ist gegen das Verbot, weil seine Sonntagskunden mit dem Auto kommen.",
      },
      comments: [
        {
          name: "Nora Weiss",
          body: "Ich bin für den Versuch. Sonntags ist die Luft in den engen Gassen am schlechtesten, obwohl die Läden kaum offen haben. Wenn nur Busse und Räder rollen, können wir auf der Fahrbahn gehen, ohne an Stoßstangen vorbeizudrücken. Ein Jahr ist überschaubar. Wer wirklich muss, ist mit dem Einsatzfahrzeug oder mit dem Bus unterwegs. Private Ausflugsautos können vor der Grenze parken. Meine Stimme ist ein Ja, und ich würde den Effekt danach ehrlich messen lassen.",
          correct: "ja",
          explanation: "Nora Weiss unterstützt das sonntägliche Autoverbot als einjährigen Versuch.",
        },
        {
          name: "Herr Dombrowski",
          body: "Nein. Meine Eltern wohnen drei Stadtteile weiter und kommen sonntags nicht mehr gut zu Fuß bis zur Haltestelle. Das Auto ist für diesen einen Besuch in der Woche ihre Brücke. Ein Verbot in der Innenstadt trifft genau die Stunde, in der wir zusammen essen. Bahnen mit Umstieg sind ihnen zu anstrengend. Ich würde Ausnahmen für Fahrten zu Angehörigen wollen, der Vorschlag hat sie nicht. So kann ich nicht zustimmen.",
          correct: "nein",
          explanation: "Herr Dombrowski ist dagegen, weil seine Eltern sonntags auf das Auto angewiesen sind.",
        },
        {
          name: "Samira El-Sayed",
          body: "Ja, gerne. Ich fahre sonntags ohnehin mit der Bahn in die Innenstadt, weil das Parkhaus teuer und voll ist. Ein klares Verbot würde die Bahn vielleicht voller machen und damit pünktlicher planen lassen. Räder haben dann Platz, ohne zwischen parkenden Autos zu slalomieren. Werktags brauche ich das Auto für die frühe Schicht, das bleibt ja erlaubt. Der Vorschlag trennt die Tage klug. Ich unterstütze ihn.",
          correct: "ja",
          explanation: "Samira El-Sayed ist für das Verbot und nutzt sonntags schon die Bahn.",
        },
        {
          name: "Pflegerin Holt",
          body: "Ich stimme mit Nein, solange die Ausnahme für den Dienst unklar bleibt. Ich arbeite sonntags auf der Frühschicht und muss Geräte von zu Hause mitnehmen, die nicht in die Bahn passen. Einsatzfahrzeuge sind genannt, private Autos von Pflegekräften nicht. Wenn ich zwanzig Minuten früher laufen muss, fehlt die Zeit am Patientenbett. Schreibt eine klare Ausnahme für Schichtdienst hinein, dann rede ich noch einmal mit. In dieser Form lehne ich ab.",
          correct: "nein",
          explanation: "Pflegerin Holt lehnt den Vorschlag ab, weil der Schichtdienst nicht klar ausgenommen ist.",
        },
        {
          name: "Leo Martens",
          body: "Nein. Die Geschäfte am Innenstadtrand verlieren genau die Kundschaft, die sonntags spontan hält. Nicht jeder Einkauf ist ein Spaziergang wert, manche Leute holen nur Medikamente und fahren weiter. Ein Jahr Versuch klingt harmlos und kann Läden trotzdem schließen, die keine Reserve haben. Ich wäre für eine Sperrung einzelner Gassen, nicht für die ganze Innenstadt. Der weite Schnitt ist mir zu grob, deshalb dagegen.",
          correct: "nein",
          explanation: "Leo Martens ist gegen ein flächendeckendes Verbot und fürchtet um die Geschäfte.",
        },
        {
          name: "Kim Berger",
          body: "Ich bin dafür, vor allem wegen der Kinder. Sonntags könnten sie auf der Fahrbahn Kreise fahren, ohne dass jemand hupt. Das ist in unserer Straße seit Jahren nicht mehr möglich. Busse reichen für die, die von außen kommen, und Räder für die, die nah wohnen. Ein Probejahr mit Zahlen danach ist fairer als ein ewiges Vielleicht. Ich würde mitzählen, wie viele Kinder an dem Tag draußen sind. Meine Antwort ist ja.",
          correct: "ja",
          explanation: "Kim Berger ist für das Verbot, damit Kinder sonntags auf der Straße spielen können.",
        },
        {
          name: "Herr Awan",
          body: "Ich sage nein. In unserem Außenbezirk fährt der Bus sonntags nur einmal pro Stunde, und der Weg zum letzten Halt ist lang. Ein Verbot in der Innenstadt bestraft Leute, die schlechte Anschlüsse haben, und belohnt die, die ohnehin alles zu Fuß erreichen. Bevor man Autos aussperrt, braucht die Bahn einen dichteren Takt. Sonst wird aus einer Umweltidee eine Grenze zwischen den Vierteln. Deshalb stimme ich gegen den Vorschlag.",
          correct: "nein",
          explanation: "Herr Awan ist dagegen, weil der Bus im Außenbezirk sonntags zu selten fährt.",
        },
      ],
    },
    t5: {
      title: "Benutzungsordnung der Stadtbibliothek Mitte",
      body: `Die Bibliothekskarte ist für Einwohner kostenlos. Auswärtige Personen zahlen fünfzehn Euro im Jahr. Alle Personen nichts zu zahlen, gilt also nicht, und Einwohner zahlen keine fünfzehn Euro.

Bücher leihen Sie für vier Wochen aus. Eine Verlängerung ist einmal möglich, wenn niemand vorgemerkt hat. DVDs bleiben nur eine Woche bei Ihnen, wie auf dem Aufkleber steht. Ein ganzes Jahr darf kein Medium draußen bleiben. Höchstens zehn Medien gleichzeitig, davon höchstens drei DVDs.

Im Lesesaal sind laute Telefongespräche verboten. Eine Wasserflasche dürfen Sie an den Platz stellen, warmes Essen vom Imbiss nicht. Andere Speisen bleiben in der Tasche oder im Foyer. Jacken hängen an der Garderobe, große Koffer kommen in ein Schließfach.

Kinder unter acht Jahren brauchen eine erwachsene Begleitperson. Der Internetplatz lässt sich für sechzig Minuten buchen, nicht für den ganzen Tag und nicht nur für zehn Minuten als Pflicht. Wer länger arbeiten will, bucht nach einer Pause erneut, wenn der Platz frei ist.

Wer zu spät zurückgibt, zahlt einen Euro je angefangene Woche und Medium. Mahnungen kommen per Mail. Bei Verlust ersetzen Sie den Titel oder zahlen den aktuellen Preis. Die Bibliothek haftet nicht für Garderobe. Mit der Karte akzeptieren Sie diese Ordnung und zeigen sie auf Verlangen vor. Gruppen ab zehn Personen melden sich drei Tage vorher an, damit ein Raum frei bleibt. Einzelne Leser brauchen keine Anmeldung. Der Kopierer im Foyer kostet zehn Cent pro Seite, Farbkopien zwanzig. Wer den Lesesaal verlässt, nimmt die Wasserflasche mit. Fundsachen liegen vierzehn Tage an der Information. Headsets für die kleine Ausstellung im Foyer leihen Sie gegen den Ausweis aus. Bitte stellen Sie Stühle nach dem Lesen wieder an den Tisch.`,
      items: [
        {
          prompt: "Was kostet die Bibliothekskarte?",
          a: "auswärtige Personen fünfzehn Euro",
          b: "Einwohner fünfzehn Euro",
          c: "alle Personen nichts",
          correct: "a",
          explanation: "Auswärtige Personen zahlen fünfzehn Euro. Für Einwohner ist die Karte kostenlos, nicht für alle Personen nichts.",
        },
        {
          prompt: "Wie lange darf man Bücher behalten?",
          a: "vier Wochen",
          b: "eine Woche wie DVDs",
          c: "ein ganzes Jahr",
          correct: "a",
          explanation: "Bücher werden für vier Wochen ausgeliehen. DVDs nur eine Woche. Ein ganzes Jahr ist nicht erlaubt.",
        },
        {
          prompt: "Was ist im Lesesaal erlaubt?",
          a: "laute Telefongespräche",
          b: "eine Wasserflasche",
          c: "warmes Essen vom Imbiss",
          correct: "b",
          explanation: "Eine Wasserflasche ist erlaubt. Laute Telefongespräche und warmes Essen vom Imbiss sind verboten.",
        },
        {
          prompt: "Wie lange kann man einen Computer buchen?",
          a: "den ganzen Tag",
          b: "sechzig Minuten",
          c: "nur zehn Minuten",
          correct: "b",
          explanation: "Der Internetplatz wird für sechzig Minuten gebucht, nicht für den ganzen Tag und nicht als Pflicht von nur zehn Minuten.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "E-Mail",
      situation:
        "Eine gute Freundin zieht in eine andere Stadt. Schreiben Sie ihr eine E-Mail. Schreiben Sie etwas zu allen drei Punkten (etwa 80 Wörter).",
      bullets: [
        "Sagen Sie, dass Ihnen der Abschied leidtut.",
        "Erinnern Sie an ein gemeinsames Erlebnis.",
        "Schlagen Sie eine Abschiedsfeier vor.",
      ],
      signals: [
        ["leid", "schade", "vermisse", "abschied", "traurig"],
        ["erinner", "damals", "zusammen", "ausflug", "abend"],
        ["feier", "party", "treffen", "samstag", "einladen"],
      ],
      structureHint: "Beginnen Sie mit einer Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
    },
    t2: {
      title: "Meinung",
      situation:
        "Sie lesen im Gästebuch der Schule einen Beitrag über Lernen mit Computerprogrammen. Schreiben Sie Ihre Meinung (etwa 80 Wörter). Es gibt keine Leitpunkte.",
      post: {
        author: "Herr Kröger",
        date: "9. Juni",
        time: "21:05",
        text: "Unsere Schule will immer mehr Stoff über Computerprogramme üben lassen. Die Aufgaben korrigieren sich selbst, und die Lehrkraft sieht nur noch eine Statistik. Ich fürchte, die Schülerinnen und Schüler hören auf, selbst zu denken. Sie klicken, bis das Programm grün zeigt, und können den Weg danach nicht erklären. Ein Heft mit eigenen Sätzen wäre langsamer und ehrlicher. Wer soll später noch eine Aufgabe lösen, wenn der Bildschirm die Geduld ersetzt?",
      },
      signals: [
        ["programm", "computer", "schule", "lernen"],
        ["denken", "selbst", "klicken", "heft"],
        ["weil", "denn", "deshalb", "finde"],
        ["beispiel", "aufgabe", "lehrer", "klasse"],
      ],
    },
    t3: {
      title: "Nachricht",
      situation: "Schreiben Sie eine Nachricht an Ihren Chef Herrn Lorenz (etwa 40 Wörter).",
      bullets: [
        "Schreiben Sie, dass Sie an einer Weiterbildung teilnehmen möchten.",
        "Fragen Sie, ob die Firma die Kosten übernimmt.",
        "Fragen Sie, ob Sie dafür freibekommen.",
      ],
      signals: [
        ["weiterbildung", "kurs", "schulung", "teilnehmen"],
        ["kosten", "übernimmt", "bezahlen", "gebühr"],
        ["frei", "urlaub", "fehlen", "zeit"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Gemeinsam planen",
      boxTitle: "Spendenlauf an der Schule",
      situation: "Sie und Ihre Partnerin organisieren einen Spendenlauf an der Schule. Planen Sie den Lauf gemeinsam.",
      prompts: [
        "Wann soll der Spendenlauf stattfinden?",
        "Welche Strecke ist für alle passend?",
        "Wie sammeln Sie das Geld?",
        "Was machen Sie, wenn es regnet?",
      ],
      partnerName: "Hanna",
      opener: "Hallo! Sollen wir den Lauf am Freitagnachmittag machen oder lieber am Samstagmorgen?",
    },
    t2: {
      topicA: {
        id: "senioren-wg",
        title: "Sollte man im Alter in eine Seniorenwohngemeinschaft ziehen?",
        talk: [
          "Ich spreche über die Frage, ob man im Alter in eine Seniorenwohngemeinschaft ziehen sollte. Zuerst stelle ich das Thema vor, dann kommt eine eigene Erfahrung, danach die Lage bei uns, dann Vorteile und Nachteile, und am Ende meine Meinung.",
          "Meine Tante ist mit zweiundsiebzig aus ihrer großen Wohnung in eine Wohngemeinschaft mit drei anderen Frauen gezogen. Sie kocht nicht mehr jeden Tag allein und hat abends jemanden zum Reden. Am Anfang hat sie ihr altes Sofa vermisst. Nach zwei Monaten sagte sie, die Stille in der alten Wohnung sei schwerer gewesen als das Teilen der Küche.",
          "In meiner Stadt gibt es nur wenige solche Wohnungen, die Plätze sind knapp und die Miete ist nicht niedrig. Viele ältere Menschen bleiben in Häusern, die für eine Person zu groß sind, weil der Umzug Angst macht. Pflegeheime kennt jeder, Wohngemeinschaften dagegen kaum. Die Beratung im Rathaus erklärt den Unterschied selten in einfacher Sprache.",
          "Ein Vorteil ist Gesellschaft und geteilte Arbeit, jemand merkt, wenn man krank wird. Ein Nachteil ist weniger Ruhe und der Zwang, sich über Kühlschrank und Gäste zu einigen. Nicht jeder möchte im Alter noch Kompromisse üben. Ich finde, eine Seniorenwohngemeinschaft ist eine gute Möglichkeit, aber kein Muss. Wer gern allein ist und Hilfe organisieren kann, soll in der eigenen Wohnung bleiben dürfen.",
          "Das war mein Vortrag. Vielen Dank, ich höre gern Ihre Frage.",
        ],
      },
      topicB: {
        id: "zug-flug",
        title: "Ist Reisen mit dem Zug besser als Fliegen?",
        talk: [
          "Mein Thema ist die Frage, ob Reisen mit dem Zug besser ist als Fliegen. Ich sage, worum es geht, erzähle von einer Fahrt, schaue auf meine Stadt, wäge ab und schließe mit meiner Meinung.",
          "Letztes Jahr bin ich nach Hamburg geflogen, obwohl der Zug viereinhalb Stunden gebraucht hätte. Am Flughafen habe ich länger in der Kontrolle gestanden als in der Luft. Auf dem Rückweg nahm ich den Zug, konnte lesen und bin im Zentrum angekommen, nicht erst mit einem weiteren Bus. Seitdem rechne ich die ganze Reisezeit, nicht nur die Minuten in der Luft.",
          "Von meiner Stadt aus gibt es einen Flughafen mit wenigen direkten Zielen und einen Bahnhof mit guten Fernzügen. Kurze Strecken innerhalb des Landes schafft der Zug oft ähnlich schnell, wenn man ehrlich die Anfahrt zum Gate mitzählt. Inseln und sehr weite Ziele bleiben ohne Flugzeug kaum erreichbar. Viele Leute in meinem Kurs fliegen trotzdem auch für zwei Tage, weil das Ticket manchmal billiger aussieht als die Bahn.",
          "Der Zug ist bequemer für die Zwischenzeit, man darf aufstehen, und der Ausstoß pro Person ist auf vielen Strecken geringer. Der Nachteil sind volle Züge, Verspätungen und Preise, die kurzfristig hochspringen. Fliegen spart bei echten Fernzielen Stunden, kostet aber Nerven am Flughafen und einen weiten Weg in die Stadt. Ich finde, innerhalb des Landes ist der Zug meist besser. Für andere Kontinente bleibt das Flugzeug sinnvoll, wenn man nicht wochenlang unterwegs sein kann.",
          "Damit bin ich fertig. Danke für Ihre Aufmerksamkeit.",
        ],
      },
    },
    t3: {
      followups: {
        "senioren-wg": "Sie sagten, allein leben solle möglich bleiben. Wie findet man Hilfe, wenn man keine Familie in der Nähe hat?",
        "zug-flug": "Sie haben die ganze Reisezeit verglichen. Was ist, wenn der Zug ausfällt und das Flugzeug schon gebucht wäre?",
      },
    },
  },
};
