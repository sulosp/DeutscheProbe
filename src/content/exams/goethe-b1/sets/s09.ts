import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[9],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören eine Ansage im Radio.",
        speaker: { id: "bsp", name: "Frau Holm", gender: "f", role: "announcer" },
        scene: "radio",
        lines: [
          "Guten Tag, hier ist Radio Linden mit dem Wochengewinnspiel.",
          "Heute fragen wir nach dem Namen der ältesten Brücke in unserer Stadt.",
          "Rufen Sie zwischen acht und zehn Uhr an, die Nummer steht auf unserer Seite.",
          "Bitte nicht schreiben, nur anrufen.",
          "Zu gewinnen sind zwei Tickets für eine Bootsfahrt auf dem Stadtsee, keine Geldpreise und auch kein Fahrrad.",
          "Mitspielen darf jede Person ab achtzehn Jahren.",
          "Die Gewinnerin oder den Gewinner nennen wir am Donnerstag in der Mittagssendung.",
          "Der Anruf kostet nichts extra.",
          "Halten Sie Stift und Papier bereit, falls wir Ihren Namen falsch verstehen.",
          "Nächste Woche geht es um den Stadtpark.",
        ],
        rf: {
          prompt: "Der Text ist eine Ansage zu einem Gewinnspiel.",
          correct: "richtig",
          explanation: "Radio Linden stellt eine Frage und nennt einen Preis für Anruferinnen und Anrufer.",
        },
        mc: {
          prompt: "Was kann man gewinnen?",
          a: "zwei Tickets für eine Bootsfahrt",
          b: "Geldpreise",
          c: "ein Fahrrad",
          correct: "a",
          explanation: "Der Preis sind zwei Tickets. Geldpreise und ein Fahrrad werden ausdrücklich ausgeschlossen.",
        },
      },
      texts: [
        {
          situation: "Sie hören eine Ansage auf der Mailbox des Bürgeramts.",
          speaker: { id: "a", name: "Herr Pauli", gender: "m", role: "announcer" },
          scene: "phone",
          lines: [
            "Guten Tag, hier ist das Bürgeramt Nord.",
            "Sie erreichen uns auf der Mailbox, weil die Schalter heute geschlossen sind.",
            "Am Mittwoch bleibt das Amt wegen einer internen Schulung den ganzen Nachmittag zu.",
            "Vormittags waren wir noch da, ab dreizehn Uhr aber nicht mehr.",
            "Am Donnerstag öffnen wir wieder von acht bis zwölf und von vierzehn bis achtzehn Uhr.",
            "Pässe holen Sie bitte an Schalter drei ab, nicht an Schalter eins.",
            "Bringen Sie das alte Dokument mit.",
            "Termine vergeben wir nur telefonisch, nicht per E-Mail.",
            "Für Führerscheine ist Schalter fünf zuständig.",
            "Vielen Dank für Ihren Anruf.",
          ],
          rf: {
            prompt: "Am Mittwoch bleibt das Bürgeramt nachmittags geschlossen.",
            correct: "richtig",
            explanation: "Wegen einer Schulung ist das Amt am Mittwoch den ganzen Nachmittag zu.",
          },
          mc: {
            prompt: "Wo holt man den Pass ab?",
            a: "an Schalter eins",
            b: "an Schalter drei",
            c: "an Schalter fünf",
            correct: "b",
            explanation: "Pässe gibt es an Schalter drei. Schalter fünf ist für Führerscheine zuständig.",
          },
        },
        {
          situation: "Sie hören einen Bericht im Radio.",
          speaker: { id: "b", name: "Frau Reber", gender: "f", role: "announcer" },
          scene: "radio",
          lines: [
            "Hier ist der Wetterdienst mit dem Ausblick aufs Wochenende.",
            "Am Samstag zieht von Westen ein Regengebiet über die Stadt.",
            "Der Wind wird stark, und die Temperatur bleibt bei zwölf Grad.",
            "Wer wandern will, sollte die Jacke einpacken und den Ausflug lieber verschieben.",
            "Am Sonntag wird es freundlicher.",
            "Die Wolken reißen auf, und die Sonne zeigt sich am Nachmittag.",
            "Dann sind sechzehn Grad möglich.",
            "In der Nacht zum Montag bleibt es trocken.",
            "Für den Markt am Sonntagmorgen ist das eine gute Nachricht.",
            "Den Schirm brauchen Sie vor allem am Samstag.",
          ],
          rf: {
            prompt: "Der Text ist ein Wetterbericht.",
            correct: "richtig",
            explanation: "Es geht um Regen, Wind, Sonne und Temperaturen am Wochenende.",
          },
          mc: {
            prompt: "Wie wird das Wetter am Samstag?",
            a: "Regengebiet und starker Wind",
            b: "Sonne am Nachmittag",
            c: "trocken und sechzehn Grad",
            correct: "a",
            explanation: "Der Samstag bringt ein Regengebiet und starken Wind. Sonne und sechzehn Grad gelten für den Sonntag.",
          },
        },
        {
          situation: "Sie hören eine Nachricht auf der Mailbox.",
          speaker: { id: "c", name: "Jonas", gender: "m", role: "character" },
          scene: "phone",
          lines: [
            "Hi, hier ist Jonas. Ich stehe gerade vor der Halle, und die Schlange ist lang.",
            "Unser Konzert beginnt um zwanzig Uhr, nicht um neunzehn Uhr, wie auf dem alten Plakat steht.",
            "Deine Karte liegt an der Abendkasse unter deinem Nachnamen. Ich habe sie nicht bei mir.",
            "Bring bitte den Ausweis mit, sonst geben sie die Karte nicht heraus.",
            "Ich warte nicht in der Schlange, sondern im Foyer neben dem Getränkestand.",
            "Wenn du den Bus nimmst, steig an der Haltestelle Park aus.",
            "Ruf kurz an, falls du dich verspätest. Bis gleich.",
          ],
          rf: {
            prompt: "Der Text ist eine Radiosendung.",
            correct: "falsch",
            explanation: "Jonas spricht auf die Mailbox einer Freundin oder eines Freundes. Es ist keine Sendung.",
          },
          mc: {
            prompt: "Wo wartet Jonas?",
            a: "in der Schlange",
            b: "an der Abendkasse",
            c: "im Foyer neben dem Getränkestand",
            correct: "c",
            explanation: "Er wartet im Foyer. Die Karte liegt an der Abendkasse, die Schlange lässt er aus.",
          },
        },
        {
          situation: "Sie hören eine Durchsage am Flughafen.",
          speaker: { id: "d", name: "Frau Senn", gender: "f", role: "announcer" },
          scene: "station",
          lines: [
            "Achtung für die Fluggäste aus Palma.",
            "Ihr Gepäck kommt nicht am Band zwei, sondern am Band vier in Halle C an.",
            "Band zwei bleibt heute für einen anderen Flug reserviert.",
            "Bitte nehmen Sie die Koffer zügig vom Band, damit die Halle frei wird.",
            "Ein blauer Koffer ohne Namensschild liegt bereits am Schalter der Fundstelle.",
            "Wer ihn vermisst, meldet sich dort mit dem Ticket.",
            "Die Zollkontrolle für diesen Flug ist in Raum sieben, nicht in Raum drei.",
            "Wir bitten um etwas Geduld, das Band startet in wenigen Minuten.",
          ],
          rf: {
            prompt: "Das Gepäck kommt am Band zwei an.",
            correct: "falsch",
            explanation: "Das Gepäck aus Palma kommt am Band vier. Band zwei ist für einen anderen Flug reserviert.",
          },
          mc: {
            prompt: "Wo liegt der blaue Koffer?",
            a: "am Band vier",
            b: "an der Fundstelle",
            c: "in Raum sieben",
            correct: "b",
            explanation: "Der Koffer ohne Schild liegt an der Fundstelle. Raum sieben ist die Zollkontrolle.",
          },
        },
        {
          situation: "Sie hören einen Hinweis im Radio.",
          speaker: { id: "e", name: "Herr Kruse", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Verbrauchertipp der Woche: Bevor Sie einen Handyvertrag unterschreiben, lesen Sie die Laufzeit genau.",
            "Viele Verträge laufen vierundzwanzig Monate und verlängern sich automatisch.",
            "Sie können oft schon einen Monat vor dem Ende kündigen, nicht erst am letzten Tag.",
            "Achten Sie auf die Kosten für Daten im Ausland.",
            "Ein günstiger Tarif im Inland kann im Urlaub teuer werden.",
            "Fragen Sie nach einer schriftlichen Bestätigung und heben Sie die E-Mail auf.",
            "Unterschreiben Sie nicht sofort im Laden, nehmen Sie die Unterlagen mit nach Hause.",
            "Ein Vergleich mit zwei anderen Anbietern lohnt sich fast immer.",
          ],
          rf: {
            prompt: "Man soll den Vertrag sofort im Laden unterschreiben.",
            correct: "falsch",
            explanation: "Der Tipp sagt das Gegenteil: Unterlagen mit nach Hause nehmen und nicht sofort unterschreiben.",
          },
          mc: {
            prompt: "Wann kann man den Vertrag oft kündigen?",
            a: "einen Monat vor dem Ende",
            b: "am letzten Tag",
            c: "nach vierundzwanzig Monaten automatisch",
            correct: "a",
            explanation: "Gekündigt werden kann oft einen Monat vor dem Ende, nicht erst am letzten Tag.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie hören eine Führung durch ein Fußballstadion.",
      speaker: { id: "bode", name: "Herr Bode", gender: "m", role: "character" },
      lines: [
        "Herzlich willkommen im Stadion der Blauweißen, mein Name ist Bode und ich führe Sie heute durch die Arena.",
        "Wir treffen uns immer hier am Fanshop, nicht an der Kasse und auch nicht auf dem Parkplatz, weil es dort zu laut und zu voll wird.",
        "Bitte bleiben Sie bei der Gruppe, die Wege sind lang und ähneln sich.",
        "Die Führung dauert neunzig Minuten.",
        "Wer nur dreißig Minuten Zeit hat, kann später die kurze Runde am Nachmittag nehmen.",
        "Drei Stunden wären zu viel, das schaffen selbst unsere Stammgäste nicht an einem Stück.",
        "Wir gehen zuerst in den Rang, dann zum Rasenrand und am Ende ins Museum.",
        "Fotos vom Rasen sind erlaubt, solange Sie das Spielfeld nicht betreten.",
        "Wasserflaschen dürfen Sie mitnehmen, bitte aber verschlossen.",
        "Große Taschen müssen in die Schließfächer, die stehen links neben dem Eingang.",
        "Im Stadioninneren sind große Taschen verboten, das ist eine klare Regel der Sicherheit.",
        "Das Museum ist auch montags geöffnet, nicht nur am Spieltag.",
        "Im Winter machen wir keine Pause, die Ausstellung bleibt geheizt und hell.",
        "Kinder bis zwölf Jahre zahlen im Museum nichts, Erwachsene lösen eine kleine Karte extra, wenn sie ohne Führung kommen.",
        "Im Ticket für diese Tour ist die Umkleidekabine enthalten.",
        "Sie dürfen den Gang betreten, aber nicht auf die Bänke steigen.",
        "Ein Getränk ist nicht im Preis, das holen Sie sich später an der Theke.",
        "Ein Abendessen bieten wir nicht an, der Imbiss schließt um achtzehn Uhr.",
        "Unterwegs erzähle ich von dem Sturmspiel, bei dem das Dach geflattert hat, und von der Nacht, in der die Mannschaft hier Meister wurde.",
        "Bitte fragen Sie jederzeit.",
        "Am Schluss haben Sie zehn Minuten für den Fanshop.",
        "Wer den Bus zurück braucht, fährt von der Haltestelle direkt vor dem Parkplatz, alle zwanzig Minuten.",
        "Wenn jemand die Treppe nicht gehen kann, sagen Sie mir Bescheid, es gibt einen Aufzug bis in den zweiten Rang.",
        "Viele Gäste fragen, ob man die Kabine der gegnerischen Mannschaft auch sieht. Heute nicht, dort wird gerade gereinigt.",
        "Dafür zeige ich Ihnen die Pressetribüne und das kleine Studio, in dem die Interviews nach dem Spiel entstehen.",
        "Bitte fassen Sie die Mikrofone nicht an.",
        "Wer ein Trikot kaufen möchte, findet die Größen im Fanshop, nicht im Museum.",
        "Und wenn es regnet, bleiben wir trotzdem im Zeitplan, die meisten Wege liegen unter dem Dach.",
        "Nur der Blick auf den Rasen ist dann etwas nass, ziehen Sie die Jacke an.",
        "Noch einmal zur Erinnerung: neunzig Minuten, Treffpunkt Fanshop, große Taschen bleiben draußen, das Museum hat auch montags auf, und die Umkleidekabine gehört zur Tour.",
        "Ich wünsche Ihnen einen schönen Rundgang.",
      ],
      items: [
        {
          prompt: "Wie lange dauert die Führung?",
          a: "dreißig Minuten",
          b: "neunzig Minuten",
          c: "drei Stunden",
          correct: "b",
          explanation: "Die Tour dauert neunzig Minuten. Dreißig Minuten sind nur die kurze Nachmittagsrunde.",
        },
        {
          prompt: "Wo treffen sich die Gruppen?",
          a: "am Fanshop",
          b: "an der Kasse",
          c: "auf dem Parkplatz",
          correct: "a",
          explanation: "Der Treffpunkt ist der Fanshop. Kasse und Parkplatz werden als zu voll abgelehnt.",
        },
        {
          prompt: "Was ist im Stadioninneren verboten?",
          a: "Fotos vom Rasen",
          b: "Wasserflaschen",
          c: "große Taschen",
          correct: "c",
          explanation: "Große Taschen sind innen verboten. Fotos vom Rasen und verschlossene Wasserflaschen sind erlaubt.",
        },
        {
          prompt: "Wann ist das Museum geöffnet?",
          a: "auch montags",
          b: "nur am Spieltag",
          c: "im Winter nie",
          correct: "a",
          explanation: "Das Museum hat auch montags und im Winter geöffnet, nicht nur am Spieltag.",
        },
        {
          prompt: "Was ist im Ticket der Tour enthalten?",
          a: "ein Getränk",
          b: "die Umkleidekabine",
          c: "das Abendessen",
          correct: "b",
          explanation: "Die Umkleidekabine gehört zur Tour. Getränk und Abendessen sind nicht im Preis.",
        },
      ],
    },
    t3: {
      situation: "Sie hören ein Gespräch an einer Straßenbahnhaltestelle. Ein Rentner und eine Studentin sprechen über ein Zimmer.",
      speakers: [
        { id: "lind", name: "Herr Lind", gender: "m", role: "character" },
        { id: "mira", name: "Mira", gender: "f", role: "character" },
      ],
      lines: [
        { speaker: "mira", text: "Die Linie zwölf kommt schon wieder zu spät, und ich werde nervös, weil ich morgen eine Prüfung schreibe. Wenn wir noch lange warten, wird der Nachmittag wirklich eng." },
        { speaker: "lind", text: "Das kenne ich gut. Früher bin ich mit dieser Bahn zur Frühschicht gefahren, und auch damals hat sie gern Verspätung gehabt. Heute habe ich zum Glück keine Uhr im Nacken." },
        { speaker: "mira", text: "Ich lese die Zettel an der Säule. Meine Untermiete endet bald, und ab dem nächsten Monat suche ich ein ruhiges Zimmer in der Nähe der Hochschule." },
        { speaker: "lind", text: "Bei mir ist ein Zimmer frei, seit mein Sohn nach Hamburg gezogen ist. Ich lebe allein in der Dreizimmerwohnung und nutze den Raum kaum noch, außer für Kartons." },
        { speaker: "mira", text: "Was würde das Zimmer kosten? Ich studiere und kann keine hohe Miete zahlen, sonst reicht das Geld für Essen und die Monatskarte nicht." },
        { speaker: "lind", text: "Ich hätte gern zweihundertachtzig Euro warm, das Internet ist dabei. Einmal in der Woche sollten Sie mir beim Einkaufen helfen, die Taschen sind mir zu schwer." },
        { speaker: "mira", text: "Samstags kann ich einkaufen gehen, das passt gut zu meinem Plan. Mittwochabends habe ich einen Kurs an der Hochschule und kann an dem Tag nicht helfen." },
        { speaker: "lind", text: "Das Zimmer ist möbliert, Bett und Schreibtisch stehen schon darin. Die Waschmaschine steht in der Küche, und das Bad benutzen wir gemeinsam, nicht getrennt." },
        { speaker: "mira", text: "Dürfen Freunde mich besuchen? Ich möchte leise sein und Sie nicht stören, wenn Sie früh schlafen gehen." },
        { speaker: "lind", text: "Besuch ist bis zweiundzwanzig Uhr in Ordnung. Übernachten soll im ersten Monat aber niemand, damit wir uns erst aneinander gewöhnen." },
        { speaker: "mira", text: "Tiere habe ich keine, nur ein paar Bücher und eine Lampe. Ist leise Musik am Abend für Sie ein Problem, oder geht das in meinem Zimmer?" },
        { speaker: "lind", text: "Musik nach zehn Uhr bitte nicht, und Haustiere möchte ich wirklich nicht. Ich höre schlecht und brauche abends Ruhe im Wohnzimmer." },
        { speaker: "mira", text: "Diese Woche kann ich nicht umziehen, die Prüfung ist wichtig. Frühestens am Ersten des nächsten Monats hätte ich Zeit, die Kisten zu holen." },
        { speaker: "lind", text: "Die Miete überweisen Sie bitte auf mein Konto. Bargeld möchte ich nicht im Haus haben, das fühlt sich für mich unsicher an." },
        { speaker: "mira", text: "Wie weit ist die Wohnung von dieser Haltestelle entfernt? Ich möchte ungern jeden Morgen noch einen Bus zusätzlich nehmen." },
        { speaker: "lind", text: "Acht Minuten zu Fuß, ohne Steigung. Dienstags vormittags bin ich oft im Seniorentreff, dann ist die Wohnung still und Sie können in Ruhe lernen." },
        { speaker: "mira", text: "Darf ich das Zimmer am Donnerstag ansehen? Ich würde meinen Ausweis mitbringen und auch kurz den Flur und die Küche sehen." },
        { speaker: "lind", text: "Donnerstag um sechzehn Uhr passt gut. Ich schreibe Ihnen meine Nummer auf diesen Zettel, falls die Bahn Sie noch einmal ausbremst." },
        { speaker: "mira", text: "Da kommt endlich die Bahn. Ich freue mich auf die Besichtigung und überlege mir bis dahin, wie ich den Schreibtisch ans Fenster stellen würde." },
        { speaker: "lind", text: "Gut, dann bis Donnerstag an der gleichen Haltestelle. Ziehen Sie sich warm an, der Hausflur ist im Winter ziemlich kühl und der Aufzug fällt oft aus." },
      ],
      items: [
        { prompt: "Mira sucht ab dem nächsten Monat ein Zimmer.", correct: "richtig", explanation: "Ihre Untermiete endet, und sie braucht ab dem nächsten Monat ein Zimmer nahe der Hochschule." },
        { prompt: "Herr Lind wohnt noch mit seinem Sohn zusammen.", correct: "falsch", explanation: "Der Sohn ist nach Hamburg gezogen. Herr Lind lebt allein." },
        { prompt: "Das freie Zimmer ist möbliert.", correct: "richtig", explanation: "Bett und Schreibtisch stehen schon im Zimmer." },
        { prompt: "Die Miete soll bar gezahlt werden.", correct: "falsch", explanation: "Herr Lind möchte eine Überweisung und kein Bargeld im Haus." },
        { prompt: "Übernachtungsgäste sind im ersten Monat nicht erlaubt.", correct: "richtig", explanation: "Besuch bis zweiundzwanzig Uhr ist in Ordnung, übernachten soll im ersten Monat niemand." },
        { prompt: "Mira will noch in dieser Woche einziehen.", correct: "falsch", explanation: "Wegen der Prüfung kann sie frühestens am Ersten des nächsten Monats umziehen." },
        { prompt: "Die beiden verabreden eine Besichtigung.", correct: "richtig", explanation: "Sie wollen sich am Donnerstag um sechzehn Uhr das Zimmer ansehen." },
      ],
    },
    t4: {
      situation: "Sie hören eine Diskussion in der Radiosendung Zürich am Mittag. Es geht um Wohnen gegen Hilfe.",
      speakers: [
        { id: "meier", name: "Frau Meier", gender: "f", role: "moderator", accent: "ch" },
        { id: "althaus", name: "Herr Althaus", gender: "m", role: "guest" },
        { id: "kunz", name: "Lea Kunz", gender: "f", role: "guest" },
      ],
      options: [
        { id: "a", label: "Frau Meier" },
        { id: "b", label: "Herr Althaus" },
        { id: "c", label: "Lea Kunz" },
      ],
      example: {
        prompt: "Das Publikum in Zürich wird zur Sendung begrüßt.",
        correct: "a",
        explanation: "Frau Meier eröffnet Zürich am Mittag und begrüßt die Zuhörenden.",
      },
      lines: [
        { speaker: "meier", text: "Grüezi miteinander, hier ist Zürich am Mittag. Ich bin Vera Meier und begrüße alle, die in der Stadt oder am See zuhören. Heute sprechen wir über Wohnen gegen Hilfe, also über Zimmer, die nicht vor allem Geld kosten sollen. Die Sendung läuft live, Zuschriften lesen wir nicht zwischendurch vor." },
        { speaker: "althaus", text: "Viele ältere Menschen bleiben nach dem Auszug der Kinder in großen Wohnungen. Ein Zimmer steht leer, der Einkauf und der Garten werden aber schwerer. Ein junger Mensch kann genau dort anpacken, und beide Seiten gewinnen etwas Alltägliches." },
        { speaker: "kunz", text: "Ich heiße Lea und wohne seit Oktober bei Frau Huber in Wiedikon. Ich habe ein eigenes Zimmer und einen Schlüssel, den ich nicht abgeben muss, wenn ich abends aus der Bibliothek komme. Das war mir von Anfang an wichtig, sonst fühle ich mich wie ein Gast." },
        { speaker: "meier", text: "Wie ist das mit dem Geld geregelt? Müssen Studierende eine normale Miete zahlen, oder sieht das Modell in der Beratung anders aus?" },
        { speaker: "althaus", text: "Oft ist die Miete sehr niedrig oder fällt ganz weg. Dafür steht im Vertrag eine feste Stundenzahl pro Woche. Ein Probemonat gehört in diese schriftliche Vereinbarung, damit beide ohne langen Streit aussteigen können, wenn die Chemie nicht stimmt." },
        { speaker: "kunz", text: "Ich zahle hundertfünfzig Franken für Strom und Internet, eine Miete verlangt Frau Huber nicht. Zweimal in der Woche koche ich, und den Abfall bringe ich hinunter. Mehr hat sie nicht von mir erwartet, und das kann ich halten." },
        { speaker: "meier", text: "Und wenn es im Alltag trotzdem knirscht? Wer schlichtet dann, die Nachbarn oder eine Stelle?" },
        { speaker: "althaus", text: "Bevor wir zwei Menschen zusammenbringen, sieht sich die Stadt die Wohnung an. Wenn es später Streit gibt, vermittelt unsere Beratungsstelle und setzt sich mit beiden an einen Tisch. Nicht jeder Haushalt passt, das sagen wir auch offen, bevor jemand unterschreibt." },
        { speaker: "kunz", text: "In meiner alten Wohngemeinschaft war das Lernen schwer, weil immer jemand im Gang telefoniert hat. Jetzt ist es ruhig, und ich schaffe mehr für die Prüfungen. Schwierig bleibt nur, Freunde spät abends einzuladen, das möchte Frau Huber nicht." },
        { speaker: "meier", text: "Sie hören von beiden Seiten, dass die Regeln klar sein sollen. Wer uns schreiben will, kann bis Freitag eine E-Mail an die Redaktion schicken. Die Adresse steht auf unserer Seite, länger nehmen wir Zuschriften zu diesem Thema nicht an." },
        { speaker: "kunz", text: "Ich würde es wieder machen, aber nur mit klaren Aufgaben. Ich bin keine Pflegekraft. Ich koche, ich gehe einkaufen, und ich leiste Gesellschaft beim Tee. Das reicht, und das kann ich neben dem Studium schaffen, ohne mich zu verlieren." },
        { speaker: "althaus", text: "Genau so muss man die Aufgaben benennen, am besten in einer Liste. Wer Nachtdienst hat oder ein großes Haustier mitbringt, sollte das vorher sagen. Sonst scheitert die Wohnung in der zweiten Woche, und alle sind enttäuscht." },
        { speaker: "meier", text: "Nach einer kurzen Musik nennen wir die Telefonnummer der Beratung noch einmal langsam. Die folgende Sendung beschäftigt sich mit Stadtgärten, nicht noch einmal mit dem Wohnen. Bleiben Sie so lange dran." },
        { speaker: "althaus", text: "Die Beratung ersetzt kein Pflegeheim und keinen Spitexdienst. Wir prüfen, ob Heizung, ein Schreibtisch und ein abschließbares Zimmer da sind. Wer Pflege rund um die Uhr braucht, ist bei diesem Modell an der falschen Adresse." },
        { speaker: "kunz", text: "Das sehe ich genauso. Frau Huber ist fit, sie geht allein zum Markt. Ich helfe beim Tragen der Taschen, ich koche nicht für eine kranke Person, und das war vom ersten Kaffee an abgesprochen." },
        { speaker: "meier", text: "Damit das Angebot freiwillig bleibt: Niemand muss unterschreiben, nur weil ein Zimmer leer steht. Hörerinnen und Hörer erreichen uns diese Woche per E-Mail, der Freitag ist der letzte Tag dafür." },
        { speaker: "kunz", text: "Seit ich dort wohne, habe ich abends mehr Zeit für die Übungsblätter. Ich fahre nicht mehr quer durch die Stadt in eine laute WG. Das allein ist für mein Studium schon ein Gewinn, den ich nicht wieder hergeben möchte." },
        { speaker: "althaus", text: "Im Vertrag sollte auch stehen, was in den Ferien gilt. Fährt die Studentin drei Wochen weg, muss das kein Streit werden, wenn die Wochen vorher auf dem Papier stehen. Urlaub ist erlaubt, er darf nur nicht überraschen." },
        { speaker: "meier", text: "Lea, würden Sie einer Kommilitonin heute zu diesem Schritt raten, oder erst nach einer Bedenkzeit?" },
        { speaker: "althaus", text: "Ich ergänze kurz zur Prüfung der Zimmer: Tageslicht und Heizung müssen in Ordnung sein. Ein dunkles Kämmerchen ohne Fenster vermitteln wir nicht, auch wenn die Miete bei null liegt und die Lage perfekt scheint." },
        { speaker: "kunz", text: "Ich rate dazu, aber erst nach einem zweiten Kaffee, nicht am ersten Abend unterschreiben. Ich habe Frau Huber zweimal besucht, bevor ich den Schlüssel genommen habe. Das hat uns beiden die Angst genommen." },
        { speaker: "meier", text: "Herr Althaus, eine letzte praktische Auskunft für die Leute am Radio, bevor wir die Nummer einblenden." },
        { speaker: "althaus", text: "Niemand soll am ersten Tag unterschreiben. Wer will, kommt zu einem ruhigen Gespräch in die Beratungsstelle am Helvetiaplatz. Dort liegen Musterverträge, und man kann in Ruhe Fragen stellen, ohne dass schon ein Zimmer versprochen ist." },
        { speaker: "kunz", text: "Wer unsicher ist, soll die eigenen Grenzen laut sagen. Ein Zimmer ist kein Gefängnis, und Hilfe ist kein unbegrenzter Auftrag. Ich sage auch mal nein, wenn ich eine Prüfung habe, und Frau Huber akzeptiert das." },
        { speaker: "meier", text: "Ich danke Ihnen beiden für die klaren Bilder aus dem Alltag und aus der Beratung. Damit endet Zürich am Mittag. Nächste Woche hören Sie uns wieder, dann wirklich mit dem Stadtgarten. Machen Sie es gut." },
        { speaker: "althaus", text: "Danke für die Einladung. Wer ein Zimmer anbieten will, soll vorher mit den eigenen Kindern sprechen, damit später niemand überrascht im Flur steht. Das erspart vielen Familien einen unnötigen Konflikt." },
      ],
      items: [
        { prompt: "Nach dem Auszug der Kinder bleiben oft Zimmer unbenutzt.", correct: "b", explanation: "Herr Althaus beschreibt große Wohnungen älterer Menschen, in denen ein Zimmer leer steht." },
        { prompt: "Zur Wohnung gibt es einen eigenen Schlüssel.", correct: "c", explanation: "Lea erzählt, dass sie einen Schlüssel hat und ihn abends nicht abgeben muss." },
        { prompt: "Eine Probezeit soll schriftlich festgehalten werden.", correct: "b", explanation: "Herr Althaus sagt, ein Probemonat gehöre in die schriftliche Vereinbarung." },
        { prompt: "In der früheren Wohngemeinschaft war konzentriertes Arbeiten schwieriger.", correct: "c", explanation: "Lea vergleicht die laute WG mit dem ruhigen Zimmer, in dem sie besser für Prüfungen lernt." },
        { prompt: "Die Moderatorin setzt für Post an die Redaktion den Freitag als letzte Frist.", correct: "a", explanation: "Frau Meier nennt den Freitag als letzten Tag für E-Mails an die Redaktion." },
        { prompt: "Bei Konflikten schaltet sich eine Beratungsstelle ein.", correct: "b", explanation: "Herr Althaus sagt, die Beratungsstelle vermittle, wenn es Streit gibt." },
        { prompt: "Besuch bis spät in die Nacht ist in der Wohnung unerwünscht.", correct: "c", explanation: "Lea sagt, Frau Huber möchte nicht, dass sie Freunde spät abends einlädt." },
        { prompt: "Eine spätere Folge der Sendung behandelt Gärten in der Stadt.", correct: "a", explanation: "Frau Meier kündigt an, dass die folgende Sendung sich mit Stadtgärten beschäftigt." },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Ein Semester in Riedwil",
      body: `Als ich im August den Zug nach Riedwil bestieg, dachte ich, ein Semester in der Schweiz sei vor allem eine Frage der Berge. Die Berge sah ich dann am Wochenende. Unter der Woche lernte ich eine Kleinstadt kennen, in der um halb acht die Bäckerei schon nach Hefe roch und die Schülerinnen mit dem Velo zur Schule fuhren.

Ich wohnte bei der Familie Keller. Die beiden Kinder, Mia und Joel, nahmen mich am ersten Abend mit zum See und erklärten mir, welche Wörter bei ihnen anders klingen. Hochdeutsch verstanden mich alle. Der Dialekt in der Pause war am Anfang ein Rätsel. Nach sechs Wochen erkannte ich wenigstens, wann jemand ja sagte und wann er nur höflich lächelte.

Mein Zimmer zahlte ein Stipendium der Hochschule. Essen, Shampoo und die Fahrkarte bestritt ich selbst. Die Einzelfahrten in die Nachbarstadt waren teuer, deshalb kaufte ich eine Monatskarte und fuhr damit auch zum Training. Meine Eltern schickten Pakete mit Tee, aber keine Miete.

Samstags arbeitete ich in der Bäckerei am Markt. Ich stellte Bretzel in Körbe und lernte, Brötchen nicht zu fest zu drücken. Die Chefin hieß Frau Odermatt und mochte keine Hektik. Dafür durfte ich um zwölf gehen, wenn der Ansturm vorbei war. Französisch habe ich dort nicht gesprochen. Riedwil liegt in einem deutschsprachigen Kanton, und die Kundschaft wollte ihr Brot auf Schweizerdeutsch bestellen.

Die Schule begann um sieben Uhr vierzig. Das war früh, aber der Weg dauerte nur zwölf Minuten. Einmal verpasste ich den Test, weil ich die Glocke mit der Kirchturmuhr verwechselte. Die Lehrerin ließ mich nachschreiben, nachdem ich den Grund erklärt hatte.

Ich vermisste scharfes Essen und lange Abende in meiner alten WG. Dafür lernte ich, pünktlich zu sein und um Hilfe zu bitten, ohne mich zu schämen. Im Sommer möchte ich wiederkommen, nicht für ein weiteres Semester, sondern für sechs Wochen Arbeit in derselben Bäckerei. Frau Odermatt hat schon ja gesagt, wenn ich den Dialekt bis dahin ein bisschen besser verstehe.`,
      example: {
        prompt: "Die Autorin hat ein ganzes Jahr in Riedwil gelebt.",
        correct: "falsch",
        explanation: "Sie beschreibt ein Semester, nicht ein ganzes Jahr.",
      },
      items: [
        { prompt: "In der Gastfamilie leben zwei Kinder.", correct: "richtig", explanation: "Mia und Joel sind die beiden Kinder der Familie Keller." },
        { prompt: "Im Alltag hat sie vor allem Französisch gesprochen.", correct: "falsch", explanation: "Riedwil ist deutschsprachig. Französisch hat sie dort nicht gesprochen." },
        { prompt: "Samstags hat sie in einer Bäckerei gearbeitet.", correct: "richtig", explanation: "Sie stellte samstags Bretzel in Körbe und ging um zwölf." },
        { prompt: "Die Eltern haben das Zimmer vollständig bezahlt.", correct: "falsch", explanation: "Das Zimmer zahlte ein Stipendium. Die Eltern schickten Tee, keine Miete." },
        { prompt: "Der Dialekt war für sie am Anfang schwer.", correct: "richtig", explanation: "Hochdeutsch klappte, der Dialekt in der Pause war zunächst ein Rätsel." },
        { prompt: "Sie möchte nicht noch einmal in die Schweiz.", correct: "falsch", explanation: "Im Sommer will sie für sechs Wochen in dieselbe Bäckerei zurück." },
      ],
    },
    t2: {
      a: {
        title: "Leinwand unter den Platanen",
        body: `Im Park am Mühlenweiher steht seit drei Sommern eine Leinwand zwischen den Platanen. Das Freiluftkino beginnt nicht nach der Uhr, sondern wenn es dunkel genug ist. Im Juni kann das nach halb zehn sein, im August schon früher. Wer um acht kommt, sichert sich einen Platz auf der Wiese, verpasst aber nicht den Anfang, solange noch helles Licht auf der Fläche liegt.

Mitbringen soll man eine Decke und etwas gegen Mücken. Stühle verleiht der Verein für zwei Euro, sie sind keine Pflicht. Glasflaschen bleiben draußen, weil Scherben im Gras gefährlich sind. Wasser und Saft gibt es am Stand, Popcorn auch, aber erst ab der Pause.

Diese Woche läuft eine Komödie über eine falsch gelieferte Hochzeitstorte, kein Krimi. Bei Regen ziehen die Vorführer das Bild in das große Zelt neben der Bühne. Der Film fällt also nicht aus, nur der Blick in den Himmel. Geld zurück gibt es nur, wenn der Generator streikt. Das ist in drei Jahren einmal passiert.

Karten im Vorverkauf sind zwei Euro günstiger als an der Abendkasse. Kinder unter sechs Jahren zahlen nichts, sollten aber leise sein, sobald der Ton startet. Hunde bleiben an der Leine und hinter der letzten Reihe. Wer helfen will, meldet sich als Abendhelfer: Taschenlampen verteilen, Decken einsammeln, den Weg markieren. Dafür gibt es einen Gutschein für die nächste Vorstellung, keinen Lohn.

Der Verein bittet darum, den Rasen nicht mit Picknickgrills zu belasten. Eine Thermoskanne ist willkommen, offenes Feuer nicht. Nach dem Abspann bleibt das Licht noch zehn Minuten an, damit niemand die Schuhe im Dunkeln sucht.`,
        items: [
          {
            prompt: "Wann startet die Vorstellung?",
            a: "wenn es dunkel genug ist",
            b: "immer pünktlich um acht",
            c: "nur wenn es regnet",
            correct: "a",
            explanation: "Das Kino beginnt, wenn es dunkel genug ist, nicht nach einer festen Uhrzeit.",
          },
          {
            prompt: "Was sollen die Gäste mitbringen?",
            a: "eine Decke",
            b: "einen eigenen Stuhl als Pflicht",
            c: "Glasflaschen für den Stand",
            correct: "a",
            explanation: "Erwünscht ist eine Decke. Stühle kann man leihen, Glasflaschen sind verboten.",
          },
          {
            prompt: "Was passiert bei Regen?",
            a: "Die Vorstellung wird abgesagt.",
            b: "Der Film läuft im Zelt.",
            c: "Jede Karte wird sofort erstattet.",
            correct: "b",
            explanation: "Bei Regen kommt die Leinwand ins Zelt. Geld zurück gibt es nur, wenn der Generator ausfällt.",
          },
        ],
      },
      b: {
        title: "Bevor die Stadt aufwacht",
        body: `Lina Kranz ist Bäckerin in der dritten Generation, und ihr Tag beginnt um drei Uhr, nicht um sieben. Die Lehre hat drei Jahre gedauert. In der ersten Woche dachte sie, der Duft sei romantisch. In der zweiten Woche taten ihr die Schultern weh. Geblieben ist beides: der Stolz auf eine krosse Kruste und der Respekt vor Leuten, die den Ofen wirklich kennen.

In der Backstube entsteht nicht nur das tägliche Brot. Für den Sonntag bestellen Familien Kuchen, den Lina am Samstagabend vorbereitet und am Morgen nur noch fertig bäckt. Ihr größter Erfolg ist aber kein Kuchen, sondern das Kornbrot mit Sonnenblumenkernen. Es liegt um acht oft schon aus. Wer zu spät kommt, nimmt das einfache Weizenbrot und ist ein bisschen enttäuscht.

Die Preise sind gestiegen, weil Butter und Energie mehr kosten. Manche Kundinnen sagen das laut an der Theke. Lina erklärt dann die Rechnung, ohne sich zu entschuldigen, und bietet das kleinere Brötchen an. Wegwerfen will sie weniger als früher. Was am Abend übrig ist, geht an die Tafel, nicht in die Tonne.

Ein Supermarkt hat zwei Straßen weiter einen Backautomaten aufgestellt. Lina fürchtet ihn weniger als erwartet. Die Leute holen sich dort ein schnelles Brötchen, kommen aber für das Kernbrot und für ein Gespräch zurück. Samstag ist der lauteste Tag. Unter der Woche kennt sie die Namen und die Hunde.

Aufgeben möchte sie den Laden nicht. Sie sucht eine Auszubildende, die um drei Uhr wirklich kommt und nicht nur den Duft mag. Wer die Lehre schafft, lernt Teig, Kunden und den Mut, eine ruhige Straße gegen eine billige Maschine zu verteidigen.`,
        items: [
          {
            prompt: "Wie lange hat die Ausbildung gedauert?",
            a: "ein Jahr",
            b: "drei Jahre",
            c: "sieben Jahre",
            correct: "b",
            explanation: "Im Text steht, die Lehre habe drei Jahre gedauert.",
          },
          {
            prompt: "Was ist besonders begehrt?",
            a: "der Sonntagskuchen",
            b: "das kleine Weizenbrötchen",
            c: "das Brot mit Sonnenblumenkernen",
            correct: "c",
            explanation: "Das Kornbrot mit Sonnenblumenkernen ist um acht oft schon ausverkauft.",
          },
          {
            prompt: "Warum ist das Backwerk teurer geworden?",
            a: "weil der Supermarkt die Preise vorschreibt",
            b: "weil Butter und Energie mehr kosten",
            c: "weil Lina weniger verkauft als früher",
            correct: "b",
            explanation: "Der Text nennt höhere Kosten für Butter und Energie als Grund.",
          },
        ],
      },
    },
    t3: {
      ads: [
        { id: "a", title: "Kita Sonneneck", body: "Kinder von zwei bis sechs Jahren sind bei uns willkommen. Wir liegen fünf Minuten vom Bahnhof Nord und haben einen eigenen Garten. Die Betreuung läuft montags bis freitags von sieben bis siebzehn Uhr. Das Essen ist vegetarisch und im Monatsbeitrag enthalten. Ein Platz wird erst nach einem Kennlerngespräch vergeben. Sonntags bleibt das Haus geschlossen." },
        { id: "b", title: "Hort Regenbogen", body: "Wir betreuen Schulkinder von sechs bis zehn Jahren nach dem Unterricht bis sechzehn Uhr. Eine Pädagogin macht die Hausaufgaben mit den Kindern in einem ruhigen Raum. Es gibt ein warmes Essen und einen Garten hinter dem Haus. Der Hort liegt an der Linie vier, Haltestelle Eiche. Plätze gibt es ab August. Die Anmeldung läuft über das Büro, bitte mit dem letzten Zeugnis." },
        { id: "c", title: "Abendstern für Babys", body: "Eltern mit Spätdienst finden bei uns Betreuung für Babys von sechs bis achtzehn Monaten. Die Zeit ist fest: achtzehn bis zweiundzwanzig Uhr, montags bis donnerstags. Zwei Fachkräfte bleiben wach, die Kinder schlafen in eigenen Betten. Eine Nacht von Freitag auf Samstag bieten wir nicht an. Verträge laufen mindestens drei Monate, kein Einsatz nur für einen einzelnen Abend." },
        { id: "d", title: "Ferien am Badesee", body: "Zwei Wochen im August, vom vierten bis zum fünfzehnten, für Kinder von fünf bis zwölf Jahren. Vormittags schwimmen wir mit einer Aufsicht im See, nachmittags gibt es Werkstatt und Spiele im Zelt. Übernachtung ist nicht dabei, Abholung um sechzehn Uhr am Parkplatz. Die Kosten betragen einhundertachtzig Euro inklusive Essen. Bitte Schwimmflügel mitbringen, wenn das Kind noch unsicher ist." },
        { id: "e", title: "Kita Deux Rives", body: "Vormittags von acht bis zwölf sprechen wir mit den Kindern Französisch, nachmittags nur auf Wunsch. Das Angebot gilt für Kinder von drei bis fünf Jahren. Der Raum liegt im ersten Stock eines Bürgerhauses, ohne eigenen Garten, dafür mit einer Leseecke. Essen bringen die Eltern mit. Anmeldung bis Ende März, die Gruppe hat zwölf Plätze und ist schnell voll." },
        { id: "f", title: "Samstag mit Papa", body: "Väter und andere Bezugspersonen kommen mit Kindern von eins bis drei Jahren. Wir treffen uns jeden Samstag von zehn bis zwölf in der Turnhalle der alten Schule. Es gibt Bälle, Tücher und ein gemeinsames Lied, keine Betreuung ohne erwachsene Begleitung. Der Beitrag ist vier Euro pro Morgen. Eine Anmeldung ist nicht nötig, bitte rutschfeste Socken mitbringen." },
        { id: "g", title: "Krabbelkreis Linde", body: "Babys bis zwölf Monate kommen zusammen mit einer erwachsenen Person. Die Runde dauert dienstags von neun bis zehn Uhr dreißig. Wir singen, legen Decken aus und tauschen Fragen, niemand gibt das Kind ab. Der Raum ist geheizt und hat eine Wickelkommode. Drei Probetreffen sind kostenlos, danach kostet der Monat zwanzig Euro. Sonntags findet der Kreis nicht statt." },
        { id: "h", title: "Springer am selben Tag", body: "Sie brauchen heute zwischen neun und fünfzehn Uhr eine Stunde Aufsicht? Unsere Springerinnen kommen in die Wohnung, mindestens zwei Stunden, höchstens fünf. Nacht und früher Abend sind ausgeschlossen. Die Buchung läuft über die App bis eine Stunde vorher. Erfahrung mit Schulkindern ist die Regel, Säuglinge unter einem Jahr nehmen wir nicht an." },
        { id: "i", title: "Waldnest ohne Haus", body: "Kinder von drei bis sechs Jahren verbringen den Vormittag im Waldstück hinter dem Friedhof. Ein festes Gebäude gibt es nicht, nur einen Bauwagen für extremes Wetter. Der Bus fährt zweimal am Tag, der Weg vom Bahnhof dauert mit dem Bus fünfundzwanzig Minuten. Regenkleidung ist Pflicht. Französisch bieten wir nicht an, die Sprache im Kreis ist Deutsch." },
        { id: "j", title: "Stelle in der Kita Mond", body: "Wir suchen eine Erzieherin mit abgeschlossener Ausbildung für dreißig Stunden in der Woche. Der Dienst beginnt im September und umfasst Früh- und Spätschicht, keine Nächte. Die Bezahlung folgt dem Tarif, ein Zuschuss für die Monatskarte ist möglich. Bewerbungen mit Zeugnissen bitte an die Leitung, nicht an die Elternvertretung. Ein Kitaplatz für eigene Kinder ist mit der Stelle nicht automatisch verbunden." },
      ],
      example: {
        prompt: "Mein Kind ist drei. Ich suche eine Kita nahe am Bahnhof, mit Garten, von morgens bis zum späten Nachmittag.",
        correct: "a",
        explanation: "Die Kita Sonneneck liegt fünf Minuten vom Bahnhof, hat einen Garten und ist bis siebzehn Uhr geöffnet.",
      },
      items: [
        { prompt: "Meine Tochter ist acht. Sie braucht nach der Schule Betreuung bis sechzehn Uhr, und jemand soll die Hausaufgaben mit ihr machen.", correct: "b", explanation: "Der Hort Regenbogen betreut Kinder von sechs bis zehn bis sechzehn Uhr und macht Hausaufgaben." },
        { prompt: "Wir haben Spätdienst. Unser Baby ist acht Monate alt und soll montags bis donnerstags von achtzehn bis zweiundzwanzig Uhr betreut werden.", correct: "c", explanation: "Abendstern betreut Babys genau in diesem Zeitfenster unter der Woche." },
        { prompt: "Im August haben wir zwei Wochen Zeit. Unser Sohn ist neun, schwimmt gern und soll tagsüber ein Programm haben, abends aber zu Hause schlafen.", correct: "d", explanation: "Die Ferien am Badesee dauern zwei Wochen im August, ohne Übernachtung, für Kinder bis zwölf." },
        { prompt: "Unsere Tochter ist vier. Wir möchten, dass sie vormittags auf Französisch betreut wird.", correct: "e", explanation: "Die Kita Deux Rives spricht vormittags Französisch mit Kindern von drei bis fünf Jahren." },
        { prompt: "Ich bin Vater und suche samstags ein Angebot, bei dem ich mit meinem zweijährigen Kind selbst dabei bin.", correct: "f", explanation: "Samstag mit Papa ist eine begleitete Spielgruppe, keine Betreuung ohne Erwachsene." },
        { prompt: "Ich brauche einen Betreuungsplatz am Sonntagvormittag, an dem ich mein Kind abgeben kann.", correct: "0", explanation: "Keine Anzeige bietet eine Abgabe am Sonntagvormittag. Der Samstagskurs und der Krabbelkreis passen nicht." },
        { prompt: "Mein Baby ist sechs Monate alt. Ich möchte in einer Gruppe dabei bleiben und das Kind nicht abgeben.", correct: "g", explanation: "Im Krabbelkreis Linde bleiben die Erwachsenen bei Babys bis zwölf Monate." },
      ],
    },
    t4: {
      question: "Sollen Schulen die Hausaufgaben abschaffen?",
      proposal: "Unser Kollegium schlägt vor, Hausaufgaben ganz abzuschaffen. Der Nachmittag soll zur Erholung, zu Hobbys und zur Familie gehören. Üben soll in der Schule passieren, nicht am Küchentisch.",
      example: {
        name: "Noah",
        body: "Ich bin dafür, die Aufgaben abzuschaffen. In der fünften Klasse saß ich bis zwanzig Uhr an Matheblättern und hatte keine Kraft mehr für den Sportverein. Wenn die Schule üben will, soll sie das in der sechsten Stunde tun.",
        correct: "ja",
        explanation: "Noah unterstützt den Vorschlag und will das Üben in den Schultag legen.",
      },
      comments: [
        { name: "Herr Abbas", body: "Ich bin dagegen. Ohne eine kurze Aufgabe zu Hause vergisst meine Klasse bis Montag, was wir am Freitag gerechnet haben. Zehn Minuten reichen, ein Verbot wäre für das Fach zu hart. Der Nachmittag bleibt trotzdem frei genug für den Bolzplatz. Wer gar nichts wiederholt, kommt im nächsten Test unsicher zurück und verliert die Ruhe im Unterricht.", correct: "nein", explanation: "Herr Abbas will Hausaufgaben behalten und lehnt ein Verbot ab." },
        { name: "Frau Nowak", body: "Ja, weg damit. Bei uns korrigieren oft die Eltern, die Zeit und Ruhe haben. Kinder aus engen Wohnungen sind dann im Nachteil, obwohl sie im Unterricht gut mitdenken. Die Schule soll die Übung selbst anbieten und nicht die Küche zur zweiten Klasse machen. Ein stiller Arbeitsraum am Nachmittag in der Schule wäre gerechter als ein Heft auf dem Küchentisch.", correct: "ja", explanation: "Frau Nowak ist für die Abschaffung, weil sie ungleiche Bedingungen zu Hause sieht." },
        { name: "Tim", body: "Der Vorschlag klingt bequem, aber ich lerne Vokabeln nur, wenn ich sie abends allein wiederhole. In der lauten Klasse geht das nicht, weil immer jemand redet. Bitte nicht alles streichen, höchstens kürzen. Sonst komme ich in der Prüfung nicht hinterher. Eine Seite am Abend hilft mir mehr als eine zusätzliche Stunde Lärm.", correct: "nein", explanation: "Tim möchte Hausaufgaben behalten und lehnt das komplette Streichen ab." },
        { name: "Frau Keller", body: "Ich stimme zu. Als Alleinerziehende schaffe ich es nicht, jeden Abend drei Fächer zu begleiten und danach noch freundlich zu bleiben. Ein Nachmittag ohne Heft wäre für uns eine Erholung und kein Faulenzen. Die Lehrkräfte kennen den Stoff besser als ich. Mein Sohn soll nach sechzehn Uhr Fußball spielen dürfen, ohne ein schlechtes Gewissen wegen offener Aufgaben.", correct: "ja", explanation: "Frau Keller ist einverstanden, weil der Abend sonst zur zweiten Schule wird." },
        { name: "Herr Vogt", body: "Nein. Wer ein Instrument übt, nimmt es auch mit nach Hause. Beim Rechnen soll das genauso sein. Die Schule kann den Einstieg geben, die Sicherheit kommt erst durch Wiederholung am eigenen Tisch. Ein Verbot nimmt den Kindern diese Gewohnheit. Ich sehe in der Nachhilfe, wie schnell Lücken entstehen, wenn zu Hause gar nichts mehr liegt.", correct: "nein", explanation: "Herr Vogt vergleicht Hausaufgaben mit dem Üben eines Instruments und ist dagegen." },
        { name: "Aylin", body: "Endlich sagt das jemand klar. Ich arbeite samstags im Laden meiner Tante und kann unter der Woche nicht noch zwei Stunden schreiben. Wenn die Aufgaben wegfallen, schlafe ich mehr und bin im Unterricht wacher. Das ist für mich der bessere Weg. Meine Noten leiden nicht am Stoff, sondern an Abenden, die schon voll sind.", correct: "ja", explanation: "Aylin befürwortet den Vorschlag, weil neben dem Job keine Zeit für Hefte bleibt." },
        { name: "Frau Sommer", body: "Ich finde den Ton zu absolut. Man kann die Menge begrenzen und trotzdem eine Leseseite aufgeben. Ganz abschaffen würde ich nicht, denn manche Kinder brauchen ein kleines Ziel für den Abend. Der Vorschlag übersieht diesen Mittelweg. Eine klare Obergrenze wäre klüger als ein komplettes Verbot für alle Fächer und alle Altersstufen.", correct: "nein", explanation: "Frau Sommer will Hausaufgaben nicht ganz abschaffen, nur begrenzen." },
      ],
    },
    t5: {
      title: "Ordnung der Sporthalle West",
      body: `Die Sporthalle West ist ein Haus für Vereine, Schulen und einzelne Gruppen. Wer die Regeln kennt, erspart sich Ärger an der Tür.

Geöffnet ist montags bis freitags von sieben bis zweiundzwanzig Uhr. Samstags öffnen wir um neun und schließen um achtzehn Uhr. Sonntags bleibt die Halle zu, auch wenn ein Turnier in der Stadt stattfindet. An Feiertagen gilt der Sonntagsplan.

In der Halle sind nur Hallenschuhe mit heller Sohle erlaubt. Straßenschuhe und Stollen bleiben im Flur. Barfuß spielen ist nicht gestattet, weil der Boden rutschig wird. Wer die Schuhe vergisst, kann einmal ein Paar an der Theke leihen, danach nicht mehr.

Eine halbe Halle bucht man mindestens vierundzwanzig Stunden vorher, online oder an der Theke. Telefonisch nehmen wir keine Reservierung an, weil die Zettel sonst doppelt vergeben werden. Am selben Morgen ist die Fläche nur frei, wenn eine andere Gruppe abgesagt hat.

Kinder unter vierzehn Jahren trainieren nur zusammen mit einer erwachsenen Person. Die Person bleibt in der Halle und schaut nicht nur vom Parkplatz aus zu. Gruppen der Schulen sind ausgenommen, weil dort Lehrkräfte die Aufsicht führen.

Wer absagt, tut das mindestens zwölf Stunden vor dem Termin. Später bleibt die Gebühr stehen. Bei Krankheit genügt eine Nachricht am selben Tag, die Gebühr erlassen wir dann einmal im Halbjahr.

Essen gehört nicht auf das Spielfeld. Wasser in einer verschlossenen Flasche ist erlaubt, Saft und Nüsse nicht. Die Umkleide hat Schließfächer, sie brauchen eine Zwei-Euro-Münze. Die Halle haftet nicht für Wertsachen, die offen auf der Bank liegen.

Der Verbandkasten hängt im Büro neben der Tür, nicht in der Umkleide. Bei einem Unfall informieren Sie die Aufsicht und verlassen die Fläche nicht allein, wenn Ihnen schwindlig ist.`,
      items: [
        {
          prompt: "Wie ist die Halle am Sonntag zugänglich?",
          a: "Sie bleibt geschlossen.",
          b: "Sie ist am Vormittag geöffnet.",
          c: "Sie hat durchgehend geöffnet.",
          correct: "a",
          explanation: "Sonntags und an Feiertagen bleibt die Halle zu.",
        },
        {
          prompt: "Welches Schuhwerk ist in der Halle richtig?",
          a: "Straßenschuhe",
          b: "Hallenschuhe mit heller Sohle",
          c: "barfuß",
          correct: "b",
          explanation: "Erlaubt sind nur Hallenschuhe mit heller Sohle. Barfuß und Straßenschuhe sind ausgeschlossen.",
        },
        {
          prompt: "Wie reserviert man eine halbe Halle?",
          a: "telefonisch am Vorabend",
          b: "mindestens vierundzwanzig Stunden vorher online oder an der Theke",
          c: "am selben Morgen immer an der Tür",
          correct: "b",
          explanation: "Die Buchung erfolgt mindestens vierundzwanzig Stunden vorher online oder an der Theke, nicht per Telefon.",
        },
        {
          prompt: "Was gilt für Kinder unter vierzehn Jahren?",
          a: "Sie dürfen nur mit einer erwachsenen Person trainieren.",
          b: "Sie dürfen die Halle nie betreten.",
          c: "Sie dürfen nur am Sonntag kommen.",
          correct: "a",
          explanation: "Unter vierzehn ist eine erwachsene Aufsicht in der Halle nötig. Schulgruppen mit Lehrkraft sind ausgenommen.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "Deutsch lernen",
      situation: "Ihre Freundin Amina möchte Deutsch lernen. Schreiben Sie ihr eine E-Mail. Geben Sie Tipps, beschreiben Sie Ihre eigene Methode und schlagen Sie vor, zusammen zu üben.",
      bullets: ["Geben Sie Tipps zum Deutschlernen.", "Beschreiben Sie, wie Sie selbst lernen.", "Schlagen Sie vor, gemeinsam zu üben."],
      signals: [
        ["tipp", "wort", "film", "hören", "hoeren", "sprechen"],
        ["methode", "kartei", "jeden tag", "podcast", "heft", "notiz"],
        ["zusammen", "gemeinsam", "treffen", "üben", "ueben", "bibliothek"],
      ],
      structureHint: "Schreiben Sie eine Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
    },
    t2: {
      title: "Sonntags einkaufen",
      situation: "In einem Gästebuch lesen Sie den folgenden Beitrag. Schreiben Sie Ihre Meinung dazu, etwa 80 Wörter. Es gibt keine Leitpunkte.",
      post: {
        author: "Familie Berger",
        date: "3. März",
        time: "18:20",
        text: "Läden sollten am Sonntag geschlossen bleiben. Familien brauchen einen freien Tag ohne Einkaufslisten und ohne den Druck, noch schnell ein Geschäft zu schaffen. Wer arbeitet, soll den Tag für Kinder, Ruhe oder einen Spaziergang haben. Ein offener Supermarkt nimmt genau diese Pause weg.",
      },
      signals: [
        ["meinung", "finde", "dafür", "dagegen", "stimme"],
        ["familie", "sonntag", "frei", "ruhe", "kinder"],
        ["beispiel", "bei uns", "stadt", "laden", "markt"],
        ["vorschlag", "sollte", "besser", "kompromiss", "statt"],
      ],
    },
    t3: {
      title: "Voller Fahrradkeller",
      situation: "Der Fahrradkeller in Ihrem Haus ist so voll, dass kein Rad mehr hineinpasst. Schreiben Sie eine Nachricht an die Hausverwaltung.",
      bullets: ["Beschreiben Sie das Problem im Fahrradkeller.", "Bitten Sie um eine Lösung.", "Schreiben Sie, wann Sie erreichbar sind."],
      signals: [
        ["fahrrad", "keller", "voll", "platz"],
        ["lösung", "loesung", "vorschlag", "raum", "haken"],
        ["erreichbar", "telefon", "abend", "mail"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Sprachcafé",
      boxTitle: "Ein Sprachcafé gründen",
      situation: "Sie und Ihre Partnerin möchten für den Deutschkurs ein Sprachcafé starten. Planen Sie gemeinsam.",
      prompts: ["Wann soll das Café stattfinden?", "Wo treffen wir uns?", "Wen laden wir ein?", "Was brauchen wir an Getränken oder Spielen?"],
      partnerName: "Elena",
      opener: "Hallo! Sollen wir das Sprachcafé am Donnerstagabend machen, oder passt dir ein anderer Tag besser?",
    },
    t2: {
      topicA: {
        id: "medien",
        title: "Sind soziale Medien gut für Freundschaften?",
        talk: [
          "Sind soziale Medien gut für Freundschaften? Ich stelle das Thema kurz vor, erzähle ein Beispiel aus meinem Leben, beschreibe die Lage bei uns, nenne Vorteile und Nachteile und schließe mit meiner Meinung.",
          "Ich benutze selbst zwei Apps, um mit Freunden in meiner Heimat zu schreiben. Letztes Jahr habe ich über eine Gruppe eine alte Schulfreundin wiedergefunden. Wir telefonieren jetzt jede Woche, obwohl wir in verschiedenen Ländern leben. Ohne die App wäre der Kontakt eingeschlafen.",
          "In meiner Stadt sehen viele junge Leute ihre Freunde öfter auf dem Bildschirm als im Café. Ältere Menschen machen weniger mit, manche fühlen sich deshalb ausgeschlossen. In der Familie schicken wir Fotos in eine Gruppe, das finden auch meine Eltern praktisch.",
          "Ein Vorteil ist, dass man schnell Hilfe bekommt und Einladungen nicht vergisst. Ein Nachteil ist, dass Streit in Nachrichten härter wirkt als im Gespräch von Angesicht zu Angesicht. Manche vergleichen sich ständig mit Fotos und werden unglücklich. Ich finde soziale Medien hilfreich, wenn man sie begrenzt und echte Treffen nicht ersetzt.",
          "Zum Schluss: Sie können Freundschaften stützen, aber sie ersetzen kein gemeinsames Essen und kein persönliches Gespräch. Danke fürs Zuhören.",
        ],
      },
      topicB: {
        id: "museen",
        title: "Sollten Museen kostenlos sein?",
        talk: [
          "Sollten Museen kostenlos sein? Ich nenne zuerst das Thema, dann eine eigene Erfahrung, danach die Situation in meiner Stadt, anschließend Vorteile und Nachteile, und am Ende sage ich klar, was ich denke.",
          "Als Schülerin bin ich selten ins Museum gegangen, weil die Karte für unsere Familie teuer war. Einmal im Jahr gab es einen freien Sonntag. Da war es so voll, dass ich die Bilder kaum gesehen habe, aber ich war überhaupt zum ersten Mal dort. Diesen Tag habe ich nicht vergessen.",
          "Bei uns kostet das Stadtmuseum acht Euro, Schüler zahlen die Hälfte. Das Kunsthaus ist teurer. Viele Touristen kommen, Einheimische mit kleinem Einkommen bleiben weg. Die Schulen gehen mit der Klasse, aber nach dem Abschluss hört das oft auf.",
          "Kostenlos wäre ein Vorteil, weil Neugier nicht vom Geld abhängen sollte. Ein Nachteil ist, dass Gebäude, Licht und Löhne bezahlt werden müssen. Wenn niemand zahlt, fehlen Reparaturen oder die Öffnungszeiten werden kürzer. Ich finde einen freien Tag pro Woche sinnvoll, dazu einen kleinen Preis an den anderen Tagen, mit Ermäßigung für Schüler und Rentner.",
          "So bleiben die Häuser offen, und mehr Menschen kommen ohne Druck. Ein ganz freier Eintritt für alle wäre schön, aber nur wenn die Stadt das Geld wirklich ersetzt. Danke, das war mein Kurzvortrag.",
        ],
      },
    },
    t3: {
      followups: {
        medien: "Du hast Vorteile und Nachteile genannt. Wie viele Minuten am Tag findest du für soziale Medien noch in Ordnung?",
        museen: "Du sprichst über den Eintritt. Sollten Touristen zahlen, wenn Menschen aus der Stadt einen Tag frei haben?",
      },
    },
  },
};
