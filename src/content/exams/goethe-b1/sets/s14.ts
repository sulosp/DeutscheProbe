import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[14],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören eine Ansage am Telefon eines Reisebüros.",
        scene: "phone",
        speaker: { id: "bsp", name: "Frau Kolb", gender: "f", role: "announcer" },
        lines: [
          "Guten Tag, hier ist das Reisebüro Sonnweg, Sie hören die Ansage am Telefon.",
          "Unser Büro bleibt am Montag geschlossen.",
          "Von Dienstag bis Freitag sind wir von neun bis achtzehn Uhr für Sie da.",
          "Am Samstag öffnen wir nicht, auch nicht vor Feiertagen.",
          "Die Griechenlandreise im Juli ist ausgebucht, freie Plätze gibt es nur noch im September.",
          "Den Katalog können Sie im Büro mitnehmen, wir schicken ihn nicht per Post.",
          "Für die Inselrundfahrt nehmen wir diese Woche keine telefonischen Buchungen an, bitte kommen Sie persönlich vorbei.",
          "Die Beratung zur Zugreise in die Alpen bleibt möglich.",
          "Parkplätze finden Sie hinter dem Haus, die erste Stunde ist frei.",
          "Wir freuen uns auf Ihren Besuch ab Dienstag und wünschen einen guten Tag.",
        ],
        rf: {
          prompt: "Das Reisebüro ist am Montag geöffnet.",
          correct: "falsch",
          explanation: "Das Büro bleibt am Montag geschlossen und öffnet von Dienstag bis Freitag.",
        },
        mc: {
          prompt: "Wann kann man ins Reisebüro kommen?",
          a: "am Montag",
          b: "von Dienstag bis Freitag",
          c: "am Samstag",
          correct: "b",
          explanation: "Geöffnet ist von Dienstag bis Freitag. Montag und Samstag bleibt das Büro zu.",
        },
      },
      texts: [
        {
          situation: "Sie hören eine Meldung aus einem Zoo.",
          scene: "radio",
          speaker: { id: "a", name: "Herr Baumann", gender: "m", role: "announcer", accent: "ch" },
          lines: [
            "Heute Morgen kam im Zoo von Basel ein Elefantenkalb zur Welt.",
            "Besucher können es ab Samstag im Außenbereich sehen, heute braucht die Mutter noch Ruhe.",
            "Das Giraffenhaus bleibt wegen einer Reparatur zu.",
            "Ein neues Giraffenhaus entsteht daraus nicht, wir bessern nur das Dach aus.",
            "Eine Löwenfütterung bieten wir mittags nicht an, die Tiere ruhen dann im Schatten.",
            "Die Elefantenfütterung ist um vierzehn Uhr und dauert zwanzig Minuten.",
            "Kinderwagen dürfen in den Außenbereich, Hunde bleiben vor dem Tor.",
            "Der Zoo hat bis achtzehn Uhr geöffnet, der Kassenschluss ist eine halbe Stunde früher.",
            "Schulklassen melden sich bitte am Eingang Süd, dort gibt es Schatten und Bänke.",
            "Weitere Nachrichten aus dem Zoo lesen Sie ab morgen auf unserer Seite.",
          ],
          rf: {
            prompt: "Der Text ist eine Meldung aus dem Zoo.",
            correct: "richtig",
            explanation: "Es geht um ein neugeborenes Elefantenkalb und die Öffnungszeiten des Zoos.",
          },
          mc: {
            prompt: "Was gibt es im Zoo neu zu sehen?",
            a: "ein Elefantenkalb",
            b: "ein neues Giraffenhaus",
            c: "eine Löwenfütterung",
            correct: "a",
            explanation: "Neu ist das Elefantenkalb. Das Giraffenhaus wird nur repariert, und eine Löwenfütterung gibt es mittags nicht.",
          },
        },
        {
          situation: "Sie hören eine Nachricht auf Ihrer Mailbox.",
          scene: "phone",
          speaker: { id: "b", name: "Nadja", gender: "f", role: "character" },
          lines: [
            "Hallo, hier ist Nadja von der Fahrschule Berg, ich spreche auf deine Mailbox.",
            "Deine Theorieprüfung am Donnerstag fällt aus, der neue Termin ist Dienstag um zehn Uhr.",
            "Die praktische Fahrstunde am Samstag bleibt wie geplant, Treffpunkt ist der Hof.",
            "Bitte bring deinen Ausweis und deine Brille mit, ohne Brille dürfen wir nicht starten.",
            "Das alte Arbeitsheft brauchst du nicht, wir arbeiten mit den neuen Bögen.",
            "Komm zehn Minuten früher, damit wir die Unterlagen in Ruhe prüfen können.",
            "Wenn du krank bist, ruf bitte bis Montagabend in der Fahrschule an.",
            "Den Übungsbogen für Vorfahrt schicke ich dir heute Abend per Mail.",
            "Vergiss nicht, vor der Stunde etwas zu trinken, die Runde dauert neunzig Minuten.",
            "Bis Samstag, und nochmals Glückwunsch, dass die Theorie fast geschafft ist.",
          ],
          rf: {
            prompt: "Der Text ist eine Mailboxnachricht.",
            correct: "richtig",
            explanation: "Nadja sagt am Anfang, dass sie auf die Mailbox spricht.",
          },
          mc: {
            prompt: "Was soll die Fahrschülerin mitbringen?",
            a: "das alte Arbeitsheft",
            b: "die Theorieprüfung am Donnerstag",
            c: "Ausweis und Brille",
            correct: "c",
            explanation: "Mitgebracht werden sollen Ausweis und Brille. Das alte Arbeitsheft ist nicht nötig, und die Theorieprüfung am Donnerstag fällt aus.",
          },
        },
        {
          situation: "Sie hören Tipps für ein Ferienprogramm im Radio.",
          scene: "radio",
          speaker: { id: "c", name: "Herr Gruber", gender: "m", role: "announcer", accent: "at" },
          lines: [
            "Willkommen beim Ferienfunk, hier sind die Tipps für die Woche in der Stadt.",
            "Am Mittwochvormittag läuft ein Workshop im Museum, Kinder ab acht malen dort Landkarten.",
            "Das Abendkonzert im Park fällt aus, weil für den Abend ein Sturm gemeldet ist.",
            "Das Hallenbad hat den ganzen Tag geöffnet, von acht bis zwanzig Uhr, auch am Mittwoch.",
            "Wir empfehlen den Workshop im Museum für den Vormittag und das Bad eher für den Nachmittag.",
            "Karten für den Workshop gibt es an der Museumskasse, solange Plätze frei sind.",
            "Das Abendkonzert braucht keine Karte mehr, denn es findet nicht statt.",
            "Bei Regen bleibt der Workshop im Saal, die Farben stehen schon bereit.",
            "Wer ein Picknick plant, findet Tische hinter dem Museum, nicht im Park am Fluss.",
            "Morgen früh gibt es neue Tipps zu den Werkstätten in der alten Fabrik.",
          ],
          rf: {
            prompt: "Das Abendkonzert im Park findet statt.",
            correct: "falsch",
            explanation: "Das Abendkonzert im Park fällt wegen eines Sturms aus.",
          },
          mc: {
            prompt: "Was empfiehlt die Sendung für den Mittwochvormittag?",
            a: "das Abendkonzert im Park",
            b: "den Workshop im Museum",
            c: "das Hallenbad den ganzen Tag",
            correct: "b",
            explanation: "Für den Vormittag wird der Workshop im Museum empfohlen. Das Konzert fällt aus, das Hallenbad ist eher ein Tipp für den Nachmittag.",
          },
        },
        {
          situation: "Sie hören eine Durchsage am Bahnhof.",
          scene: "station",
          speaker: { id: "d", name: "Frau Eckert", gender: "f", role: "announcer" },
          lines: [
            "Achtung an Gleis drei. Dieses Gleis ist bis Freitag gesperrt, weil Arbeiter die Schwellen tauschen.",
            "Züge nach Hamburg fahren heute von Gleis sieben ab, der erste geht um zehn Uhr vierzehn.",
            "Bitte wechseln Sie jetzt über die Treppe, der Aufzug an Gleis drei ist ebenfalls außer Betrieb.",
            "Die Nahverkehrslinie zum Flughafen wird durch Busse ersetzt, der Bus steht vor dem Ausgang Süd.",
            "Der Schalter in der Halle bleibt geöffnet, Fahrkarten bekommen Sie dort und am Automaten.",
            "Reservierungen für Hamburg bleiben gültig, Sie müssen kein neues Ticket lösen.",
            "Kinderwagen können die Rampe an Gleis sieben nutzen, sie liegt neben dem Kiosk.",
            "Wir bitten um Entschuldigung für die Wartezeit und danken für Ihre Geduld.",
            "Die nächste Durchsage folgt, sobald der Zug aus Richtung Norden einfährt.",
          ],
          rf: {
            prompt: "Der Text ist eine Wettervorhersage.",
            correct: "falsch",
            explanation: "Man hört eine Bahnhofsdurchsage über ein gesperrtes Gleis, keine Vorhersage zum Wetter.",
          },
          mc: {
            prompt: "Von wo fahren die Züge nach Hamburg?",
            a: "von Gleis sieben",
            b: "von Gleis drei",
            c: "mit dem Bus zum Flughafen",
            correct: "a",
            explanation: "Die Züge nach Hamburg fahren von Gleis sieben. Gleis drei ist gesperrt. Der Bus ersetzt nur die Linie zum Flughafen.",
          },
        },
        {
          situation: "Sie hören einen Spartipp im Radio.",
          scene: "radio",
          speaker: { id: "e", name: "Herr Pohl", gender: "m", role: "announcer" },
          lines: [
            "Guten Abend, ein kurzer Spartipp vom Energiedienst der Stadtwerke.",
            "Nutzen Sie den Wäschetrockner nicht jeden Tag.",
            "Die Wäsche auf dem Ständer trocknen, das geht an der frischen Luft fast genauso gut.",
            "Den Kühlschrank sollten Sie nicht ausstecken, das kostet beim neuen Kühlen mehr Strom und das Essen wird schlecht.",
            "Senken Sie die Heizung nachts um ein Grad und schalten Sie die Leiste am Fernseher ganz aus.",
            "LED-Lampen sparen gegenüber alten Birnen spürbar, besonders im Flur, wo das Licht lange brennt.",
            "Der Kühlschrank bleibt also am Netz, der Wäschetrockner darf öfter Pause machen.",
            "Wer einen Balkon hat, hängt die Wäsche draußen auf, aber nicht in den Regen.",
            "Mehr Spartipps hören Sie jeden Donnerstag um diese Zeit, direkt nach den Nachrichten.",
          ],
          rf: {
            prompt: "Man soll den Kühlschrank ausstecken.",
            correct: "falsch",
            explanation: "Der Tipp sagt ausdrücklich, dass man den Kühlschrank nicht ausstecken soll.",
          },
          mc: {
            prompt: "Womit spart man laut dem Tipp Strom?",
            a: "den Wäschetrockner jeden Tag nutzen",
            b: "den Kühlschrank ausstecken",
            c: "Wäsche auf dem Ständer trocknen",
            correct: "c",
            explanation: "Strom spart, wer die Wäsche auf dem Ständer trocknet. Trockner und ausgesteckter Kühlschrank werden nicht empfohlen.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie hören eine Ansage auf einem Dampfer an der Donau. Der Reiseleiter erklärt die Fahrt.",
      speaker: { id: "falk", name: "Herr Falk", gender: "m", role: "character" },
      lines: [
        "Einen schönen Morgen, ich bin Herr Falk und leite heute die Dampferfahrt auf der Donau.",
        "Viele von Ihnen sind schon in Linz gewesen, dort legen wir erst am späten Vormittag an.",
        "Die Fahrt beginnt in Passau, direkt an der Anlegestelle unter der Brücke.",
        "Der Domplatz ist einen Fußweg von hier entfernt, dort starten wir nicht, und der Bus dorthin fährt erst am Nachmittag.",
        "Bitte lösen Sie die Leinen nicht selbst, das macht die Besatzung.",
        "In der ersten Stunde bleiben wir auf dem Oberdeck, solange die Sonne mitspielt.",
        "Das Mittagessen an Bord ist im Fahrpreis enthalten und wird gegen halb eins im Speisesaal serviert.",
        "Ein Essen im Klostercafé gibt es nicht, wir halten dort nur für Fotos und fahren danach weiter.",
        "Ein Picknick auf der Wiese ist ebenfalls nicht vorgesehen, die Wiese am Ufer ist heute nass.",
        "Wer kein Fleisch isst, sagt es bitte jetzt der Küche, es gibt auch Gemüse und Fisch.",
        "Gegen elf erreichen wir die Schleuse.",
        "Bitte nicht an die Reling gehen, solange das Becken vollläuft, der Boden kann rutschig sein.",
        "Das Schiff verlassen ist in der Schleuse verboten, die Türen bleiben zu.",
        "Sie bleiben auf den Plätzen, ich erkläre währenddessen, wie die Kammern funktionieren.",
        "Die Schleuse dauert etwa zwanzig Minuten, danach dürfen Sie wieder nach oben.",
        "Am Nachmittag legen wir in einem kleinen Marktort an und haben fünfundvierzig Minuten Landgang.",
        "Der Burgberg ist steil und für unsere Zeit zu weit, wir gehen nicht hinauf.",
        "Wir laufen auf den Marktplatz, dort gibt es einen Brunnen und zwei Bäcker.",
        "Durch das Kloster führen wir heute nicht, die Kirche hat erst am Abend geöffnet.",
        "Bitte seien Sie zehn Minuten vor der Abfahrt wieder an der Treppe, wir zählen die Gruppe.",
        "Wer Souvenirs sucht, findet Postkarten am Kiosk, große Taschen lassen Sie besser an Bord.",
        "Die Rückfahrt nach Passau dauert knapp zwei Stunden, Tee gibt es um sechzehn Uhr.",
        "Am Hafen endet die Schifffahrt um achtzehn Uhr.",
        "Ein Bus am Hafen fährt heute nicht, der Ausflugbus ist schon am Morgen zurück in die Stadt.",
        "Zu Fuß am Donauufer bis zum Hotel wären es fünfzig Minuten, das empfehle ich mit Koffern nicht.",
        "Nehmen Sie den Zug ab dem Bahnhof, er fährt um achtzehn Uhr zwanzig und hält direkt am Hotelviertel.",
        "Fahrkarten für den Zug kaufen Sie am Automaten in der Halle, ich zeige Ihnen den Weg.",
        "Bei Gewitter gehen alle in den Salon, das Oberdeck wird dann gesperrt.",
        "Fotos von der Brücke sind willkommen, Drohnen bitte nicht starten.",
        "Wer seekrank wird, setzt sich in die Mitte des Schiffs und schaut zum Horizont.",
        "Ich bleibe die ganze Fahrt über ansprechbar und wünsche Ihnen einen ruhigen Tag auf der Donau.",
        "In Passau sehen Sie zum Abschied noch die drei Flüsse, danach beginnt Ihr freier Abend.",
      ],
      items: [
        {
          prompt: "Wo beginnt die Dampferfahrt?",
          a: "in Linz",
          b: "in Passau",
          c: "am Domplatz",
          correct: "b",
          explanation: "Die Fahrt beginnt in Passau an der Anlegestelle. Linz kommt später, der Domplatz ist nicht der Start.",
        },
        {
          prompt: "Was ist zum Essen geplant?",
          a: "Mittagessen an Bord",
          b: "Essen im Klostercafé",
          c: "Picknick auf der Wiese",
          correct: "a",
          explanation: "Das Mittagessen an Bord ist im Preis enthalten. Klostercafé und Picknick auf der Wiese entfallen.",
        },
        {
          prompt: "Was sollen die Gäste in der Schleuse tun?",
          a: "an die Reling gehen",
          b: "das Schiff verlassen",
          c: "auf den Plätzen bleiben",
          correct: "c",
          explanation: "In der Schleuse bleiben die Gäste auf den Plätzen. An die Reling gehen und das Schiff verlassen ist nicht erlaubt.",
        },
        {
          prompt: "Wohin geht die Gruppe beim Landgang?",
          a: "auf den Burgberg",
          b: "auf den Marktplatz",
          c: "durch das Kloster",
          correct: "b",
          explanation: "Die Gruppe läuft auf den Marktplatz. Der Burgberg ist zu steil, durch das Kloster führt der Weg nicht.",
        },
        {
          prompt: "Wie kommen die Gäste nach der Fahrt weiter?",
          a: "Bus am Hafen",
          b: "zu Fuß am Donauufer",
          c: "Zug ab dem Bahnhof",
          correct: "c",
          explanation: "Empfohlen wird der Zug ab dem Bahnhof. Ein Bus am Hafen fährt nicht, der Fußweg am Donauufer ist zu lang.",
        },
      ],
    },
    t3: {
      situation: "In einem Restaurant sprechen Eltern mit ihrer Tochter über ein Studium im Ausland. Eine Kellnerin bedient den Tisch.",
      speakers: [
        { id: "vater", name: "Harun", gender: "m", role: "character" },
        { id: "mutter", name: "Selin", gender: "f", role: "character" },
        { id: "aylin", name: "Aylin", gender: "f", role: "character" },
        { id: "kellnerin", name: "Frau Beck", gender: "f", role: "character" },
      ],
      lines: [
        { speaker: "kellnerin", text: "Guten Abend, ich bin Frau Beck und bringe Ihnen die Karten. Die Tagesgerichte stehen auf der Tafel neben der Tür, ich komme gleich wieder." },
        { speaker: "aylin", text: "Ich muss euch etwas zeigen, bevor wir bestellen. Die Universität in Lissabon hat mir geschrieben. Ich habe die Zusage, der Platz im Wintersemester ist meiner." },
        { speaker: "vater", text: "Lass mich den Brief lesen. Hier steht September. Heißt das, du fliegst schon in ein paar Monaten und nicht erst im nächsten Jahr?" },
        { speaker: "aylin", text: "Ja. Das Semester beginnt im September, die Einführungswoche sogar eine Woche früher. Der Brief kam gestern, ich habe ihn zweimal gelesen, damit ich nichts verdrehe." },
        { speaker: "mutter", text: "Und das Geld für den Flug? Ein Ticket im September ist nicht billig, das müssen wir ehrlich auf den Tisch legen." },
        { speaker: "aylin", text: "Oma hat gesagt, sie bezahlt den Flug, weil sie selbst nie so weit weg war. Ihr würdet die Miete im Wohnheim zahlen, nicht das Ticket. So haben wir es am Telefon besprochen." },
        { speaker: "vater", text: "Ich habe Angst, wenn du allein in einer fremden Stadt bist. Verbieten will ich die Reise trotzdem nicht. Ich will einen Plan sehen, keinen spontanen Koffer." },
        { speaker: "kellnerin", text: "Entschuldigung, der Fisch ist heute aus. Die Lieferung kam nicht. Ich empfehle die Pasta mit Gemüse, die schaffen wir in fünfzehn Minuten, und sie ist das beliebteste Gericht heute." },
        { speaker: "mutter", text: "Dann nehmen wir dreimal die Pasta und dazu Salat. Den Fisch heben wir uns für einen anderen Abend auf, heute passt Nudeln besser zur langen Diskussion." },
        { speaker: "aylin", text: "Zum Sprachkurs muss ich noch etwas sagen. Er ist nicht bezahlt. Ich muss mich erst anmelden und die Gebühr überweisen, sonst verliere ich den Platz im Kurs." },
        { speaker: "vater", text: "Wenn du ein Budget aufschreibst und uns einmal in der Woche anrufst, kannst du fahren. Ich will wissen, dass du ankommst und dass das Geld reicht." },
        { speaker: "mutter", text: "Ich sehe das auch so. Aylin soll fahren. Es ist ein Semester, nicht ein Abschied für immer, und sie kommt zu Weihnachten nach Hause." },
        { speaker: "aylin", text: "Ich mache heute Nacht eine Liste mit Miete, Essen und dem Kurs. Die Bäckerei behalte ich bis August, damit ich nicht mit leeren Taschen ankomme." },
        { speaker: "vater", text: "Das Wohnheim ist klüger als eine eigene Wohnung. Ein Zimmer mit anderen Studierenden kostet weniger und du bist nicht ganz allein auf dem Flur." },
        { speaker: "mutter", text: "Pack trotzdem eine warme Jacke ein. September kann am Wasser windig sein, auch wenn alle nur von Sonne reden. Und nimm die kleinen Übersetzungen mit, die du schon geübt hast." },
        { speaker: "kellnerin", text: "Die Pasta braucht noch einen Moment. Möchten Sie Wasser für den Tisch oder lieber Saft? Brot bringe ich auf jeden Fall, es ist noch warm." },
        { speaker: "vater", text: "Eine große Flasche Wasser und einen Saft für Aylin, danke. Wir bleiben noch eine Weile, wir haben gerade eine Entscheidung getroffen." },
        { speaker: "aylin", text: "Ich sage der Bäckerei morgen Bescheid, dass ich im August aufhöre, und der Universität schreibe ich die Zusage noch heute Abend." },
        { speaker: "mutter", text: "Am Sonntag erzählen wir es Oma in Ruhe. Sie wird sich freuen, dass ihr Geschenk wirklich ein Flugticket wird und kein weiterer Pullover." },
        { speaker: "vater", text: "Meine Bedingung bleibt Weihnachten zu Hause. Wenn das fest ist, unterschreibe ich auch das Formular für das Wohnheim, das du in der Mappe hast." },
        { speaker: "aylin", text: "Weihnachten bin ich hier, versprochen. Ich lege den Rückflug gleich mit in die Liste, damit wir das Datum nicht vergessen." },
        { speaker: "kellnerin", text: "Ich stelle das Wasser schon hin und den Saft dazu. Die Teller kommen, sobald die Küche fertig ist. Lassen Sie sich Zeit mit dem Gespräch." },
      ],
      items: [
        {
          prompt: "Aylin hat eine Zusage der Universität.",
          correct: "richtig",
          explanation: "Aylin sagt, dass die Universität in Lissabon ihr eine Zusage gegeben hat.",
        },
        {
          prompt: "Der Vater verbietet die Reise.",
          correct: "falsch",
          explanation: "Harun hat Angst, sagt aber ausdrücklich, dass er die Reise nicht verbieten will.",
        },
        {
          prompt: "Die Mutter bezahlt den Flug.",
          correct: "falsch",
          explanation: "Den Flug bezahlt die Großmutter. Die Eltern sollen die Miete im Wohnheim zahlen.",
        },
        {
          prompt: "Das Semester beginnt im September.",
          correct: "richtig",
          explanation: "Aylin bestätigt, dass das Semester im September beginnt.",
        },
        {
          prompt: "Die Kellnerin empfiehlt heute den Fisch.",
          correct: "falsch",
          explanation: "Der Fisch ist aus. Frau Beck empfiehlt die Pasta mit Gemüse.",
        },
        {
          prompt: "Die Eltern sind einverstanden, dass Aylin fährt.",
          correct: "richtig",
          explanation: "Beide Eltern sagen zu, wenn Aylin einen Plan hat und zu Weihnachten nach Hause kommt.",
        },
        {
          prompt: "Der Sprachkurs ist schon bezahlt.",
          correct: "falsch",
          explanation: "Aylin muss sich noch anmelden und die Gebühr überweisen. Bezahlt ist der Kurs nicht.",
        },
      ],
    },
    t4: {
      situation: "Sie hören die Radiosendung Gesund leben. Es geht um die Frage, ob E-Sport ein Sport ist.",
      speakers: [
        { id: "heller", name: "Frau Heller", gender: "f", role: "moderator" },
        { id: "brose", name: "Herr Brose", gender: "m", role: "guest" },
        { id: "nils", name: "Nils", gender: "m", role: "guest" },
      ],
      options: [
        { id: "a", label: "Frau Heller" },
        { id: "b", label: "Herr Brose" },
        { id: "c", label: "Nils" },
      ],
      example: {
        prompt: "Beim E-Sport bleibt der Puls zu niedrig für ein Herztraining.",
        correct: "b",
        explanation: "Herr Brose, der Sportarzt, sagt, dass der Puls beim Spielen zu niedrig für ein Herztraining bleibt.",
      },
      lines: [
        { speaker: "heller", text: "Guten Abend zu Gesund leben, ich bin Frau Heller. Heute fragen wir, ob E-Sport ein Sport ist oder nur ein langes Sitzen mit Headset. Bei mir sind der Sportarzt Herr Brose und der achtzehnjährige Spieler Nils. Schön, dass Sie da sind." },
        { speaker: "brose", text: "Danke, Frau Heller. Ich untersuche seit Jahren Jugendliche, die täglich spielen. Mein erster Befund ist deutlich: Beim E-Sport bleibt der Puls zu niedrig für ein Herztraining. Wer gewinnen will, schwitzt nicht automatisch." },
        { speaker: "nils", text: "Ich heiße Nils und spiele in einer Mannschaft mit vier anderen. Wir haben einen Trainer, einen Plan und Gegner, die uns kennen. Dass mein Puls nicht wie beim Laufen hochgeht, bestreite ich nicht, aber Sport ist für mich mehr als eine Pulsuhr." },
        { speaker: "heller", text: "Bevor wir uns in Definitionen verlieren, sage ich, was ich für Schulen für sinnvoll halte. E-Sport darf dort eine AG sein, aber keine Sportstunde ersetzen. Der Hof und die Halle bleiben der Ort, an dem sich Körper warmlaufen." },
        { speaker: "nils", text: "Ich trainiere zehn Stunden in der Woche mit einem Trainer. Drei Abende sind fest, samstags kommt oft ein Übungsspiel dazu. Das ist kein zufälliges Daddeln nach den Hausaufgaben, das ist ein Termin, zu dem ich pünktlich erscheine." },
        { speaker: "brose", text: "Gerade bei so vielen Stunden rate ich zu festen Unterbrechungen. Nach jeder Stunde braucht man eine Pause für die Augen. Wer durchspielt, klagt später über trockene Lider und Kopfdruck, das sehe ich in der Sprechstunde ständig." },
        { speaker: "nils", text: "Beim letzten Turnier bin ich viele Schritte durch die Halle gelaufen. Die Bühne war an einem Ende, die Wartezone am anderen, und zwischen den Runden musste ich Unterlagen holen. Meine Uhr zeigte mehr Schritte als nach manchem Fußballtraining in der Schule." },
        { speaker: "heller", text: "Ich kenne die andere Seite aus der eigenen Wohnung. Mein Sohn hat nach langen Spielabenden Rückenschmerzen. Er sitzt auf einem Küchenstuhl, vergisst das Wasser und steht erst auf, wenn ich das Licht im Flur lösche." },
        { speaker: "brose", text: "Geistige Anstrengung allein reicht mir als Kriterium nicht. Schach ist geistig anspruchsvoll und gilt trotzdem nicht als Hallensport. Niemand verlangt, dass eine Schach-AG die Leichtathletik ersetzt, und genau so sollte man E-Sport einsortieren." },
        { speaker: "nils", text: "Taktik, Trainingsplan und Niederlagen machen E-Sport für mich zum Sport. Wir analysieren Fehler, stehen früher auf, wenn ein Match um neun beginnt, und niemand in der Mannschaft lacht, wenn jemand verliert und trotzdem zur Analyse bleibt." },
        { speaker: "brose", text: "Vor großen Turnieren fordere ich eine Untersuchung der Wirbelsäule. Viele Spieler haben schon mit zwanzig eine schiefe Haltung, weil der Bildschirm zu tief steht. Wer das nicht prüfen lässt, spielt auf Verschleiß, egal wie gut die Taktik ist." },
        { speaker: "heller", text: "Unsere Hörerinnen und Hörer haben vor der Sendung geschrieben. Viele Eltern fragen, ob ein Verein für E-Sport seriös ist oder nur Beitrag kassiert. Ich lese zwei Zuschriften, danach sind Sie wieder dran." },
        { speaker: "nils", text: "Ein seriöser Verein nennt den Trainer, die Zeiten und eine Regel zu Pausen. Bei uns liegt das Wasser auf dem Tisch, und wer krank ist, wird nicht zum Ranglistenspiel gezwungen. Das unterscheidet uns von einem offenen Keller ohne Absprachen." },
        { speaker: "brose", text: "Ich würde Vereine anerkennen, die eine Aufwärmzeit ohne Bildschirm einbauen, zum Beispiel zehn Minuten gehen oder dehnen. Dann bleibt es ein Spiel mit Verantwortung und nicht nur ein Stuhlkreis um Kabel." },
        { speaker: "heller", text: "In der Schule, die mein Sohn besucht, gibt es schon eine Mittagsgruppe mit Monitoren. Die Sportlehrkräfte wollen sie nicht in die Note für Sport rechnen. Darüber streitet die Konferenz seit dem Frühjahr." },
        { speaker: "nils", text: "Eine Note brauche ich nicht. Mir reicht ein Raum, in dem das Netz stabil ist und niemand den Stecker zieht, weil der Hausmeister Feierabend hat. Anerkennung sieht für mich anders aus als eine Ziffer im Zeugnis." },
        { speaker: "brose", text: "Schlaf ist der Punkt, den beide Seiten zu selten nennen. Wer bis zwei Uhr nachts spielt und um sieben in der Schule sitzt, verliert am nächsten Tag mehr Konzentration als durch jede verlorene Runde." },
        { speaker: "nils", text: "Vor wichtigen Matches gehen wir um elf ins Bett. Das steht im Plan, und der Trainer fragt am Morgen nach. Wer zu spät kommt, sitzt eine Runde aus, das hat uns mehr gebracht als jede Motivationsrede." },
        { speaker: "heller", text: "Sponsoren drängen in die Hallen, weil junge Zuschauer dort sind. Ich finde Werbung für zuckerhaltige Getränke neben einem Spiel, das sich Sport nennt, schwierig. Darüber sollte die Stadt nachdenken, bevor sie Räume vermietet." },
        { speaker: "brose", text: "Getränkewerbung ist ein medizinisches Thema, ja. Dehydrierte Spieler greifen zu dem, was bunt leuchtet. Ein Verein kann Wasser zur Pflicht machen, ohne auf jeden Sponsor zu verzichten." },
        { speaker: "nils", text: "Bei uns steht Wasser in der Regel, Energy-Drinks nicht. Das haben die Älteren durchgesetzt, nachdem zwei beim letzten Heimspiel gezittert haben. Seitdem ist die Diskussion kürzer." },
        { speaker: "heller", text: "Ich fasse meinen Stand noch einmal ohne neue Forderungen zusammen: AG ja, Ersatz für die Halle nein, und zu Hause braucht es einen Stuhl, der den Rücken nicht bestraft. Damit können Familien morgen etwas anfangen." },
        { speaker: "brose", text: "Und ich bleibe dabei, dass ein niedriger Puls kein Vorwurf ist, sondern ein Messwert. Wer ihn kennt, plant Pausen und lässt den Rücken anschauen, bevor ein Turnier die Haltung festschreibt." },
        { speaker: "nils", text: "Kommen Sie einmal zu einem Training, bevor Sie das Wort Sport streichen. Sie sehen Leute, die pünktlich sind, verlieren können und trotzdem wiederkommen. Das wollte ich heute zeigen." },
        { speaker: "heller", text: "Das war Gesund leben. Nächste Woche sprechen wir über Treppen statt Aufzug im Büro. Wer eine Frage nicht loswurde, schreibt uns bis Montag an die Redaktion. Danke, Herr Brose, danke, Nils, und danke an alle, die zugehört haben." },
      ],
      items: [
        {
          prompt: "E-Sport darf an Schulen eine AG sein, aber keine Sportstunde ersetzen.",
          correct: "a",
          explanation: "Frau Heller sagt, E-Sport dürfe eine AG sein, aber keine Sportstunde ersetzen.",
        },
        {
          prompt: "Ich trainiere zehn Stunden in der Woche mit einem Trainer.",
          correct: "c",
          explanation: "Nils beschreibt seinen Trainingsumfang von zehn Stunden mit Trainer.",
        },
        {
          prompt: "Nach jeder Stunde braucht man eine Pause für die Augen.",
          correct: "b",
          explanation: "Herr Brose fordert nach jeder Spielstunde eine Pause für die Augen.",
        },
        {
          prompt: "Beim letzten Turnier bin ich viele Schritte durch die Halle gelaufen.",
          correct: "c",
          explanation: "Nils erzählt, dass er beim letzten Turnier viele Schritte durch die Halle gelaufen ist.",
        },
        {
          prompt: "Mein Sohn hat nach langen Spielabenden Rückenschmerzen.",
          correct: "a",
          explanation: "Frau Heller berichtet das über ihren eigenen Sohn.",
        },
        {
          prompt: "Schach ist geistig anspruchsvoll und gilt trotzdem nicht als Hallensport.",
          correct: "b",
          explanation: "Diesen Vergleich mit Schach zieht Herr Brose.",
        },
        {
          prompt: "Taktik, Trainingsplan und Niederlagen machen E-Sport zum Sport.",
          correct: "c",
          explanation: "Nils nennt Taktik, Trainingsplan und den Umgang mit Niederlagen als Grund, E-Sport Sport zu nennen.",
        },
        {
          prompt: "Vor großen Turnieren soll die Wirbelsäule untersucht werden.",
          correct: "b",
          explanation: "Herr Brose fordert vor großen Turnieren eine Untersuchung der Wirbelsäule.",
        },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Mit vierzig noch einmal die Schulbank",
      body: `An meinem vierzigsten Geburtstag habe ich mich für ein Studium der Sozialen Arbeit eingeschrieben. Nicht weil der alte Beruf plötzlich schlecht war, sondern weil ich nach fünfzehn Jahren in der Verwaltung Menschen näher beraten wollte als Akten. Die Hochschule nimmt Berufstätige auf, wenn sie abends kommen können. Genau das tue ich.

Ich habe den Job nicht gekündigt. Drei Tage in der Woche sitze ich weiter im Amt, zwei Abende gehöre ich dem Seminar. Dienstags und donnerstags beginnt der Unterricht um achtzehn Uhr und endet gegen halb zehn. Mein Partner holt an diesen Tagen die Kinder ab, zwölf und fünfzehn Jahre alt, und stellt das Essen warm. Aus dem Haus sind die beiden noch lange nicht, und genau deshalb muss der Plan stehen, bevor ich die Tasche packe.

Ein Stipendium habe ich nicht bekommen. Die Stiftung schrieb, der Topf sei leer, also zahle ich die Semestergebühr selbst und spare an Kurzurlauben. Samstags sitze ich in der Bibliothek, solange die Kinder beim Sport sind. Die Angst vor der ersten Klausur ist real. Ich habe seit der Ausbildung keine Prüfung mehr unter Zeitdruck geschrieben.

Trotzdem will ich fertig werden, in fünf Jahren, nicht in drei. Ein Vollzeitstudium wäre schneller und würde den Haushalt sprengen. Manche Kommilitonen sind halb so alt und tippen in der Pause schneller, als ich denken kann. Sie erklären mir die Plattform, ich erkläre ihnen, wie ein Amt wirklich spricht. Diese Tauschgeschäfte machen den Abend leichter.

Bereut habe ich die Anmeldung nicht, auch nicht nach der ersten überfüllten Vorlesung. Ich will am Ende Menschen in schwierigen Lagen beraten und nicht nur Formulare weiterreichen. Wenn das Studium hält, was der Stundenplan verspricht, war der vierzigste Geburtstag ein guter Zeitpunkt und kein verspäteter. Der nächste Schritt ist die Anmeldung zur Klausur im Juni, der Termin steht schon im Kalender.`,
      example: {
        prompt: "Die Person hat den Beruf vollständig aufgegeben.",
        correct: "falsch",
        explanation: "Sie arbeitet weiter drei Tage in der Woche im Amt und studiert daneben.",
      },
      items: [
        {
          prompt: "Sie studiert neben dem Beruf.",
          correct: "richtig",
          explanation: "Drei Tage bleibt sie im Amt, an zwei Abenden ist sie im Seminar.",
        },
        {
          prompt: "Der Unterricht ist dienstags und donnerstags.",
          correct: "richtig",
          explanation: "Im Text stehen Dienstag und Donnerstag als Seminartage.",
        },
        {
          prompt: "Sie hat ein Stipendium bekommen.",
          correct: "falsch",
          explanation: "Ein Stipendium hat sie nicht bekommen und zahlt die Gebühr selbst.",
        },
        {
          prompt: "Die Kinder sind schon aus dem Haus.",
          correct: "falsch",
          explanation: "Die Kinder sind zwölf und fünfzehn. Sie sind ausdrücklich noch nicht aus dem Haus.",
        },
        {
          prompt: "Sie möchte das Studium in fünf Jahren abschließen.",
          correct: "richtig",
          explanation: "Sie will in fünf Jahren fertig sein, nicht in drei.",
        },
        {
          prompt: "Sie bereut die Anmeldung bereits.",
          correct: "falsch",
          explanation: "Sie schreibt, dass sie die Anmeldung nicht bereut.",
        },
      ],
    },
    t2: {
      a: {
        title: "Bücher ohne Ausweis, mitten am Bahnhof",
        body: `Neben dem Seiteneingang des Bahnhofs steht seit dem Frühjahr ein öffentlicher Bücherschrank aus hellem Holz. Die Regel ist einfach: ein Buch mitnehmen und ein Buch dalassen. Einen Bibliotheksausweis zeigen muss niemand, der Schrank gehört nicht zur Stadtbibliothek und führt keine Konten.

Aktuelle Schulbücher gehören nicht hinein. Wenn jemand aktuelle Schulbücher abgeben will, nehmen die Ehrenamtlichen sie wieder heraus und bringen sie zur Schule zurück. Ein Schild bittet außerdem darum, keine nassen Zeitschriften einzustellen. Romane, Krimis, Kochbücher und Ratgeber dürfen bleiben, auch fremdsprachige Taschenbücher, solange die Seiten halten.

Der Schrank ist rund um die Uhr zugänglich, auch nach der letzten Bahn. Nur am Sonntag kommt jemand vorbei, aber nicht weil der Schrank dann erst aufschließt, sondern zum Kontrollieren. Die Ehrenamtlichen am Sonntag sortieren nasse Exemplare aus und stellen die Fächer neu. Bezahlte Bibliothekare gibt es für diese Arbeit nicht. Die Bahnpolizei bewacht den Schrank ebenfalls nicht, sie geht nur ihre normalen Runden über den Bahnsteig.

Ein kleines Dach hält den schlimmsten Regen ab. Die Idee, der Schrank sei nur bei trockenem Wetter nutzbar, stimmt deshalb nicht. Beschädigte Bücher wandern ins Altpapier, nicht zurück ins Fach. In einer normalen Woche wechseln etwa dreißig Bücher den Besitzer. Ein Heft an der Seite bittet darum, keine Werbung und keine feuchten Lexika einzustellen. Wer ein Buch sucht, das es gerade nicht gibt, schreibt den Titel auf einen Zettel. Oft liegt es am nächsten Sonntag doch im Fach.`,
        items: [
          {
            prompt: "Welche Regel gilt am Bücherschrank?",
            a: "Buch mitnehmen und Buch dalassen",
            b: "Bibliotheksausweis zeigen",
            c: "aktuelle Schulbücher abgeben",
            correct: "a",
            explanation: "Man nimmt ein Buch mit und lässt ein Buch da. Einen Ausweis braucht man nicht, und aktuelle Schulbücher sollen nicht abgegeben werden.",
          },
          {
            prompt: "Wann kann man Bücher tauschen?",
            a: "rund um die Uhr",
            b: "nur am Sonntag",
            c: "nur bei trockenem Wetter",
            correct: "a",
            explanation: "Der Schrank ist rund um die Uhr offen. Sonntags wird nur kontrolliert, und ein Dach macht ihn auch bei Regen nutzbar.",
          },
          {
            prompt: "Wer kümmert sich um den Schrank?",
            a: "bezahlte Bibliothekare",
            b: "Ehrenamtliche am Sonntag",
            c: "die Bahnpolizei",
            correct: "b",
            explanation: "Ehrenamtliche schauen am Sonntag nach dem Schrank. Bezahlte Bibliothekare und die Bahnpolizei sind dafür nicht zuständig.",
          },
        ],
      },
      b: {
        title: "Das Lastenrad der Stadt, vier Stunden lang",
        body: `Die Stadt verleiht am Rathaus ein gelbes Lastenrad. Die Nutzung kostet nichts, nur die Kaution: zwanzig Euro, die man bei der Rückgabe vollständig zurückbekommt. Eine Miete von zwanzig Euro gibt es nicht. Fünf Euro pro Stunde fallen nur an, wenn man zu spät kommt, nicht immer und nicht von der ersten Minute an.

Erlaubt sind vier Stunden. Die ganze Nacht darf das Rad nicht draußen bleiben, und ein ganzes Wochenende ist ebenfalls ausgeschlossen. Abholung und Rückgabe laufen über dieselbe Station am Rathaus, eine zweite Station gibt es noch nicht.

Gedacht ist das Rad für Einkäufe und für den Weg zum Kindergarten, wenn Windeln und Turnbeutel nicht mehr auf den Gepäckträger passen. Für den Umzug ist es nicht gedacht, die Ladefläche ist zu klein für Schränke. Fahren darf, wer achtzehn ist und einen Ausweis zeigt. Ein Helm liegt im Kasten, eine Kindersitzschale auch, bitte anschnallen.

Wer das Rad beschädigt, meldet es sofort, kleine Kratzer gehören zum Stadtalltag, ein Platten nicht. Die Schicht im Rathaus erklärt die Bremsen in zwei Minuten. Bei Regen liegt eine Plane über der Ladefläche. Viele nutzen das Rad donnerstags, wenn der Wochenmarkt die Straßen füllt und das Auto nur im Stau stünde. Vor der ersten Fahrt zeigt die Schicht, wie man die Stütze löst und die Ladung mit den Gurten festmacht. Wer den Helm vergisst, bekommt am Schalter einen zweiten aus dem Keller. Nach der Rückgabe prüft jemand die Bremsen, bevor das Rad wieder an den Haken kommt.`,
        items: [
          {
            prompt: "Wie lange darf man das Lastenrad behalten?",
            a: "vier Stunden",
            b: "die ganze Nacht",
            c: "ein ganzes Wochenende",
            correct: "a",
            explanation: "Erlaubt sind vier Stunden. Die ganze Nacht und ein ganzes Wochenende sind ausgeschlossen.",
          },
          {
            prompt: "Was zahlt man für eine pünktliche Nutzung?",
            a: "nichts, nur die Kaution",
            b: "zwanzig Euro Miete",
            c: "fünf Euro pro Stunde immer",
            correct: "a",
            explanation: "Die Nutzung kostet nichts, es bleibt nur die Kaution von zwanzig Euro. Fünf Euro pro Stunde gelten nur bei Verspätung, nicht immer.",
          },
          {
            prompt: "Wofür ist das Rad nicht gedacht?",
            a: "für Einkäufe",
            b: "für den Umzug",
            c: "für den Kindergarten",
            correct: "b",
            explanation: "Für den Umzug ist die Ladefläche zu klein. Einkäufe und der Weg zum Kindergarten sind ausdrücklich vorgesehen.",
          },
        ],
      },
    },
    t3: {
      ads: [
        {
          id: "a",
          title: "Spanisch am Abend",
          body: "Spanisch Stufe B1 an der Volkshochschule, dienstags und donnerstags von neunzehn bis halb neun. Zwölf Abende, hundertachtzig Euro, das Lehrbuch kostet extra. Vorkenntnisse aus A2 sind nötig, echte Anfänger verweisen wir in einen anderen Kurs. Anmeldung bis Freitag in der Geschäftsstelle. Teilnehmen können Berufstätige ab achtzehn, Kinder nehmen wir in diesem Kurs nicht auf. Der Raum liegt im zweiten Stock, ein Aufzug ist vorhanden.",
        },
        {
          id: "b",
          title: "Deutsch am Vormittag",
          body: "Integrationskurs Deutsch am Vormittag, montags bis freitags von acht Uhr dreißig bis zwölf Uhr dreißig. Der Kurs beginnt auf Niveau A2 und führt in sechs Monaten zu B1. Die Kosten übernimmt oft das Amt, bringen Sie den Bescheid mit. Eine Kinderbetreuung gibt es in diesem Haus nicht. Anmeldung nur persönlich mit Pass. Abende und Wochenenden bieten wir in diesem Programm nicht an. Die Gruppe hat höchstens achtzehn Plätze.",
        },
        {
          id: "c",
          title: "Business-Englisch am Wochenende",
          body: "Englisch für den Beruf, samstags von neun bis dreizehn Uhr, acht Termine lang. Wir üben Telefonate, kurze Mails und kleine Präsentationen. Voraussetzung ist ein sicheres B1, Anfänger und Schulkinder sind hier falsch. Die Gebühr beträgt zweihundertvierzig Euro inklusive Skript. Der Kurs findet in einem Bürohaus am Hafen statt, nicht online. Anmeldung per Mail an das Sekretariat, bitte die Firma nennen, eine Rechnung ist möglich.",
        },
        {
          id: "d",
          title: "Französisch im Gespräch",
          body: "Französische Konversation für Menschen ab sechzig, mittwochs von fünfzehn bis sechzehn Uhr dreißig im Stadtteilzentrum. Wir lesen kurze Texte und sprechen über Reisen, Grammatikpauken gibt es nicht. Vorkenntnisse sollten ungefähr A2 sein. Zehn Nachmittage kosten neunzig Euro. Jüngere Berufstätige verweisen wir an die Abendkurse, Kinder haben hier keinen Platz. Tee steht bereit, bitte bringen Sie nur ein Heft mit.",
        },
        {
          id: "e",
          title: "Italienisch und Kochen",
          body: "Italienisch in der Lehrküche, donnerstags von achtzehn bis einundzwanzig Uhr. Erst eine Stunde Sprache, dann ein einfaches Gericht, das die Gruppe gemeinsam isst. Der Kurs dauert sechs Abende und kostet hundertfünfzig Euro plus zwanzig Euro für Zutaten. Anfänger sind willkommen, Vorkenntnisse nicht nötig. Spanisch oder Französisch üben wir dort nicht. Die Küche liegt im Keller der Alten Schule, feste Schuhe sind Pflicht.",
        },
        {
          id: "f",
          title: "Arabisch für Eltern",
          body: "Arabisch lesen und schreiben für Eltern, sonntags von zehn bis zwölf Uhr im Familienzentrum. Der Kurs richtet sich an Erwachsene, die Briefe von der Schule verstehen wollen. Kinder bleiben in diesen zwei Stunden im Nebenraum, eine Betreuung ist inklusive. Acht Sonntage kosten sechzig Euro. Andere Sprachen bieten wir sonntags nicht an. Bitte melden Sie sich bis Mittwoch an, die Gruppe ist auf zwölf Personen begrenzt.",
        },
        {
          id: "g",
          title: "Japanisch online",
          body: "Japanisch vollständig online, live mit einer Lehrkraft, dienstags von zwanzig bis einundzwanzig Uhr. Sie brauchen eine Kamera und ein ruhiges Zimmer, ein Klassenzimmer gibt es nicht. Der Kurs startet bei null und dauert sechzehn Wochen, Gebühr zweihundert Euro. Prüfungen einer Sprachschule sind nicht enthalten, wir üben Schrift und einfache Dialoge. Für Kinder unter sechzehn ist das Tempo zu hoch. Die Zugangsdaten kommen einen Tag vor dem Start.",
        },
        {
          id: "h",
          title: "Gebärdensprache kompakt",
          body: "Deutsche Gebärdensprache als Wochenendkurs, zwei Samstage hintereinander von zehn bis sechzehn Uhr im Kulturhaus. Wir lernen Begrüßung, Zahlen und einfache Fragen, Lautsprache bleibt im Hintergrund. Vorkenntnisse sind nicht nötig. Die Gebühr beträgt hundertzehn Euro, Material inklusive. Gesprochene Fremdsprachen unterrichten wir in diesem Kurs nicht. Die Plätze sind auf vierzehn Personen begrenzt, bitte festes Schuhwerk und bequeme Kleidung mitbringen.",
        },
        {
          id: "i",
          title: "Prüfungsvorbereitung B2",
          body: "Intensivkurs zur Prüfung Goethe-Zertifikat B2, zwei volle Wochen von montags bis freitags, täglich von neun bis fünfzehn Uhr. Wir trainieren Lesen, Hören, Schreiben und die mündliche Prüfung an einem Modell. Voraussetzung ist ein abgeschlossenes B1. Die Gebühr beträgt vierhundertzwanzig Euro, die Prüfungsgebühr zahlen Sie extra an das Prüfungszentrum. Der Kurs ist nicht online und nicht für Anfänger. Anmeldung nur, wenn Sie den Prüfungstermin schon haben.",
        },
        {
          id: "j",
          title: "Englisch für Kinder",
          body: "Englisch für Kinder von acht bis zwölf Jahren, samstags von zehn bis elf Uhr fünfzehn in der Grundschule an der Parkstraße. Wir spielen, singen und lernen erste Sätze, Hausaufgaben sind kurz. Acht Samstage kosten achtzig Euro. Erwachsene und berufliches Englisch gehören nicht in diese Gruppe. Eine Anmeldung durch die Eltern ist nötig, bitte das Alter des Kindes nennen. Der Kurs fällt an Feiertagen aus und wird nicht nachgeholt.",
        },
      ],
      example: {
        prompt: "Sie arbeiten bis achtzehn Uhr und möchten Spanisch auf dem Niveau B1 lernen.",
        correct: "a",
        explanation: "Der Spanischkurs B1 liegt am Abend und passt nach der Arbeit.",
      },
      items: [
        {
          prompt: "Sie brauchen vormittags einen Deutschkurs auf dem Weg zu B1.",
          correct: "b",
          explanation: "Der Integrationskurs Deutsch findet am Vormittag statt und führt zu B1.",
        },
        {
          prompt: "Sie möchten am Samstag Englisch für den Beruf üben und haben schon B1.",
          correct: "c",
          explanation: "Business-Englisch läuft samstags und setzt sicheres B1 voraus.",
        },
        {
          prompt: "Sie wollen einen Schein im Sporttauchen machen und Ausrüstung leihen.",
          correct: "0",
          explanation: "Keine Anzeige bietet einen Tauchkurs oder Verleih von Ausrüstung an.",
        },
        {
          prompt: "Sie sind siebzig und möchten auf Französisch plaudern, ohne Grammatik zu pauken.",
          correct: "d",
          explanation: "Die französische Konversation richtet sich an Menschen ab sechzig und verzichtet auf Grammatikpauken.",
        },
        {
          prompt: "Sie möchten Japanisch von zu Hause aus lernen, ohne in einen Kursraum zu fahren.",
          correct: "g",
          explanation: "Der Japanischkurs findet vollständig online statt.",
        },
        {
          prompt: "Ihre zehnjährige Tochter soll samstags vormittags mit Englisch anfangen.",
          correct: "j",
          explanation: "Der Kinderkurs Englisch ist für Acht- bis Zwölfjährige am Samstagvormittag.",
        },
        {
          prompt: "Sie haben den Termin für die Prüfung Goethe-Zertifikat B2 und brauchen einen Intensivkurs.",
          correct: "i",
          explanation: "Der zweiwöchige Intensivkurs bereitet gezielt auf Goethe-Zertifikat B2 vor.",
        },
      ],
    },
    t4: {
      question: "Sollte die Stadt Tieren im Zirkus auf städtischen Plätzen verbieten?",
      proposal:
        "Ein Antrag im Stadtrat will Auftritte von Zirkussen verbieten, solange Tiere dabei sind und der Platz der Stadt gehört. Zirkusse ohne Tiere dürften bleiben. Die Entscheidung soll noch vor der Sommersaison fallen.",
      example: {
        name: "Familie Lorenz",
        body: "Wir lehnen den Antrag ab, weil unser kleiner Zirkus von den Pferden lebt und seit Jahren auf dem Festplatz gastiert. Die Tiere sind bei uns geboren, der Tierarzt kommt jede Woche, und ohne sie müssten wir drei Familien entlassen. Ein pauschales Verbot trifft nicht die großen Namen, sondern Betriebe wie unseren. Gebt uns Auflagen, aber nehmt uns nicht den Platz. Deshalb stimmen wir klar dagegen.",
        correct: "nein",
        explanation: "Familie Lorenz ist gegen das Verbot, weil ihr Zirkus mit Pferden auf dem städtischen Platz auftritt.",
      },
      comments: [
        {
          name: "Mara Quast",
          body: "Ich bin für das Verbot. Tiere auf Tour, enge Wagen und laute Musik Abend für Abend sind keine Haltung, die ich mit meinem Eintritt unterstützen will. Ein Zirkus kann mit Artistik, Clowns und Musik wunderbar sein, das habe ich als Kind geliebt. Die Stadt muss ihren Platz nicht hergeben, wenn Leiden dazugehört. Wer Tiere zeigen will, soll ein Gehege bauen und nicht einen Lkw. Meine Stimme ist ein klares Ja.",
          correct: "ja",
          explanation: "Mara Quast unterstützt das Verbot und hält die Tourneehaltung für nicht akzeptabel.",
        },
        {
          name: "Uwe Brandt",
          body: "Nein, Tradition ist kein Schimpfwort. In unserer Stadt kommt seit Jahrzehnten ein Zirkus, und die Kinder erkennen die Pferde wieder. Arbeitsplätze an der Kasse und im Zelt hängen daran. Ein Verbot auf städtischen Plätzen vertreibt die Truppe auf private Wiesen außerhalb, das ist kein Tierschutz, nur ein Ortswechsel. Lieber strenge Kontrollen und offene Stallzeiten für Besucher als ein Schild, das alles verbietet. Ich stimme dagegen.",
          correct: "nein",
          explanation: "Uwe Brandt ist gegen das Verbot und möchte stattdessen Kontrollen.",
        },
        {
          name: "Ines Carvalho",
          body: "Ja. Ich habe im letzten Sommer einen Elefanten gesehen, der in der Pause im Kreis lief, stundenlang, obwohl keine Vorstellung war. Das Bild bleibt. Kunst braucht dieses Bild nicht. Die Stadt kann Zelte erlauben und Tiere ausschließen, das ist ein klarer Schnitt und kein Gerede. Wer meint, die Tiere seien glücklich, soll die Nächte neben dem Generator verbringen. Ich unterstütze den Antrag ohne weiche Ausnahmen.",
          correct: "ja",
          explanation: "Ines Carvalho ist für das Verbot, nachdem sie einen Elefanten in der Pause beobachtet hat.",
        },
        {
          name: "Jonas Frei",
          body: "Ich bin dafür, dass die Stadt nur noch Zirkusse ohne Tiere auf den Festplatz lässt. Akrobatik und Licht reichen für einen vollen Abend, das zeigen Truppen, die schon so arbeiten. Die Verwaltung spart sich endlose Gutachten über Käfigmaße, wenn die Regel einfach heißt: keine Tiere. Ausnahmen für einzelne Arten würde ich nicht machen, sonst beginnt der Streit von vorn. Deshalb ja zum Antrag, so wie er dasteht.",
          correct: "ja",
          explanation: "Jonas Frei ist für eine einfache Regel ohne Tiere auf dem städtischen Platz.",
        },
        {
          name: "Heidi Stolte",
          body: "Ich sage nein zu einem totalen Verbot. Wilde Tiere in engen Wagen finde ich falsch, Pferde und Hunde auf einem gut geführten Platz aber nicht automatisch. Der Antrag unterscheidet das nicht. Wenn die Stadt alles in einen Topf wirft, verliert sie die Betriebe, die sichtbar pflegen, und behält am Ende gar kein Angebot. Ich würde wilde Tiere verbieten und domestizierte unter Auflagen lassen. So pauschal kann ich nicht zustimmen.",
          correct: "nein",
          explanation: "Heidi Stolte lehnt den pauschalen Antrag ab, weil er nicht zwischen Tierarten unterscheidet.",
        },
        {
          name: "Tarik Özdemir",
          body: "Nein. Meine Tochter hat im Zirkus zum ersten Mal ein Kamel aus der Nähe gesehen und danach in der Schule einen Vortrag gehalten. Bücher ersetzen dieses Staunen nicht für jedes Kind. Natürlich müssen die Kontrollen hart sein, und Betriebe, die schlecht füttern, gehören gesperrt. Ein Verbot für alle nimmt aber auch den guten Betrieben die Bühne. Ich bin für strenge Regeln und gegen das Aus für den ganzen Festplatz.",
          correct: "nein",
          explanation: "Tarik Özdemir ist gegen das Verbot und will lieber strenge Kontrollen.",
        },
        {
          name: "Dr. Elisa Kern",
          body: "Als Tierärztin stimme ich mit Ja. Die Werte, die ich nach Transportnächten messe, passen nicht zu dem Lächeln auf dem Plakat. Kurze Auftritte heilen keine langen Fahrten. Eine Stadt, der der Platz gehört, darf sagen: hier nicht. Zirkusse ohne Tiere verlieren dadurch nichts, was ich medizinisch bedauern würde. Wer die Tradition retten will, rettet die Artistik und lässt die Käfige stehen. Mein Votum ist eindeutig für den Antrag.",
          correct: "ja",
          explanation: "Dr. Elisa Kern ist als Tierärztin für das Verbot auf städtischen Plätzen.",
        },
      ],
    },
    t5: {
      title: "Teilnahmebedingungen des Gewinnspiels Stadtlese",
      body: `Die Stadtbibliothek verlost ein Wochenende im Schloss. Mitmachen können Personen ab achtzehn, die in der Stadt wohnen. Kinder sind von der Teilnahme ausgeschlossen, auch wenn ein Elternteil die Karte schreibt. Bibliotheksmitarbeiter und ihre engen Verwandten dürfen nicht mitspielen, auch nicht mit einer fremden Anschrift.

So nehmen Sie teil: Schicken Sie eine Postkarte pro Person mit Name, Adresse und dem Satz, warum Sie gern lesen. Beliebig viele Onlineformulare ersetzen die Karte nicht, eine digitale Teilnahme gibt es nicht. Ein Anruf in der Frühstückssendung des Stadtradios zählt ebenfalls nicht, auch wenn die Sendung über das Spiel berichtet.

Die Postkarten müssen bis zum dreißigsten April bei der Bibliothek sein, der Stempel zählt. Die Ziehung ist öffentlich am fünften Mai um elf Uhr im Foyer. Eine Löschfrist von vier Wochen gilt danach für alle Adressen, die nicht gewonnen haben. Nach vier Wochen Löschfrist sind die Karten im Reißwolf, eine spätere Nachfrage ist nicht mehr möglich.

Der Preis ist ein Wochenende im Schloss für zwei Personen inklusive Frühstück, Anreise zahlen Sie selbst. Bargeld gibt es nicht, ein Auto auch nicht, und der Preis ist nicht übertragbar auf eine dritte Person außerhalb der Anmeldung. Mitarbeiter, die doch eine Karte abgeben, werden vor der Ziehung gestrichen.

Der Rechtsweg ist ausgeschlossen. Eine Barauszahlung des Wochenendes lehnen wir ab. Die Gewinnerin oder der Gewinner wird telefonisch informiert und muss sich innerhalb von zehn Tagen melden, sonst wird neu gezogen. Mit der Teilnahme akzeptieren Sie, dass Ihr Vorname auf der Bibliotheksseite steht. Bitte schreiben Sie leserlich und vergessen Sie die Postleitzahl nicht. Unleserliche Karten können bei der Ziehung nicht berücksichtigt werden. Der Gewinn bleibt an die Person gebunden, deren Name auf der Karte steht.`,
      items: [
        {
          prompt: "Wer darf an dem Gewinnspiel teilnehmen?",
          a: "Personen ab achtzehn",
          b: "auch Kinder",
          c: "Bibliotheksmitarbeiter",
          correct: "a",
          explanation: "Mitmachen können Personen ab achtzehn aus der Stadt. Kinder und Bibliotheksmitarbeiter sind ausgeschlossen.",
        },
        {
          prompt: "Wie gibt man seine Teilnahme ab?",
          a: "beliebig viele Onlineformulare",
          b: "eine Postkarte pro Person",
          c: "ein Anruf in der Frühstückssendung",
          correct: "b",
          explanation: "Es gilt eine Postkarte pro Person. Onlineformulare und ein Anruf in der Frühstückssendung zählen nicht.",
        },
        {
          prompt: "Was kann man gewinnen?",
          a: "Bargeld",
          b: "ein Auto",
          c: "ein Wochenende im Schloss",
          correct: "c",
          explanation: "Der Preis ist ein Wochenende im Schloss. Bargeld und ein Auto gibt es nicht.",
        },
        {
          prompt: "Wann wird ausgelost?",
          a: "am dreißigsten April",
          b: "am fünften Mai",
          c: "nach vier Wochen Löschfrist",
          correct: "b",
          explanation: "Die öffentliche Ziehung ist am fünften Mai. Der dreißigste April ist der Einsendeschluss, die Löschfrist beginnt erst nach der Ziehung.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "E-Mail",
      situation:
        "Sie haben einen neuen Tanzkurs angefangen. Schreiben Sie eine E-Mail an Ihre Freundin Noor. Schreiben Sie etwas zu allen drei Punkten (etwa 80 Wörter).",
      bullets: [
        "Schreiben Sie, warum Sie den Kurs angefangen haben.",
        "Beschreiben Sie ein Problem im Kurs.",
        "Laden Sie Noor ein mitzukommen.",
      ],
      signals: [
        ["tanz", "kurs", "angefangen", "weil", "bewegung"],
        ["problem", "schwer", "musik", "schritte", "schnell"],
        ["einladen", "mitkommen", "komm", "donnerstag", "zusammen"],
      ],
      structureHint: "Beginnen Sie mit einer Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
    },
    t2: {
      title: "Meinung",
      situation:
        "Sie lesen im Gästebuch der Stadt einen Beitrag. Jemand möchte mehr Grün statt Parkplätzen. Schreiben Sie Ihre Meinung (etwa 80 Wörter). Es gibt keine Leitpunkte.",
      post: {
        author: "Rita Holzmann",
        date: "2. Mai",
        time: "07:50",
        text: "Immer mehr Leute fordern, aus dem Parkplatz an der Markthalle eine Wiese zu machen. Ich halte das für unrealistisch. Parkplätze sind in diesem Viertel schon knapp, abends kreisen Autos zehn Minuten um den Block. Wer einkauft, trägt Taschen und kann nicht vom entfernten Parkhaus laufen. Grün ist schön, aber nicht auf dem letzten Platz, den Anwohner noch haben. Wer soll dann noch vor die Tür fahren, ohne einen Streit um die letzte Lücke anzufangen?",
      },
      signals: [
        ["grün", "wiese", "parkplatz", "markt"],
        ["dafür", "dagegen", "finde", "meine"],
        ["weil", "denn", "deshalb", "knapp"],
        ["beispiel", "auto", "bus", "viertel"],
      ],
    },
    t3: {
      title: "Nachricht",
      situation: "Schreiben Sie eine Nachricht an den Kundendienst von Müller Elektro (etwa 40 Wörter).",
      bullets: [
        "Schreiben Sie, dass Ihre Waschmaschine kaputt ist.",
        "Weisen Sie auf die Garantie hin.",
        "Bitten Sie um einen Termin für die Reparatur.",
      ],
      signals: [
        ["waschmaschine", "kaputt", "defekt", "läuft"],
        ["garantie", "gewähr", "kauf", "rechnung"],
        ["termin", "reparatur", "wann", "kommen"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Gemeinsam planen",
      boxTitle: "Wohnung mit Freunden renovieren",
      situation: "Sie und Ihre Partnerin wollen mit zwei Freunden eine kleine Wohnung renovieren. Planen Sie das Vorhaben gemeinsam.",
      prompts: [
        "Welches Zimmer renovieren Sie zuerst?",
        "Wer kauft Farbe und Material?",
        "Wie teilen Sie die Arbeit auf?",
        "Was machen Sie, wenn das Geld nicht reicht?",
      ],
      partnerName: "Mira",
      opener: "Hallo! Sollen wir mit der Küche anfangen oder erst das Wohnzimmer streichen?",
    },
    t2: {
      topicA: {
        id: "papier-digital",
        title: "Ist Lesen auf Papier besser als digital?",
        talk: [
          "Ich spreche heute über die Frage, ob Lesen auf Papier besser ist als digital. Ich nenne zuerst das Thema, dann eine eigene Erfahrung, danach die Situation bei uns, anschließend Vorteile und Nachteile, und zum Schluss sage ich meine Meinung.",
          "Im letzten Urlaub hatte ich nur ein E-Book dabei. Abends am See war der Akku leer, und das eine Kapitel, das ich noch lesen wollte, blieb zu. Zu Hause lese ich Romane lieber als Buch, Nachrichten dagegen auf dem Handy, weil sie dort aktuell sind. Beide Wege gehören bei mir schon zum Alltag.",
          "In meiner Stadt leiht die Bibliothek beides aus, gedruckte Bücher und E-Medien mit einer App. In der Bahn sehe ich viele Menschen mit Hörbuch oder Display, in den Cafés liegen trotzdem Zeitungen aus. Die Schule verlangt manche Texte nur noch als Datei, andere Arbeitsblätter kommen weiter auf Papier, weil nicht jedes Kind ein eigenes Gerät hat.",
          "Papier hat den Vorteil, dass man Stellen anfasst, zurückblättert und kein Licht braucht, das andere stört. Man kann ein Buch verschenken und am Rand schreiben. Digital spart Platz, wiegt nichts und erlaubt eine größere Schrift. Dafür lenken Nachrichten auf demselben Gerät ab, und ein nasser Bildschirm ist schnell unbrauchbar. Ich finde, langes Lesen gelingt mir auf Papier besser, kurzes Nachschlagen digital. Besser ist nicht immer dasselbe, es hängt von der Situation ab.",
          "Das war mein Vortrag. Vielen Dank fürs Zuhören, ich beantworte gern eine Frage.",
        ],
      },
      topicB: {
        id: "haushalt-verantwortung",
        title: "Sollten Jugendliche früher Verantwortung im Haushalt übernehmen?",
        talk: [
          "Mein Thema lautet: Sollten Jugendliche früher Verantwortung im Haushalt übernehmen? Ich stelle die Frage vor, erzähle von mir, beschreibe, wie es in meiner Umgebung läuft, wäge ab und ende mit einer klaren Meinung.",
          "Mit vierzehn habe ich zum ersten Mal allein gekocht, weil meine Eltern Spätschicht hatten. Das Essen war salzig, aber der Abwasch war gemacht und mein kleiner Bruder hatte etwas Warmes. Vorher war ich nur für mein Zimmer zuständig und fand schon das anstrengend. Rückblickend war dieser Abend ein guter Anfang und kein Unglück.",
          "Bei uns übernehmen viele Jugendliche wenig, solange die Schule voll ist. Manche putzen nie, andere führen den ganzen Haushalt, weil ein Elternteil fehlt. In der Nachbarschaft sehe ich beides. Die Schule spricht selten darüber, wie man einen Einkauf plant oder eine Maschine richtig belädt. Dabei wäre das praktischer als manches Plakat im Flur.",
          "Frühe Verantwortung hat den Vorteil, dass junge Leute später nicht hilflos vor einem Herd stehen und Geld für Essen besser einteilen. Ein Nachteil ist Überforderung, wenn neben Prüfungen noch Geschwister und Putzen liegen und niemand Danke sagt. Ich finde, Jugendliche sollten früher mitmachen, aber in kleinen, festen Aufgaben, nicht als Ersatz für die Erwachsenen. Ein Kochabend pro Woche ist ein Anfang, der ganze Haushalt auf einmal ist zu viel.",
          "Damit schließe ich. Danke für Ihre Aufmerksamkeit.",
        ],
      },
    },
    t3: {
      followups: {
        "papier-digital": "Sie sagten, langes Lesen gelinge auf Papier besser. Gilt das auch für Lerntexte mit vielen Links und Videos?",
        "haushalt-verantwortung": "Sie sprachen von einem Kochabend pro Woche. Was ist, wenn die Prüfungen gerade in derselben Woche liegen?",
      },
    },
  },
};
