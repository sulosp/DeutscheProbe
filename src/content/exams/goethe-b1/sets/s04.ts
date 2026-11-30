import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[4],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören eine Ankündigung im Radio.",
        speaker: { id: "bsp", name: "Frau Albers", gender: "f", role: "announcer" },
        scene: "radio",
        lines: [
          "Am Samstag feiert die Stadt ihr Fest auf dem Marktplatz, nicht auf der Festwiese. Beginn ist um vierzehn Uhr, nicht um elf. Auf der Bühne spielt ab sechzehn Uhr eine Band, davor gibt es nur Stände mit Essen und Spielen. Ein Feuerwerk um zweiundzwanzig Uhr ist abgesagt, weil es zu trocken ist. Bei Regen zieht das Fest in die Halle am Park. Der Eintritt ist frei, die Speisen kosten extra. Wir freuen uns auf viele Gäste und einen langen Nachmittag.",
        ],
        rf: {
          prompt: "Das Fest beginnt um elf Uhr.",
          correct: "falsch",
          explanation: "Beginn ist um vierzehn Uhr auf dem Marktplatz, nicht um elf.",
        },
        mc: {
          prompt: "Wo findet das Fest statt?",
          a: "auf der Festwiese",
          b: "auf dem Marktplatz",
          c: "nur in der Halle am Park",
          correct: "b",
          explanation: "Das Fest ist auf dem Marktplatz. Die Halle ist nur der Plan bei Regen, die Festwiese ist es nicht.",
        },
      },
      texts: [
        {
          situation: "Sie rufen in der Arztpraxis an.",
          speaker: { id: "a", name: "Herr Wenig", gender: "m", role: "announcer" },
          scene: "phone",
          lines: [
            "Guten Tag, Praxis Dr. Wenig. Die Praxis ist nicht nur am Montag zu, sondern die ganze nächste Woche, von Montag bis Freitag. Ab dem zehnten des Monats sind wir wieder da. Die Vertretung übernimmt die Klinik an der Hafenstraße, dort ist der Notdienst. Rezepte, die schon fertig sind, liegen dienstags in der Nachbarpraxis bereit, nicht erst nach dem zehnten. Bitte kommen Sie ohne Termin nur dorthin, wenn es dringend ist. Für normale Termine rufen Sie uns ab dem zehnten wieder an. Vielen Dank.",
          ],
          rf: {
            prompt: "Die Praxis hat nächste Woche normal geöffnet.",
            correct: "falsch",
            explanation: "Die Praxis ist die ganze nächste Woche geschlossen, nicht nur am Montag.",
          },
          mc: {
            prompt: "Wohin gehen Patienten in der Urlaubswoche?",
            a: "nur am Montag in der Praxis",
            b: "in die Klinik an der Hafenstraße",
            c: "Rezepte erst nach dem zehnten",
            correct: "b",
            explanation: "Die Vertretung ist die Klinik an der Hafenstraße. Fertige Rezepte liegen schon dienstags in der Nachbarpraxis.",
          },
        },
        {
          situation: "Sie hören den Wetterbericht im Radio.",
          speaker: { id: "b", name: "Frau Meier", gender: "f", role: "announcer", accent: "ch" },
          scene: "radio",
          lines: [
            "Grüezi, hier ist Radio Aare mit dem Wetter. Heute het es am Morgen Hochnebel, aber nicht den ganzen Tag. Am Nachmittag wird es föhnig und bis fünfzehn Grad warm. Am Abend ist Regen möglich, bitte einen Regenschutz mitnehmen. Ein Gewitter gibt es heute nicht, der Himmel bleibt ruhig. In den Alpen oberhalb von zweitausend Metern kann es schneien. Morgen wird es wieder sonnig und trocken. Das war der Bericht, machen Sie es gut.",
          ],
          rf: {
            prompt: "Sie hören einen Wetterbericht.",
            correct: "richtig",
            explanation: "Die Sprecherin beschreibt Nebel, Temperatur, Regen am Abend und Schnee in den Alpen.",
            glossary: [
              { term: "Grüezi", note: "schweizerische Begrüßung" },
              { term: "het es", note: "schweizerdeutsch für „hat es“" },
              { term: "föhnig", note: "vom Föhn geprägt, oft mild und eher trocken" },
              { term: "Regenschutz", note: "Schirm oder Jacke gegen Regen" },
            ],
          },
          mc: {
            prompt: "Was gilt für heute Abend?",
            a: "den ganzen Tag Hochnebel",
            b: "heute ein Gewitter",
            c: "am Abend einen Regenschutz",
            correct: "c",
            explanation: "Am Abend ist Regen möglich, deshalb ein Regenschutz. Hochnebel ist nur am Morgen, ein Gewitter gibt es nicht.",
          },
        },
        {
          situation: "Sie hören eine Nachricht von einer Freundin auf der Mailbox.",
          speaker: { id: "c", name: "Lea Sommer", gender: "f", role: "character" },
          scene: "phone",
          lines: [
            "Hi, hier ist Lea. Ich habe zwei Kinokarten für heute reserviert, der Film beginnt um zwanzig Uhr fünfzehn, nicht um achtzehn Uhr. Bezahlt sind die Karten noch nicht. Bitte noch bar bezahlen, zusammen achtzehn Euro, an der Kasse auf den Namen Sommer. Ich bin um neunzehn Uhr fünfundvierzig im Foyer. Wenn du später kommst, gibt die Kasse die Plätze um zwanzig Uhr frei. Bitte keine neuen Karten im Internet kaufen, die Reservierung ist schon da. Bis gleich.",
          ],
          rf: {
            prompt: "Die Kinokarten sind schon bezahlt.",
            correct: "falsch",
            explanation: "Lea sagt ausdrücklich, dass die Karten noch nicht bezahlt sind.",
          },
          mc: {
            prompt: "Was soll die Freundin tun?",
            a: "noch bar bezahlen",
          b: "um achtzehn Uhr in den Film",
          c: "neue Karten im Internet kaufen",
            correct: "a",
            explanation: "Die Karten sollen noch bar bezahlt werden. Der Film beginnt nicht um achtzehn Uhr, neue Internetkarten sind unnötig.",
          },
        },
        {
          situation: "Sie hören eine Durchsage im Supermarkt.",
          speaker: { id: "d", name: "Frau Costa", gender: "f", role: "announcer" },
          scene: "shop",
          lines: [
            "Liebe Kundinnen und Kunden, eine kurze Durchsage. Die Käsetheke schließt heute um achtzehn Uhr, nicht erst um zwanzig Uhr. Brot vom Vortag ist ab siebzehn Uhr dreißig reduziert. An der Information wartet ein Kind mit einer roten Jacke auf die Eltern, bitte melden Sie sich dort. Die Ausfahrt B ist nicht frei, sie ist wegen eines Wagens gesperrt. Nutzen Sie die Ausfahrt A auf der anderen Seite. Vielen Dank und einen guten Einkauf.",
          ],
          rf: {
            prompt: "Sie hören eine Durchsage im Supermarkt.",
            correct: "richtig",
            explanation: "Angesprochen werden Kundinnen und Kunden, es geht um Theke, ein Kind und die Ausfahrt.",
          },
          mc: {
            prompt: "Worauf weist die Durchsage hin?",
          a: "Die Käsetheke bis zwanzig Uhr",
          b: "Die Ausfahrt B ist frei.",
          c: "Ein Kind mit einer roten Jacke wartet an der Information.",
            correct: "c",
            explanation: "Das Kind mit der roten Jacke wartet an der Information. Die Käsetheke schließt um achtzehn Uhr, Ausfahrt B ist gesperrt.",
          },
        },
        {
          situation: "Sie hören einen Beitrag im Radio.",
          speaker: { id: "e", name: "Herr Pauli", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Im Zoo gibt es Nachwuchs. Zwei Pinguin-Küken und ein junger Otter sind zu sehen, aber nur vom Weg aus. Die jungen Tiere darf man nicht anfassen und nicht ans Glas klopfen. Die Fütterung ist um fünfzehn Uhr, nicht um elf Uhr am Vormittag. Fotos sind erlaubt, aber ohne Blitz, damit die Tiere ruhig bleiben. Der Kinderwagen passt durch den neuen Eingang. Heute ist der Zoo bis achtzehn Uhr geöffnet. Viel Spaß beim Zuschauen und einen schönen Besuch.",
          ],
          rf: {
            prompt: "Die jungen Tiere darf man anfassen.",
            correct: "falsch",
            explanation: "Anfassen und an die Scheibe klopfen ist verboten. Gesehen wird nur vom Weg aus.",
          },
          mc: {
            prompt: "Wann ist die Fütterung?",
            a: "um elf Uhr",
            b: "um fünfzehn Uhr",
            c: "Fotos mit Blitz sind erlaubt.",
            correct: "b",
            explanation: "Gefüttert wird um fünfzehn Uhr, nicht um elf. Fotos ja, aber ohne Blitz.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie nehmen an einer Führung durch ein Radiostudio teil.",
      speaker: { id: "guide", name: "Frau Quast", gender: "f", role: "character" },
      lines: [
        "Willkommen im Haus von Radio Nord, mein Name ist Frau Quast. Bitte bleiben Sie hinter der gelben Linie, solange die rote Lampe brennt. Im Haus arbeiten 40 Leute, wir senden auf 3 Programmen, und dieses Studio ist 18 Quadratmeter groß. Diese drei Zahlen bitte nicht vertauschen: nicht 40 Programme, nicht 3 Leute und nicht 18 Personen. 40 sind die Menschen, 3 die Programme, 18 die Quadratmeter. Ein zweites, größeres Studio hat 30 Quadratmeter, das sehen wir nur durch die Scheibe.",
        "Auf Sendung sind wir mit Nachrichten zu jeder vollen Stunde und mit Musik dazwischen. Gäste sitzen auf dem Sofa links, das Mikrofon dürfen sie nicht selbst ziehen. Fragen aus dem Publikum nehmen wir heute nicht live an, Sie sind eine stille Gruppe. Am Ende der Führung dürfen Sie eine kurze Probe sprechen, dreißig Sekunden, die nicht gesendet wird. Ein fertiges Interview gibt es für Sie nicht, und ein Praktikum können Sie hier nicht anfangen.",
        "Die Regler am Pult sehen einfach aus und sind es nicht. Bitte keinen Regler anfassen, auch nicht den großen in der Mitte. Die Technik erklärt Ihnen Herr Moll später in zwei Sätzen, mehr nicht, weil gleich eine Sendung beginnt. Handys auf lautlos, und zwar bevor wir die Tür öffnen. Wer fotografieren will, macht das ohne Blitz und nur, wenn die Lampe aus ist. Bei roter Lampe bleiben die Kameras in der Tasche.",
        "Im Flur hängt der Plan der Woche. Die Morgenstrecke beginnt um fünf Uhr, nicht um sechs und nicht um sieben, wie viele denken. Das Team trinkt Kaffee in der kleinen Küche, Gäste bekommen dort Wasser, aber kein warmes Mittagessen. Wer eine Führung bucht, zahlt acht Euro, Schulklassen vier. Heute ist Ihre Gruppe eingeladen, Sie zahlen also nichts. Trotzdem gilt dieselbe Ordnung wie für zahlende Besucher.",
        "Zum Schluss die Regeln und der Service an der Tür. Jacken hängen an den Haken, große Taschen bleiben im Schrank. Sprechen Sie nicht, während die rote Lampe an ist, auch nicht flüstern. Nach der Probe bekommen Sie auf Wunsch ein Foto mit dem Namen der Sendung, das dauert eine Minute an der Theke. Wer den Ausgang sucht, geht die Treppe hinunter, nicht durch das Studio zurück. Ich danke Ihnen für die Ruhe und wünsche einen interessanten Blick hinter das Mikrofon.",
      ],
      items: [
        {
          prompt: "Wie viele Menschen arbeiten im Haus?",
          a: "40 Leute",
          b: "3 Leute",
          c: "18 Leute",
          correct: "a",
          explanation: "40 ist die Zahl der Leute. 3 sind die Programme, 18 die Quadratmeter.",
        },
        {
          prompt: "Wie groß ist das Studio der Führung?",
          a: "30 Quadratmeter",
          b: "40 Quadratmeter",
          c: "18 Quadratmeter",
          correct: "c",
          explanation: "Das Studio der Führung hat 18 Quadratmeter. 30 hat das zweite Studio, 40 sind die Mitarbeitenden.",
        },
        {
          prompt: "Was dürfen die Besucher am Ende?",
          a: "ein fertiges Interview",
          b: "eine kurze Probe sprechen",
          c: "ein Praktikum anfangen",
          correct: "b",
          explanation: "Am Ende gibt es eine Probe von dreißig Sekunden, die nicht gesendet wird. Interview und Praktikum nicht.",
        },
        {
          prompt: "Wann beginnt die Morgenstrecke?",
          a: "um sechs Uhr",
          b: "um sieben Uhr",
          c: "um fünf Uhr",
          correct: "c",
          explanation: "Die Morgenstrecke beginnt um fünf Uhr, nicht um sechs.",
        },
        {
          prompt: "Was gilt, solange die rote Lampe brennt?",
          a: "nicht sprechen und keinen Regler anfassen",
          b: "Fragen aus dem Publikum",
          c: "Mit Blitz fotografieren.",
          correct: "a",
          explanation: "Bei roter Lampe bleibt es still, und die Regler darf niemand anfassen. Blitzfotos sind dann tabu.",
        },
      ],
    },
    t3: {
      situation: "Sie sitzen im Café und hören ein Gespräch zwischen einer Großmutter und ihrem Enkel.",
      speakers: [
        { id: "oma", name: "Frau Helbig", gender: "f", role: "character" },
        { id: "timo", name: "Timo", gender: "m", role: "character" },
      ],
      lines: [
        { speaker: "oma", text: "Na ja, Timo, stell den Kuchen erst mal hin. Heute ist nicht die erste Stunde mit dem Handy, wir haben schon zweimal geübt." },
        { speaker: "timo", text: "Hm, stimmt. Heute erkläre ich es nicht zum ersten Mal. Wir wiederholen die Nachrichten und lassen die Spiele weg." },
        { speaker: "oma", text: "Genau das will ich. Nachrichten schreiben ja, Spiele nein. Ich will meiner Freundin einen kurzen Gruß schicken können." },
        { speaker: "timo", text: "Dann öffnen wir nur diese eine App. Das Symbol ist der blaue Kreis, nicht der bunte für die Spiele." },
        { speaker: "oma", text: "Und das Foto von gestern, das habe ich nicht allein verschickt. Du hast auf Senden gedrückt, ich habe nur zugesehen." },
        { speaker: "timo", text: "Ja, das Foto habe ich geschickt. Heute machst du den letzten Tipp selbst, ich halte nur den Finger daneben." },
        { speaker: "oma", text: "Gut. Kann ich dich mit einem einzigen Knopf anrufen, wenn mir die Liste zu klein wird?" },
        { speaker: "timo", text: "Das richten wir jetzt ein. Ein großer Knopf auf dem Startbildschirm ruft nur mich an, niemand anderen." },
        { speaker: "oma", text: "Fein. Und das neue teure Gerät, das du neulich erwähnt hast, das brauche ich nicht. Ich behalte dieses hier." },
        { speaker: "timo", text: "Ich habe noch keins gekauft. Vielleicht schauen wir später im Laden, aber das ist nur ein Plan, kein Kauf." },
        { speaker: "oma", text: "Dann bleibt es ein Plan. Am Dienstag hätte der Laden auf, da kann ich aber nicht, da ist die Runde im Chor." },
        { speaker: "timo", text: "Der Termin im Laden ist nicht am Dienstag. Ich habe den Donnerstag um drei gesagt, nach deinem Einkauf." },
        { speaker: "oma", text: "Donnerstag passt besser. Kommst du mit, oder soll ich die Verkäuferin allein fragen?" },
        { speaker: "timo", text: "Ich komme mit, aber nur zum Zugucken. Entscheiden tust du. Ein neues Handy kaufen wir an dem Tag nicht." },
        { speaker: "oma", text: "Und am Sonntag üben wir hier im Café weiter, oder hast du da schon etwas vor?" },
        { speaker: "timo", text: "Sonntag um vier, wieder hier. Ich reserviere nichts, wir setzen uns an denselben Tisch, wenn er frei ist." },
        { speaker: "oma", text: "Dann bringe ich die Brille mit. Ohne sie lese ich die kleinen Buchstaben nicht, auch wenn du sie groß stellst." },
        { speaker: "timo", text: "Die Schrift stellen wir trotzdem größer. Und den Ton für Nachrichten lass bitte an, sonst überhörst du den Gruß." },
        { speaker: "oma", text: "Hm, der Ton darf leise sein, aber nicht aus. Nachts drehe ich ihn runter, das hast du mir schon gezeigt." },
        { speaker: "timo", text: "Genau, nachts bleibt er leise. Tagsüber hörst du ihn. Das ist der Unterschied, den wir nicht wieder verwechseln." },
        { speaker: "oma", text: "Ich übe heute Abend einen Satz an dich und einen an meine Freundin. Mehr nicht, sonst wird es ein Roman." },
        { speaker: "timo", text: "Na ja, zwei Sätze reichen. Wenn etwas hakt, ruf mich über den großen Knopf an, nicht über eine neue App. Ich schaue dann am Abend auf die Nachricht und rufe zurück, falls ein Wort verrutscht ist." },
      ],
      items: [
        {
          prompt: "Heute zeigt Timo das Handy zum ersten Mal.",
          correct: "falsch",
          explanation: "Sie haben schon zweimal geübt. Heute ist eine Wiederholung, nicht die erste Stunde.",
        },
        {
          prompt: "Die Großmutter möchte Nachrichten schreiben, keine Spiele.",
          correct: "richtig",
          explanation: "Sie sagt ausdrücklich: Nachrichten ja, Spiele nein.",
        },
        {
          prompt: "Der Termin im Laden ist am Dienstag.",
          correct: "falsch",
          explanation: "Dienstag hat sie Chor. Der Termin im Laden ist am Donnerstag um drei.",
        },
        {
          prompt: "Timo hat das neue Handy schon gekauft.",
          correct: "falsch",
          explanation: "Er hat noch keins gekauft. Ein späterer Blick in den Laden ist nur ein Plan.",
        },
        {
          prompt: "Die Großmutter hat das Foto allein verschickt.",
          correct: "falsch",
          explanation: "Timo hat auf Senden gedrückt. Sie hat nur zugesehen.",
        },
        {
          prompt: "Timo kann über einen einzigen großen Knopf angerufen werden.",
          correct: "richtig",
          explanation: "Sie richten einen großen Knopf ein, der nur Timo anruft.",
        },
        {
          prompt: "Die beiden üben am Sonntag wieder im Café.",
          correct: "richtig",
          explanation: "Sie verabreden Sonntag um vier wieder im selben Café.",
        },
      ],
    },
    t4: {
      situation: "In der Radiosendung „Forum Familie“ sprechen ein Moderator, eine Seniorin und ein Computerkursleiter darüber, wie ältere Menschen digital unterstützt werden können.",
      speakers: [
        { id: "lind", name: "Herr Lind", gender: "m", role: "moderator" },
        { id: "wegner", name: "Frau Wegner", gender: "f", role: "guest" },
        { id: "basu", name: "Herr Basu", gender: "m", role: "guest" },
      ],
      options: [
        { id: "a", label: "Moderator Herr Lind" },
        { id: "b", label: "Seniorin Frau Wegner" },
        { id: "c", label: "Kursleiter Herr Basu" },
      ],
      example: {
        prompt: "Die Sendung beschäftigt sich mit digitaler Hilfe für ältere Menschen.",
        correct: "a",
        explanation: "Der Moderator stellt das Thema zu Beginn vor.",
      },
      lines: [
        { speaker: "lind", text: "Guten Abend, ich bin Herr Lind. Im Forum Familie geht es heute um digitale Hilfe für ältere Menschen. Eine Zahl aus der letzten Befragung: Ein Drittel der Menschen über siebzig nutzt kein Internet, auch nicht für den Fahrplan. Bei mir sind Frau Wegner und Herr Basu. Schön, dass Sie Zeit haben." },
        { speaker: "wegner", text: "Guten Abend. Ich bin zweiundsiebzig und habe lange Angst vor der Maus gehabt. Meine Enkelin hat mir die ersten Klicks gezeigt, am Küchentisch, nicht in einem Kurs. Inzwischen schreibe ich Nachrichten, aber ich bleibe vorsichtig." },
        { speaker: "basu", text: "Guten Abend. Ich leite kleine Computerkurse in der Bibliothek. Ich sehe jede Woche, dass Tempo und Gruppengröße entscheiden, ob jemand wiederkommt oder nach der ersten Stunde aufgibt." },
        { speaker: "lind", text: "Frau Wegner, was möchten Sie können, und was möchten Sie bewusst nicht?" },
        { speaker: "wegner", text: "Nachrichten und den Fahrplan ja. Onlinebanking möchte ich nicht. Mein Geld bleibt auf Papier und am Schalter. Wer mir ein Formular fürs Konto in die Hand drückt, bekommt ein nein, auch wenn es gut gemeint ist." },
        { speaker: "basu", text: "Das akzeptiere ich. Ein Kurs soll nicht jedes Konto öffnen. Wichtig ist, dass die Gruppe klein bleibt, höchstens acht Personen. In einer großen Runde traut sich niemand, denselben Klick noch einmal zu zeigen." },
        { speaker: "wegner", text: "Genau den wiederholten Klick brauche ich. Einmal sehen reicht nicht. Und die Anleitung muss in großer Schrift sein, nicht als kleines Blatt, das ich in die Schublade lege und nie wieder finde." },
        { speaker: "basu", text: "Die Blätter drucke ich deshalb groß und mit einem Bild pro Schritt. Außerdem soll jede Person das eigene Gerät mitbringen. Am Leihgerät übt man Tasten, die zu Hause anders liegen, und der Frust beginnt schon an der Tür." },
        { speaker: "lind", text: "Herr Basu, raten Sie zum neuesten Telefon?" },
        { speaker: "basu", text: "Nein. Bitte nicht das neueste Gerät kaufen, nur weil die Werbung laut ist. Ein ruhiges Telefon mit großen Tasten reicht. Wer drei neue Funktionen auf einmal lernt, legt das Gerät am Abend in die Schublade." },
        { speaker: "wegner", text: "Mein Apparat ist vier Jahre alt und tut, was ich brauche. Die Enkelin wollte mir ein teures Modell schenken. Ich habe es abgelehnt. Neu muss es nicht sein, verständlich muss es sein." },
        { speaker: "lind", text: "Wann sollen solche Kurse liegen, damit Menschen über siebzig wirklich kommen?" },
        { speaker: "wegner", text: "Am Nachmittag, nicht am Abend. Um neunzehn Uhr bin ich nicht mehr gern unterwegs, die Busse sind unregelmäßig und die Straßen dunkel. Ein Kurs um fünfzehn Uhr passt, danach bin ich zum Abendessen wieder zu Hause." },
        { speaker: "basu", text: "Deshalb liegen unsere Stunden dienstags um drei. Wer abends nur ein Angebot findet, bleibt weg, und wir halten das dann für Desinteresse. Es ist oft nur der Fahrplan." },
        { speaker: "lind", text: "Eine zweite Zahl: In der Stadt laufen derzeit vierzehn kostenlose Kurse, verteilt auf Bibliotheken und Bezirkszentren. Die Plätze sind in drei Häusern schon bis Juni voll." },
        { speaker: "basu", text: "Voll ist nicht dasselbe wie fertig. Angehörige sollten die Bedienung nicht für immer übernehmen. Hilfe am Anfang ja, aber irgendwann muss der Klick von der Person selbst kommen, sonst bleibt sie abhängig vom nächsten Besuch." },
        { speaker: "wegner", text: "Das habe ich meiner Enkelin auch gesagt. Sie darf mir etwas zeigen, aber nicht mein Gerät mit nach Hause nehmen und alles für mich erledigen. Sonst lerne ich nichts und warte nur auf sie." },
        { speaker: "lind", text: "Wie gehen Sie mit Angst vor Betrug um, Frau Wegner?" },
        { speaker: "wegner", text: "Ich öffne keine Links in Nachrichten von unbekannten Nummern. Wenn etwas dringend klingt und nach Geld fragt, lege ich das Telefon weg und rufe meine Tochter über die gespeicherte Nummer an. Diese Regel hat mir mehr geholfen als jede lange Warnung." },
        { speaker: "basu", text: "Diese eine Regel üben wir in der zweiten Stunde, bevor wir über Fotos sprechen. Wer sie beherrscht, traut sich eher, den Fahrplan zu öffnen. Sicherheit ist kein Extra am Ende, sie ist der Anfang." },
        { speaker: "lind", text: "Gibt es auch Besuchsdienste, die nach Hause kommen?" },
        { speaker: "basu", text: "Ja, aber erst nach dem Kurs, nicht statt des Kurses. Ein Termin zu Hause dauert eine Stunde und wiederholt nur das, was in der Gruppe schon saß. Allein im Wohnzimmer anzufangen, ohne die anderen, ist für viele zu still und zu schnell." },
        { speaker: "wegner", text: "Ich würde einen Hausbesuch trotzdem nutzen, wenn die Treppe zur Bibliothek glatt ist. Aber ich möchte nicht, dass jemand meine Schränke neu ordnet. Es geht um das Telefon, nicht um die ganze Wohnung." },
        { speaker: "basu", text: "So ist der Auftrag auch formuliert. Wir fassen keine Ordner an und installieren nichts, was nicht vorher besprochen wurde. Vertrauen entsteht, wenn die Grenze klar ist." },
        { speaker: "lind", text: "Bevor wir schließen, noch eine Frage aus dem Publikum. Reicht eine einzelne Stunde, oder braucht es mehrere Treffen, bis jemand allein zurechtkommt?" },
        { speaker: "basu", text: "Eine Stunde weckt die Neugier und lässt sie oft ratlos nach Hause gehen. Wir planen sechs Treffen, immer mit demselben Beispiel, dem Fahrplan. Wer den einmal allein geöffnet hat, traut sich als Nächstes die Nachricht. Wer nur einmal da war, erinnert sich an die Begrüßung und nicht an den Klick." },
        { speaker: "wegner", text: "Sechs Nachmittage hätte ich am Anfang zu viel gefunden. Heute weiß ich, dass ich beim dritten Mal erst verstanden habe, wohin der Finger muss. Eine einzelne Stunde wäre bei mir nur ein netter Kaffee mit Angst geblieben, und das Gerät läge weiter in der Schublade." },
        { speaker: "basu", text: "Deshalb sagen wir den Leuten vorher, dass der Kurs eine Reihe ist und kein Vortrag. Wer das weiß, nimmt den Kalender mit und sagt andere Termine ab. Überraschung ist in diesem Alter kein guter Lehrer, Wiederholung schon." },
        { speaker: "lind", text: "Ich danke Ihnen beiden. Wer einen Platz sucht, findet die vierzehn Kurse auf der städtischen Seite. Forum Familie ist damit für heute zu Ende." },
        { speaker: "wegner", text: "Und trauen Sie sich, auch wenn die Maus am ersten Tag zittert. Beim dritten Mal wird die Hand ruhiger. Das kann ich aus der eigenen Küche sagen, nicht aus einem Lehrbuch." },
      ],
      items: [
        {
          prompt: "Kurse am späteren Nachmittag passen ihr besser als Abendtermine.",
          correct: "b",
          explanation: "Frau Wegner möchte den Kurs am Nachmittag, um neunzehn Uhr geht sie ungern los.",
        },
        {
          prompt: "Das eigene Gerät gehört mit in den Kurs, nicht ein fremdes Leihgerät.",
          correct: "c",
          explanation: "Der Kursleiter bittet darum, das eigene Gerät mitzubringen, weil Leihgeräte anders bedient werden.",
        },
        {
          prompt: "Onlinebanking kommt für sie nicht infrage.",
          correct: "b",
          explanation: "Frau Wegner sagt klar, dass ihr Geld am Schalter bleibt und sie kein Onlinebanking will.",
        },
        {
          prompt: "Angehörige sollen die Bedienung nicht auf Dauer abnehmen.",
          correct: "c",
          explanation: "Herr Basu sagt, Hilfe am Anfang sei gut, der Klick müsse aber irgendwann selbst kommen.",
        },
        {
          prompt: "Anleitungen müssen so groß gedruckt sein, dass sie lesbar bleiben.",
          correct: "b",
          explanation: "Frau Wegner verlangt große Schrift, und der Kursleiter druckt genau so.",
        },
        {
          prompt: "Ein großer Teil der Menschen über siebzig ist nicht im Internet.",
          correct: "a",
          explanation: "Nur der Moderator nennt die Befragung: Ein Drittel der über Siebzigjährigen nutzt kein Internet.",
        },
        {
          prompt: "Ein Hausbesuch ersetzt den Kurs nicht, er kommt danach.",
          correct: "c",
          explanation: "Der Kursleiter sagt, der Besuch zu Hause komme nach dem Kurs und nicht an dessen Stelle.",
        },
        {
          prompt: "Ein altes Telefon reicht ihr, ein teures neues lehnt sie ab.",
          correct: "b",
          explanation: "Frau Wegner behält ihr vier Jahre altes Gerät und hat ein teures Geschenk abgelehnt.",
        },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Die erste Schürze",
      body: `Seit April habe ich meinen ersten richtigen Job, nicht in einem Büro, sondern im Café Linde. Ich arbeite im Service, nicht in der Küche. Die Köchin heißt Mara, ich trage Tabletts und merke mir Bestellungen. Am Anfang habe ich Salz und Zucker verwechselt und mich sehr geschämt. Mara hat gelacht und es selbst korrigiert, ohne die Gäste zu rufen.

Ich arbeite freitags, samstags und an jedem zweiten Sonntag. Unter der Woche habe ich Seminar. Die Füße tun nach sechs Stunden weh, auch mit guten Schuhen. Trotzdem mag ich den Job gerade wegen der Stammgäste. Herr Boll bestellt immer dasselbe und fragt, wie das Studium läuft. Solche kurzen Gespräche sind mir lieber als das Trinkgeld, obwohl das Trinkgeld hilft.

Wenn es voll ist, bleibe ich höflich, auch wenn jemand dreimal dasselbe reklamiert. Das musste ich lernen. Früher hätte ich die Augen verdreht. Jetzt hole ich die Tasse neu und atme erst hinter der Tür aus. Meine Chefin, Frau Idris, sieht das und sagt danach einen Satz, nicht eine Rede. Sie ist streng mit der Kasse und fair mit den Zeiten. Unbezahlt länger bleiben muss niemand.

Für immer im Café bleiben will ich nicht. Nach dem Studium suche ich eine Stelle in meinem Fach. Bis dahin bezahlt dieser Job die Miete und bringt mich unter Menschen.

Was ich neben den Bestellungen noch lerne, ist der Umgang mit Geld und mit Zeit. Die Kasse muss am Abend stimmen, auch wenn jemand mit einem großen Schein zahlt und das Wechselgeld knapp wird. Ich schreibe die Schichten in ein Heft, damit ich nicht vergesse, wann ich frei habe. Manchmal tauschen wir, wenn ein Seminar länger dauert. Das klappt nur, wenn wir es am Vortag sagen und nicht erst an der Tür. So bleibt der erste Job anstrengend, aber übersichtlich. Wer einen ersten Job sucht, sollte die Füße und die Schichtzeiten ernst nehmen und trotzdem ja sagen, wenn die Menschen im Raum stimmen.`,
      example: {
        prompt: "Die Autorin hat eine Arbeit in einem Café begonnen.",
        correct: "richtig",
        explanation: "Sie beschreibt ihren ersten Job im Café Linde.",
      },
      items: [
        {
          prompt: "Sie arbeitet in der Küche.",
          correct: "falsch",
          explanation: "Sie arbeitet im Service. Die Küche gehört Mara.",
        },
        {
          prompt: "Die Stammgäste sind ihr besonders wichtig.",
          correct: "richtig",
          explanation: "Sie mag den Job gerade wegen der Stammgäste, zum Beispiel Herrn Boll.",
        },
        {
          prompt: "Sie möchte viele Jahre im Café bleiben.",
          correct: "falsch",
          explanation: "Nach dem Studium sucht sie eine Stelle in ihrem Fach, nicht für immer im Café.",
        },
        {
          prompt: "Zum Dienst gehören auch Wochenenden.",
          correct: "richtig",
          explanation: "Sie arbeitet freitags, samstags und an jedem zweiten Sonntag.",
        },
        {
          prompt: "Die Chefin ist unfair bei den Arbeitszeiten.",
          correct: "falsch",
          explanation: "Frau Idris ist streng mit der Kasse und fair mit den Zeiten. Unbezahlt länger bleiben muss niemand.",
        },
        {
          prompt: "Sie hat gelernt, im Stress höflich zu bleiben.",
          correct: "richtig",
          explanation: "Wenn es voll ist, bleibt sie höflich und holt die Tasse neu, statt die Augen zu verdrehen.",
        },
      ],
    },
    t2: {
      a: {
        title: "Samen leihen, Samen zurückbringen",
        body: `In der alten Schule von Nordhafen gibt es seit einem Jahr eine Saatgutbibliothek. Ausgeliehen werden nicht Bücher, sondern Tütchen mit Samen. Mitglied wird man kostenlos an der Theke, ein Ausweis der Stadtbibliothek genügt. Pro Besuch darf man drei Sorten mitnehmen, zum Beispiel Tomate, Bohne und eine Blume.

Die Regel ist einfach und streng zugleich. Wer erntet, bringt im Herbst einen Teil der neuen Samen zurück, sauber und beschriftet. Hybride Sorten aus dem Baumarkt, die keine stabilen Kinder bilden, nimmt die Bibliothek nicht zurück und gibt sie auch nicht aus. Gewünscht sind samenfeste Sorten, deren Namen auf dem Tütchen stehen.

Einmal im Monat zeigt eine Gärtnerin am Samstag, wie man Samen trocknet. Der Kurs ist frei, die Plätze sind auf fünfzehn Personen begrenzt. Im letzten Sommer fehlten vor allem Buschtomaten, weil alle dieselbe Sorte wollten. Deshalb gibt es jetzt eine Warteliste und den Hinweis, auch Unbekanntes zu versuchen.

Die Initiative will keine Konkurrenz zum Gartenmarkt sein. Sie will Sorten im Viertel halten, die im Handel verschwinden. Wer keinen Garten hat, kann einen Kasten am Fenster bepflanzen, muss aber realistisch sein: Ein Tütchen ist kein fertiger Salat. Gegossen wird zu Hause, nicht in der Bibliothek.

Im Winter ruht die Ausleihe, weil niemand sät. Die Tütchen bleiben in einem trockenen Schrank, beschriftet nach Jahr und Garten. Wer im März wiederkommt, findet eine Liste der Sorten, die wirklich zurückkamen. So sehen alle, welche Tomate sich im Viertel bewährt hat und welche nur einmal gewachsen ist.`,
        items: [
          {
            prompt: "Was leiht man in der Saatgutbibliothek aus?",
            a: "gewöhnliche Bücher über Gärten",
            b: "Tütchen mit Samen",
            c: "fertige Pflanzen im Topf",
            correct: "b",
            explanation: "Ausgeliehen werden Tütchen mit Samen, nicht Bücher und nicht fertige Pflanzen.",
          },
          {
            prompt: "Welche Samen nimmt die Bibliothek nicht zurück?",
            a: "samenfeste Sorten mit Namen",
            b: "beschriftete Samen aus der eigenen Ernte",
            c: "hybride Sorten aus dem Baumarkt",
            correct: "c",
            explanation: "Hybride Sorten werden weder ausgegeben noch zurückgenommen.",
          },
          {
            prompt: "Was gilt für den Trockenkurs?",
            a: "Er kostet eine Gebühr und ist Pflicht.",
            b: "Er ist kostenlos und auf fünfzehn Personen begrenzt.",
            c: "Er findet jeden Abend in der Bibliothek statt.",
            correct: "b",
            explanation: "Der Kurs am Samstag ist frei, hat aber nur fünfzehn Plätze.",
          },
        ],
      },
      b: {
        title: "Ein Euro auf dem Kaffeebecher",
        body: `Seit März läuft in der Altstadt ein Versuch mit Becherpfand. Zwölf Cafés geben Heißgetränke nur noch im Pfandbecher aus, wenn man ihn mitnehmen will. Der Aufpreis ist ein Euro. Zurückgeben kann man den Becher in jedem der zwölf Läden, nicht nur dort, wo man ihn geholt hat. Das Personal spült ihn und setzt ihn wieder ein.

Der Euro kommt auf die Rechnung und wird beim nächsten Kauf oder bei der Rückgabe erstattet. Eine App gibt es bewusst nicht, damit niemand ein Konto braucht. Wer den Becher verliert, verliert den Euro, mehr nicht. Eine Strafe fordert niemand.

Die Stadt hat die ersten tausend Becher bezahlt. Die Cafés zahlen den weiteren Ersatz selbst. Nach sechs Wochen waren viele Becher unterwegs und zu wenige im Schrank. Zwei Läden haben den Versuch fast abgebrochen, weil Gäste den Becher in den Mülleimer neben der Tür geworfen haben, Euro hin oder her. Ein Aufkleber auf dem Eimer hat das nur wenig geändert.

Trotzdem wollen die Beteiligten im Herbst weitermachen und auch Suppenschalen aufnehmen. Bedingung ist ein gemeinsames Lager, in dem saubere Becher zwischen den Läden getauscht werden. Ohne dieses Lager bleibt der Pfand eine gute Idee mit leeren Regalen am Nachmittag. Ob die Gäste mitziehen, ist noch offen.

Die Stadt will dafür eine gemeinsame Spülstation prüfen, damit nicht jedes Café allein zählt. Bis dahin tauschen die Läden die Becher zweimal in der Woche mit dem Lastenrad. Wer den Euro zurückhaben möchte, gibt den Becher leer und ohne Deckel ab. Ein voller Becher wird nicht angenommen.`,
        items: [
          {
            prompt: "Wo kann man den Becher zurückgeben?",
            a: "in jedem der zwölf beteiligten Cafés",
            b: "nur in dem Café, das ihn ausgegeben hat",
            c: "nur im städtischen Fundbüro",
            correct: "a",
            explanation: "Die Rückgabe ist in jedem der zwölf Läden möglich.",
          },
          {
            prompt: "Was passiert, wenn der Becher verloren geht?",
            a: "Man zahlt eine zusätzliche Strafe an die Stadt.",
            b: "Das Café schließt das Konto in der App.",
            c: "Man verliert nur den einen Euro Pfand.",
            correct: "c",
            explanation: "Verloren ist der Euro, mehr nicht. Eine App und eine Strafe gibt es nicht.",
          },
          {
            prompt: "Welches Problem zeigte sich nach sechs Wochen?",
            a: "Es gab zu wenige Becher, weil viele im Müll landeten.",
            b: "Die Gäste haben zu viele Becher auf einmal gekauft.",
            c: "Die Stadt hat die Becher wieder eingesammelt.",
            correct: "a",
            explanation: "Zu viele Becher waren unterwegs oder im Müll, in den Schränken fehlten sie.",
          },
        ],
      },
    },
    t3: {
      ads: [
        {
          id: "a",
          title: "Wochenende ohne Auto in den Bergen",
          body: "Zwei Nächte in der Pension Grat, Anreise nur mit dem Zug, einen Wagen brauchen Sie nicht. Der Ort ab dem Bahnhof dauert zwölf Minuten zu Fuß. Frühstück ist dabei, Abendessen nach Wunsch. Wanderkarten liegen an der Rezeption. Kein Wellness, kein Kinderprogramm, kein See. Preis pro Person 146 Euro im Doppelzimmer. Buchung direkt bei der Pension, nicht über einen Busveranstalter.",
        },
        {
          id: "b",
          title: "Drei Tage Museum in der Hauptstadt",
          body: "Ein Ticket für Bus, Hotel und drei Museen, von Freitag bis Sonntag. Sie wohnen zentral, das Museumsticket gilt an allen drei Tagen. Geführt wird nicht, Sie gehen allein. Kein Berg, kein See, kein Sprachkurs. Pro Person 210 Euro im Doppelzimmer, Einzelzimmer gegen Aufpreis. Abfahrt des Busses um 6 Uhr 30 am Hauptbahnhof. Anmeldung bis zehn Tage vorher.",
        },
        {
          id: "c",
          title: "Ferienwohnung am See",
          body: "Eine Wohnung für eine Familie, direkt am See, mit eigener Küche und zwei Schlafzimmern. Sie kochen selbst, ein Restaurant ist nicht im Preis. Bettwäsche ist da, Handtücher auch. Eine Woche im Juli kostet 780 Euro, Endreinigung 50 Euro. Kein Zelt, kein Sprachkurs, kein Wellness nur für Paare. Anreise sonntags. Fragen an fewo-see, maximal fünf Personen.",
        },
        {
          id: "d",
          title: "Sprache am Meer",
          body: "Zwei Wochen Sprachkurs für Erwachsene in einer Küstenstadt, Unterricht vormittags, nachmittags frei. Unterkunft im Einzelzimmer einer Gastfamilie, Halbpension. Der Kurs ist Stufe B1 und kostet inklusive Zimmer 890 Euro. Keine Familienwohnung, kein Camping, keine Berge. Mindestalter 18. Anmeldung über die Sprachschule bis Ende März, Gruppen mit höchstens zehn Personen.",
        },
        {
          id: "e",
          title: "Radeln, das Gepäck fährt voraus",
          body: "Sechs Tage Radtour am Fluss, täglich 40 bis 60 Kilometer. Ihr Gepäck wird von Hotel zu Hotel gefahren, Sie fahren nur mit einer kleinen Tasche. Übernachtung mit Frühstück, E-Bike gegen Aufpreis. Keine Berge, kein Sprachunterricht, kein Zelt. Pro Person 620 Euro im Doppelzimmer. Sie brauchen ein eigenes tourentaugliches Rad oder leihen eines. Start ist montags.",
        },
        {
          id: "f",
          title: "Ruhe zu zweit",
          body: "Wellnesswochenende für genau zwei Erwachsene, ohne Kinder und ohne Familienzimmer. Zwei Nächte, Frühstück und ein Abendmenü, Zugang zur Sauna am Freitag und Samstag. Der Ort ist ein altes Bad, kein See zum Schwimmen und kein Zeltplatz. Preis 430 Euro für beide zusammen. Haustiere sind nicht erlaubt. Buchung unter der Woche günstiger, am Wochenende wie genannt.",
        },
        {
          id: "g",
          title: "Zelt ohne Steckdose",
          body: "Ein einfacher Zeltplatz am Waldrand, ohne Strom und ohne Wohnmobilanschluss. Sie bringen Zelt und Schlafsack mit. Wasser gibt es am Brunnen, eine Küche nicht. Die Nacht kostet 12 Euro pro Person, Kinder unter sechs frei. Kein Hotel, kein Fahrradtransport, kein Kurs. Hunde an der Leine. Anmeldung nicht nötig, Zahlung vor Ort, Platz ist nicht reservierbar.",
        },
        {
          id: "h",
          title: "Ein Tag auf dem Fluss",
          body: "Tagesfahrt mit einem kleinen Schiff, von neun bis siebzehn Uhr, inklusive Suppe mittags. Sie steigen an drei Orten aus und laufen jeweils eine Stunde. Übernachtung gibt es nicht, ein Gepäckservice auch nicht. Erwachsene 42 Euro, Kinder 18. Kein Sprachkurs und kein Wellness. Bei Hochwasser fällt die Fahrt aus und das Geld kommt zurück. Karten an der Anlegestelle.",
        },
        {
          id: "i",
          title: "Eine Woche auf dem Hof",
          body: "Mitarbeit auf einem kleinen Hof, sieben Tage, gegen Kost und Logis, ohne Lohn. Sie helfen morgens im Stall und nachmittags im Garten. Geschlafen wird im einfachen Zimmer, nicht im Zelt und nicht in einer Ferienwohnung mit Küche. Kein Urlaub am See und kein Kurs am Meer. Ab 20 Jahren, feste Schuhe nötig. Bewerbung mit einem kurzen Text, zwei Plätze pro Monat.",
        },
        {
          id: "j",
          title: "Kurzfristig allein mit dem Bus",
          body: "Last-Minute für eine Person: drei Tage in einer Nachbarstadt, Abfahrt übermorgen mit dem Fernbus, Rückfahrt Sonntagabend. Hotel im Einzelzimmer mit Frühstück, kein zweites Bett. Programm ist keines, Museen buchen Sie selbst. Preis 165 Euro, solange der Sitz frei ist. Keine Familie, kein Rad, kein Zelt. Buchung nur online bis heute 22 Uhr, Zahlung sofort.",
        },
      ],
      example: {
        prompt: "Sie möchten ein Wochenende in den Bergen verbringen und kein Auto benutzen.",
        correct: "a",
        explanation: "Anzeige a ist eine Pension in den Bergen, die Anreise ist nur mit dem Zug.",
      },
      items: [
        {
          prompt: "Sie suchen für Ihre Familie eine Wohnung am See mit eigener Küche.",
          correct: "c",
          explanation: "Anzeige c ist eine Familienwohnung am See mit Küche und zwei Schlafzimmern.",
        },
        {
          prompt: "Sie wollen radeln, ohne den Koffer selbst zu transportieren.",
          correct: "e",
          explanation: "Bei der Radtour wird das Gepäck von Hotel zu Hotel gefahren.",
        },
        {
          prompt: "Sie möchten zu zweit ein Wellnesswochenende ohne Kinder buchen.",
          correct: "f",
          explanation: "Anzeige f ist ein Wellnesswochenende für genau zwei Erwachsene, ohne Kinder.",
        },
        {
          prompt: "Sie wollen im Urlaub einen Sprachkurs besuchen und dabei wohnen.",
          correct: "d",
          explanation: "Anzeige d verbindet einen Sprachkurs für Erwachsene mit einem Zimmer in einer Gastfamilie.",
        },
        {
          prompt: "Sie suchen einen Tauchkurs auf einer tropischen Insel.",
          correct: "0",
          explanation: "Keine Anzeige bietet Tauchen, eine Insel oder die Tropen an.",
        },
        {
          prompt: "Sie möchten einfach zelten, ohne Stromanschluss.",
          correct: "g",
          explanation: "Anzeige g ist ein Zeltplatz ohne Strom, Zelt und Schlafsack bringt man mit.",
        },
        {
          prompt: "Sie reisen allein und möchten kurzfristig mit dem Bus fahren.",
          correct: "j",
          explanation: "Anzeige j ist ein Last-Minute-Angebot für eine Person mit dem Fernbus.",
        },
      ],
    },
    t4: {
      question: "Sollten Schülerinnen und Schüler in der Schule eine einheitliche Kleidung tragen?",
      proposal:
        "Eine Schule in Nordhafen schlägt vor, dass alle Schülerinnen und Schüler eine einfache einheitliche Kleidung tragen: dunkle Hose und ein Hemd in zwei Farben. Die Schule würde Familien mit wenig Geld unterstützen. Schmuck und teure Jacken blieben an der Garderobe. Ziel ist weniger Druck durch Marken.",
      example: {
        name: "Nora Feld",
        body: "Ich bin dafür. In meiner Klasse zählt morgens zuerst die Jacke und dann der Mensch. Eine einfache Kleidung würde dieses Gespräch kürzer machen. Wer wenig Geld hat, muss nicht erklären, warum die Schuhe alt sind. Der Vorschlag mit Unterstützung für Familien ist dabei wichtig, sonst wird die Uniform nur eine neue Rechnung.",
        correct: "ja",
        explanation: "Nora unterstützt die einheitliche Kleidung, wenn Familien finanziell Hilfe bekommen.",
      },
      comments: [
        {
          name: "Mara Idris",
          body: "Ich stimme zu. Meine Tochter fragt vor jedem Montag, ob ihre Jacke noch geht. Das kostet Zeit und macht sie unsicher. Eine dunkle Hose und ein Hemd wären langweilig, aber ruhig. Wichtig ist, dass die Schule die Sachen wirklich bezahlt, wenn das Geld fehlt, und nicht nur davon redet. Dann ist es keine Strafe, sondern eine Entlastung. Ich wäre dafür, den Versuch ein Jahr lang zu machen.",
          correct: "ja",
          explanation: "Mara ist für einen Versuch, weil der Markendruck ihre Tochter unsicher macht.",
        },
        {
          name: "Gunnar Vos",
          body: "Na klar, dann sieht niemand mehr, wer morgens aus dem Bett gefallen ist. Alle gleich grau, und die Noten werden wie von selbst besser. Ich bin gerührt. Als Nächstes färben wir auch die Stifte und nennen das Gerechtigkeit. Kleidung ist nicht das Problem der Schule, der Stundenplan schon eher. Eine Uniform würde ich weder tragen noch für mein Kind kaufen. Der Vorschlag bekommt von mir ein klares nein.",
          correct: "nein",
          explanation: "Gunnar lehnt die Uniform ironisch ab und sieht den Stundenplan als das eigentliche Thema.",
        },
        {
          name: "Selin Arslan",
          body: "Ich mag keine Uniformen und habe in der eigenen Schulzeit alles getan, um nicht gleich auszusehen. Trotzdem stimme ich diesem Vorschlag zögernd zu. Die Markendiskussion in der Klasse meiner Nichte ist so anstrengend, dass ein einfaches Hemd Ruhe bringen würde. Wenn die Farben wirklich nur zwei sind und niemand für teure Extras zahlen muss, kann ich ja sagen. Mehr als ein Versuch sollte es am Anfang nicht sein.",
          correct: "ja",
          explanation: "Selin ist eigentlich dagegen, stimmt aber zögernd zu, weil der Markendruck zu groß ist.",
        },
        {
          name: "Horst Bader",
          body: "Ich bin dagegen. Eine einheitliche Kleidung löst keinen Streit, sie verlegt ihn auf Schuhe, Taschen und Handys. Außerdem müssen Familien wieder etwas kaufen, das die Kinder außerhalb der Schule nicht tragen. Das ist Verschwendung. Lieber spricht die Schule über Respekt und stoppt Spott, statt Stoff vorzuschreiben. Wer arm ist, braucht Geld für Essen und Ausflüge, nicht ein Hemd in der Schulpflichtfarbe.",
          correct: "nein",
          explanation: "Horst findet, der Streit wandert nur auf andere Dinge und die Kleidung ist eine Extraausgabe.",
        },
        {
          name: "Pia Lorenz",
          body: "Als Lehrerin sehe ich den Druck, aber ich würde nicht zustimmen. Eine Vorschrift an der Tür kostet uns Zeit, die wir für den Unterricht brauchen. Wir müssten messen, ermahnen und Ausnahmen verwalten. Jugendliche lernen auch, sich in normaler Kleidung zu begegnen. Dafür braucht es Regeln gegen Spott, nicht gegen Farbe. Ich bleibe bei einem nein und würde das Geld lieber in Klassenfahrten stecken.",
          correct: "nein",
          explanation: "Pia lehnt die Uniform ab, weil Kontrolle Zeit kostet und Spott anders zu lösen ist.",
        },
        {
          name: "Jonas Heller",
          body: "Ich war auf einer Schule mit Jacke und Krawatte und fand es praktisch. Morgens gab es keine Debatte, und niemand sah, welche Marke darunter lag. Der Vorschlag hier ist sogar lockerer, nur Hose und Hemd. Wenn Familien mit wenig Geld Hilfe bekommen, ist der Einwand der Kosten schwach. Ich unterstütze das. Ein Jahr Versuch, danach ehrlich auswerten, so würde ich es machen.",
          correct: "ja",
          explanation: "Jonas ist aus eigener Erfahrung für die einheitliche Kleidung und für einen befristeten Versuch.",
        },
        {
          name: "Ruth Steiner",
          body: "Nein. Mein Sohn zieht sich morgens selbst an, das ist für ihn ein Stück Selbstständigkeit. Wenn die Schule das übernimmt, übt er genau das nicht. Außerdem wird im Sport und im Werkraum sowieso umgezogen, die einheitliche Hose wäre dort hinderlich. Ich verstehe den Wunsch nach weniger Druck, teile aber die Methode nicht. Ein Gespräch in der Klasse bringt mehr als ein Kleiderschrank mit nur zwei Farben.",
          correct: "nein",
          explanation: "Ruth ist dagegen, weil ihr Sohn das Anziehen als Selbstständigkeit übt und die Kleidung im Fachunterricht stört.",
        },
      ],
    },
    t5: {
      title: "Bedingungen für den E-Scooter-Verleih Rollgut",
      body: `Rollgut verleiht E-Scooter in Nordhafen. Die Fahrt beginnt in der App. Wer unter 18 ist, darf nicht mieten, auch nicht mit Erlaubnis der Eltern. Ein Führerschein ist nicht nötig, ein Ausweis bei der Anmeldung schon.

Ein Helm wird empfohlen, vorgeschrieben ist er nicht. Fahren zu zweit auf einem Roller ist verboten, auch für kurze Strecken. Der Bürgersteig ist keine Fahrbahn. Erlaubt sind Radwege und die Straße, wo das Schild es zulässt. In der Fußgängerzone gilt zwischen 10 und 18 Uhr ein Fahrverbot.

Abgestellt wird nur in den markierten Flächen. Ein Roller auf dem Zebrastreifen oder vor einer Tür kostet 20 Euro extra, die App bucht den Betrag ab. Die Fahrt selbst kostet 1 Euro Start und danach 20 Cent je Minute. Eine Pause über fünf Minuten beendet die Miete nicht automatisch, sie läuft weiter, bis Sie in der App stoppen.

Der Bereich endet an der Brücke über den Fluss. Wer darüber hinaus fährt, wird von der App gewarnt und zahlt danach 15 Euro Rückholung, wenn der Roller außerhalb stehen bleibt. Nachts, von 22 bis 6 Uhr, drosselt das Gerät die Geschwindigkeit. Das Licht muss an sein, es schaltet sich mit der Miete ein.

Schäden melden Sie vor der Fahrt in der App, mit einem Foto. Wer einen bekannten Schaden verschweigt, kann für die Reparatur herangezogen werden. Bei einem Unfall rufen Sie die Nummer in der App und die gewöhnliche Notrufnummer, wenn Personen verletzt sind. Die Miete endet erst, wenn der Roller steht, das Foto der Abstellfläche akzeptiert wurde und die App „Stopp“ zeigt.`,
      items: [
        {
          prompt: "Wer darf einen Roller mieten?",
          a: "auch Jugendliche ab 16 mit Erlaubnis der Eltern",
          b: "nur Personen mit Führerschein",
          c: "nur Personen ab 18",
          correct: "c",
          explanation: "Unter 18 ist die Miete ausgeschlossen, auch mit elterlicher Erlaubnis. Ein Führerschein ist nicht nötig.",
        },
        {
          prompt: "Was gilt für den Helm und für zu zweit fahren?",
          a: "Der Helm ist Pflicht, zu zweit fahren ist erlaubt.",
          b: "Der Helm wird nur empfohlen, zu zweit fahren ist verboten.",
          c: "Beides ist erlaubt, wenn die Strecke kurz ist.",
          correct: "b",
          explanation: "Der Helm ist empfohlen, nicht vorgeschrieben. Zu zweit auf einem Roller ist verboten.",
        },
        {
          prompt: "Was kostet eine normale Fahrt?",
          a: "1 Euro je angefangene Stunde",
          b: "20 Euro Start und danach nichts",
          c: "1 Euro zum Start und 20 Cent je Minute",
          correct: "c",
          explanation: "Es gilt 1 Euro Start plus 20 Cent pro Minute. 20 Euro sind das Extra bei falschem Abstellen.",
        },
        {
          prompt: "Was passiert nachts?",
          a: "Das Gerät wird langsamer und das Licht geht mit der Miete an.",
          b: "Zwischen 22 und 6 Uhr ist der Verleih geschlossen.",
          c: "Nachts darf man auch auf dem Bürgersteig fahren.",
          correct: "a",
          explanation: "Von 22 bis 6 Uhr wird die Geschwindigkeit gedrosselt. Das Licht schaltet sich mit der Miete ein.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "E-Mail zur bestandenen Prüfung",
      situation: "Ihre Freundin Sami hat eine wichtige Prüfung bestanden. Schreiben Sie ihr eine E-Mail.",
      bullets: [
        "Gratulieren Sie Sami zur Prüfung.",
        "Erzählen Sie kurz von einer eigenen Prüfung.",
        "Schlagen Sie eine kleine Feier vor.",
      ],
      signals: [
        ["glückwunsch", "gratul", "bestanden", "prüfung", "pruefung", "super", "toll"],
        ["ich selbst", "bei mir", "meine prüfung", "mein examen", "damals", "auch ich"],
        ["feier", "party", "zusammen", "einlad", "kuchen", "treffen", "stoßen", "stossen"],
      ],
      structureHint: "Beginnen Sie mit einer Anrede und beenden Sie die E-Mail mit einem passenden Gruß.",
    },
    t2: {
      title: "Haustiere in Mietwohnungen",
      situation: "Sie lesen den folgenden Eintrag im Gästebuch der Stadtzeitung. Schreiben Sie Ihre Meinung dazu.",
      post: {
        author: "Beate Fuhrmann",
        date: "18. Mai",
        time: "07:40",
        text: "Hunde gehören nicht in kleine Mietwohnungen. Ein Tier braucht Auslauf, und die Nachbarn brauchen Ruhe im Treppenhaus. In dreißig Quadratmetern wird der Hund unglücklich und der Teppich nass. Wer ein Tier möchte, soll ein Haus mit Garten suchen und nicht die Etage über mir. Kleine Wohnungen sind für Menschen da, nicht für Gebell am Abend.",
      },
      signals: [
        ["meiner meinung", "ich finde", "ich denke", "stimme", "nicht einverstanden", "anderer meinung"],
        ["weil", "denn", "grund", "nachbar", "wohnung", "auslauf", "lärm", "laerm"],
        ["zum beispiel", "beispiel", "bei uns", "bei mir", "einmal", "mein hund", "keine tiere"],
        ["beate", "fuhrmann", "eintrag", "sie schreiben", "ihrem beitrag"],
      ],
    },
    t3: {
      title: "Nachricht an die Chefin",
      situation: "Sie haben einen Arzttermin und können an einem Vormittag nicht arbeiten. Schreiben Sie eine Nachricht an Ihre Chefin Frau Albrecht.",
      bullets: [
        "Schreiben Sie, dass Sie einen Arzttermin haben.",
        "Nennen Sie den Vormittag, an dem Sie fehlen.",
        "Bitten Sie darum, an diesem Vormittag frei zu bekommen.",
      ],
      signals: [
        ["arzt", "termin", "praxis", "untersuchung"],
        ["vormittag", "montag", "dienstag", "mittwoch", "donnerstag", "freitag", "uhr"],
        ["frei", "fehlen", "nicht kommen", "bitte", "vertretung"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Flohmarkt im Hof",
      boxTitle: "Flohmarkt planen",
      situation: "Die Nachbarschaft möchte einen Flohmarkt im Hof organisieren. Planen Sie ihn gemeinsam mit Ihrer Partnerin.",
      prompts: [
        "Termin (Wann soll der Flohmarkt stattfinden?)",
        "Sachen (Was können wir verkaufen?)",
        "Helfer (Wer baut die Tische auf?)",
        "Werbung (Wie informieren wir die Nachbarn?)",
      ],
      partnerName: "Mina",
      opener: "Hallo! Gut, dass wir den Flohmarkt im Hof zusammen planen. Ich würde ihn am Samstag machen. Was meinst du?",
    },
    t2: {
      topicA: {
        id: "landleben",
        title: "Ist Leben auf dem Land besser für Familien?",
        talk: [
          "Ich spreche über die Frage, ob das Leben auf dem Land für Familien besser ist. Zuerst sage ich, was ich vergleiche. Dann kommt ein Beispiel aus meiner Verwandtschaft, danach die Lage bei uns, und am Ende Vorteile, Nachteile und meine Meinung.",
          "Meine Cousine ist mit zwei Kindern aus der Stadt in ein Dorf gezogen. Die Wohnung war größer und der Garten auch. Die Kinder spielen draußen, ohne an einer Ampel zu warten. Schwierig ist der Weg zur Arbeit. Mein Cousin fährt jeden Tag vierzig Minuten, und der letzte Bus kommt schon am frühen Abend. Ein Arzttermin bedeutet oft eine weite Fahrt.",
          "In meiner Stadt ziehen manche Familien weg, weil die Miete hoch ist und die Wohnungen klein sind. Andere bleiben, weil Kita, Musikschule und die Arbeit nah sind. Auf dem Land gibt es oft eine Schule, aber nicht immer eine weiterführende in der Nähe. Der Supermarkt schließt früher. Beides hat also einen Preis, nicht nur das Dorf und nicht nur die Stadt.",
          "Für das Land sprechen Platz, Ruhe und manchmal eine engere Nachbarschaft. Dagegen sprechen Wege, wenige Busse und weniger Auswahl am Abend. Ich finde das Land nicht automatisch besser für Familien. Es ist besser, wenn es Arbeit, eine Schule und einen Arzt in erreichbarer Nähe gibt. Ohne das wird die Ruhe schnell zur Abhängigkeit vom Auto. Vielen Dank fürs Zuhören.",
        ],
      },
      topicB: {
        id: "schuluniform",
        title: "Sollten Schüler eine Schuluniform tragen?",
        talk: [
          "Mein Thema ist die Frage, ob Schülerinnen und Schüler eine Schuluniform tragen sollten. Ich erkläre die Frage, erzähle von meiner Schule, beschreibe die Diskussion bei uns und sage dann, was dafür und was dagegen spricht.",
          "An meiner Schule gab es keine Uniform. Morgens haben wir trotzdem über Jacken und Schuhe gesprochen, manchmal nett, manchmal nicht. Eine Freundin hat denselben Pullover eine ganze Woche getragen, weil sie keinen zweiten wollte, und hat Sprüche gehört. Ich selbst hatte genug Kleidung und habe den Druck erst später verstanden. Das Thema war also da, auch ohne Vorschrift.",
          "Bei uns in der Stadt diskutieren gerade zwei Schulen über eine einfache Kleidung, nicht über eine teure Jacke mit Wappen. Eltern mit wenig Geld haben Angst vor neuen Kosten. Andere hoffen, dass Marken weniger wichtig werden. Die Schulen sagen, sie würden Familien unterstützen. Ob das reicht, weiß noch niemand, weil der Versuch nicht gestartet ist.",
          "Für eine Uniform spricht, dass der Morgen kürzer wird und Spott über Marken sinken kann. Dagegen spricht, dass junge Leute sich auch über Kleidung ausdrücken und dass Kontrolle an der Tür Zeit kostet. Ich finde eine Pflicht nur dann sinnvoll, wenn sie billig ist, mit den Familien geplant wird und nach einem Jahr geprüft wird. Sonst bleibt sie ein Symbol ohne Wirkung. Danke für Ihre Aufmerksamkeit.",
        ],
      },
    },
    t3: {
      followups: {
        landleben: "Sie sagen, das Land ist nur besser, wenn Arbeit und Arzt nah sind. Was machen Familien, die das Auto nicht jeden Tag nutzen wollen?",
        schuluniform: "Sie wollen die Uniform nach einem Jahr prüfen. Woran würde man merken, dass sie wirklich geholfen hat?",
      },
    },
  },
};
