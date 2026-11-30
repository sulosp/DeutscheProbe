import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[10],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören eine Ansage am Telefon eines Kinos.",
        speaker: { id: "bsp", name: "Frau Oswald", gender: "f", role: "announcer" },
        scene: "phone",
        lines: [
          "Guten Tag, hier ist das Kino Lichtblick. Im Moment sind alle Plätze besetzt, diese Ansage gilt für heute Abend.",
          "Der Film Nachtzug ist für die Vorstellung um zwanzig Uhr ausverkauft.",
          "Morgen gibt es noch Sitze um achtzehn Uhr dreißig und um einundzwanzig Uhr.",
          "Die frühe Vorstellung um sechzehn Uhr fällt morgen aus, nicht wegen der Karten, sondern wegen einer Technikprobe.",
          "Karten bekommen Sie nur online. An der Abendkasse verkaufen wir nach siebzehn Uhr nichts mehr.",
          "Die Fassung mit Brille läuft in Saal zwei, die normale Fassung in Saal fünf.",
          "Ermäßigt ist der Eintritt dienstags für Schülerinnen und Schüler, nicht am Freitag.",
          "Bitte bringen Sie die Buchungsnummer mit. Wir freuen uns auf Ihren Besuch.",
        ],
        rf: {
          prompt: "Der Text ist eine telefonische Auskunft des Kinos.",
          correct: "richtig",
          explanation: "Das Lichtblick informiert auf der Telefonansage über Vorstellungen und Karten.",
        },
        mc: {
          prompt: "Welche Vorstellung ist heute ausverkauft?",
          a: "Nachtzug um zwanzig Uhr",
          b: "die Vorstellung um sechzehn Uhr",
          c: "Saal fünf am Dienstag",
          correct: "a",
          explanation: "Ausverkauft ist heute der Nachtzug um zwanzig Uhr. Sechzehn Uhr fällt erst morgen wegen einer Probe aus.",
        },
      },
      texts: [
        {
          situation: "Sie hören eine Meldung im Radio.",
          speaker: { id: "a", name: "Herr Betz", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Achtung an die Fahrgäste: Morgen streiken die Beschäftigten der Regionalbahnen von vier bis neun Uhr. Es ist nicht nur eine Stunde, sondern der ganze frühe Morgen.",
            "In dieser Zeit fahren keine Regionalzüge. Die S-Bahn fährt nach Plan.",
            "Fernzüge fahren, rechnen Sie aber mit Verspätung an den großen Bahnhöfen.",
            "Der Streik endet am Mittwochmittag, nicht erst am Donnerstag.",
            "Ersatzbusse stehen am Südeingang, nicht am Haupteingang.",
            "Fahrkarten für die Regionalzüge gelten morgen auch im Bus.",
            "Aktuelle Gleise nennen wir stündlich. Bitte prüfen Sie Ihre Verbindung noch einmal heute Abend.",
          ],
          rf: {
            prompt: "Morgen früh fahren keine Regionalzüge.",
            correct: "richtig",
            explanation: "Von vier bis neun Uhr fallen die Regionalzüge aus. Die S-Bahn fährt.",
          },
          mc: {
            prompt: "Bis wann dauert der Streik?",
            a: "nur eine Stunde",
            b: "bis Donnerstag",
            c: "bis Mittwochmittag",
            correct: "c",
            explanation: "Der Streik endet am Mittwochmittag, nicht erst am Donnerstag.",
          },
        },
        {
          situation: "Sie hören eine Nachricht auf der Mailbox.",
          speaker: { id: "b", name: "Tante Ruth", gender: "f", role: "character" },
          scene: "phone",
          lines: [
            "Hallo, mein Liebes, hier ist Tante Ruth. Ich rufe von unterwegs an und erreiche dich nicht.",
            "Am Sonntag kann ich nicht zum Kaffee kommen, ich habe einen Termin bei der Ärztin.",
            "Der Kuchen steht schon im Kühlschrank, bitte stell ihn nicht auf die Heizung.",
            "Den Schlüssel hat Herr Klein von nebenan, nicht die Matte vor der Tür.",
            "Das Geschenk ist ein Buch über Gärten, kein Schal. Es liegt auf dem Küchentisch.",
            "Wenn du vorbeikommst, gieß bitte die Pflanzen im Flur.",
            "Die Karten fürs Theater im nächsten Monat lasse ich dir dann später da. Küss dich.",
          ],
          rf: {
            prompt: "Der Text ist eine Mailbox-Nachricht.",
            correct: "richtig",
            explanation: "Tante Ruth spricht auf die Mailbox, weil sie niemanden erreicht.",
          },
          mc: {
            prompt: "Was ist das Geschenk?",
            a: "ein Buch über Gärten",
            b: "ein Schal",
            c: "die Pflanzen im Flur",
            correct: "a",
            explanation: "Das Geschenk ist ein Buch. Der Schal wird verneint, die Pflanzen soll man nur gießen.",
          },
        },
        {
          situation: "Sie hören Tipps im Radio.",
          speaker: { id: "c", name: "Herr Quast", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Tipps für das Kinderfest am Samstag im Schlosspark.",
            "Das Puppentheater beginnt um elf Uhr, nicht um vierzehn Uhr, wie auf dem alten Plakat steht.",
            "Schminken ist kostenlos, die Ponyreiterei kostet vier Euro.",
            "Bringen Sie eine Kappe und Sonnencreme mit, Schatten gibt es nur an der Bühne.",
            "Wenn es regnet, zieht das Theater in die Turnhalle, das Fest fällt nicht aus.",
            "Die Essensstände haben bis siebzehn Uhr geöffnet.",
            "Hunde bleiben an der Leine. Wir freuen uns auf viele kleine Gäste und ihre Familien.",
          ],
          rf: {
            prompt: "Der Text ist ein Wetterbericht.",
            correct: "falsch",
            explanation: "Es sind Tipps für ein Kinderfest. Regen wird nur als Plan B erwähnt.",
          },
          mc: {
            prompt: "Wann beginnt das Puppentheater?",
            a: "um vierzehn Uhr",
            b: "um elf Uhr",
            c: "um siebzehn Uhr",
            correct: "b",
            explanation: "Das Theater beginnt um elf. Vierzehn Uhr steht nur auf dem alten, falschen Plakat. Siebzehn Uhr schließen die Stände.",
          },
        },
        {
          situation: "Sie hören eine Durchsage im Kaufhaus.",
          speaker: { id: "d", name: "Frau Engel", gender: "f", role: "announcer" },
          scene: "shop",
          lines: [
            "Liebe Kundinnen und Kunden, das Kaufhaus schließt in fünfzehn Minuten die oberen Etagen.",
            "Lebensmittel im Untergeschoss haben noch bis zwanzig Uhr geöffnet.",
            "Die anderen Stockwerke schließen um neunzehn Uhr.",
            "Kasse vier ist bereits zu, bitte nutzen Sie Kasse eins oder Kasse zwei.",
            "Ein Kind mit roter Jacke wartet bei der Information, nicht an der Kasse.",
            "Der Aufzug fährt nur noch bis in den zweiten Stock.",
            "Die Rolltreppe bringt Sie in den dritten Stock.",
            "Wir danken für Ihren Einkauf und wünschen einen ruhigen Abend.",
          ],
          rf: {
            prompt: "Alle Abteilungen haben bis zwanzig Uhr geöffnet.",
            correct: "falsch",
            explanation: "Nur die Lebensmittel im Untergeschoss sind bis zwanzig Uhr offen. Die anderen Stockwerke schließen um neunzehn Uhr.",
          },
          mc: {
            prompt: "Wo wartet das Kind?",
            a: "an Kasse vier",
            b: "im Untergeschoss",
            c: "bei der Information",
            correct: "c",
            explanation: "Das Kind mit der roten Jacke wartet bei der Information.",
          },
        },
        {
          situation: "Sie hören eine Nachricht im Radio.",
          speaker: { id: "e", name: "Herr Dahl", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Kurze Verkehrsnachricht aus dem Rathaus: Der neue Radweg an der Hafenstraße wird am Montag freigegeben.",
            "Der Radweg am Parkweg bleibt eine Baustelle und öffnet erst im Frühjahr.",
            "Autos dürfen auf dem neuen Streifen nicht halten, auch nicht für eine Minute.",
            "Der Weg ist zwei Meter breit.",
            "Radfahrer müssen an der Schule trotzdem anhalten, der Zebrastreifen gilt weiter.",
            "Wer zu Fuß unterwegs ist, nutzt den alten Bürgersteig.",
            "Beschwerden nimmt das Amt schriftlich entgegen, nicht über diese Sendung.",
          ],
          rf: {
            prompt: "Der Radweg an der Hafenstraße wird eröffnet.",
            correct: "richtig",
            explanation: "Die Hafenstraße wird am Montag freigegeben. Der Parkweg öffnet erst im Frühjahr.",
          },
          mc: {
            prompt: "Welcher Radweg öffnet am Montag?",
            a: "an der Hafenstraße",
            b: "am Parkweg",
            c: "an der Schule als neue Strecke",
            correct: "a",
            explanation: "Montag öffnet die Hafenstraße. Am Parkweg dauert die Baustelle bis zum Frühjahr.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie hören einen Schülerinnenvortrag. Pia spricht darüber, wie sie Plastik vermeidet.",
      speaker: { id: "pia", name: "Pia", gender: "f", role: "character" },
      lines: [
        "Guten Tag, ich heiße Pia und halte heute meinen Vortrag zum Thema Plastik vermeiden.",
        "Angefangen hat das nicht im Urlaub am Meer und auch nicht wegen eines Films, sondern wegen eines Schulprojekts im letzten Herbst.",
        "Wir sollten eine Woche lang sammeln, was wir wegwerfen. Bei mir war die Hälfte Plastik.",
        "Seitdem lasse ich Plastiktüten im Laden. Für Obst habe ich ein Netz, für Brot einen Beutel aus Stoff.",
        "Pfandflaschen nehme ich weiter, die gehen zurück und sind kein Müll.",
        "Glasflaschen benutze ich für Wasser zu Hause, die sind schwer, aber ich mag sie.",
        "Eingekauft habe ich früher oft über einen Lieferdienst, das war bequem und voller Folie.",
        "Die Kantine in der Schule hat auch viel verpackt. Beides meide ich, wenn ich kann.",
        "Jetzt gehe ich auf den Wochenmarkt. Dort kann ich sagen: ohne Tüte, bitte.",
        "Am schwersten ist die Zahnpasta. Die Tube ist fast immer aus Plastik, und feste Stücke schmecken mir nicht.",
        "Brot bekomme ich ohne Verpackung, Äpfel auch, wenn ich den Korb mitnehme.",
        "Ich will nicht alles verbieten. Ein Verbot für die ganze Stadt wäre zu hart und hilft niemandem, der keine Wahl hat.",
        "Plastik verbrennen ist auch keine Idee, das will ich nicht empfehlen, der Rauch ist schlimm.",
        "Besser finde ich, eine Woche zu probieren. Sieben Tage ohne neue Tüten, dann sieht man, wo es klemmt.",
        "Meine Mutter macht mit, mein kleiner Bruder vergisst die Dose für das Pausenbrot noch oft.",
        "In der Klasse haben drei Leute nach dem Projekt weitergemacht, der Rest fand es anstrengend.",
        "Ich spare kein großes Geld, aber der Mülleimer ist leichter.",
        "Wenn ich unterwegs bin, nehme ich eine Flasche von zu Hause mit und lehne den Becher an der Theke ab.",
        "Einmal habe ich den Beutel vergessen und das Brot in der Jacke nach Hause getragen. Das geht auch.",
        "Für Kosmetik lese ich die Packung. Was ich nicht verstehe, kaufe ich nicht im Angebot nur wegen des Preises.",
        "Mein Ziel fürs nächste Jahr ist die Zahnpasta. Bis dahin bleibt sie die Ausnahme.",
        "Zum Schluss noch ein Tipp für die Klasse: Schaut eine Woche in den eigenen Mülleimer, nicht in den der Nachbarn. Wer den Beutel vergisst, trägt das Brot eben in der Hand. Das ist kein Weltuntergang, nur eine Übung. Danke fürs Zuhören. Fragen gern zu Markt, Tüten oder zu dem Schulprojekt.",
      ],
      items: [
        {
          prompt: "Wodurch hat Pia mit dem Thema angefangen?",
          a: "durch ein Schulprojekt",
          b: "durch einen Urlaub am Meer",
          c: "durch einen Film",
          correct: "a",
          explanation: "Der Anlass war ein Schulprojekt. Urlaub und Film nennt sie als Dinge, die es nicht waren.",
        },
        {
          prompt: "Was lässt sie im Laden bewusst weg?",
          a: "Pfandflaschen",
          b: "Plastiktüten",
          c: "Glasflaschen",
          correct: "b",
          explanation: "Sie nimmt keine Plastiktüten mehr. Pfand- und Glasflaschen benutzt sie weiter.",
        },
        {
          prompt: "Wo kauft sie jetzt möglichst ein?",
          a: "beim Lieferdienst",
          b: "in der Kantine",
          c: "auf dem Wochenmarkt",
          correct: "c",
          explanation: "Sie geht auf den Wochenmarkt. Lieferdienst und Kantine meidet sie wegen der Verpackung.",
        },
        {
          prompt: "Was ist für sie am schwierigsten?",
          a: "die Zahnpasta",
          b: "das Brot",
          c: "die Äpfel",
          correct: "a",
          explanation: "Zahnpasta steckt fast immer in Plastik. Brot und Äpfel bekommt sie ohne Verpackung.",
        },
        {
          prompt: "Was empfiehlt sie anderen?",
          a: "alles zu verbieten",
          b: "eine Woche zu probieren",
          c: "Plastik zu verbrennen",
          correct: "b",
          explanation: "Ihr Rat ist ein Versuch von einer Woche. Verbot und Verbrennen lehnt sie ab.",
        },
      ],
    },
    t3: {
      situation: "Sie hören ein Gespräch in einem Café. Ein Paar plant den Urlaub.",
      speakers: [
        { id: "selma", name: "Selma", gender: "f", role: "character" },
        { id: "timo", name: "Timo", gender: "m", role: "character" },
      ],
      lines: [
        { speaker: "timo", text: "Wir haben im Juli nur fünf Tage, nicht drei Wochen. Wenn wir uns nicht heute entscheiden, sind die günstigen Züge weg." },
        { speaker: "selma", text: "Fünf Tage reichen mir, wenn wir nicht die halbe Zeit im Auto sitzen. Ich will wandern und abends früh schlafen, nicht nur am Strand liegen." },
        { speaker: "timo", text: "Ich träume vom Meer. Flaches Land, warmes Wasser, und ich kann schlecht klettern. In den Bergen wird mir nach einer Stunde schon die Lust vergehen." },
        { speaker: "selma", text: "Die Hütte meiner Eltern steht im Tal, nicht auf einem Gipfel. Miete zahlen wir dort nicht, nur das Essen und die Fahrt. Das Hotel am Meer kostet uns den ganzen Monat." },
        { speaker: "timo", text: "Ohne Miete klingt die Hütte ehrlich besser. Trotzdem möchte ich einmal ins Wasser. Im See neben dem Tal kann man baden, oder ist der eiskalt?" },
        { speaker: "selma", text: "Der See ist kühl, aber flach am Rand. Meine Knie machen die kurzen Wege mit, lange Abstiege will ich nicht. Ein Gipfel ist dieses Jahr kein Ziel." },
        { speaker: "timo", text: "Und der Hund von deinem Bruder? Letztes Mal sollte er mit, die Schafe auf der Alm vertragen das nicht. Wir haben selbst keinen Hund, also bleibt er zu Hause." },
        { speaker: "selma", text: "Genau, der Hund bleibt bei meinem Bruder in der Stadt. Wir nehmen keine Tiere mit, auch keine Katze von der Nachbarin." },
        { speaker: "timo", text: "Wie kommen wir hin? Zum Meer müssten wir einmal umsteigen und den Anschluss erwischen. In die Berge fährt ein Zug direkt, das habe ich gestern geprüft." },
        { speaker: "selma", text: "Direkt ist mir lieber. Mit dem schweren Rucksack will ich nicht über einen vollen Bahnsteig rennen. Der Zug in die Berge geht morgens um acht." },
        { speaker: "timo", text: "Ich habe das Hotel am Meer noch nicht bezahlt und auch nichts angezahlt. Es war nur ein Tab im Browser. Wir können es schließen." },
        { speaker: "selma", text: "Gut. Dann nehmen wir dieses Jahr die Berge und schieben das Meer auf das nächste Jahr, wenn wir etwas gespart haben." },
        { speaker: "timo", text: "Einverstanden, aber ich will einen Tag frei von Wanderungen. Dann lesen wir oder fahren mit dem Bus ins nächste Dorf, ohne Rucksack." },
        { speaker: "selma", text: "Den freien Tag kriegst du. Ich koche abends in der Hütte, du spülst. Ein Restaurant gibt es im Tal nur mittwochs." },
        { speaker: "timo", text: "Soll dein Bruder mitkommen? Er hat vielleicht Zeit, und zu dritt wird die Hütte lustiger. Allein mit mir wirst du nach zwei Tagen schweigen." },
        { speaker: "selma", text: "Ich frage ihn heute Abend, versprechen kann ich nichts. Wenn er arbeitet, fahren wir zu zweit, das ist auch schön." },
        { speaker: "timo", text: "Packen wir Regenjacken ein. Im Juli kann es im Tal trotzdem nass sein. Sonnencreme nehme ich auch mit, der Weg ist offen." },
        { speaker: "selma", text: "Die Jacken hängen im Flur. Bücher lasse ich zu Hause, auf dem Handy habe ich genug. Die Hütte hat kein starkes Netz, das ist der Preis für die Ruhe." },
        { speaker: "timo", text: "Dann buche ich morgen die Hin- und Rückfahrt, nicht heute Nacht. Um Mitternacht mache ich Fehler bei den Namen." },
        { speaker: "selma", text: "Mach das. Ich schreibe meinen Eltern, dass wir die Hütte vom zehnten bis zum fünfzehnten Juli nehmen. Den Schlüssel holen wir bei der Nachbarin im Dorf." },
      ],
      items: [
        { prompt: "Die beiden haben im Juli drei Wochen frei.", correct: "falsch", explanation: "Timo sagt, sie haben nur fünf Tage, nicht drei Wochen." },
        { prompt: "Die Hütte gehört zur Familie und kostet keine Miete.", correct: "richtig", explanation: "Es ist die Hütte von Selmas Eltern. Sie zahlen keine Miete, nur Essen und Fahrt." },
        { prompt: "Timo möchte lieber ans Meer.", correct: "richtig", explanation: "Er träumt vom Meer und findet Klettern in den Bergen anstrengend." },
        { prompt: "Sie nehmen einen Hund mit in die Berge.", correct: "falsch", explanation: "Der Hund des Bruders bleibt in der Stadt. Sie selbst haben keinen Hund." },
        { prompt: "Der Zug ans Meer fährt ohne Umstieg.", correct: "falsch", explanation: "Ans Meer müssten sie umsteigen. Direkt fährt der Zug in die Berge." },
        { prompt: "Sie entscheiden sich in diesem Jahr für die Berge.", correct: "richtig", explanation: "Sie nehmen die Hütte und verschieben das Meer auf das nächste Jahr." },
        { prompt: "Das Hotel am Meer ist schon bezahlt.", correct: "falsch", explanation: "Timo hat weder gezahlt noch angezahlt. Es war nur ein offener Tab." },
      ],
    },
    t4: {
      situation: "Sie hören eine Diskussion in der Sendung Heute im Gespräch. Es geht um Fleisch.",
      speakers: [
        { id: "pohl", name: "Herr Pohl", gender: "m", role: "moderator" },
        { id: "idris", name: "Frau Idris", gender: "f", role: "guest" },
        { id: "lamb", name: "Herr Lambrecht", gender: "m", role: "guest" },
      ],
      options: [
        { id: "a", label: "Herr Pohl" },
        { id: "b", label: "Frau Idris" },
        { id: "c", label: "Herr Lambrecht" },
      ],
      example: {
        prompt: "Die Zuhörenden werden zur Sendung willkommen geheißen.",
        correct: "a",
        explanation: "Herr Pohl eröffnet Heute im Gespräch und begrüßt das Publikum.",
      },
      lines: [
        { speaker: "pohl", text: "Guten Tag, hier ist Heute im Gespräch. Ich bin Nils Pohl und freue mich, dass Sie eingeschaltet haben. Unser Thema ist Fleisch: jeden Tag, selten oder gar nicht. Anrufe aus dem Publikum nehmen wir erst nach elf Uhr an, vorher hören Sie nur die beiden Gäste. Beide sollen ausreden dürfen, niemand wird im Studio unterbrochen." },
        { speaker: "idris", text: "Ich bin Ernährungsberaterin und sehe in der Praxis viele Teller, auf denen mittags und abends Fleisch liegt. Für die Gesundheit ist das nicht nötig. Zweimal in der Woche reicht den meisten Erwachsenen, wenn der Rest aus Hülsenfrüchten, Gemüse und einem Milchprodukt besteht. Diesen Satz wiederhole ich in fast jedem Gespräch, weil die Gewohnheit stärker ist als ein einzelner Rat." },
        { speaker: "lamb", text: "In meiner Küche gibt es montags kein Fleisch. Das ist der ruhige Tag, und die Gäste bestellen dann Linsen oder Fisch. Ich will die Küche nicht ganz auf Fleisch verzichten lassen, ein Verbot halte ich für den falschen Ton. Gäste sollen wählen können, ohne dass ich ihnen eine Predigt auf den Teller lege." },
        { speaker: "pohl", text: "Herr Lambrecht, woher kommen die Tiere, die an den anderen Tagen auf dem Teller landen?" },
        { speaker: "lamb", text: "Ich kaufe bei Höfen aus der Umgebung, nicht bei einem Händler, der quer durchs Land fährt. Die Wege sind kurz, und ich kenne die Namen der Leute. Das Stück ist teurer, dafür liegt es nicht jeden Tag auf der Karte." },
        { speaker: "idris", text: "Genau diese Menge ist der Punkt. Ein Steak kann man ersetzen, Linsen und Bohnen machen satt und liefern Eiweiß. Wer sie mit Gewürzen kocht, merkt oft erst spät, dass niemand Fleisch vermisst. Wer das nie probiert hat, glaubt oft, ohne Fleisch fehle eine Mahlzeit. Das stimmt so nicht." },
        { speaker: "pohl", text: "Und die Kinder in der Schulmensa? Sollen die auch verzichten?" },
        { speaker: "idris", text: "Kinder brauchen nicht bei jedem Mittagessen Fleisch. Ein warmes Essen mit Getreide, Gemüse und ab und zu einem Ei trägt sie durch den Tag. Wer aus religiösen oder familiären Gründen kein Fleisch isst, darf in der Mensa nicht das leere Tablett bekommen." },
        { speaker: "lamb", text: "Den Sonntagsbraten streiche ich trotzdem nicht, auch wenn die Woche ruhiger wird. Meine Gäste kommen genau deshalb, und ich brate ihn langsam. Unter der Woche experimentiere ich lieber. Ein komplettes Aus für die ganze Karte würde meinem Haus die Stammgäste nehmen." },
        { speaker: "pohl", text: "Sie bleiben also bei einem Mittelweg. Hörerinnen und Hörer, die anrufen wollen, warten bitte bis elf. Vorher können wir die Leitungen nicht öffnen, die Technik braucht die Pause." },
        { speaker: "idris", text: "Ich warne nicht vor einem einzelnen Festessen. Ich warne vor der Gewohnheit, Wurst schon zum Frühstück zu legen und abends noch einmal Hackfleisch. Dazwischen bleibt wenig Platz für etwas, das die Werte im Blut ruhiger hält." },
        { speaker: "lamb", text: "Qualität schlägt bei mir die Häufigkeit. Ein gutes Stück am Sonntag, dafür unter der Woche Gerichte ohne Fleisch, das kann ich vertreten. Billige Berge auf dem Teller lehne ich ab, auch wenn sie sich schnell rechnen." },
        { speaker: "pohl", text: "Frau Idris, ein Satz an die Leute, die ungern kochen und zur Fertigpackung greifen?" },
        { speaker: "idris", text: "Eine Dose Bohnen und ein paar Gewürze sind kein Verrat am Geschmack. Man muss nicht jeden Abend eine Stunde stehen. Wer wenig Zeit hat, kann trotzdem die Wurst weglassen und etwas Warmes aus der Vorratskammer bauen." },
        { speaker: "lamb", text: "In der Ausbildung lernen die jungen Köche bei mir beide Seiten. Sie sollen eine Sauce zu einem Braten können und eine Schüssel Kichererbsen so würzen, dass niemand das Fleisch vermisst. Beides gehört zum Handwerk." },
        { speaker: "pohl", text: "Wir machen eine kurze Musik und sind gleich wieder da. Bleiben Sie dran, die Leitungen öffnen wir wie gesagt erst nach elf." },
        { speaker: "idris", text: "Noch ein Hinweis zu Eisen und Vitaminen, weil das oft als Angst kommt: Mit Hülsenfrüchten, Vollkorn und ab und zu einem Ei deckt man vieles ab. Wer unsicher ist, spricht mit einer Beratung und nicht mit einem Werbespot." },
        { speaker: "lamb", text: "Meine Montagskarte ohne Fleisch ist übrigens oft ausverkauft. Die Gäste kommen nicht nur aus Pflicht. Manche sagen, sie essen zu Hause noch Braten und wollen bei mir etwas anderes. Das nehme ich als Kompliment." },
        { speaker: "pohl", text: "Herr Lambrecht, würde ein fleischfreier Monat in Ihrem Haus funktionieren, oder bricht dann die Rechnung?" },
        { speaker: "lamb", text: "Einen ganzen Monat ohne Braten würde ich nicht durchhalten, die Sonntagsgäste würden fehlen. Eine feste fleischfreie Linie neben der klassischen Karte ja. Ein Gesetz, das mir den Ofen verbietet, will ich nicht." },
        { speaker: "idris", text: "Gesetze sind nicht mein erster Schritt. Besser sind Mensen, die das fleischfreie Gericht gleich teuer oder günstiger machen. Solange das Schnitzel billiger ist als die Linse, wählen viele den Preis und nicht den Rat." },
        { speaker: "pohl", text: "Damit haben wir zwei Bilder: Rat aus der Beratung und Alltag aus der Küche. Gleich nehmen wir die ersten Anrufe. Ich danke Ihnen beiden schon jetzt für die klare Sprache." },
        { speaker: "lamb", text: "Danke für die Einladung. Wer vorbeikommt, soll montags die Linsen probieren und sonntags entscheiden, ob der Braten noch sein Fest ist. Beides steht bei mir auf der Tafel, nichts wird versteckt." },
        { speaker: "idris", text: "Und wer zu Hause anfängt, soll nicht alles an einem Tag umwerfen. Eine Mahlzeit ohne Fleisch am Mittwoch ist ein Anfang, den man durchhält. Perfekt muss die erste Woche nicht sein." },
        { speaker: "pohl", text: "Das war Heute im Gespräch. Die nächste Ausgabe fragt, wie viel Zucker ins Frühstück gehört. Bis dahin einen guten Appetit, mit oder ohne Braten." },
        { speaker: "lamb", text: "Einen schönen Tag in die Küchen. Salz nicht vergessen, auch bei den Linsen, und die Pfanne nicht so heiß werden lassen, dass alles bitter wird. Guten Appetit trotzdem." },
      ],
      items: [
        { prompt: "Täglich Fleisch ist aus ihrer Sicht für die Gesundheit unnötig.", correct: "b", explanation: "Frau Idris sagt, täglich Fleisch sei nicht nötig, zweimal in der Woche reiche den meisten." },
        { prompt: "In seinem Lokal gibt es einen festen Tag ohne Fleisch.", correct: "c", explanation: "Herr Lambrecht kocht montags ohne Fleisch." },
        { prompt: "Die Tiere kommen von Höfen aus der näheren Umgebung.", correct: "c", explanation: "Er kauft bei Höfen in der Umgebung und kennt die Leute." },
        { prompt: "Ein Steak lässt sich durch Hülsenfrüchte ersetzen.", correct: "b", explanation: "Frau Idris nennt Linsen und Bohnen als Ersatz, der satt macht." },
        { prompt: "Anrufe sind erst am späten Vormittag möglich.", correct: "a", explanation: "Herr Pohl sagt, Anrufe erst nach elf Uhr." },
        { prompt: "Ein vollständiges Verbot von Fleisch in seiner Küche lehnt er ab.", correct: "c", explanation: "Herr Lambrecht will kein Verbot und hält an einem Sonntagsbraten fest." },
        { prompt: "Kinder müssen nicht zu jeder Mittagsmahlzeit Fleisch essen.", correct: "b", explanation: "Frau Idris sagt, Kinder bräuchten nicht bei jedem Mittagessen Fleisch." },
        { prompt: "Der Braten am Sonntag bleibt auf seiner Karte.", correct: "c", explanation: "Herr Lambrecht streicht den Sonntagsbraten nicht." },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Hochzeit in Kleinrath",
      body: `Meine Cousine Lara hat im September in Kleinrath geheiratet, nicht ich. Das sage ich gleich, weil auf den Fotos ein Kleid zu sehen ist, das mir die Tante übergezogen hat, als eine Trauzeugin krank wurde. Geheiratet hat Lara, ich habe das Kleid nur einen Abend getragen und es danach an der Naht eingerissen. Noch einmal ziehe ich es nicht an.

Die Trauung war kurz in der kleinen Kirche am Dorfrand. Gefeiert wurde danach in der Scheune der Familie Holt. Zwischen den Balken hingen Lichterketten, und die Tische waren aus geliehenen Böcken. Als der Regen kam, mussten wir nicht umziehen. Die Scheune war von Anfang an der Plan, nicht ein Ersatz.

Gekocht haben die Nachbarinnen. Ich hatte den Kuchen angeboten und bin damit gescheitert: Der Boden war zu nass, die Creme zu weich. Frau Holt hat gelacht und einen Krümelkuchen aus der Gemeindekälte geholt, der noch vom Vortag stammte. Gegessen wurde trotzdem alles.

Musik machte nicht ein DJ aus der Stadt, sondern Onkel Werner mit seiner kleinen Kapelle. Er spielte, bis ihm die Stimme brüchig wurde, und legte dann eine Pause ein, in der nur das Besteck klapperte. Getanzt wurde auf dem Beton, nicht auf einem Parkett.

Geschenke wollten die beiden nicht in Form von Geräten. Auf dem Tisch stand eine Schachtel für Umschläge. Ich habe Geld hineingelegt und einen Brief, in dem ich einen Sonntagsbraten verspreche, wenn sie mich in der Stadt besuchen. Wohnen werden sie nicht in Kleinrath. Lara hat eine Stelle in der Kreisstadt, ihr Mann auch. Das Dorf bleibt der Ort für Feste, nicht für den Alltag.

Den letzten Zug habe ich verpasst, weil Onkel Werner noch ein Lied wiederholen musste. Geschlafen habe ich bei der Nachbarin im Gästezimmer, auf einem Bett, das nach Seife roch. Am Morgen gab es Kaffee aus dicken Tassen und den Rest vom Krümelkuchen. So ein Fest will ich nicht jedes Wochenende, aber dieses eine war das Gegenteil von steif.`,
      example: {
        prompt: "Die Autorin hat in Kleinrath selbst geheiratet.",
        correct: "falsch",
        explanation: "Geheiratet hat die Cousine Lara. Die Autorin war nur eingesprungene Trauzeugin.",
      },
      items: [
        { prompt: "Gefeiert wurde in einer Scheune.", correct: "richtig", explanation: "Nach der kurzen Trauung in der Kirche ging das Fest in der Scheune der Familie Holt weiter." },
        { prompt: "Die Autorin hat den Hochzeitskuchen erfolgreich gebacken.", correct: "falsch", explanation: "Ihr Kuchen ist misslungen. Aufgetischt wurde ein Krümelkuchen von Frau Holt." },
        { prompt: "Ein DJ hat den Abend begleitet.", correct: "falsch", explanation: "Gespielt hat Onkel Werner mit seiner Kapelle, kein DJ." },
        { prompt: "Das Paar möchte in Kleinrath wohnen bleiben.", correct: "falsch", explanation: "Beide arbeiten in der Kreisstadt. Das Dorf bleibt der Ort für Feste." },
        { prompt: "Die Autorin hat den letzten Zug noch erreicht.", correct: "falsch", explanation: "Sie hat den letzten Zug verpasst und bei der Nachbarin geschlafen." },
        { prompt: "Das geliehene Kleid ist beim Fest kaputtgegangen.", correct: "richtig", explanation: "Sie hat es an der Naht eingerissen und will es nicht noch einmal tragen." },
      ],
    },
    t2: {
      a: {
        title: "Vokabeln zwischen zwei Haltestellen",
        body: `Sprachlern-Apps versprechen einen freien Platz im Kopf, sobald man fünf Minuten in der Bahn übt. Mira Kohn hat drei davon ein halbes Jahr benutzt und danach einen Abendkurs belegt. Ihr Ergebnis ist nüchterner als die Werbung.

Die App half ihr bei Wörtern, die sie schon einmal gehört hatte. Neue Grammatik erklärte ein kurzes Video, und wenn sie falsch tippte, kam sofort die richtige Form. In der Bahn war das praktisch, weil niemand zuhörte, wenn sie die Musterlösung murmelte. Sprechen mit einem echten Gegenüber übte sie dort nicht. Die Stimme im Programm wartete nicht auf einen Gedanken, sie wartete auf einen Tipp.

Im Kurs saßen acht Leute und eine Lehrerin, die Pausen aushielt. Mira musste eine Meinung begründen und merkte, wie dünn ihr Wortschatz wurde, sobald sie nicht mehr aus vier Antworten wählen konnte. Die App hatte ihr Sicherheit bei Artikeln gegeben. Der Kurs gab ihr die Peinlichkeit, einen Satz neu zu beginnen, und danach das Gefühl, ihn wirklich gesagt zu haben.

Geld kostete der Kurs mehr als das Abo. Trotzdem kündigte sie das Abo nicht. Sie nutzt es jetzt nur noch für die Wiederholung am Sonntagmorgen, zehn Minuten, nicht als Ersatz für den Abend. Wer glaubt, eine App ersetze jede Schule, übersieht den Moment, in dem jemand nachfragt: Warum denn? Auf diese Frage hat ein Button keine Antwort.

Mira empfiehlt einen Mischweg. Erst die App, um anzukommen, dann ein Raum, in dem man Fehler laut machen darf. Die Haltestelle bleibt ein guter Ort für Karteikarten, ein schlechter Ort für ein Gespräch.`,
        items: [
          {
            prompt: "Wobei hat die App Mira besonders geholfen?",
            a: "bei Wörtern, die sie schon kannte, und bei schnellen Korrekturen",
            b: "bei langen Gesprächen mit anderen Fahrgästen",
            c: "bei der Suche nach einer Lehrerstelle",
            correct: "a",
            explanation: "Die App stärkte bekannte Wörter und zeigte Fehler sofort. Gesprochen hat sie in der Bahn mit niemandem.",
          },
          {
            prompt: "Was fehlte ihr in der App?",
            a: "eine sofortige Musterlösung",
            b: "ein echtes Gegenüber, das nachfragt",
            c: "die Möglichkeit, in der Bahn zu üben",
            correct: "b",
            explanation: "Die App wartete auf einen Tipp, nicht auf einen Gedanken. Die Nachfrage kam erst im Kurs.",
          },
          {
            prompt: "Wie lernt sie jetzt?",
            a: "Sie hat den Kurs abgebrochen und nutzt nur die App.",
            b: "Sie hat das Abo gekündigt und geht nur noch in die Schule.",
            c: "Sie behält beides: die App zur Wiederholung und den Kurs zum Sprechen.",
            correct: "c",
            explanation: "Das Abo bleibt für den Sonntagmorgen, der Kurs bleibt der Ort fürs Sprechen.",
          },
        ],
      },
      b: {
        title: "Schatten, der bestellt werden muss",
        body: `Die Stadt Elling pflanzt seit zwei Jahren Bäume nicht mehr nur am Rand von Festreden, sondern nach einer Liste. Jede Straße bekommt einen Rang: wo der Asphalt im Sommer am heißesten wird, wo Kinder zur Schule gehen, wo ältere Menschen auf einer Bank sitzen und wenig Schatten finden.

Ein junger Baum ist kein fertiger Schirm. In den ersten drei Sommern muss ihn jemand gießen, sonst vertrocknet er neben dem guten Vorsatz. Die Stadt stellt deshalb Patinnen und Paten an, keine Bezahlung, nur eine Gießkanne und eine Nachricht, wenn der Sack leer ist. Herr Bodewski gießt die Linde vor seinem Haus zweimal die Woche. Er sagt, das sei weniger Arbeit als das Schimpfen über die Hitze.

Nicht jeder Standort taugt. Unter manchen Leitungen dürfen keine tiefen Wurzeln wachsen. Dort pflanzt Elling kleinere Arten oder lässt die Lücke ehrlich leer, statt einen Baum zu setzen, den man in fünf Jahren wieder fällt. Die Liste hängt im Netz und im Foyer des Rathauses, damit niemand glaubt, die Auswahl sei eine Laune.

Kritiker sagen, Bäume seien langsamer als Klimaanlagen. Das stimmt für ein einzelnes Wohnzimmer. Für eine Straße stimmt es nicht: Eine Reihe Linden senkt die Temperatur dort, wo Menschen gehen, nicht nur dort, wo sie eine Fernbedienung haben. Elling rechnet nicht mit einem Wunder in einer Saison. Sie rechnet mit Kronen, die in zehn Jahren tragen, was heute erst ein Pfahl ist.

Wer einen Patenplatz will, meldet sich bis März. Danach sind die Kannen vergeben, und die trockenen Juliwochen verzeihen kein spätes Interesse.`,
        items: [
          {
            prompt: "Wonach entscheidet die Stadt, wo ein Baum hinkommt?",
            a: "nach einer Liste mit Hitze, Schulwegen und fehlendem Schatten",
            b: "nur nach den Wünschen der Geschäfte",
            c: "danach, wo gerade ein Fest stattfindet",
            correct: "a",
            explanation: "Straßen werden nach Hitze, Schulweg und fehlenden Bänken im Schatten gereiht.",
          },
          {
            prompt: "Was brauchen die jungen Bäume in den ersten Sommern?",
            a: "eine Klimaanlage am Stamm",
            b: "regelmäßig Wasser durch Patinnen und Paten",
            c: "tiefe Wurzeln unter jeder Leitung",
            correct: "b",
            explanation: "Ohne Gießen vertrocknen sie. Paten bekommen eine Kanne, keinen Lohn.",
          },
          {
            prompt: "Warum bleibt manche Stelle frei?",
            a: "weil die Stadt keine Liste führen will",
            b: "weil Leitungen keine tiefen Wurzeln erlauben",
            c: "weil Herr Bodewski nur eine Linde gießt",
            correct: "b",
            explanation: "Unter Leitungen setzt die Stadt keinen Baum, den sie später wieder entfernen müsste.",
          },
        ],
      },
    },
    t3: {
      ads: [
        { id: "a", title: "Gitarre am Abend", body: "Anfängerinnen und Anfänger ab achtzehn Jahren lernen in acht Abenden die ersten Griffe. Der Kurs läuft dienstags von neunzehn bis zwanzig Uhr dreißig in Raum drei der Musikschule. Eine eigene Gitarre ist nötig, Leihinstrumente gibt es nicht. Noten stellen wir. Der Preis beträgt einhundertzwanzig Euro. Anmeldung bis zum zehnten des Monats, die Gruppe hat sechs Plätze." },
        { id: "b", title: "Chor ab sechzig", body: "Wer sechzig oder älter ist und gern singt, probt donnerstags von zehn bis elf Uhr dreißig im Gemeindehaus. Notenkenntnisse sind nicht nötig, eine hörbare Freude schon. Wir singen Volkslieder und zwei neue Stücke im Jahr. Der Beitrag ist fünf Euro im Monat. Ein Vorsingen gibt es nicht, kommen Sie einfach zum offenen Donnerstag." },
        { id: "c", title: "Schlagzeug für Kinder", body: "Kinder von sechs bis neun Jahren trommeln samstags von elf bis zwölf Uhr. Die Schule stellt die kleinen Schlagzeuge, zu Hause braucht niemand ein ganzes Set. Gehörschutz liegt bereit. Eltern warten im Flur, nicht im Raum. Acht Termine kosten neunzig Euro. Bitte feste Schuhe mitbringen, keine Sandalen." },
        { id: "d", title: "Klassik am Sonntag", body: "Das Kammerorchester spielt diesen Sonntag um siebzehn Uhr im Saal der alten Post. Auf dem Programm stehen kurze Stücke, kein Musical. Karten gibt es an der Abendkasse und online. Ermäßigt zahlen Schüler und Rentner. Ein Konzert am Samstag bieten wir in diesem Monat nicht an. Handys bleiben stumm, der Saal ist ebenerdig." },
        { id: "e", title: "DJ an einem Wochenende", body: "Im Mai, Samstag und Sonntag, lernen Leute ab achtzehn Jahren die Grundlagen am Mischpult. Vorkenntnisse sind nicht nötig, ein eigenes Gerät auch nicht. Der Workshop kostet einhundertfünfzig Euro inklusive Verpflegung am Mittag. Übernachtung ist nicht dabei. Anmeldung mit Alter, die Plätze sind auf zehn Personen begrenzt. Musikgeschmack darf breit sein." },
        { id: "f", title: "Klavier für einen Monat", body: "Wir vermieten ein Digitalpiano für dreißig Tage, Lieferung in die Wohnung inklusive. Unterricht gehört nicht zum Preis. Die Kaution beträgt einhundert Euro und kommt zurück, wenn keine Taste klemmt. Strom brauchen Sie selbst. Abholung ist auch möglich, dann sparen Sie die Lieferung. Das Angebot gilt nicht für Flügel." },
        { id: "g", title: "Singen vom Sofa", body: "Gesangsunterricht per Video, abends zwischen achtzehn und einundzwanzig Uhr, von zu Hause. Sie brauchen ein ruhiges Zimmer und ein Headset, kein Klavier. Der erste Termin dauert dreißig Minuten und ist ein Kennenlernen. Danach buchen Sie einzelne Stunden. Geeignet ab sechzehn Jahren. Aufnahmen der Stunde schicken wir nicht weiter." },
        { id: "h", title: "Band sucht Gitarre", body: "Unsere Band sucht eine Gitarristin mit Bühnenerfahrung, keine Anfängerin. Proben sind mittwochs in einem Kellerstudio. Wir spielen eigene Stücke und haben im Herbst zwei Auftritte. Geld gibt es kaum, die Fahrt zur Probe teilen wir. Wer einen Kurs sucht, ist hier falsch. Bitte eine kurze Tonaufnahme schicken, kein Lebenslauf." },
        { id: "i", title: "Schnupperwoche", body: "Fünf Tage lang darf jedes Instrument einmal in die Hand, von der Flöte bis zur Trommel. Es ist keine feste Zusage für ein Schuljahr und kein Einzelunterricht. Die Woche kostet vierzig Euro für Kinder und Jugendliche bis sechzehn. Erwachsene nehmen an diesem Format nicht teil. Am Freitag gibt es ein kleines Vorspiel für die Familien." },
        { id: "j", title: "Werkstatt für Geigen", body: "Wir reparieren Geigen, keine Gitarren und kein Schlagzeug. Neue Saiten, ein rissiger Steg oder ein Bogen, der nicht mehr greift, sind unser Alltag. Ein Kostenvoranschlag ist kostenlos. Unterricht erteilen wir nicht. Die Werkstatt ist dienstags und freitags von neun bis sechzehn Uhr geöffnet. Bitte das Instrument nicht in der prallen Sonne liegen lassen." },
      ],
      example: {
        prompt: "Ich bin zwanzig und möchte abends als Anfängerin Gitarre lernen, am besten in einem kleinen Kurs.",
        correct: "a",
        explanation: "Der Abendkurs Gitarre ist für erwachsene Anfänger und hat nur sechs Plätze.",
      },
      items: [
        { prompt: "Meine Mutter ist achtundsechzig und sucht eine Singgruppe am Vormittag, ohne Vorsingen.", correct: "b", explanation: "Der Chor ab sechzig probt donnerstags vormittags und verlangt kein Vorsingen." },
        { prompt: "Mein Sohn ist sieben und soll samstags Schlagzeug ausprobieren, ohne dass wir zu Hause ein Schlagzeug kaufen.", correct: "c", explanation: "Der Kinderkurs stellt die Instrumente und findet samstags für Sechs- bis Neunjährige statt." },
        { prompt: "Wir möchten am Sonntagnachmittag ein klassisches Konzert hören, kein Musical.", correct: "d", explanation: "Das Kammerorchester spielt sonntags um siebzehn Uhr klassische kurze Stücke." },
        { prompt: "Ich bin neunzehn und will an einem Wochenende lernen, wie ein Mischpult funktioniert.", correct: "e", explanation: "Der DJ-Workshop dauert ein Wochenende im Mai und ist ab achtzehn Jahren." },
        { prompt: "Ich brauche für dreißig Tage ein Klavier in der Wohnung, Unterricht will ich nicht.", correct: "f", explanation: "Das Digitalpiano wird für einen Monat vermietet, Unterricht ist nicht enthalten." },
        { prompt: "Ich suche für mein Kind von zehn Jahren einen festen Saxofonkurs über zehn Wochen.", correct: "0", explanation: "Keine Anzeige bietet Saxofonunterricht. Die Schnupperwoche ist kein fester Kurs, die Werkstatt repariert nur Geigen." },
        { prompt: "Ich möchte abends von zu Hause aus singen lernen, per Video und mit Headset.", correct: "g", explanation: "Der Gesangsunterricht per Video läuft abends von zu Hause." },
      ],
    },
    t4: {
      question: "Soll das Feuerwerk an Silvester verboten werden?",
      proposal: "Die Stadt soll privates Feuerwerk in der Silvesternacht verbieten. Statt Knallern soll es auf dem Marktplatz eine zentrale Lichtshow geben. Tiere, Lungen und Dächer würden es danken.",
      example: {
        name: "Kenan",
        body: "Ich bin für das Verbot. Unser Hund liegt jedes Jahr zitternd im Bad, und die Reste der Raketen finde ich noch im März im Beet. Eine Show an einem Ort reicht zum Feiern völlig aus.",
        correct: "ja",
        explanation: "Kenan unterstützt das Verbot und will nur eine zentrale Show.",
      },
      comments: [
        { name: "Frau Heller", body: "Ja, bitte verbieten. Letztes Jahr hat das Baby im Haus nebenan bis drei Uhr geweint, und unser Hund lag zitternd unter dem Bett. Am Morgen war die Luft grau und hat in der Kehle gekratzt. Eine Lichtshow ohne Knall auf dem Marktplatz würde mir reichen. Wer unbedingt laut sein muss, soll das weit weg von den Wohnstraßen tun.", correct: "ja", explanation: "Frau Heller ist für das Verbot wegen Lärm, Tier und Luft." },
        { name: "Herr Bloch", body: "Ich bin dagegen. Einmal im Jahr gehört der Krach für mich zum Abend, und ich stehe mit den Nachbarn auf der Straße, nicht allein vor dem Fernseher. Ein Verbot trifft auch die Leute, die nur drei kleine Raketen kaufen und aufpassen. Die Lichtshow kann es zusätzlich geben, statt alles zu streichen.", correct: "nein", explanation: "Herr Bloch will das private Feuerwerk behalten und lehnt ein Verbot ab." },
        { name: "Sonia", body: "Unbedingt ja. Ich arbeite in der Notaufnahme und sehe in dieser Nacht Hände, die niemand brauchte zu verletzen. Der Spaß von zehn Minuten steht in keinem Verhältnis zu den Schichten danach. Eine zentrale Show senkt das Risiko, weil Profis zünden und die Fläche absperren. Privat im Hof sollte wirklich Schluss sein.", correct: "ja", explanation: "Sonia ist für das Verbot und begründet es mit Verletzungen." },
        { name: "Herr Pauli", body: "Nein. Die Stadt soll die Regeln verschärfen, nicht die Freude streichen. Wer betrunken zündet, gehört belehrt, nicht die ganze Straße. Ich feiere leise und halte Abstand zu den Autos. Ein totales Verbot fühlt sich an, als würde man wegen weniger Rücksichtsloser allen den Abend nehmen. Lieber gezielt strafen als pauschal verbieten.", correct: "nein", explanation: "Herr Pauli will kein Verbot, sondern strengere Regeln." },
        { name: "Frau Okonjo", body: "Ich stimme dem Vorschlag zu. Meine Mutter hat Asthma, und wir kleben schon am Nachmittag die Fenster zu. Trotzdem zieht der Rauch durch den Lüftungsschacht. Eine Show am Fluss, weit vom Viertel, wäre für uns ein Geschenk. Das Geld für Raketen können die Leute spenden oder einfach behalten. Mir wäre ein stiller Himmel lieber als ein lauter Vorsatz.", correct: "ja", explanation: "Frau Okonjo ist einverstanden, weil der Rauch der Familie schadet." },
        { name: "Jonas", body: "Dafür. Ich habe als Kind die Böller geliebt und verstehe die Wut. Trotzdem finde ich den Müll am ersten Januar nicht mehr romantisch. Wenn die Stadt eine schöne Show macht und die Plätze gut erklärt, verzichte ich gern auf den Beutel aus dem Supermarkt. Tradition darf sich ändern, ohne dass das Jahr langweilig wird.", correct: "ja", explanation: "Jonas unterstützt das Verbot und die zentrale Show." },
        { name: "Frau Kranz", body: "Ich finde das Verbot zu grob. Auf dem Land, wo die Höfe weit auseinanderliegen, stört ein kleines Feuerwerk kaum jemanden. In der engen Innenstadt sehe ich das anders, aber der Vorschlag macht keinen Unterschied. Lieber Zonen als ein Satz für das ganze Stadtgebiet. So würde ich nicht zustimmen. Der Vorschlag muss Stadt und Dorf auseinanderhalten.", correct: "nein", explanation: "Frau Kranz lehnt das allgemeine Verbot ab und will Zonen." },
      ],
    },
    t5: {
      title: "Beipackzettel Hustensaft Nebeltal",
      body: `Dieser Text gehört zu dem erfundenen Sirup Nebeltal der erfundenen Marke Kräuterhaus Quell. Es ist kein echtes Arzneimittel und keine Anleitung, etwas herzustellen. Lesen Sie ihn nur als Übungstext.

Nebeltal ist ein süßer Sirup für trockenen Reizhusten bei Erwachsenen und bei Kindern ab sechs Jahren. Säuglinge und Kinder unter sechs Jahren sollen ihn nicht bekommen. Schwangere fragen vor der ersten Portion eine Ärztin oder einen Arzt, der Zettel allein reicht dann nicht.

Vor jedem Gebrauch die Flasche schütteln, damit sich der Bodensatz verteilt. Erwachsene nehmen fünf Milliliter dreimal am Tag, Kinder ab sechs Jahren die Hälfte. Mehr bringt nach dem Zettel keinen zusätzlichen Nutzen. Den Messbecher gibt es auf der Flasche, einen Esslöffel aus der Küche soll man nicht benutzen.

Den Sirup nicht zusammen mit Alkohol nehmen und nicht in einen heißen Punsch rühren. Nach der Einnahme eine halbe Stunde nichts Heißes trinken, sonst brennt der Hals stärker statt ruhiger.

Hält der Husten länger als fünf Tage an, oder kommt Fieber dazu, soll man eine Praxis anrufen und den Sirup nicht einfach weiterleeren. Dasselbe gilt bei Hautausschlag.

Lagern Sie die Flasche unter fünfundzwanzig Grad, nicht im Gefrierfach und nicht auf der Heizung. Nach dem ersten Öffnen ist der Inhalt vier Wochen verwendbar, danach gehört er weg, auch wenn noch etwas süß riecht. Die volle Flasche enthält einhundert Milliliter.

Außer Reichweite von Kindern stellen, der Geschmack lockt. Die Charge auf diesem Übungsetikett heißt QT-00 und existiert nur in dieser Aufgabe. Wer den Zettel laut vorliest, übt das Lesen und nicht das Dosieren im echten Leben. Die Zahlen sind erfunden.`,
      items: [
        {
          prompt: "Wer soll den Sirup laut Zettel nicht bekommen?",
          a: "Kinder unter sechs Jahren",
          b: "alle Erwachsenen",
          c: "nur Menschen ohne Husten",
          correct: "a",
          explanation: "Der erfundene Zettel schließt Säuglinge und Kinder unter sechs Jahren aus.",
        },
        {
          prompt: "Was soll man vor dem Eingeben tun?",
          a: "die Flasche in den Punsch stellen",
          b: "die Flasche schütteln",
          c: "den Sirup einfrieren",
          correct: "b",
          explanation: "Vor jedem Gebrauch soll die Flasche geschüttelt werden.",
        },
        {
          prompt: "Wie lagert man die Flasche?",
          a: "im Gefrierfach",
          b: "auf der Heizung",
          c: "unter fünfundzwanzig Grad, nicht gefroren",
          correct: "c",
          explanation: "Gelagert wird unter fünfundzwanzig Grad, nicht im Gefrierfach und nicht auf der Heizung.",
        },
        {
          prompt: "Wie lange gilt der Sirup nach dem Öffnen?",
          a: "vier Wochen",
          b: "ein halbes Jahr",
          c: "bis der süße Geruch weg ist",
          correct: "a",
          explanation: "Nach dem Öffnen ist der Inhalt vier Wochen verwendbar, danach soll er weg.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "Wohnung gefunden",
      situation: "Sie haben eine Wohnung gefunden. Schreiben Sie einer Freundin. Beschreiben Sie die Wohnung, nennen Sie ein Problem mit der Lage und bitten Sie um Hilfe beim Streichen.",
      bullets: ["Beschreiben Sie die Wohnung.", "Nennen Sie ein Problem mit der Lage.", "Bitten Sie um Hilfe beim Streichen."],
      signals: [
        ["wohnung", "zimmer", "küche", "balkon", "hell"],
        ["lage", "lärm", "laerm", "bus", "weit", "straße", "strasse"],
        ["streichen", "farbe", "hilfe", "pinsel", "wochenende"],
      ],
      structureHint: "Schreiben Sie eine Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
    },
    t2: {
      title: "Stars als Vorbilder",
      situation: "In einem Gästebuch lesen Sie den folgenden Beitrag. Schreiben Sie Ihre Meinung dazu, etwa 80 Wörter.",
      post: {
        author: "Lea M.",
        date: "18. April",
        time: "21:05",
        text: "Stars sollten keine Vorbilder für Jugendliche sein. Sie zeigen nur eine perfekte Welt aus Licht, Kleidung und lächelnden Fotos. Den normalen Tag mit Müdigkeit, Streit oder wenig Geld sieht man nicht. Wer das nachmachen will, wird unsicher statt mutig.",
      },
      signals: [
        ["meinung", "finde", "dafür", "dagegen", "stimme"],
        ["star", "vorbild", "perfekt", "foto", "jugend"],
        ["beispiel", "bei uns", "schule", "freund", "netz"],
        ["vorschlag", "sollte", "besser", "echt", "statt"],
      ],
    },
    t3: {
      title: "Verlorenes Buch",
      situation: "Sie haben ein Buch der Stadtbibliothek verloren. Schreiben Sie eine Nachricht an die Bibliothek und bieten Sie an, es zu ersetzen.",
      bullets: ["Sagen Sie, welches Buch fehlt.", "Erklären Sie kurz, was passiert ist.", "Bieten Sie an, das Buch zu ersetzen."],
      signals: [
        ["buch", "titel", "autor", "bibliothek"],
        ["verloren", "weg", "zug", "tasche"],
        ["ersetzen", "kaufen", "bezahlen", "neu"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Kurzurlaub",
      boxTitle: "Einen Kurzurlaub planen",
      situation: "Sie und Ihre Partnerin haben drei freie Tage. Planen Sie gemeinsam einen kurzen Urlaub.",
      prompts: ["Wohin möchten wir fahren?", "Wann genau reisen wir los?", "Wo übernachten wir?", "Was müssen wir mitnehmen oder vorher buchen?"],
      partnerName: "Samira",
      opener: "Drei Tage sind kurz. Sollen wir an den See fahren, oder hast du schon eine andere Idee?",
    },
    t2: {
      topicA: {
        id: "ausland",
        title: "Ist ein Auslandsjahr nach der Schule sinnvoll?",
        talk: [
          "Ist ein Auslandsjahr nach der Schule sinnvoll? Ich stelle die Frage vor, erzähle von einer eigenen Erfahrung, beschreibe die Lage bei uns, nenne Vorteile und Nachteile und sage am Ende klar meine Meinung.",
          "Eine Freundin ist nach dem Abschluss für zehn Monate nach Portugal gegangen. Sie hat in einer Bäckerei geholfen und abends die Sprache gesprochen. Als sie zurückkam, war sie selbstständiger, aber sie hatte auch Heimweh und weniger Geld als die Leute, die sofort eine Ausbildung begonnen hatten.",
          "In meiner Stadt machen das nur wenige. Die meisten wollen schnell einen Platz in der Lehre, weil die guten Betriebe früh zusagen. Die Schulen informieren wenig, und die Eltern haben Angst, das Jahr sei eine verlorene Zeit.",
          "Ein Vorteil ist die Sprache und der Mut, allein einzukaufen und Termine zu machen. Ein Nachteil ist das Geld und die Lücke im Lebenslauf, wenn man sie nicht erklären kann. Ich finde ein Auslandsjahr sinnvoll, wenn man ein Ziel hat und die Ausbildung danach sicher weitergeht. Einfach nur wegfahren, ohne Plan, würde ich nicht empfehlen.",
          "Zum Schluss: Ja, aber vorbereitet. Danke fürs Zuhören.",
        ],
      },
      topicB: {
        id: "kochen",
        title: "Sollte man täglich kochen statt Fertiggerichte essen?",
        talk: [
          "Sollte man täglich kochen statt Fertiggerichte essen? Ich nenne das Thema, ein Beispiel aus meiner Küche, die Situation bei uns, dann Vorteile und Nachteile, und zum Schluss meine Meinung.",
          "Unter der Woche koche ich oft Reis mit Gemüse, am Freitag fehlt mir die Kraft und ich nehme eine Tüte aus dem Gefrierfach. Die schmeckt salzig, ist aber in zwölf Minuten fertig. Wenn ich Gäste habe, koche ich richtig und merke, wie anders der Tisch dann wirkt.",
          "In meiner Stadt sind die Fertiggerichte im Supermarkt günstig und stehen direkt an der Kasse. Frisches Gemüse auf dem Markt ist gut, aber der Markt schließt früh. Viele Leute arbeiten lange und kommen hungrig nach Hause.",
          "Täglich kochen ist gesünder und oft billiger, wenn man Reste nutzt. Es kostet aber Zeit und Planung. Fertiggerichte helfen an einem müden Tag und sind nicht automatisch ein Fehler. Ich finde, man sollte an den meisten Tagen selbst kochen und die Tüte als Ausnahme behalten, nicht als Regel.",
          "So bleibt das Essen ein Genuss und kein Stress. Danke, das war mein Vortrag.",
        ],
      },
    },
    t3: {
      followups: {
        ausland: "Du sagst, man braucht ein Ziel. Was wäre für dich ein gutes Ziel für so ein Jahr?",
        kochen: "Du lässt die Tüte als Ausnahme zu. Wie oft in der Woche findest du ein Fertiggericht noch in Ordnung?",
      },
    },
  },
};
