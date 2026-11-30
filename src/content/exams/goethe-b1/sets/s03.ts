import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[3],
  hoeren: {
    t1: {
      example: {
        situation: "Sie rufen beim Fahrradverleih an.",
        speaker: { id: "bsp", name: "Frau Aigner", gender: "f", role: "announcer" },
        scene: "phone",
        lines: [
          "Guten Tag, Fahrradverleih Radlos, mein Name ist Frau Aigner. Für heute sind alle E-Bikes vergeben, ein Citybike bekommen Sie noch ohne lange Reservierung. Ein Citybike kostet zwölf Euro für einen Tag, ein E-Bike zwanzig Euro, wenn morgen wieder eines frei ist. Der Helm ist inklusive und kostet nichts extra. Bitte bringen Sie einen Ausweis mit und seien Sie bis achtzehn Uhr am Schalter. Die Räder stehen im Hof hinter dem Bahnhof. Rückgabe ist am selben Schalter, nicht am Abend im Automaten. Vielen Dank für Ihren Anruf.",
        ],
        rf: {
          prompt: "Heute sind noch E-Bikes frei.",
          correct: "falsch",
          explanation: "Alle E-Bikes sind für heute vergeben. Frei ist noch ein Citybike.",
        },
        mc: {
          prompt: "Was kostet ein Citybike für einen Tag?",
          a: "zwölf Euro",
          b: "zwanzig Euro",
          c: "Der Helm kostet extra.",
          correct: "a",
          explanation: "Das Citybike kostet zwölf Euro. Zwanzig Euro gilt für das E-Bike, der Helm ist inklusive.",
        },
      },
      texts: [
        {
          situation: "Sie hören Nachrichten im Radio.",
          speaker: { id: "a", name: "Herr Bode", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Hier sind die Nachrichten von Radio Nord. Heute Nacht ist in Nordhafen ein Kabel beschädigt worden. Seit sechs Uhr ist nur das Viertel Nordhafen ohne Strom. Die ganze Innenstadt hat weiter Licht und ist nicht betroffen. Das Krankenhaus arbeitet mit Notstrom, es bleibt nicht dunkel und die Stationen laufen. Die Reparatur soll bis fünfzehn Uhr dauern. Geschäfte im betroffenen Viertel bleiben zu, Ampeln sind aus. Fahren Sie dort vorsichtig und nutzen Sie wenn möglich die Bahn. Das war die Meldung zum Strom.",
          ],
          rf: {
            prompt: "Sie hören eine Nachricht über einen Stromausfall.",
            correct: "richtig",
            explanation: "Die Meldung beschreibt ein beschädigtes Kabel und ein Viertel ohne Strom.",
          },
          mc: {
            prompt: "Wo fehlt der Strom?",
            a: "nur das Viertel Nordhafen",
            b: "die ganze Innenstadt",
            c: "Das Krankenhaus bleibt dunkel.",
            correct: "a",
            explanation: "Ohne Strom ist nur das Viertel Nordhafen. Die Innenstadt hat Licht, das Krankenhaus nutzt Notstrom.",
          },
        },
        {
          situation: "Sie hören eine Nachricht von Ihrem Bruder auf der Mailbox.",
          speaker: { id: "b", name: "Jonas Berger", gender: "m", role: "character" },
          scene: "phone",
          lines: [
            "Hallo, hier ist dein Bruder Jonas. Ich kann das Paket nicht um sechzehn Uhr abholen, meine Schicht endet später. Um achtzehn Uhr bin ich am Paketshop, der liegt direkt neben der Post. Bring bitte den Ausweis mit, abgeholt wird auf den Namen Jonas Berger. Wenn du nicht kannst, holt es Frau Klein morgen früh, sie wohnt nebenan. Lass das Paket nicht bis Freitag liegen, dann geht es an den Absender zurück. Sag kurz Bescheid, welche Lösung dir passt. Bis später.",
          ],
          rf: {
            prompt: "Jonas holt das Paket um achtzehn Uhr ab.",
            correct: "richtig",
            explanation: "Er kommt um achtzehn Uhr zum Paketshop. Um sechzehn Uhr schafft er es nicht.",
          },
          mc: {
            prompt: "Wann ist Jonas selbst am Paketshop?",
            a: "um sechzehn Uhr",
            b: "um achtzehn Uhr am Paketshop",
            c: "Frau Klein morgen früh",
            correct: "b",
            explanation: "Jonas selbst kommt um achtzehn Uhr. Frau Klein wäre nur die Ersatzlösung am nächsten Morgen.",
          },
        },
        {
          situation: "Sie hören einen Beitrag im Radio.",
          speaker: { id: "c", name: "Frau Huber", gender: "f", role: "announcer", accent: "at" },
          scene: "radio",
          lines: [
            "Servus, hier ist Radio Donau mit Tipps für den Flohmarkt. Heuer stehen am Samstag mehr Stände in der Auenstraße als im Vorjahr. Kommen Sie früh, die guten Möbel sind bis zehn Uhr weg. Bitte Bargeld mitnehmen, viele Stände können nicht mit Karte zahlen, ein Gerät dafür fehlt. Neben dem Platz ist ein Greißler, dort gibt es Wasser und eine Jause. Hunde sind nicht verboten, sie bleiben aber an der Leine. Der Eintritt ist frei. Wir wünschen einen feinen Vormittag und gute Funde.",
          ],
          rf: {
            prompt: "Sie hören Tipps für einen Flohmarkt.",
            correct: "richtig",
            explanation: "Es geht um Stände, Uhrzeit, Bezahlung und Hunde auf dem Flohmarkt.",
            glossary: [
              { term: "heuer", note: "österreichisch für „dieses Jahr“" },
              { term: "Greißler", note: "österreichisch für einen kleinen Lebensmittelladen" },
              { term: "Jause", note: "österreichisch für eine kleine Mahlzeit oder Brotzeit" },
              { term: "feinen", note: "hier: schönen" },
            ],
          },
          mc: {
            prompt: "Was sollen Besucher mitbringen?",
            a: "nur mit Karte zahlen",
            b: "Hunde sind verboten",
            c: "Bargeld mitnehmen",
            correct: "c",
            explanation: "Viele Stände können nicht mit Karte zahlen, deshalb soll man Bargeld mitnehmen. Hunde sind an der Leine erlaubt.",
          },
        },
        {
          situation: "Sie hören eine Durchsage am Bahnhof.",
          speaker: { id: "d", name: "Herr Lindner", gender: "m", role: "announcer" },
          scene: "station",
          lines: [
            "Sehr geehrte Fahrgäste, zwischen Hauptbahnhof und Westend fahren heute keine Züge. Ein Ersatzbus übernimmt die Strecke. Der Bus fährt nicht ab Gleis 4, sondern ab Haltestelle B vor dem Seitenausgang. Er kommt alle zwanzig Minuten, die Fahrt dauert etwa fünfzehn Minuten länger als die Bahn. Ihre Fahrkarte gilt auch im Bus, bitte steigen Sie ohne neuen Kauf ein. Kinderwagen haben im vorderen Bereich Platz. Wir bitten um Verständnis und wünschen eine ruhige Weiterfahrt.",
          ],
          rf: {
            prompt: "Der Ersatzbus fährt ab Gleis 4.",
            correct: "falsch",
            explanation: "Der Bus fährt nicht ab Gleis 4, sondern ab Haltestelle B.",
          },
          mc: {
            prompt: "Wo steigt man in den Ersatzbus?",
            a: "ab Gleis 4",
            b: "ab Haltestelle B",
            c: "Die Fahrkarte gilt nicht.",
            correct: "b",
            explanation: "Eingestiegen wird ab Haltestelle B. Die Fahrkarte gilt auch im Bus.",
          },
        },
        {
          situation: "Sie hören einen Tipp im Radio.",
          speaker: { id: "e", name: "Frau Seidel", gender: "f", role: "announcer" },
          scene: "radio",
          lines: [
            "Radio Nord mit einem kurzen Tipp zum Heizen. Machen Sie die Heizung nachts nicht ganz aus. Stellen Sie nachts auf sechzehn Grad, das reicht und spart schon Geld. Kippen Sie das Fenster nicht den ganzen Tag, lüften Sie lieber fünf Minuten mit weit offenem Fenster. Hängen Sie den Heizkörper nicht mit einem Vorhang zu, die Wärme bleibt sonst dahinter. Drehen Sie den Thermostat nicht auf fünf, wenn niemand im Zimmer ist. So bleiben die Wände trocken und die Rechnung kleiner. Das war der Tipp von Radio Nord.",
          ],
          rf: {
            prompt: "Nachts soll man die Heizung ganz ausschalten.",
            correct: "falsch",
            explanation: "Die Heizung soll nachts nicht ganz aus sein, sondern auf sechzehn Grad stehen.",
          },
          mc: {
            prompt: "Was empfiehlt der Tipp für die Nacht?",
            a: "nachts auf sechzehn Grad",
            b: "Fenster den ganzen Tag kippen",
            c: "Heizkörper mit einem Vorhang",
            correct: "a",
            explanation: "Nachts sind sechzehn Grad richtig. Fensterkippen den ganzen Tag und ein zugehängter Heizkörper werden abgeraten.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie nehmen an einer Führung bei einer Bootsfahrt auf dem Bodensee teil.",
      speaker: { id: "skipper", name: "Herr Berger", gender: "m", role: "character" },
      lines: [
        "Willkommen an Bord, mein Name ist Herr Berger und ich begleite diese Fahrt. Wir starten heute in Konstanz, nicht in Meersburg und nicht in Überlingen. Diese beiden Orte sehen wir später vom Wasser, dort legen wir aber nicht als Erstes ab. Bitte merken Sie sich drei Zahlen, die Gäste oft verwechseln: Das Schiff nimmt 180 Gäste mit, legt an 6 Orten an und braucht für die Runde 90 Minuten. Es sind also nicht 90 Gäste und nicht 6 Gäste. 180 ist die Zahl der Personen, 6 die Zahl der Orte, 90 die Zahl der Minuten.",
        "Die Karte für Erwachsene kostet 24 Euro, Kinder bis vierzehn Jahre zahlen 12 Euro, eine Familienkarte gibt es bei uns nicht für 36 Euro. Im Preis ist keine Mahlzeit enthalten. Ein Mittagessen an Land können Sie in Meersburg selbst zahlen, das Schiff wartet dort zwanzig Minuten. An jedem Ort gibt es eine kurze Erklärung von mir, über den Hafen und über die alte Promenade. Kaffee bekommen Sie an der kleinen Theke. Kaffee nur für die Crew gibt es nicht, der Ausschank ist für alle Gäste offen, solange der Vorrat reicht.",
        "Unter Ihrem Sitz liegen Schwimmwesten. Schwimmwesten muss man nicht selbst mitbringen, sie bleiben dort liegen, und anlegen muss man sie nur, wenn wir es ansagen. Bei Wind sagen wir Bescheid. Bitte lehnen Sie sich nicht über die Reling und füttern Sie keine Vögel, das Brot verstopft später die Filter. Fotos sind überall erlaubt, auch im Steuerhaus, wenn Sie kurz fragen. Wer seekrank wird, setzt sich in die Mitte, nicht nach hinten an den Motor.",
        "Zum Service: Getränke zahlen Sie an der Theke, nicht beim Personal auf dem Gang. Wer eine Decke möchte, findet sie in der blauen Kiste. Gruppen ab fünfzehn Personen haben reservierte Bänke auf der linken Seite. Einzelne Gäste setzen sich frei. Die Toilette ist unten an der Treppe, bitte nicht die Tür offen lassen. Wenn Sie in Überlingen aussteigen wollen, sagen Sie es mir vor der dritten Station, sonst fahren Sie die ganze Runde mit.",
        "Jetzt die Regeln, die an Deck gelten. Rauchen ist an Deck verboten, auch die elektronische Zigarette. Man darf an Deck nicht überall rauchen, eine solche Ecke gibt es nicht. Wer rauchen möchte, steigt an einem Ort aus und kommt vor dem Signal wieder. Alkohol aus mitgebrachten Flaschen lassen Sie bitte in der Tasche, Getränke vom Schiff sind in Ordnung. Zum Schluss: Handys auf leise, damit die Erklärung an jedem Ort zu hören ist. Ich wünsche Ihnen eine schöne Runde und klares Wetter über dem See.",
      ],
      items: [
        {
          prompt: "Wo startet die Fahrt?",
          a: "in Meersburg",
          b: "in Überlingen",
          c: "in Konstanz",
          correct: "c",
          explanation: "Gestartet wird in Konstanz. Meersburg und Überlingen kommen später.",
        },
        {
          prompt: "Wie viele Gäste fasst das Schiff?",
          a: "180 Gäste",
          b: "90 Gäste",
          c: "6 Gäste",
          correct: "a",
          explanation: "180 ist die Zahl der Gäste. 90 sind die Minuten, 6 die Orte.",
        },
        {
          prompt: "Was ist im Preis enthalten?",
          a: "ein Mittagessen an Land",
          b: "eine Erklärung an jedem Ort",
          c: "Kaffee nur für die Crew",
          correct: "b",
          explanation: "An jedem Ort gibt es eine Erklärung. Das Mittagessen zahlt man selbst, Kaffee ist für die Gäste offen.",
        },
        {
          prompt: "Was kostet die Karte für Erwachsene?",
          a: "24 Euro",
          b: "12 Euro",
          c: "36 Euro",
          correct: "a",
          explanation: "Erwachsene zahlen 24 Euro. 12 Euro gilt für Kinder, eine Familienkarte für 36 Euro gibt es nicht.",
        },
        {
          prompt: "Was gilt an Deck?",
          a: "Schwimmwesten muss man selbst mitbringen.",
          b: "Man darf überall rauchen.",
          c: "Rauchen ist an Deck verboten.",
          correct: "c",
          explanation: "Rauchen ist an Deck verboten. Die Westen liegen unter dem Sitz, man bringt sie nicht selbst mit.",
        },
      ],
    },
    t3: {
      situation: "Sie stehen an der Bushaltestelle und hören ein Gespräch zwischen einem Vater und seinem sechzehnjährigen Sohn.",
      speakers: [
        { id: "vater", name: "Herr Novak", gender: "m", role: "character" },
        { id: "levin", name: "Levin", gender: "m", role: "character" },
      ],
      lines: [
        { speaker: "vater", text: "Na ja, Levin, der Bus kommt erst in zehn Minuten. Hast du dich schon für den Ferienjob entschieden, oder hängt es noch?" },
        { speaker: "levin", text: "Hm, fast. Ich bin sechzehn, das reicht für die Stelle. Ich will in der Gärtnerei arbeiten, nicht in der Bäckerei." },
        { speaker: "vater", text: "Die Bäckerei hätte ich dir eher vorgeschlagen, weil du dort früher fertig bist. Die Gärtnerei ist deine Idee, nicht meine." },
        { speaker: "levin", text: "Genau, die Pflanzen interessieren mich mehr als Brötchen um vier Uhr morgens. Draußen zu sein ist mir lieber." },
        { speaker: "vater", text: "Und hast du die Stelle schon, oder ist das bisher nur ein Plan auf dem Papier?" },
        { speaker: "levin", text: "Noch nicht. Ich habe sie nicht schon. Ich werde mich am Mittwoch bewerben, das Gespräch ist noch nicht gelaufen." },
        { speaker: "vater", text: "Mittwoch also. Am Donnerstag hätte ich selbst frei gehabt und hätte dich fahren können. Mittwoch geht das nicht." },
        { speaker: "levin", text: "Schon klar. Du kannst am Mittwoch nicht mitkommen, weil du Schicht hast. Ich fahre allein mit dem Bus hin." },
        { speaker: "vater", text: "Gut. Wie lange willst du bleiben, den ganzen Sommer oder nur ein paar Wochen?" },
        { speaker: "levin", text: "Höchstens vier Wochen. Danach will ich noch frei haben, bevor die Schule wieder anfängt." },
        { speaker: "vater", text: "Vier Wochen finde ich vernünftig. Mehr würde ich dir auch nicht raten, der August soll nicht nur Arbeit sein." },
        { speaker: "levin", text: "Der Lohn liegt bei zwölf Euro die Stunde. Das steht in der Anzeige, nicht nur als Versprechen von mir." },
        { speaker: "vater", text: "Zwölf Euro sind in Ordnung für sechzehn. Frag aber, ob die Arbeitskleidung gestellt wird oder ob du Stiefel kaufen musst." },
        { speaker: "levin", text: "Mache ich. In der Anzeige steht, Handschuhe gibt es dort, feste Schuhe soll ich selbst mitbringen." },
        { speaker: "vater", text: "Und das Gespräch am Mittwoch, um wie viel Uhr ist es, damit du den richtigen Bus nimmst?" },
        { speaker: "levin", text: "Um zehn Uhr in der Gärtnerei am Stadtrand. Wenn ich den Bus um neun nehme, bin ich pünktlich und nicht gehetzt." },
        { speaker: "vater", text: "Nimm den Ausweis mit und eine kurze Liste, was du schon im Garten gemacht hast. Das wirkt ruhiger als eine lange Rede." },
        { speaker: "levin", text: "Hm, ja. Ich erzähle vom Balkon bei Oma, nicht von einem großen Praktikum, das ich gar nicht hatte." },
        { speaker: "vater", text: "Ehrlich bleiben ist besser. Sag auch, dass du höchstens vier Wochen kannst, damit niemand sechs erwartet." },
        { speaker: "levin", text: "Na ja, das sage ich gleich am Anfang. Ich will nicht später streiten, wenn der Plan schon steht." },
        { speaker: "vater", text: "Danach können wir zu Hause rechnen, was du im Monat ungefähr hast. Die Stelle selbst ist bis zum Gespräch noch offen." },
        { speaker: "levin", text: "Genau. Erst das Gespräch am Mittwoch, dann wissen wir mehr. Ich schreibe dir danach eine Nachricht aus dem Bus. Dann kannst du in Ruhe ausrechnen, was der Monat bringt, ohne dass wir das an der lauten Haltestelle entscheiden müssen. Ich nehme auch einen Stift mit, falls ich etwas unterschreiben soll." },
      ],
      items: [
        {
          prompt: "Levin ist sechzehn Jahre alt.",
          correct: "richtig",
          explanation: "Levin sagt, dass er sechzehn wird und das für die Stelle reicht.",
        },
        {
          prompt: "Die Stelle ist in einer Bäckerei.",
          correct: "falsch",
          explanation: "Levin will in der Gärtnerei arbeiten. Die Bäckerei war nur der Vorschlag des Vaters.",
        },
        {
          prompt: "Levin hat die Stelle schon sicher.",
          correct: "falsch",
          explanation: "Er hat die Stelle noch nicht. Er will sich erst am Mittwoch bewerben.",
        },
        {
          prompt: "Der Vater kann am Mittwoch nicht mitkommen.",
          correct: "richtig",
          explanation: "Am Mittwoch hat der Vater Schicht. Mitkommen kann er nicht, Levin fährt allein.",
        },
        {
          prompt: "Das Gespräch ist am Donnerstag.",
          correct: "falsch",
          explanation: "Das Gespräch ist am Mittwoch. Der Donnerstag wäre nur der freie Tag des Vaters gewesen.",
        },
        {
          prompt: "Der Lohn beträgt zwölf Euro die Stunde.",
          correct: "richtig",
          explanation: "Levin sagt, dass in der Anzeige zwölf Euro die Stunde stehen.",
        },
        {
          prompt: "Levin möchte höchstens vier Wochen arbeiten.",
          correct: "richtig",
          explanation: "Er will höchstens vier Wochen bleiben und danach noch frei haben.",
        },
      ],
    },
    t4: {
      situation: "In der Radiosendung „Jugend heute“ sprechen ein Moderator, eine Ausbilderin und ein Azubi darüber, ob eine Ausbildung oder ein Studium besser passt.",
      speakers: [
        { id: "falk", name: "Herr Falk", gender: "m", role: "moderator" },
        { id: "reiter", name: "Frau Reiter", gender: "f", role: "guest" },
        { id: "celik", name: "Herr Celik", gender: "m", role: "guest" },
      ],
      options: [
        { id: "a", label: "Moderator Herr Falk" },
        { id: "b", label: "Ausbilderin Frau Reiter" },
        { id: "c", label: "Azubi Herr Celik" },
      ],
      example: {
        prompt: "Die Sendung vergleicht Ausbildung und Studium.",
        correct: "a",
        explanation: "Der Moderator eröffnet die Sendung mit genau dieser Frage.",
      },
      lines: [
        { speaker: "falk", text: "Guten Abend, ich bin Herr Falk. In Jugend heute fragen wir heute, ob nach der Schule eine Ausbildung oder ein Studium besser passt. Eine Zahl vorweg: In diesem Jahr haben 48 Prozent eines Jahrgangs ein Studium begonnen und 42 Prozent eine Ausbildung. Der Rest macht ein Praktikum oder ist noch unentschieden. Bei mir sind Frau Reiter und Herr Celik." },
        { speaker: "reiter", text: "Guten Abend. Ich bilde seit zwölf Jahren junge Leute im Metallbetrieb aus. Ich sehe jede Woche Bewerbungen und auch Absagen. Mir ist wichtig, dass niemand nur wegen eines Titels an die Hochschule geht, wenn er lieber mit den Händen arbeitet." },
        { speaker: "celik", text: "Guten Abend. Ich bin im zweiten Lehrjahr als Elektroniker. Ich erzähle, wie der Alltag wirklich aussieht, nicht wie er in der Broschüre steht. Für mich war die Werkstatt die bessere Tür als ein Hörsaal." },
        { speaker: "falk", text: "Frau Reiter, worauf schauen Sie in einer Bewerbung zuerst, noch vor den Noten?" },
        { speaker: "reiter", text: "Auf ein Praktikum. Wer in der Bewerbung ein Praktikum zeigt, auch nur zwei Wochen, wirkt entscheidungsfreudiger als jemand mit einer langen Notenliste allein. Den Betrieb interessiert, ob die Person den Lärm und das frühe Aufstehen schon einmal erlebt hat." },
        { speaker: "celik", text: "Das frühe Aufstehen ist bei mir der schwere Teil. Ich beginne um halb sieben in der Werkstatt. In der Schule war ich nie um diese Zeit klar. Das Geld und die Leute machen es wieder gut, aber der Wecker bleibt anstrengend." },
        { speaker: "falk", text: "Noch eine Zahl aus der Kammer: Im ersten Lehrjahr liegt die durchschnittliche Vergütung bei etwa 1050 Euro. Das ist ein Mittelwert, einzelne Berufe liegen darunter oder darüber." },
        { speaker: "celik", text: "Ich selbst bekomme 980 Euro, also etwas weniger als dieser Schnitt. Trotzdem kann ich Miete und Karte zahlen, ohne meine Eltern jeden Monat zu fragen. Das Gefühl, selbst Geld zu verdienen, ist mir wichtig." },
        { speaker: "reiter", text: "Und die Betriebe suchen dringend Leute mit einer abgeschlossenen Lehre. Bei uns bleiben Aufträge liegen, weil Plätze nicht besetzt sind. Ein Studium ist wertvoll, aber es ersetzt nicht jede Hand, die eine Anlage warten kann." },
        { speaker: "falk", text: "Herr Celik, bereuen Sie, dass Sie nicht sofort studiert haben?" },
        { speaker: "celik", text: "Nein. Ich kann mir vorstellen, nach der Lehre noch zu studieren, vielleicht berufsbegleitend. Die Tür ist nicht zu. Jetzt will ich erst den Abschluss in der Tasche haben und den Betrieb richtig kennen." },
        { speaker: "reiter", text: "Das ist ein kluger Weg. Wer später studiert, bringt Fragen aus der Praxis mit. Umgekehrt erlebe ich junge Leute, die das Studium abbrechen und dann froh über einen Ausbildungsplatz sind. Beides darf nacheinander kommen." },
        { speaker: "falk", text: "Eine weitere Zahl, damit wir ehrlich bleiben: Jede fünfte Ausbildung wird vor dem Ende abgebrochen. Die Gründe sind verschieden, oft passt der Beruf nicht, manchmal der Betrieb." },
        { speaker: "reiter", text: "Deshalb rate ich, den Beruf nicht nur wegen des Gehalts zu wählen. Geld allein ist ein schlechter Grund. Wer den Alltag nicht mag, hält auch ein hohes erstes Jahr nicht durch. Lieber ein Praktikum zu viel als drei Jahre Frust." },
        { speaker: "celik", text: "Bei mir waren die Schulnoten nicht das Problem. Ich hätte ein Studium beginnen können. Ich habe mich anders entschieden, weil ich sehen wollte, was am Ende des Tages fertig ist. Eine Note auf Papier hat mir das nicht gegeben." },
        { speaker: "falk", text: "Wie sieht ein normaler Tag bei Ihnen aus, Herr Celik, nach dem frühen Beginn?" },
        { speaker: "celik", text: "Bis mittags bin ich auf der Baustelle oder an der Werkbank, nachmittags zwei Tage in der Berufsschule. Das Team ist mir wichtiger als irgendein Titel auf der Visitenkarte. Wenn die Kollegen helfen, bleibt auch ein Fehler klein." },
        { speaker: "reiter", text: "Genau auf so ein Team bereiten wir vor. Vor dem Vertrag machen wir bei uns einen praktischen Test von einem halben Tag. Wer nur reden kann und kein Werkstück anfasst, merkt dort selbst, dass es nicht passt." },
        { speaker: "falk", text: "Frau Reiter, was sollen Eltern tun, wenn das Kind unsicher ist?" },
        { speaker: "reiter", text: "Zuhören und nicht den eigenen Beruf wiederholen wollen. Ein Tag im Betrieb sagt mehr als ein langer Streit am Küchentisch. Die Anmeldung zur Ausbildung läuft oft schon im Winter, das Studium kann man später noch nachholen." },
        { speaker: "celik", text: "Meine Eltern wollten zuerst die Hochschule. Sie sind heute einverstanden, weil sie sehen, dass ich morgens freiwillig gehe. Das war nicht immer so. Ein ehrliches Gespräch hat mehr gebracht als Druck." },
        { speaker: "falk", text: "Zum Schluss der Hinweis der Kammer: Beratungstermine sind dienstags und donnerstags frei, auch ohne Anmeldung am Nachmittag. Die Adresse steht auf unserer Seite." },
        { speaker: "reiter", text: "Nutzen Sie das. Bringen Sie Zeugnisse mit, aber auch eine Liste von Tätigkeiten, die Sie neugierig machen. Wir schicken niemanden mit einer fertigen Entscheidung nach Hause, wenn die Fragen noch offen sind." },
        { speaker: "celik", text: "Und fragen Sie Azubis, nicht nur die Hochglanzbroschüre. Ich hätte vor zwei Jahren gern so eine Sendung gehört. Dann wäre die erste Woche weniger überraschend gewesen." },
        { speaker: "falk", text: "Lassen Sie uns noch einen Punkt klären, den viele Eltern schreiben. Zählt am Ende eher das Zeugnis oder die Frage, ob jemand morgens gern aufsteht und wiederkommt?" },
        { speaker: "reiter", text: "Das Zeugnis öffnet Türen, aber es hält niemanden im Beruf. Ich schaue, ob die Person nach einem schlechten Tag wiederkommt. Wer das kann, lernt fehlende Noten später nach. Wer nur der Note hinterherläuft, ist in der lauten und schmutzigen Werkstatt schnell unglücklich, wenn die Romantik weg ist." },
        { speaker: "celik", text: "Bei mir war der zweite Monat der schwerste, nicht die erste Woche. Da war die Neugier weg und die Routine noch nicht da. Ich bin geblieben, weil ein Geselle mir einen Fehler in Ruhe erklärt hat, ohne die ganze Halle zusammenzurufen. Solche Leute entscheiden mehr als jede Broschüre." },
        { speaker: "reiter", text: "Genau solche Gesellen suchen wir, und genau solche Azubis bleiben. Wer nur die erste Woche glorreich findet und dann verschwindet, hat den Beruf nicht geprüft, sondern nur das Gefühl am Anfang." },
        { speaker: "falk", text: "Damit schließen wir Jugend heute. Schreiben Sie uns, welchen Weg Sie gegangen sind. Danke an Frau Reiter und Herrn Celik, und einen ruhigen Abend." },
      ],
      items: [
        {
          prompt: "Fast die Hälfte eines Jahrgangs beginnt inzwischen ein Studium.",
          correct: "a",
          explanation: "Nur der Moderator nennt die 48 Prozent, die ein Studium beginnen.",
        },
        {
          prompt: "In der Bewerbung sollte ein Praktikum zu sehen sein.",
          correct: "b",
          explanation: "Die Ausbilderin schaut zuerst auf ein Praktikum, sogar ein kurzes.",
        },
        {
          prompt: "Das frühe Aufstehen ist für ihn der anstrengende Teil der Lehre.",
          correct: "c",
          explanation: "Der Azubi sagt, dass der Beginn um halb sieben der schwere Teil ist.",
        },
        {
          prompt: "Betrieben fehlen Leute mit abgeschlossener Lehre.",
          correct: "b",
          explanation: "Die Ausbilderin sagt, dass Aufträge liegen bleiben, weil Lehrstellen nicht besetzt sind.",
        },
        {
          prompt: "Ein Studium nach der Lehre kann er sich vorstellen.",
          correct: "c",
          explanation: "Der Azubi sagt, er könne sich ein späteres, vielleicht berufsbegleitendes Studium vorstellen.",
        },
        {
          prompt: "Ein beträchtlicher Teil der Ausbildungen endet vorzeitig.",
          correct: "a",
          explanation: "Der Moderator nennt die Zahl: Jede fünfte Ausbildung wird abgebrochen.",
        },
        {
          prompt: "Das Gehalt allein ist ein schlechter Grund für die Berufswahl.",
          correct: "b",
          explanation: "Die Ausbilderin warnt davor, den Beruf nur wegen des Geldes zu wählen.",
        },
        {
          prompt: "Ihm bedeutet die Arbeitsgruppe mehr als ein Titel.",
          correct: "c",
          explanation: "Der Azubi sagt, das Team sei ihm wichtiger als ein Titel auf der Visitenkarte.",
        },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Weg vom Lärm, hin zum Garten",
      body: `Im März bin ich mit meinem Partner aus der Wohnung in Nordhafen in das Dorf Birkenried gezogen. Allein wäre ich nicht gegangen. Wir haben ein kleines Haus mit Garten gemietet, keine eigene Landwirtschaft und kein großes Grundstück. Der Ort hat einen Bäcker, eine Haltestelle und sonst wenig.

Die ersten Wochen waren ungewohnt. Abends war es so still, dass ich die Uhr im Flur gehört habe. Das Internet war am Anfang schlecht, Videogespräche sind abgebrochen. Inzwischen liegt ein besseres Kabel, und ich kann zwei Tage in der Woche von zu Hause arbeiten. Die anderen drei Tage fahre ich ins Büro. Der Weg dauert etwa vierzig Minuten mit dem Zug, wenn er pünktlich ist.

Was ich vermisse, ist das Kino um die Ecke und die späten Läden. Was ich nicht vermisse, ist der Lärm der Kreuzung. Im Garten ziehen wir Salat, Kräuter und ein paar Tomaten. Wir verkaufen nichts davon, es reicht gerade für uns. Nachbarn haben uns Setzlinge geschenkt und erklärt, wann man gießt.

Ich bin keine Bäuerin geworden und will es auch nicht werden. Der Garten ist ein Hobby neben der Arbeit, kein neuer Beruf. Manche Freunde in der Stadt glauben, wir hätten das Stadtleben ganz aufgegeben. Das stimmt nicht. Einmal im Monat fahren wir zu einem Konzert oder essen bei ihnen. Der Unterschied ist, dass wir danach in die Stille zurückkommen und das auch wollen.

Bereut habe ich den Umzug nicht. Es gibt Tage, an denen der Zug ausfällt und ich ärgerlich im Homeoffice sitze. Trotzdem schlafe ich besser, und der Sonntag beginnt nicht mit einer Müllabfuhr unter dem Fenster. Wer denselben Schritt plant, sollte das Internet und den Arbeitsweg vorher prüfen, nicht nur das hübsche Foto vom Garten.`,
      example: {
        prompt: "Die Autorin ist aus der Stadt in ein Dorf gezogen.",
        correct: "richtig",
        explanation: "Sie beschreibt den Umzug von Nordhafen nach Birkenried.",
      },
      items: [
        {
          prompt: "Sie ist allein aufs Land gezogen.",
          correct: "falsch",
          explanation: "Sie ist mit ihrem Partner gezogen und schreibt, allein wäre sie nicht gegangen.",
        },
        {
          prompt: "Das Internet war am Anfang ein Problem.",
          correct: "richtig",
          explanation: "Videogespräche sind abgebrochen, weil das Internet zuerst schlecht war.",
        },
        {
          prompt: "Sie arbeitet jetzt als Bäuerin.",
          correct: "falsch",
          explanation: "Sie ist keine Bäuerin geworden. Der Garten ist ein Hobby neben der Arbeit.",
        },
        {
          prompt: "Der Weg ins Büro dauert ungefähr vierzig Minuten.",
          correct: "richtig",
          explanation: "An drei Tagen fährt sie ins Büro, der Zug braucht etwa vierzig Minuten.",
        },
        {
          prompt: "Sie bereut den Umzug.",
          correct: "falsch",
          explanation: "Sie schreibt ausdrücklich, dass sie den Umzug nicht bereut.",
        },
        {
          prompt: "Im Garten wachsen Gemüse und Kräuter für den eigenen Tisch.",
          correct: "richtig",
          explanation: "Sie ziehen Salat, Kräuter und Tomaten und verkaufen nichts davon.",
        },
      ],
    },
    t2: {
      a: {
        title: "Bienen über den Dächern",
        body: `Auf drei Dächern in der Innenstadt von Nordhafen stehen seit dem Frühjahr Bienenkästen. Betrieben werden sie vom Verein Wabe, nicht von der Stadt selbst. Die Mitglieder sind Angestellte, eine Lehrerin und zwei Rentner. Einmal im Monat steigen sie über eine enge Treppe nach oben und kontrollieren die Völker.

Honig gibt es nur einmal im Jahr, im Juli, und nur für die Mitglieder. Verkauft wird er nicht im Supermarkt. Wer mitmachen will, muss vorher einen Kurs von zwei Abenden besuchen. Ohne diesen Kurs gibt der Verein keinen Schlüssel zum Dach. Auf dem Balkon der eigenen Wohnung einen Kasten aufzustellen, ist ohne Zustimmung der Vermieter und der Nachbarn nicht erlaubt. Der Verein lehnt solche Einzelaktionen ab.

Die Bienen fliegen in Parks und auf Straßenbäume. Sie sind ruhig, solange niemand direkt vor das Flugloch tritt. Ein Schild an der Dachluke bittet Besucher, Abstand zu halten und kein Parfüm zu tragen. Bisher gab es einen Stich, bei einem Mitglied, das ohne Hut gearbeitet hat. Seitdem ist die Schutzkleidung Pflicht, auch bei kurzen Kontrollen.

Die Stadt findet das Projekt gut, zahlt aber kein Geld. Das Dach gehört einer Wohnungsgesellschaft, die den Platz kostenlos lässt, solange der Ausgang frei bleibt. Im nächsten Jahr möchte der Verein ein viertes Dach öffnen, diesmal bei einer Schule. Dafür fehlen noch die Zustimmung der Eltern und ein Wasseranschluss. Bis dahin bleiben die drei Kästen ein kleines, genau geregeltes Hobby über der lauten Straße.`,
        items: [
          {
            prompt: "Wer betreibt die Bienenkästen?",
            a: "die Stadtverwaltung",
            b: "ein Verein namens Wabe",
            c: "ein Supermarkt in der Innenstadt",
            correct: "b",
            explanation: "Der Verein Wabe betreibt die Kästen. Die Stadt zahlt nicht, der Honig geht nicht in den Supermarkt.",
          },
          {
            prompt: "Was braucht man, bevor man mitmachen darf?",
            a: "einen eigenen Balkon",
            b: "die Erlaubnis, Honig zu verkaufen",
            c: "einen Kurs von zwei Abenden",
            correct: "c",
            explanation: "Ohne den Kurs von zwei Abenden gibt es keinen Schlüssel zum Dach.",
          },
          {
            prompt: "Was ist bei der Arbeit an den Kästen Pflicht?",
            a: "Schutzkleidung",
            b: "ein Hut aus dem Supermarkt ohne Schleier",
            c: "Parfüm, damit die Bienen ruhig bleiben",
            correct: "a",
            explanation: "Nach einem Stich ist Schutzkleidung Pflicht. Parfüm soll man gerade nicht tragen.",
          },
        ],
      },
      b: {
        title: "Der Garten hinter der Turnhalle",
        body: `Die Grundschule am Stadtpark hat hinter der Turnhalle zwölf Beete angelegt. Gepflanzt wird von den Klassen drei und vier, nicht von einer Firma. Die Kinder säen Radieschen, Möhren, Salat und Sonnenblumen. Einmal im Monat kocht die Schülerküche aus der Ernte eine Suppe. Verkauft wird das Gemüse nicht, es landet auf den Tellern der Schule oder geht mit nach Hause, wenn zu viel da ist.

An zwei Samstagen im Monat helfen Eltern beim Gießen und beim Bau der Einfassung. Ohne sie trocknen die Beete in den Ferien aus. Genau das ist der schwache Punkt: In den sechs Wochen Sommerferien ist die Schule zu, und ein automatisches System gibt es nicht. Letztes Jahr hat eine Nachbarin den Schlüssel bekommen und dreimal pro Woche gewässert. In diesem Jahr sucht die Schulleitung wieder so eine Person.

Die Lehrkräfte nutzen den Garten im Sachunterricht. Die Kinder messen, wie schnell eine Pflanze wächst, und schreiben die Zahlen in ein Heft. Noten gibt es dafür nicht. Wer keine Lust auf Erde hat, darf protokollieren oder die Beete zeichnen. Niemand muss essen, was er nicht mag. Allergien werden vor dem Kochen abgefragt.

Finanziert wird das Projekt von einem kleinen Förderverein und von Spenden aus der Nachbarschaft. Die Stadt hat die Fläche freigegeben, zahlt aber weder Samen noch Schläuche. Die Schulleitung möchte im Herbst einen Geräteschuppen, weil Gießkannen bisher im Klassenzimmer stehen. Bis der Schuppen da ist, endet der Gartentag damit, dass alles wieder in den Schrank im Flur wandert.`,
        items: [
          {
            prompt: "Was passiert mit dem Gemüse?",
            a: "Es wird auf dem Wochenmarkt verkauft.",
            b: "Die Schule kocht daraus, Überschuss darf mit nach Hause.",
            c: "Es bleibt nur zur Zierde in den Beeten.",
            correct: "b",
            explanation: "Einmal im Monat gibt es Suppe. Zu viel Ernte geht mit nach Hause, verkauft wird nichts.",
          },
          {
            prompt: "Welches Problem gibt es in den Sommerferien?",
            a: "Die Kinder müssen täglich in die Schule kommen.",
            b: "Der Förderverein schließt die Beete für immer.",
            c: "Niemand ist regelmäßig da, um zu gießen.",
            correct: "c",
            explanation: "Die Schule ist sechs Wochen zu, ein automatisches System fehlt, deshalb sucht man eine Person mit Schlüssel.",
          },
          {
            prompt: "Wer bezahlt Samen und Schläuche?",
            a: "die Stadt",
            b: "ein Förderverein und Spenden aus der Nachbarschaft",
            c: "die Eltern als Pflichtbeitrag pro Beet",
            correct: "b",
            explanation: "Die Stadt gibt nur die Fläche frei. Geld für Samen und Schläuche kommt vom Förderverein und von Spenden.",
          },
        ],
      },
    },
    t3: {
      ads: [
        {
          id: "a",
          title: "Zimmer in der WG Flussblick",
          body: "In einer WG mit drei Studierenden ist ab Juni ein Zimmer frei. 14 Quadratmeter, 390 Euro warm, Internet inklusive. Die Wohnung liegt im Altbau, zehn Minuten zu Fuß zur Hochschule. Wir suchen eine Person bis höchstens 400 Euro Budget, die mitputzt und nicht raucht. Keine Familie, kein Einzelvertrag. Besichtigung donnerstags. Schreiben Sie an wg-flussblick mit ein paar Sätzen zu sich.",
        },
        {
          id: "b",
          title: "Vier Zimmer mit Balkon",
          body: "Familienwohnung in der Stadt, vier Zimmer, 98 Quadratmeter, Balkon zum Hof. Warmmiete 1280 Euro, Einzug nach Absprache. Die Wohnung liegt im zweiten Stock ohne Aufzug, ein Kellerabteil gehört dazu. Haustiere sind nicht erlaubt. Zwei Bäder gibt es nicht, aber ein großes Bad und eine separate Küche. Geeignet für zwei Erwachsene mit Kindern. Besichtigung über die Hausverwaltung Mertens.",
        },
        {
          id: "c",
          title: "Möbliert am Bahnhof",
          body: "Einzimmerwohnung, möbliert, direkt am Bahnhof, nur für drei Monate von Mai bis Juli. 720 Euro warm, Kaution eine Monatsmiete. Bett, Tisch und Küchenzeile sind da, Geschirr auch. Danach braucht die Eigentümerin die Wohnung selbst. Nicht für eine Familie und nicht als WG. Anmeldung nur schriftlich, Besichtigung am 20. April um 17 Uhr.",
        },
        {
          id: "d",
          title: "Haus am Dorfrand",
          body: "Kleines Haus außerhalb, fünf Zimmer und ein Garten, 1400 Euro kalt plus Nebenkosten. Ein Auto ist nötig, der Bus fährt nur morgens und abends. Haustiere nach Absprache, ein Keller und ein Stellplatz sind dabei. Kein Balkon, dafür eine Terrasse. Nicht möbliert und nicht für drei Monate. Familien willkommen, Einzug ab August. Maklerbüro Linden, Courtage nach Vereinbarung.",
        },
        {
          id: "e",
          title: "Erdgeschoss ohne Stufe",
          body: "Eigene Zweizimmerwohnung im Erdgeschoss, barrierefrei, keine Treppe bis zur Tür. Gedacht für Menschen ab 60, die ohne Hilfe wohnen wollen. 640 Euro warm, Badewanne wurde durch eine Dusche ersetzt. Ein Aufzug ist nicht nötig, weil alles ebenerdig ist. Kein Tausch gegen Hilfe im Haushalt, es ist ein normaler Mietvertrag. Besichtigung dienstags mit Frau Okon.",
        },
        {
          id: "f",
          title: "WG nur für Frauen",
          body: "Drei Frauen suchen eine vierte Mitbewohnerin, Männer bewerben sich bitte nicht. Das Zimmer hat 16 Quadratmeter und kostet 430 Euro warm. Wir kochen oft zusammen, der Putzplan hängt an der Tür. Die Wohnung ist im dritten Stock ohne Aufzug, nah an der Bibliothek. Keine Kurzzeitmiete und keine Familie. Schreiben Sie uns, warum Sie in einer Frauen-WG leben möchten.",
        },
        {
          id: "g",
          title: "Nur der Juli",
          body: "Zwischenmiete für genau vier Wochen im Juli, weil die Mieterin verreist. Zimmer in einer bestehenden WG, 400 Euro für den Monat, nicht weniger und nicht länger. Bett und Schrank bleiben genutzt, bitte wenig eigenes mitbringen. Nicht für den August und nicht als fester Vertrag. Geeignet für ein Praktikum. Kurze Nachricht mit den Reisedaten genügt.",
        },
        {
          id: "h",
          title: "Wohnen neben der Werkbank",
          body: "Loft mit abtrennbarer Werkstatt für eine Person, die handwerklich arbeitet. 60 Quadratmeter, 890 Euro kalt, Deckenhöhe vier Meter. Lärm ist tagsüber erlaubt, nach 20 Uhr nicht. Kein Balkon, dafür ein Lastenaufzug. Nicht für eine Familie mit Kindern und nicht barrierefrei. Einzug ab September, Kaution drei Mieten. Besichtigung nur mit Sicherheitsschuhen.",
        },
        {
          id: "i",
          title: "Zimmer gegen Hilfe",
          body: "Eine 78-jährige Frau vermietet ein Zimmer gegen Unterstützung im Alltag, nicht gegen die volle Miete. Sie zahlen 200 Euro und helfen acht Stunden im Monat beim Einkauf und im Garten. Es ist ihr Haus, Sie sind Gast auf Zeit, kein barrierefreies Eigenheim für Sie. Vertrag zunächst sechs Monate. Nicht für Familien. Kennenlernen bei Kaffee, bitte anrufen.",
        },
        {
          id: "j",
          title: "Neubau, Hund willkommen",
          body: "Zweizimmerwohnung im Neubau mit Aufzug, Hund oder Katze erlaubt. 78 Quadratmeter, 990 Euro warm, Balkon zur Straße. Ein Tiefgaragenplatz kostet 80 Euro extra. Nicht möbliert, Einzug ab dem 1. Juni, Mindestzeit ein Jahr. Die Wohnung ist nicht im Erdgeschoss, sondern im vierten Stock. Für ein oder zwei Personen, keine WG mit vier Leuten. Hausverwaltung Klar, Online-Formular.",
        },
      ],
      example: {
        prompt: "Sie studieren und suchen ein WG-Zimmer unter 400 Euro.",
        correct: "a",
        explanation: "Anzeige a ist ein Zimmer in einer Studierenden-WG für 390 Euro.",
      },
      items: [
        {
          prompt: "Sie haben zwei Kinder und suchen in der Stadt vier Zimmer mit Balkon.",
          correct: "b",
          explanation: "Anzeige b ist eine Familienwohnung mit vier Zimmern und Balkon in der Stadt.",
        },
        {
          prompt: "Sie brauchen von Mai bis Juli eine möblierte Wohnung am Bahnhof.",
          correct: "c",
          explanation: "Anzeige c ist möbliert, am Bahnhof und nur von Mai bis Juli frei.",
        },
        {
          prompt: "Sie sind über 60 und wollen ohne Treppe in der eigenen Wohnung leben.",
          correct: "e",
          explanation: "Anzeige e ist eine eigene barrierefreie Wohnung im Erdgeschoss für Menschen ab 60.",
        },
        {
          prompt: "Sie machen nur im Juli ein Praktikum und brauchen für diese Wochen ein Zimmer.",
          correct: "g",
          explanation: "Anzeige g ist eine Zwischenmiete für genau vier Wochen im Juli.",
        },
        {
          prompt: "Sie suchen ein Hausboot mit eigenem Liegeplatz.",
          correct: "0",
          explanation: "Keine Anzeige bietet ein Hausboot oder einen Liegeplatz an.",
        },
        {
          prompt: "Sie möchten mit Ihrem Hund in eine Wohnung mit Aufzug ziehen.",
          correct: "j",
          explanation: "Anzeige j erlaubt Hund oder Katze und nennt einen Aufzug im Neubau.",
        },
        {
          prompt: "Sie sind eine Frau und suchen ausdrücklich eine WG nur mit Frauen.",
          correct: "f",
          explanation: "Anzeige f sucht eine vierte Mitbewohnerin und bittet Männer, sich nicht zu bewerben.",
        },
      ],
    },
    t4: {
      question: "Sollte die Stadt in allen Wohnstraßen Tempo 30 einführen?",
      proposal:
        "Nordhafen will in allen Wohnstraßen Tempo 30 vorschreiben, nicht nur vor Schulen. Hauptstraßen mit Bus bleiben bei 50. Die Stadt sagt, langsameres Fahren mache Wege für Kinder und Radfahrer sicherer und senke den Lärm. Wer durchfahren will, soll die großen Straßen nutzen.",
      example: {
        name: "Ole Kranz",
        body: "Ich bin dafür. Vor unserem Haus wird trotz Kindergarten gerast, und die Schilder helfen wenig. Wenn überall in der Wohnstraße 30 gilt, muss niemand mehr überlegen, welches Schild gerade zählt. Für den Bus auf der Hauptstraße ändert sich nichts. Das finde ich einleuchtend.",
        correct: "ja",
        explanation: "Ole unterstützt Tempo 30 in den Wohnstraßen und nimmt die Ausnahme für Busstraßen mit.",
      },
      comments: [
        {
          name: "Mira Holst",
          body: "Ja, und zwar wegen der Kinder. Meine Tochter überquert zwei Straßen ohne Ampel, um zur Schule zu kommen. Bei 50 habe ich jedes Mal Angst, bei 30 kann sie das Auto wenigstens sehen und reagieren. Der Zeitverlust für Autofahrer ist auf einem kurzen Stück klein. Sicherheit ist mir hier wichtiger als zwei Minuten. Die Regel sollte für alle Wohnstraßen gelten, nicht nur für die lauten Ecken, die sich beschweren.",
          correct: "ja",
          explanation: "Mira ist klar für Tempo 30, weil ihre Tochter Straßen ohne Ampel überqueren muss.",
        },
        {
          name: "Klaus Erdmann",
          body: "Ich bin dagegen. Ich bin Handwerker und habe am Tag acht Termine in verschiedenen Vierteln. Wenn jede Nebenstraße 30 wird, verliere ich zwischen den Kunden echte Zeit, und die Kunden zahlen am Ende mehr. Vor Schulen bin ich längst langsam, das ist selbstverständlich. Eine Regel für jede Wohnstraße trifft aber die Wege der Arbeit und nicht nur die Raser. Lieber kontrollieren, wo wirklich zu schnell gefahren wird.",
          correct: "nein",
          explanation: "Klaus lehnt die flächendeckende Regel ab, weil seine Kundentermine länger dauern würden.",
        },
        {
          name: "Elif Sandor",
          body: "Ich fahre gern zügig und habe innerlich erst gestöhnt, als ich den Vorschlag gelesen habe. Trotzdem stimme ich zu. Vor der Schule meiner Nichte habe ich selbst zu spät gebremst und mich danach geschämt. Wenn die Regel überall in der Wohnstraße gilt, spare ich mir die Ausreden. Auf der Hauptstraße darf es schneller bleiben, das steht ja auch so da. Also ja, widerwillig, aber ja.",
          correct: "ja",
          explanation: "Elif stimmt zögernd zu, obwohl sie eigentlich gern schneller fährt.",
        },
        {
          name: "Piet Kramer",
          body: "Wunderbar, dann rollen wir künftig im Schritttempo an die Ampel und kommen pünktlich nirgendwo an. Als Nächstes stellen wir vor jede Einfahrt einen Blumenkübel und nennen das Verkehrspolitik. Ich brauche für den Weg zur Schicht keine neue Moral, sondern eine Straße, die fließt. Vor der Kita bin ich langsam, im übrigen Netz nicht auf 30 zu zwingen. Der Vorschlag ist für mich ein nein mit Schleife.",
          correct: "nein",
          explanation: "Piet lehnt den Vorschlag ironisch ab und will Tempo 30 nicht im ganzen Wohnnetz.",
        },
        {
          name: "Sara Blum",
          body: "Der Bus, mit dem ich zur Arbeit fahre, nutzt auch Wohnstraßen, nicht nur die große Achse. Wenn dort überall 30 gilt, verpasst die Linie den Anschluss, und die Fahrgäste stehen länger. Sicherheit ist wichtig, aber dann braucht der Bus eigene Freiheiten oder eine andere Strecke. So, wie der Vorschlag jetzt dasteht, trifft er den Nahverkehr mit. Ich kann ihm deshalb nicht zustimmen.",
          correct: "nein",
          explanation: "Sara ist dagegen, weil ihre Buslinie durch Wohnstraßen fährt und Anschlüsse verlieren würde.",
        },
        {
          name: "Jonas Heller",
          body: "Ich stimme zu, vor allem wegen des Lärms. Nachts höre ich jedes Auto in der engen Straße, und bei höherem Tempo wird es lauter. Tempo 30 nimmt nicht jedes Geräusch weg, aber es ändert den Ton. Dazu kommen die Radfahrer, die heute zwischen parkenden Autos hervorkommen. Eine einheitliche Regel ist leichter zu verstehen als ein Schilderalb. Ich wäre froh, wenn das bald gilt.",
          correct: "ja",
          explanation: "Jonas ist für die Regel, weil sie Lärm senkt und für Radfahrer übersichtlicher ist.",
        },
        {
          name: "Ruth Steiner",
          body: "Letzten Herbst hat mich ein Auto in einer Wohnstraße fast erwischt, obwohl ich auf dem Zebrastreifen stand. Seitdem finde ich 50 dort falsch. Tempo 30 gibt beiden Seiten eine Chance zu reagieren. Ich will keine Stadt ohne Autos, ich will eine Stadt, in der Wohnen nicht wie eine Rennstrecke wirkt. Der Vorschlag lässt die Hauptstraßen in Ruhe und ändert das, was wehtut. Ich bin dafür.",
          correct: "ja",
          explanation: "Ruth unterstützt Tempo 30 nach einem Beinaheunfall auf dem Zebrastreifen.",
        },
      ],
    },
    t5: {
      title: "Hausregeln im Kontor West",
      body: `Das Kontor West ist ein gemeinsamer Arbeitsraum. Wer einen Tisch nutzen will, bucht ihn in der App bis 18 Uhr am Vortag. Buchungen am selben Morgen nimmt die App nicht an. Ein nicht genutzter Tisch wird um 10 Uhr freigegeben, damit andere nachrücken können.

Telefongespräche gehören in eine der drei Kabinen. Im offenen Raum bleiben Anrufe stumm, auch wenn sie kurz sind. Videogespräche ohne Kopfhörer sind nicht erlaubt. Wer eine Kabine braucht, trägt sich auf die Liste an der Tür ein, längstens 45 Minuten am Stück.

Die Küche ist für alle da. Geschirr spült man selbst und stellt es in den Schrank zurück, nicht auf die Arbeitsfläche. Essensgeruch von warmen Gerichten bitte nur bis 13 Uhr, danach bleibt die Mikrowelle für Aufwärmen zu. Der Kühlschrank wird jeden Freitag geleert, Dosen ohne Namen wandern in den Müll.

Gäste sind möglich. Eine Person darf einen Gast für höchstens zwei Stunden mitbringen, wenn der Name am gleichen Morgen an der Rezeption steht. Der Gast bekommt keinen eigenen Tisch und kein Fach für Unterlagen. Kinder sind im Kontor nicht vorgesehen, weil der Raum kein Spielzimmer ist.

Gedruckt wird an dem Gerät neben der Teeküche. 20 Seiten am Tag sind im Beitrag enthalten, jede weitere Seite kostet zehn Cent. Farbdruck zählt doppelt. Privates in großer Menge, etwa ein ganzes Skript, bitte außerhalb drucken. Papierstau meldet man dem Personal und repariert ihn nicht selbst.

Das Kontor schließt um 20 Uhr. Wer als Letzter geht, prüft Fenster und Kaffeemaschine. Schlüssel gibt es nicht, der Zugang läuft über die App. Bei Verlust des Zugangs schreibt man an die Verwaltung, ein Ersatz am selben Abend ist nicht möglich.`,
      items: [
        {
          prompt: "Wie bucht man einen Tisch?",
          a: "morgens in der App, auch am selben Tag",
          b: "in der App bis 18 Uhr am Vortag",
          c: "nur persönlich an der Rezeption am Abend",
          correct: "b",
          explanation: "Die Buchung muss bis 18 Uhr am Vortag in der App stehen. Am selben Morgen geht es nicht.",
        },
        {
          prompt: "Wo darf man telefonieren?",
          a: "nur in den Kabinen",
          b: "überall, wenn das Gespräch kurz ist",
          c: "im offenen Raum mit lautem Videoton",
          correct: "a",
          explanation: "Gespräche gehören in die Kabinen. Im offenen Raum bleiben Anrufe stumm.",
        },
        {
          prompt: "Was gilt für Gäste?",
          a: "Gäste sind grundsätzlich verboten.",
          b: "Ein Gast darf den ganzen Tag einen eigenen Tisch nutzen.",
          c: "Ein Gast ist für höchstens zwei Stunden erlaubt, der Name steht morgens an der Rezeption.",
          correct: "c",
          explanation: "Ein Gast für höchstens zwei Stunden, Name am gleichen Morgen an der Rezeption, ohne eigenen Tisch.",
        },
        {
          prompt: "Was kostet das Drucken?",
          a: "Jede Seite kostet von Anfang an zehn Cent.",
          b: "20 Seiten am Tag sind inklusive, danach zehn Cent.",
          c: "Drucken ist unbegrenzt im Beitrag enthalten.",
          correct: "b",
          explanation: "20 Seiten am Tag sind im Beitrag. Jede weitere Seite kostet zehn Cent, Farbe zählt doppelt.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "E-Mail über den Kochkurs",
      situation: "Sie haben am Samstag einen Kochkurs besucht. Schreiben Sie eine E-Mail an Ihre Freundin Mina.",
      bullets: [
        "Berichten Sie, was Sie im Kochkurs gemacht haben.",
        "Schreiben Sie, warum es Ihnen Spaß gemacht hat.",
        "Schlagen Sie vor, einmal gemeinsam zu kochen.",
      ],
      signals: [
        ["kochkurs", "gekocht", "rezept", "gericht", "kurs", "gemüse"],
        ["spaß", "spass", "gefallen", "lustig", "gern", "schön", "schoen"],
        ["zusammen", "gemeinsam", "bei mir", "kochen wir", "kommst", "einlad"],
      ],
      structureHint: "Beginnen Sie mit einer Anrede und beenden Sie die E-Mail mit einem passenden Gruß.",
    },
    t2: {
      title: "Sollten Schulen später beginnen?",
      situation: "Sie lesen den folgenden Eintrag im Gästebuch der Stadtzeitung. Schreiben Sie Ihre Meinung dazu.",
      post: {
        author: "Nadja Scholl",
        date: "2. Mai",
        time: "21:05",
        text: "Jugendliche schlafen zu wenig, und die Schule beginnt trotzdem um acht. Viele sitzen um halb sieben schon im Bus und kommen müde in die erste Stunde. Wer um elf noch Hausaufgaben macht, kann nicht um sechs frisch sein. Ein späterer Beginn würde den Schlaf schützen und den Unterricht verbessern. Die erste Stunde ist sonst oft verloren.",
      },
      signals: [
        ["meiner meinung", "ich finde", "ich denke", "stimme", "nicht einverstanden", "anderer ansicht"],
        ["weil", "denn", "grund", "schlaf", "müde", "muede", "bus"],
        ["zum beispiel", "beispiel", "bei uns", "in meiner", "einmal", "ich selbst"],
        ["nadja", "scholl", "eintrag", "sie schreiben", "ihrem text"],
      ],
    },
    t3: {
      title: "Nachricht an die Kursleitung",
      situation: "Sie können an zwei Terminen Ihres Kurses nicht teilnehmen. Schreiben Sie eine Nachricht an den Kursleiter Herr Demir.",
      bullets: [
        "Nennen Sie die zwei Termine, die Sie verpassen.",
        "Schreiben Sie kurz den Grund.",
        "Bitten Sie um die Unterlagen für diese Stunden.",
      ],
      signals: [
        ["12", "19", "mai", "termin", "zwei", "dienstag", "montag"],
        ["weil", "grund", "arbeit", "arzt", "familie", "verhindert"],
        ["unterlagen", "material", "skript", "aufgaben", "schicken", "bitte"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Besuch im Krankenhaus",
      boxTitle: "Besuch planen",
      situation: "Ein Kollege von Ihnen liegt im Krankenhaus. Planen Sie mit Ihrer Partnerin einen Besuch.",
      prompts: [
        "Zeit (Wann besuchen wir ihn?)",
        "Mitbringsel (Was bringen wir mit?)",
        "Dauer (Wie lange bleiben wir?)",
        "Gespräch (Worüber sprechen wir?)",
      ],
      partnerName: "Elif",
      opener: "Hallo! Schön, dass wir den Besuch zusammen planen. Ich würde am Nachmittag hingehen. Was meinst du?",
    },
    t2: {
      topicA: {
        id: "instrument",
        title: "Sollten Kinder ein Instrument lernen müssen?",
        talk: [
          "Ich spreche darüber, ob Kinder ein Instrument lernen müssen. Zuerst sage ich, wie ich die Frage verstehe. Dann kommt ein Beispiel aus meiner Familie, danach die Situation bei uns, und am Ende meine Meinung mit Vorteilen und Nachteilen.",
          "Ich selbst habe als Kind zwei Jahre Klavier geübt, weil meine Eltern es wollten. Am Anfang hat es mir gefallen, später habe ich nur noch vor der Stunde geübt. Irgendwann habe ich aufgehört und war erleichtert. Meine Schwester hat freiwillig Geige gewählt und spielt heute noch in einer kleinen Gruppe. Derselbe Haushalt, zwei ganz verschiedene Wege.",
          "In meiner Stadt gibt es eine Musikschule mit langen Listen für Klavier und Gitarre. Manche Schulen bieten eine Stunde in der Woche an, andere gar nichts. Instrumente kann man leihen, trotzdem ist der Unterricht für viele Familien teuer. Nicht jedes Kind hat zu Hause einen ruhigen Raum zum Üben. Die Möglichkeit ist also da, aber sie ist nicht für alle gleich leicht.",
          "Ein Instrument trainiert Geduld und macht Freude, wenn das Kind selbst möchte. Ein Nachteil ist der Druck. Pflicht ohne Lust führt zu Streit und zu Stunden, die niemand gern bezahlt. Ich finde, Kinder sollten ein Instrument kennenlernen dürfen, aber nicht müssen. Ein Schnuppermonat ist sinnvoll, danach entscheidet das Kind mit. Wer keine Lust hat, kann singen, Sport machen oder einfach spielen. Vielen Dank.",
        ],
      },
      topicB: {
        id: "bargeld",
        title: "Braucht man heute noch Bargeld?",
        talk: [
          "Mein Thema ist die Frage, ob man heute noch Bargeld braucht. Ich erkläre kurz, was ich damit meine, erzähle von meinem Alltag, beschreibe die Lage in meiner Stadt und sage dann, wozu Scheine noch gut sind und wo die Karte reicht.",
          "Ich zahle im Supermarkt, in der Bahn und im Café fast immer mit Karte oder mit dem Handy. Bargeld habe ich selten dabei, meistens einen kleinen Schein für den Fall, dass das Gerät ausfällt. Letzte Woche war genau das im Bäcker so. Die Schlange wurde unruhig, und nur wer Münzen hatte, bekam noch Brot. Seitdem liegt wieder ein Schein in meiner Tasche.",
          "In meiner Stadt kann man an fast jeder Kasse elektronisch zahlen, auch auf dem Wochenmarkt versuchen es immer mehr Stände. Trotzdem gibt es Flohmärkte, Vereinskassen und ältere Menschen, die lieber Münzen sehen. Manche Kinder bekommen Taschengeld bar, weil sie so das Zählen üben. Die Technik ist also weit, aber sie hat den Schein nicht ganz ersetzt.",
          "Der Vorteil der Karte ist die Bequemlichkeit und weniger Verlust, wenn die Tasche offen ist. Der Nachteil ist die Abhängigkeit vom Strom und vom Konto. Wer kein Konto hat oder das Limit erreicht, braucht eine andere Möglichkeit. Ich finde, man braucht nicht viel Bargeld, aber ein wenig schon. Für den Alltag reicht die Karte, für den Ausfall und für kleine private Kassen bleibt der Schein sinnvoll. Danke fürs Zuhören.",
        ],
      },
    },
    t3: {
      followups: {
        instrument: "Sie sagen, ein Instrument soll kein Muss sein. Was ist, wenn das Kind selbst gern spielen möchte, die Eltern aber keine Zeit zum Üben haben?",
        bargeld: "Sie behalten einen Schein für den Notfall. Was machen Sie, wenn auch der kleine Laden um die Ecke nur noch Karte nimmt?",
      },
    },
  },
};
