import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[13],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören den Verkehrsfunk im Radio.",
        scene: "radio",
        speaker: { id: "bsp", name: "Herr Bode", gender: "m", role: "announcer" },
        lines: [
          "Guten Morgen aus dem Studio, hier ist der Verkehrsfunk für die Stadt und die Region.",
          "Auf der Ringstraße staut sich der Verkehr seit einer Stunde, weil ein Lastwagen mit Motorschaden liegen geblieben ist.",
          "Die Polizei bittet alle Fahrer, die Innenstadt weiträumig zu umfahren und nicht durch die engen Gassen zu fahren.",
          "Wer zur Arbeit muss, nimmt besser die Straßenbahn Linie sieben ab der Haltestelle Brücke.",
          "Die Sperrung bleibt voraussichtlich bis zum Mittag bestehen, am Abend soll die Straße wieder frei sein.",
          "Fußgänger können die Kreuzung an der Brücke normal benutzen.",
          "Radfahrer wählen den Radweg am Fluss, dort ist die Strecke frei.",
          "Ein Unfall auf der Autobahn Richtung Norden ist bereits geräumt.",
          "Wir melden uns in zwanzig Minuten wieder mit neuen Informationen aus der Leitstelle.",
        ],
        rf: {
          prompt: "Die Sperrung auf der Ringstraße dauert bis zum Abend.",
          correct: "falsch",
          explanation: "Die Sperrung bleibt bis zum Mittag bestehen. Am Abend soll die Straße wieder frei sein.",
          glossary: [{ term: "Sperrung", note: "Eine Straße ist zu, der Verkehr muss anders fahren." }],
        },
        mc: {
          prompt: "Wie kommen Autofahrer jetzt besser zur Arbeit?",
          a: "durch die Innenstadt fahren",
          b: "die Straßenbahn Linie sieben",
          c: "die Kreuzung an der Brücke benutzen",
          correct: "b",
          explanation: "Wer zur Arbeit muss, soll die Straßenbahn Linie sieben nehmen. Durch die Innenstadt zu fahren, wird nicht empfohlen. Die Kreuzung an der Brücke ist für Fußgänger gedacht.",
        },
      },
      texts: [
        {
          situation: "Sie hören eine Ansage am Telefon eines Museums.",
          scene: "phone",
          speaker: { id: "a", name: "Frau Stein", gender: "f", role: "announcer" },
          lines: [
            "Willkommen beim Stadtmuseum, hier ist die Telefonansage.",
            "Das Haus bleibt am Montag geschlossen.",
            "Die Sonderausstellung über alte Schiffe ist von Dienstag bis Sonntag von zehn bis achtzehn Uhr geöffnet.",
            "Eine Führung beginnt täglich um elf Uhr und braucht eine Anmeldung.",
            "Der Besuch ist auch ohne Führung möglich, also nicht nur während der Führung.",
            "Karten gibt es nur online, an der Kasse verkaufen wir keine Tickets mehr.",
            "Das Café im Hof hat bis siebzehn Uhr geöffnet und bietet Kuchen und Suppe.",
            "Der Museumsshop verkauft Bücher und Poster.",
            "Kinder bis sechs Jahre zahlen nichts.",
            "Bitte lassen Sie große Taschen an der Garderobe.",
            "Für Fragen drücken Sie die Eins, um die Ansage zu wiederholen, drücken Sie die Zwei.",
          ],
          rf: {
            prompt: "Der Text ist eine Telefonansage.",
            correct: "richtig",
            explanation: "Gleich am Anfang heißt es, dass man die Telefonansage des Stadtmuseums hört.",
          },
          mc: {
            prompt: "Wann ist die Sonderausstellung geöffnet?",
            a: "nur am Montag",
            b: "von Dienstag bis Sonntag",
            c: "nur während der Führung",
            correct: "b",
            explanation: "Die Sonderausstellung ist von Dienstag bis Sonntag geöffnet. Am Montag bleibt das Haus geschlossen. Eine Führung ist möglich, aber nicht nötig.",
            glossary: [{ term: "Sonderausstellung", note: "Eine Ausstellung für eine begrenzte Zeit, zusätzlich zur normalen Sammlung." }],
          },
        },
        {
          situation: "Sie hören einen Wetterbericht aus der Schweiz.",
          scene: "radio",
          speaker: { id: "b", name: "Frau Meier", gender: "f", role: "announcer", accent: "ch" },
          lines: [
            "Guten Tag aus Zürich, hier ist der Wetterbericht für die Schweiz.",
            "Am Vormittag regnet es in Bern und am See, aber nicht ohne Pause, zwischendurch bleibt es trocken.",
            "Am Nachmittag scheint in Zürich die Sonne, die Stadt wird freundlich und mild.",
            "In den Bergen schneit es ab achthundert Metern, auf den Straßen im Tal liegt kein Schnee.",
            "In der Stadt schneit es heute nicht.",
            "Der Wind am Bodensee ist frisch, auf dem Zürichsee bleibt er schwach.",
            "Die Temperaturen liegen bei acht Grad im Flachland und bei null Grad auf den Gipfeln.",
            "Morgen zieht neue Bewölkung auf, ein Gewitter ist nicht gemeldet.",
            "Ziehen Sie eine Jacke an, wenn Sie in die Berge fahren.",
            "In der Stadt reicht ein leichter Mantel.",
            "Der Bericht gilt bis morgen früh und wird um achtzehn Uhr erneuert.",
          ],
          rf: {
            prompt: "Der Text ist ein Verkehrsfunk.",
            correct: "falsch",
            explanation: "Man hört einen Wetterbericht aus Zürich, keine Meldung über Staus oder Sperrungen.",
          },
          mc: {
            prompt: "Wie wird das Wetter am Nachmittag in Zürich?",
            a: "Die Sonne scheint.",
            b: "Es regnet ohne Pause.",
            c: "In der Stadt schneit es.",
            correct: "a",
            explanation: "Am Nachmittag scheint in Zürich die Sonne. Der Regen am Vormittag hat Pausen. Schnee fällt in den Bergen, nicht in der Stadt.",
          },
        },
        {
          situation: "Sie hören eine Nachricht auf Ihrer Mailbox.",
          scene: "phone",
          speaker: { id: "c", name: "Cem", gender: "m", role: "character" },
          lines: [
            "Hallo, hier ist Cem, ich spreche auf deine Mailbox.",
            "Meine Schwester ist krank und ich muss sie um achtzehn Uhr zum Arzt bringen.",
            "Deshalb kann ich heute Abend nicht selbst auf Mila aufpassen.",
            "Kannst du Mila bitte um halb fünf aus dem Kindergarten abholen?",
            "Im Kühlschrank steht schon eine Suppe.",
            "Du musst nichts für das Abendessen kochen, die Suppe nur warm machen.",
            "Ich bin gegen zwanzig Uhr zurück.",
            "Der Schlüssel liegt unter der Fußmatte.",
            "Mila darf noch eine Stunde fernsehen, danach Zähne putzen.",
            "Ihre Hausschuhe stehen im Flur, die Jacke hängt an der Garderobe.",
            "Danke dir, ich melde mich, wenn wir die Praxis verlassen.",
          ],
          rf: {
            prompt: "Cem kann heute Abend selbst auf das Kind aufpassen.",
            correct: "falsch",
            explanation: "Cem muss seine Schwester zum Arzt bringen und bittet deshalb um Hilfe beim Aufpassen.",
          },
          mc: {
            prompt: "Worum bittet Cem seine Freundin?",
            a: "die Schwester zum Arzt bringen",
            b: "eine Suppe für das Abendessen kochen",
            c: "Mila aus dem Kindergarten abholen",
            correct: "c",
            explanation: "Die Freundin soll Mila aus dem Kindergarten abholen. Zum Arzt fährt Cem selbst mit seiner Schwester. Die Suppe ist schon da und muss nicht gekocht werden.",
          },
        },
        {
          situation: "Sie hören eine Durchsage der Sicherheit am Flughafen.",
          scene: "station",
          speaker: { id: "d", name: "Herr Leitner", gender: "m", role: "announcer", accent: "at" },
          lines: [
            "Meine Damen und Herren, hier spricht die Sicherheit am Flughafen.",
            "Lassen Sie kein Gepäck am Sitz oder im Gang stehen, unbeaufsichtigte Taschen werden entfernt.",
            "Flüssigkeiten gehören in einen klaren Beutel.",
            "Eine große Flasche Wasser dürfen Sie nicht mit durch die Kontrolle nehmen, nur kleine Behälter sind erlaubt.",
            "Halten Sie den Pass und die Bordkarte bereit.",
            "Das Boarding beginnt in zwanzig Minuten an Gate zwölf.",
            "Familien mit Kindern gehen zuerst an Bord.",
            "Schalten Sie den Laptop getrennt in die Wanne.",
            "Jacken und Gürtel kommen ebenfalls auf das Band.",
            "Diese Durchsage betrifft die Kontrolle vor dem Abflug, nicht das Wetter am Zielort.",
            "Wir wünschen einen ruhigen Flug und einen pünktlichen Start.",
          ],
          rf: {
            prompt: "Der Text ist eine Wettervorhersage.",
            correct: "falsch",
            explanation: "Es spricht die Sicherheit am Flughafen über Gepäck, Flüssigkeiten und das Boarding. Eine Wettervorhersage ist das nicht.",
          },
          mc: {
            prompt: "Was sollen die Reisenden bereithalten?",
            a: "den Pass und die Bordkarte",
            b: "eine große Flasche Wasser",
            c: "das Gepäck am Sitz",
            correct: "a",
            explanation: "Pass und Bordkarte sollen bereitliegen. Eine große Flasche Wasser darf nicht mit durch die Kontrolle. Gepäck darf man nicht am Sitz stehen lassen.",
          },
        },
        {
          situation: "Sie hören eine Meldung in den Nachrichten.",
          scene: "radio",
          speaker: { id: "e", name: "Frau Aydin", gender: "f", role: "announcer" },
          lines: [
            "In den Nachrichten aus Linz gibt es einen ungewöhnlichen Rekord.",
            "Es geht nicht um einen Lauf über vierhundert Kilometer und nicht um eine Sammlung für ein Schwimmbad.",
            "Ein Jugendorchester spielte ein Konzert von sechsundzwanzig Stunden und übertraf den alten Rekord von achtzehn Stunden.",
            "Die Musikerinnen und Musiker machten nur kurze Pausen und spielten weiter.",
            "Viele Zuhörer blieben die ganze Nacht in der Halle.",
            "Das Geld aus den Spenden geht an eine kleine Musikschule auf dem Land.",
            "Der Bürgermeister gratulierte am Morgen und nannte den Einsatz bemerkenswert.",
            "Ein Schwimmwettbewerb fand in der Stadt an diesem Wochenende nicht statt.",
            "Die Gruppe plant im nächsten Jahr ein kürzeres Fest, weil einige Spieler völlig erschöpft waren.",
            "Wer die Schule unterstützen möchte, findet die Kontonummer auf der Seite der Stadt.",
          ],
          rf: {
            prompt: "Der Rekord wurde bei einem Schwimmwettbewerb aufgestellt.",
            correct: "falsch",
            explanation: "Der Rekord gehört zu einem sehr langen Konzert. Einen Schwimmwettbewerb gab es an dem Wochenende nicht.",
          },
          mc: {
            prompt: "Worum geht es in der Meldung?",
            a: "um einen Lauf über vierhundert Kilometer",
            b: "um ein Konzert von sechsundzwanzig Stunden",
            c: "um eine Sammlung für ein Schwimmbad",
            correct: "b",
            explanation: "Das Jugendorchester spielte sechsundzwanzig Stunden. Der Lauf und die Sammlung für ein Schwimmbad werden nur genannt, um zu sagen, dass es darum nicht geht.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie hören eine Stadtrundfahrt durch Dresden. Die Reiseleiterin erklärt die Strecke.",
      speaker: { id: "engel", name: "Frau Engel", gender: "f", role: "character" },
      lines: [
        "Guten Morgen, meine Damen und Herren, ich bin Frau Engel und begrüße Sie zur Stadtrundfahrt durch Dresden.",
        "Treffpunkt war eigentlich die Semperoper, doch der Platz dort ist heute wegen einer Probe gesperrt.",
        "Wir beginnen deshalb am Zwinger, direkt an der großen Treppe.",
        "Den Hauptbahnhof sehen Sie später nur aus dem Fenster, dort steigen wir nicht ein und nicht aus.",
        "Der Zwinger ist ein Festbau aus dem achtzehnten Jahrhundert.",
        "Wir gehen durch den Hof, schauen uns die Galerien an und bleiben zwanzig Minuten.",
        "Fotos sind erlaubt, bitte ohne Blitz in den Innenräumen.",
        "Wer den Brunnen sucht, findet ihn in der Mitte des Hofes.",
        "Bitte bleiben Sie bei der Gruppe, die Wege sind heute voll mit anderen Gästen.",
        "Danach fahren wir zur Frauenkirche.",
        "Die Kirche wurde nach dem Krieg neu aufgebaut, die helle Kuppel sehen Sie schon von weitem.",
        "Wir steigen nicht auf die Kuppel, weil die Treppe eng ist und uns die Zeit fehlt.",
        "Wir hören auch kein Konzert im Inneren, die Orgelprobe ist geschlossen.",
        "Wir betrachten die Kirche vom Platz aus und hören dort eine kurze Geschichte der hellen und dunklen Steine.",
        "Der Platz heißt Neumarkt, viele Cafés stehen ringsum, wir setzen uns aber nicht.",
        "Gegen halb eins ist Pause.",
        "Das Mittagessen ist nicht im Preis enthalten, Sie bezahlen selbst.",
        "Es gibt eine Reservierung im Kellerrestaurant Goldene Gabel, dort sind Tische für uns frei.",
        "Es gibt Gerichte mit Fleisch, aber auch Suppe, Käse und Salat ohne Fleisch.",
        "Wer lieber allein essen möchte, kann den Imbiss am Platz nutzen, dann verpassen Sie jedoch den gemeinsamen Aufbruch um Viertel nach eins.",
        "Am Nachmittag gehen wir in das Schloss.",
        "Das Grüne Gewölbe ist heute ausverkauft, dort kommen wir nicht hinein.",
        "Das Albertinum am Fluss hat geschlossen, weil die Säle neu gestrichen werden.",
        "Im Schloss sehen wir den großen Saal und den Turm von innen, ohne lange Schlange.",
        "Bitte lassen Sie Rucksäcke im Bus, in den Prunkräumen sind große Taschen verboten.",
        "Fotografieren ohne Blitz ist dort erlaubt, Stative bitte nicht mitnehmen.",
        "Die Rundfahrt endet um sechzehn Uhr.",
        "Ein Schiff auf der Elbe fährt um halb fünf, das ist freiwillig und kostet extra, es gehört nicht zur Tour.",
        "Wer mit zurück zum Hotel möchte, nimmt den Bus ab dem Theater.",
        "Der Bus steht hinter dem Theaterplatz und fährt um sechzehn Uhr zwanzig.",
        "Zu Fuß durch die Altstadt wären es vierzig Minuten, das empfehle ich nur Leuten ohne Gepäck.",
        "Ich sammle die Fahrscheine erst im Schloss wieder ein, bitte verlieren Sie den Zettel nicht.",
        "Bei Regen bleiben wir unter den Arkaden, die Route ändern wir deshalb nicht.",
        "Fragen zu Toiletten beantworte ich gleich an der Treppe.",
        "Ich wünsche Ihnen einen schönen Tag in Dresden und bleibe bis zum Schloss bei Ihnen, danach übernimmt mein Kollege den Bus.",
      ],
      items: [
        {
          prompt: "Wo beginnt die Rundfahrt heute?",
          a: "am Zwinger",
          b: "an der Semperoper",
          c: "am Hauptbahnhof",
          correct: "a",
          explanation: "Wegen einer Sperrung an der Semperoper beginnt die Fahrt am Zwinger. Der Hauptbahnhof ist nur aus dem Fenster zu sehen.",
        },
        {
          prompt: "Was macht die Gruppe an der Frauenkirche?",
          a: "auf die Kuppel steigen",
          b: "ein Konzert im Inneren hören",
          c: "die Kirche vom Platz betrachten",
          correct: "c",
          explanation: "Die Gruppe steigt nicht auf die Kuppel und hört kein Konzert im Inneren. Sie betrachtet die Kirche vom Platz.",
        },
        {
          prompt: "Was stimmt zum Mittagessen?",
          a: "Essen im Preis enthalten",
          b: "Reservierung im Kellerrestaurant",
          c: "nur Gerichte mit Fleisch",
          correct: "b",
          explanation: "Es gibt eine Reservierung im Kellerrestaurant. Das Essen ist nicht im Preis enthalten, und es gibt auch Gerichte ohne Fleisch.",
        },
        {
          prompt: "Wohin geht es am Nachmittag?",
          a: "in das Schloss",
          b: "in das Grüne Gewölbe",
          c: "in das Albertinum",
          correct: "a",
          explanation: "Am Nachmittag ist das Schloss geplant. Das Grüne Gewölbe ist ausverkauft, das Albertinum hat geschlossen.",
        },
        {
          prompt: "Wie kommt die Gruppe zum Hotel zurück?",
          a: "mit dem Schiff auf der Elbe",
          b: "mit dem Bus ab dem Theater",
          c: "zu Fuß durch die Altstadt",
          correct: "b",
          explanation: "Der Bus ab dem Theater bringt die Gruppe zum Hotel. Das Schiff kostet extra, der Fußweg durch die Altstadt wird nicht empfohlen.",
        },
      ],
    },
    t3: {
      situation: "In der Straßenbahn unterhalten sich zwei Jugendliche über Konzertkarten.",
      speakers: [
        { id: "jule", name: "Jule", gender: "f", role: "character" },
        { id: "tim", name: "Tim", gender: "m", role: "character" },
      ],
      lines: [
        { speaker: "jule", text: "Die Bahn ist voll, aber wir schaffen es noch zur Kasse, bevor die günstigen Plätze weg sind." },
        { speaker: "tim", text: "Ich hoffe es. Das Konzert ist am Samstag, nicht am Freitag. Ich hatte den Tag auf dem Plakat erst falsch gelesen." },
        { speaker: "jule", text: "Ja, Samstag um acht in der alten Halle. Online sind die Karten schon ausverkauft, deshalb fahren wir zur Abendkasse." },
        { speaker: "tim", text: "Steht das auf der Seite? Ich habe nur gesehen, dass man im Internet nichts mehr buchen kann, nicht einmal die teure Reihe." },
        { speaker: "jule", text: "Genau, online ist Schluss. An der Kasse gibt es noch Plätze in der günstigen Kategorie. Ich bezahle beide Karten, du gibst mir dein Geld später zurück." },
        { speaker: "tim", text: "Das ist lieb von dir. Ich habe mein Portemonnaie zu Hause auf dem Schreibtisch vergessen. In der Jacke ist nur der Schülerausweis." },
        { speaker: "jule", text: "Dann ist es gut, dass ich genug Scheine dabei habe. Zwei günstige Karten schaffe ich, die teure Tribüne wäre zu viel für mein Taschengeld." },
        { speaker: "tim", text: "Danke, wirklich. Wo müssen wir aussteigen, an der Haltestelle Park oder schon früher?" },
        { speaker: "jule", text: "Wir steigen an der Haltestelle Markt aus. Der Park ist eine Station zu weit, von dort müssten wir noch zehn Minuten laufen." },
        { speaker: "tim", text: "Alles klar, Markt also. Und wann lässt man die Leute hinein? Ich will nicht als Letzter an der Tür stehen." },
        { speaker: "jule", text: "Der Einlass beginnt um neunzehn Uhr. Das Konzert selbst fängt erst um zwanzig Uhr an. Um acht ist also die Musik dran, nicht die Tür." },
        { speaker: "tim", text: "Kommt Mira noch mit? Sie hat mir geschrieben, dass sie die Band auch hören will." },
        { speaker: "jule", text: "Sie kommt, aber später mit dem Regionalzug. Sie wartet nicht am Eingang, weil ihr Zug erst kurz nach sieben ankommt." },
        { speaker: "tim", text: "Dann treffen wir sie drinnen bei der Garderobe und nicht draußen in der Kälte am Tor." },
        { speaker: "jule", text: "Ja. Nimm einen leichten Schal mit, in der Halle zieht es, das stand bei den Hinweisen der Band." },
        { speaker: "tim", text: "Den habe ich schon um den Hals. Meine Mutter wollte zuerst nicht, dass ich abends fahre. Jetzt ist es in Ordnung, wenn ich um elf zu Hause bin." },
        { speaker: "jule", text: "Mein Vater holt uns ab. Er wartet um Viertel nach zehn am Markt, wir müssen die letzte Bahn also nicht erwischen." },
        { speaker: "tim", text: "Perfekt. Welche Lieder willst du unbedingt hören, wenn wir vorn stehen?" },
        { speaker: "jule", text: "Das neue Lied über die Stadt und den alten Song aus dem ersten Album. Den Rest kenne ich nur halb." },
        { speaker: "tim", text: "Ich kenne fast die ganze Liste. Wenn die Kasse nur bar nimmt und keine Karte, ist dein Geld dann passend?" },
        { speaker: "jule", text: "Ich habe Scheine dabei, passend genug. Eine Cola kaufen wir danach, nicht vorher, sonst stehen wir zu lange am Tresen." },
        { speaker: "tim", text: "Einverstanden. Die nächste Station ist schon der Markt. Wir gehen direkt zum Schalter links neben dem großen Plakat." },
      ],
      items: [
        {
          prompt: "Das Konzert findet am Freitag statt.",
          correct: "falsch",
          explanation: "Tim korrigiert sich: Das Konzert ist am Samstag, nicht am Freitag.",
        },
        {
          prompt: "Die Karten sind online noch erhältlich.",
          correct: "falsch",
          explanation: "Online sind die Karten ausverkauft. Deshalb fahren die beiden zur Abendkasse.",
        },
        {
          prompt: "Jule bezahlt an der Kasse beide Karten.",
          correct: "richtig",
          explanation: "Jule sagt, dass sie beide Karten bezahlt und Tim ihr das Geld später zurückgibt.",
        },
        {
          prompt: "Tim hat sein Portemonnaie vergessen.",
          correct: "richtig",
          explanation: "Tim hat das Portemonnaie zu Hause liegen lassen und nur den Schülerausweis dabei.",
        },
        {
          prompt: "Die beiden steigen an der Haltestelle Markt aus.",
          correct: "richtig",
          explanation: "Jule sagt klar, dass sie an der Haltestelle Markt aussteigen und nicht erst am Park.",
        },
        {
          prompt: "Der Einlass beginnt um zwanzig Uhr.",
          correct: "falsch",
          explanation: "Der Einlass beginnt um neunzehn Uhr. Um zwanzig Uhr fängt das Konzert an.",
        },
        {
          prompt: "Mira wartet schon am Eingang.",
          correct: "falsch",
          explanation: "Mira kommt später mit dem Zug und wartet nicht am Eingang.",
        },
      ],
    },
    t4: {
      situation: "Sie hören eine Diskussion in der Radiosendung Treffpunkt Schule. Es geht darum, ob der Musikunterricht kürzer werden soll.",
      speakers: [
        { id: "mod", name: "Herr Kranz", gender: "m", role: "moderator" },
        { id: "lina", name: "Lina", gender: "f", role: "guest" },
        { id: "abel", name: "Herr Abel", gender: "m", role: "guest" },
        { id: "holm", name: "Frau Holm", gender: "f", role: "guest" },
      ],
      options: [
        { id: "a", label: "Lina" },
        { id: "b", label: "Herr Abel" },
        { id: "c", label: "Frau Holm" },
      ],
      example: {
        prompt: "Ich spiele Geige im Schulorchester.",
        correct: "a",
        explanation: "Lina stellt sich so vor: Sie spielt Geige im Schulorchester.",
      },
      lines: [
        { speaker: "mod", text: "Guten Abend, hier ist Treffpunkt Schule mit mir, Herr Kranz. Heute fragen wir, ob der Musikunterricht an unserer Schule kürzer werden soll. Am Tisch sitzen Lina aus der neunten Klasse, der Musiklehrer Herr Abel und die Schulleiterin Frau Holm. Herzlich willkommen." },
        { speaker: "lina", text: "Danke für die Einladung. Ich heiße Lina und gehe in die neunte Klasse. Ich spiele Geige im Schulorchester, und diese Stunde ist für mich der beste Teil der ganzen Woche." },
        { speaker: "mod", text: "Lina, wie oft kommst du zum Üben ins Schulhaus, wenn der normale Tag schon vorbei ist?" },
        { speaker: "lina", text: "Ich übe dreimal in der Woche nach dem Unterricht, montags, mittwochs und freitags. Zu Hause haben wir kein ruhiges Zimmer, deshalb bleibt der Musikraum mein Platz." },
        { speaker: "abel", text: "Ich bin Herr Abel und unterrichte seit fünfzehn Jahren an dieser Schule. Was Lina beschreibt, sehe ich oft. Musikstunden helfen den Schülerinnen und Schülern, sich in Mathematik besser zu konzentrieren. Sie hören länger zu und machen weniger Flüchtigkeitsfehler in der nächsten Stunde." },
        { speaker: "holm", text: "Ich bin Frau Holm, die Schulleiterin. Ich will den Musikunterricht nicht abschaffen. Ich will ihn kürzen, weil am Mittwochnachmittag im Stundenplan kein Platz mehr ist. Die Räume sind dann schon für den Deutschförderkurs belegt." },
        { speaker: "mod", text: "Lina, was würden deine Mitschülerinnen und Mitschüler tun, wenn diese Stunde kleiner wird?" },
        { speaker: "lina", text: "Meine Freunde würden den Chor verlassen, wenn die Stunden kürzer werden. Sie sagen schon jetzt, dass sie nicht noch einen extra Nachmittag bleiben, wenn die Schule der Musik selbst weniger Zeit gibt." },
        { speaker: "abel", text: "Chor und Orchester bereiten jedes Jahr das Weihnachtskonzert vor. Das Weihnachtskonzert braucht jede Woche mindestens zwei Stunden Probe. Mit einer ganz kurzen Lektion können wir die Stücke nicht fertig halten." },
        { speaker: "holm", text: "Das Fest verstehe ich gut. Trotzdem hat eine Umfrage im Januar gezeigt, dass ein Drittel der Schülerinnen und Schüler weniger Musik möchte. Sie bitten um mehr Zeit für Mathe und Deutsch. Diese Stimmen darf ich nicht ignorieren." },
        { speaker: "mod", text: "Wenn die Schule die Stunde kürzt, bleiben dann noch private Möglichkeiten?" },
        { speaker: "lina", text: "Private Stunden kann ich mir nicht leisten. Meine Mutter arbeitet Frühschichten, mein Vater fährt Bus, für eine Geigenlehrerin in der Stadt ist kein Geld übrig." },
        { speaker: "abel", text: "Genau deshalb ist die Schulstunde so wichtig. Das Orchester hat im letzten Jahr bei einem regionalen Fest einen Preis gewonnen. Auf der Bühne standen auch Kinder, deren Familien keine privaten Stunden bezahlen können. Diese Tür würde zufallen." },
        { speaker: "mod", text: "Frau Holm, Sie waren an dem Abend in der Halle. Was ist Ihnen davon geblieben?" },
        { speaker: "holm", text: "Ich habe lange geklatscht und war stolz auf die Schule. Applaus ändert aber nicht, dass das Ministerium unsere Matheergebnisse prüft. Ich brauche einen Stundenplan, der am Ende der Woche noch trägt." },
        { speaker: "lina", text: "Im letzten Monat haben wir im Altenheim am Fluss gespielt. Die Leute haben mitgesungen. Davon lerne ich mehr als von einem zusätzlichen Arbeitsblatt am Mittwoch." },
        { speaker: "abel", text: "Solche Besuche wachsen aus der festen Wochenstunde. In Klassen mit regelmäßigem Musikunterricht sehe ich außerdem weniger Streit in der sechsten Stunde, weil die Schülerinnen und Schüler schon gemeinsam zugehört haben." },
        { speaker: "holm", text: "Weniger Streit ist viel wert. Trotzdem wartet der neue Computerkurs. Eltern haben mir etwa dreißig Mails geschrieben und Programmieren verlangt. Wenn Musik alle bisherigen Stunden behält, startet dieser Kurs erst im nächsten Schuljahr." },
        { speaker: "abel", text: "Der Computerraum ist freitags am Vormittag frei. Ich habe in den Raumplan geschaut. Die Musik muss den Mittwoch dafür nicht hergeben." },
        { speaker: "lina", text: "Einen Computer habe ich zu Hause für die Hausaufgaben. Eine Geige habe ich nicht. Die Schulvioline ist das einzige Instrument, das ich spielen darf, und ich bekomme sie nur an Unterrichtstagen." },
        { speaker: "holm", text: "Die Schule besitzt zwölf Instrumente. Der Haushalt für dieses Jahr ist geschlossen, neue Geigen können wir erst im Sommer beantragen." },
        { speaker: "abel", text: "Zwölf Instrumente reichen, wenn wir sie in der Stunde teilen. Nicht jedes Kind braucht zu Hause ein eigenes Gerät." },
        { speaker: "mod", text: "Was sagen Sie den Jugendlichen, die ungern singen und lieber etwas anderes lernen würden?" },
        { speaker: "holm", text: "Diese Schülerinnen und Schüler sitzen in einem Fach, das sie nicht gewählt haben. Eine kürzere Stunde wäre ihnen gegenüber fairer, und die Deutschlehrer könnten die freien Minuten gut brauchen." },
        { speaker: "lina", text: "Sport habe ich zwei Jahre lang nicht gemocht, trotzdem hat niemand den Sport gekürzt. Musik wird behandelt, als wäre sie nur ein Extra, und das tut weh." },
        { speaker: "abel", text: "Sport bleibt, weil der Lehrplan eine feste Stundenzahl vorsieht. Für Musik steht dort ebenfalls eine Zahl. Darunter sollten wir nicht rutschen." },
        { speaker: "mod", text: "Gibt es einen Kompromiss, mit dem alle drei leben könnten?" },
        { speaker: "holm", text: "Ein Kompromiss wäre eine volle Stunde plus eine freiwillige AG in der Mittagspause. Die AG wäre für das Orchester offen, und der Plan hätte wieder Luft." },
        { speaker: "lina", text: "Eine Mittags-AG klappt bei mir nicht. Ich esse in der Mensa und hole danach meinen kleinen Bruder an der Bushaltestelle ab. Nur die Nachmittagsstunde kann ich sicher bleiben." },
        { speaker: "abel", text: "Dann ersetzt die freiwillige Gruppe nichts. Sie erreicht die Kinder, die schon Zeit haben, und nicht die, die auf die feste Stunde angewiesen sind." },
        { speaker: "lina", text: "Bitte kommen Sie im Juni zum Sommerkonzert, bevor Sie abstimmen. Die Karten für Familien kosten nichts, der Saal ist die Turnhalle." },
        { speaker: "abel", text: "Die Termine stelle ich morgen früh auf die Schulwebsite, zusammen mit einer kurzen Beschreibung der Stücke." },
        { speaker: "holm", text: "Und ich bringe die Zahlen vom Elternabend mit, damit alle das ganze Bild sehen und nicht nur die Bühne." },
        { speaker: "mod", text: "Damit endet Treffpunkt Schule. Hörerinnen und Hörer können der Schule bis Freitag Mittag schreiben. Am nächsten Donnerstag geht es um Pausen auf dem Schulhof. Danke, Lina, danke, Herr Abel, danke, Frau Holm." },
      ],
      items: [
        {
          prompt: "Ich übe dreimal in der Woche nach dem Unterricht.",
          correct: "a",
          explanation: "Lina sagt, dass sie montags, mittwochs und freitags nach dem Unterricht übt.",
        },
        {
          prompt: "Musikstunden helfen dabei, sich in Mathematik besser zu konzentrieren.",
          correct: "b",
          explanation: "Herr Abel berichtet, dass die Schülerinnen und Schüler sich nach dem Musikunterricht in Mathematik besser konzentrieren.",
        },
        {
          prompt: "Am Mittwochnachmittag ist im Stundenplan kein Platz.",
          correct: "c",
          explanation: "Frau Holm begründet den Kürzungswunsch damit, dass am Mittwochnachmittag kein Platz mehr im Stundenplan ist.",
        },
        {
          prompt: "Meine Freunde würden den Chor verlassen, wenn die Stunden kürzer werden.",
          correct: "a",
          explanation: "Das sagt Lina über ihre Freunde im Chor.",
        },
        {
          prompt: "Das Weihnachtskonzert braucht jede Woche mindestens zwei Stunden Probe.",
          correct: "b",
          explanation: "Herr Abel erklärt, wie viel Probe das Weihnachtskonzert jede Woche braucht.",
        },
        {
          prompt: "Eine Umfrage hat gezeigt, dass ein Drittel weniger Musik möchte.",
          correct: "c",
          explanation: "Frau Holm zitiert die Umfrage vom Januar: Ein Drittel möchte weniger Musik.",
        },
        {
          prompt: "Private Stunden kann ich mir nicht leisten.",
          correct: "a",
          explanation: "Lina sagt, dass ihre Familie private Geigenstunden nicht bezahlen kann.",
        },
        {
          prompt: "Das Orchester hat im letzten Jahr bei einem regionalen Fest einen Preis gewonnen.",
          correct: "b",
          explanation: "Herr Abel erzählt von dem Preis beim regionalen Fest im letzten Jahr.",
        },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Wieder in der Stadt, aus der ich komme",
      body: `Im März bin ich nach Neustadt zurückgezogen, in die Stadt, in der ich aufgewachsen bin. Mit neunzehn war ich nach Hamburg gegangen, weil ich ein großes Büro sehen wollte und das Gefühl hatte, zu Hause passiere zu wenig. Sieben Jahre lang habe ich dort Rechnungen geprüft, in einer WG an der Elbe gewohnt und die freien Wochenenden oft im Zug verbracht, wenn ich meine Eltern besuchen fuhr.

Im letzten Winter wurde die Stelle gestrichen. Ich hätte in Hamburg etwas Neues suchen können, doch ich vermisste den Fluss hinter dem Elternhaus, den Markt am Samstag und Menschen, die meinen Spitznamen noch kennen. Also habe ich die Kisten gepackt. Jetzt wohne ich wieder im alten Kinderzimmer. Eine eigene Wohnung habe ich noch nicht. Ich schaue mir kleine Wohnungen in der Nordstadt an, bisher war alles entweder zu teuer oder zu dunkel.

Meine neue Arbeit ist in der Stadtbibliothek, nicht in der Fabrik, in der mein Onkel früher Schichten ging. Ich sortiere Medien, helfe am Tresen und leite donnerstags eine Lesegruppe für Erwachsene. Die Bezahlung ist kleiner als in Hamburg, der Weg zur Arbeit dauert aber nur zwölf Minuten zu Fuß.

Von meinen alten Freunden sind viele geblieben. Sie haben Kinder, treffen sich früh und fragen mich, ob ich schon wieder wegwill. Die Bäckerei an der Ecke, in der wir früher Brötchen geholt haben, gibt es nicht mehr. Dort steht ein Café mit großen Fenstern, das bis zwanzig Uhr geöffnet hat. Am Anfang habe ich mich darüber geärgert. Inzwischen sitze ich dort und korrigiere Listen für die Bibliothek.

Manchmal fühle ich mich fremd in Straßen, die ich im Schlaf zeichnen könnte. Dann wieder reicht der Geruch von Regen auf dem Kopfstein, und ich weiß, warum ich hier bin. Die Jahre in Hamburg bereue ich nicht. Ich habe dort viel gelernt, und ich fahre die früheren Kollegen noch besuchen. Bleiben möchte ich trotzdem, mindestens zwei Jahre, vielleicht länger, wenn ich eine Wohnung finde, in der ein Schreibtisch ans Fenster passt.`,
      example: {
        prompt: "Die Autorin ist in Hamburg geboren.",
        correct: "falsch",
        explanation: "Sie ist in Neustadt aufgewachsen und erst mit neunzehn nach Hamburg gegangen.",
      },
      items: [
        {
          prompt: "Sie hat ihre Heimatstadt mit neunzehn Jahren verlassen.",
          correct: "richtig",
          explanation: "Im Text steht, dass sie mit neunzehn nach Hamburg gegangen ist.",
        },
        {
          prompt: "Sie wohnt jetzt in einer eigenen Wohnung.",
          correct: "falsch",
          explanation: "Sie wohnt wieder im alten Kinderzimmer und sucht noch eine eigene Wohnung.",
        },
        {
          prompt: "Ihre neue Arbeit ist in der Bibliothek.",
          correct: "richtig",
          explanation: "Sie arbeitet in der Stadtbibliothek, nicht in der Fabrik ihres Onkels.",
        },
        {
          prompt: "Die alte Bäckerei an der Ecke gibt es noch.",
          correct: "falsch",
          explanation: "Die Bäckerei gibt es nicht mehr. An ihrer Stelle steht ein Café.",
        },
        {
          prompt: "Sie möchte mindestens zwei Jahre in Neustadt bleiben.",
          correct: "richtig",
          explanation: "Sie schreibt, dass sie mindestens zwei Jahre bleiben möchte.",
        },
        {
          prompt: "Sie bereut die Jahre in Hamburg.",
          correct: "falsch",
          explanation: "Sie schreibt ausdrücklich, dass sie die Jahre in Hamburg nicht bereut.",
        },
      ],
    },
    t2: {
      a: {
        title: "Werkzeug für eine Weile, nicht für immer",
        body: `An der Hafenstraße hat im Frühjahr ein Leihladen eröffnet. Wer Mitglied ist, kann Werkzeug und Geschirr ausleihen, dazu Zelte und Wanderschuhe für ein Wochenende. Kleidung für den Winter liegt nicht im Regal, und Bücher für die Schule verleiht der Laden ebenfalls nicht. Dafür gibt es Bohrmaschinen, Waffeleisen, eine Nähmaschine und Geschirr für vierzig Gäste.

Die Mitgliedschaft kostet zwanzig Euro im Jahr. Fünf Euro pro Besuch verlangt niemand, und kostenlos ist der Laden auch nicht, weil Miete und Versicherung bezahlt werden müssen. Gegründet hat ihn eine Lehrerin im Ruhestand. Inzwischen zählt der Verein vierhundert Mitglieder, von zu wenigen Mitgliedern kann also keine Rede sein.

Geöffnet ist donnerstags und samstags, donnerstags von fünfzehn bis neunzehn Uhr. Der Satz, der Laden sei donnerstags geschlossen, stimmt deshalb nicht. Ein reales Problem gibt es trotzdem: die kaputte Rückgabe. Manche Leute bringen Sägen stumpf zurück oder Teller mit einem Sprung. Dafür gibt es eine kleine Reparaturkasse, gespeist aus den Jahresbeiträgen. Wer etwas stark beschädigt, zahlt einen Anteil, bevor er wieder ausleihen darf.

Der Laden will kein zweites Kaufhaus sein. Auf einem Schild an der Tür steht, dass man Dinge teilt, die man selten braucht. Viele Mitglieder kommen zum ersten Mal mit einer Einkaufsliste und gehen mit dem Gefühl, ein Regal zu Hause wieder frei zu haben. Wer unsicher ist, bekommt an der Theke eine kurze Einführung und eine Liste der freien Geräte. Schwere Maschinen holt man am besten zu zweit, einen Lieferdienst gibt es nicht.`,
        items: [
          {
            prompt: "Was kann man im Leihladen ausleihen?",
            a: "Werkzeug und Geschirr",
            b: "Kleidung für den Winter",
            c: "Bücher für die Schule",
            correct: "a",
            explanation: "Verliehen werden Werkzeug und Geschirr. Kleidung für den Winter und Bücher für die Schule gibt es dort nicht.",
          },
          {
            prompt: "Was kostet die Mitgliedschaft?",
            a: "zwanzig Euro im Jahr",
            b: "fünf Euro pro Besuch",
            c: "der Laden ist kostenlos",
            correct: "a",
            explanation: "Die Mitgliedschaft kostet zwanzig Euro im Jahr. Fünf Euro pro Besuch werden nicht verlangt, und kostenlos ist der Laden nicht.",
          },
          {
            prompt: "Welches Problem nennt der Text?",
            a: "zu wenige Mitglieder",
            b: "die kaputte Rückgabe",
            c: "donnerstags geschlossen",
            correct: "b",
            explanation: "Probleme macht die kaputte Rückgabe. Mitglieder gibt es genug, und donnerstags ist geöffnet.",
            glossary: [{ term: "Rückgabe", note: "Das Zurückbringen einer ausgeliehenen Sache." }],
          },
        ],
      },
      b: {
        title: "Durch die Stadt mit Menschen, die draußen geschlafen haben",
        body: `Freitagabend und Sonntagmorgen startet in Köln eine Stadtführung der besonderen Art. Reiseleiter aus dem Museum stehen dabei nicht vorn. Die Tour leiten Menschen, die früher ohne Wohnung waren. Studierende der Universität helfen nur im Büro bei den Anmeldungen, sie führen nicht durch die Straßen.

Der Weg dauert zwei Stunden. Die Gruppe sieht einen Durchgang am Bahnhof, eine Suppenküche und eine Brücke, unter der jemand einen Winter verbracht hat. Ein Museum steht nicht auf der Route. Die Teilnehmenden zahlen zwölf Euro. Die Hälfte bekommen die Führenden direkt nach dem Rundgang, der Rest bezahlt Fahrscheine und ein einfaches Abendbrot. Der Satz, alles gehe an das Museum, ist falsch, und die Teilnehmenden zahlen keineswegs nichts.

Erwachsene sind willkommen. Angemeldete Gäste haben einen festen Platz, wer ohne Anmeldung kommt, wartet nur, falls jemand fehlt. Für kleine Kinder ist die Tour nicht geeignet, weil einige Stationen ernst und laut sind. Eine Anmeldung ist nötig, spontanes Dazukommen geht nur bei freiem Platz. Die Führenden können eine Station auslassen, wenn sie an dem Tag nicht darüber sprechen möchten. Bitte kommen Sie pünktlich zum verabredeten Treffpunkt am Brunnen vor dem Bahnhof.

Viele Führende haben heute ein Zimmer oder eine kleine Wohnung. Sie sagen, die Tour sei keine Armutsbesichtigung, sondern ein Gespräch auf Augenhöhe. Wer Fragen stellt, bekommt ehrliche Antworten, auch wenn sie unbequem sind. Nach der letzten Station gibt es Tee, und niemand muss erzählen, was ihn selbst berührt hat.`,
        items: [
          {
            prompt: "Wer führt die Tour?",
            a: "Reiseleiter aus dem Museum",
            b: "Menschen, die früher ohne Wohnung waren",
            c: "Studierende der Universität",
            correct: "b",
            explanation: "Geführt wird von Menschen, die früher ohne Wohnung gelebt haben. Museumspersonal und Studierende führen nicht.",
          },
          {
            prompt: "Was passiert mit dem Geld der Tour?",
            a: "Die Hälfte bekommen die Führenden.",
            b: "Alles geht an das Museum.",
            c: "Die Teilnehmenden zahlen nichts.",
            correct: "a",
            explanation: "Die Hälfte der zwölf Euro geht an die Führenden. Das Museum bekommt das Geld nicht, und die Teilnahme ist nicht umsonst.",
          },
          {
            prompt: "Für wen ist die Tour nicht geeignet?",
            a: "für Erwachsene",
            b: "für kleine Kinder",
            c: "für angemeldete Gäste",
            correct: "b",
            explanation: "Für kleine Kinder ist die Tour nicht geeignet. Erwachsene und angemeldete Gäste sind willkommen.",
          },
        ],
      },
    },
    t3: {
      ads: [
        {
          id: "a",
          title: "Radgut Fahrradwerkstatt",
          body: "Die Werkstatt Radgut in der Mühlenstraße 4 repariert Reifen, Bremsen, Schaltung und Licht an Fahrrädern. Wir tauschen Ketten und ziehen Gepäckträger fest. E-Bikes nehmen wir nur nach Absprache an, Rennräder reparieren wir nicht. Geöffnet ist dienstags bis freitags von zehn bis achtzehn Uhr, montags bleibt die Halle zu. Eine kleine Reparatur kostet ab fünfzehn Euro. Einen Leihwagen haben wir nicht, bitte bringen Sie das Rad selbst vorbei.",
        },
        {
          id: "b",
          title: "Displaydoktor",
          body: "Springt das Glas Ihres Smartphones, hilft der Displaydoktor in der Marktpassage. Wir tauschen Scheiben bei den gängigen Modellen oft noch am selben Tag. Akkus und Ladebuchsen ersetzen wir ebenfalls. Tablets schauen wir uns an, Laptops und Fernseher nicht. Die Annahme ist montags bis freitags von neun bis siebzehn Uhr. Eine Diagnose kostet nichts, wenn Sie den Tausch bei uns machen lassen. Daten sichern Sie bitte vorher selbst.",
        },
        {
          id: "c",
          title: "Schneiderei Knopf und Faden",
          body: "Die Schneiderei Knopf und Faden näht Reißverschlüsse an Jacken, setzt Futter und kürzt Hosen. Kleine Änderungen sind oft innerhalb von drei Tagen fertig. Hochzeitskleider nehmen wir nur mit Termin, Lederjacken schicken wir an einen Partnerbetrieb. Schuhe und Taschen reparieren wir nicht. Der Laden in der Berggasse ist mittwochs bis samstags von zehn bis sechzehn Uhr offen. Bringen Sie das Kleidungsstück bitte gewaschen.",
        },
        {
          id: "d",
          title: "Uhrmacher Holm",
          body: "Uhrmacher Holm wechselt Batterien, ersetzt Gläser und richtet mechanische Uhren. Armbanduhren und Wecker sind willkommen, Smartwatches lehnen wir ab. Eine Batterie kostet ab zwölf Euro inklusive Einsetzen und kurzer Dichtprobe. Montags und donnerstags arbeiten wir von neun bis dreizehn und von vierzehn bis achtzehn Uhr. Express am selben Nachmittag ist möglich, wenn das Ersatzteil im Haus liegt. Schmuck verkaufen wir nicht.",
        },
        {
          id: "e",
          title: "Laptoprettung Nord",
          body: "Laptoprettung Nord startet Geräte, die schwarz bleiben, rettet Dateien und tauscht langsame Festplatten gegen schnelle Speicher. Wir entfernen Schadsoftware und richten das System neu ein. Handys und Spielkonsolen nehmen wir nicht an. Die Werkstatt in der Bahnhofstraße ist dienstags bis freitags von elf bis neunzehn Uhr geöffnet. Eine Erstdiagnose kostet neunzehn Euro und wird beim Auftrag verrechnet. Bitte nennen Sie uns das Passwort, wenn Sie eines gesetzt haben.",
        },
        {
          id: "f",
          title: "Schusterlei Sohle",
          body: "In der Schusterlei Sohle bekommen Schuhe neue Absätze, geflickte Sohlen und frische Nähte. Wir kleben auch Stiefel, deren Naht am Schaft aufgegangen ist. Sneaker mit weicher Sohle schaffen wir oft in zwei Tagen. Taschen und Gürtel nur, wenn sie aus Leder sind und keine Elektronik enthalten. Geöffnet ist montags bis freitags von acht bis dreizehn Uhr. Ein Paar Absatzgummis kostet wenig, Ledersohlen mehr. Bitte bringen Sie beide Schuhe mit, auch wenn nur einer ein Loch hat.",
        },
        {
          id: "g",
          title: "Klavierklang Faber",
          body: "Klavierklang Faber stimmt Klaviere und Flügel in Wohnungen, Schulen und kleinen Sälen. Ein normaler Stimmeinsatz dauert etwa neunzig Minuten und kostet ab neunzig Euro plus Anfahrt. Wir reparieren auch klemmende Tasten und lockere Pedale. Gitarren, Geigen und Schlagzeug gehören nicht zu unserem Angebot. Termine vergeben wir telefonisch, meist innerhalb von zwei Wochen. Bitte heizen Sie den Raum am Vortag normal, extreme Kälte verstimmt die Saiten sofort wieder.",
        },
        {
          id: "h",
          title: "Holz und Leim",
          body: "Die Werkstatt Holz und Leim leimt Stuhlbeine, festigt wacklige Tische und ersetzt abgebrochene Leisten an Schränken. Wir arbeiten mit Massivholz, nicht mit reiner Glasplatte. Polstern übernehmen wir nicht, das macht ein Partner in der Nebenstraße. Kleine Aufträge sind oft in einer Woche fertig. Die Annahme ist donnerstags und freitags von vierzehn bis achtzehn Uhr in der Werkstatt am Kanal. Bringen Sie lose Schrauben in einer Tüte mit, dann finden wir das passende Maß schneller.",
        },
        {
          id: "i",
          title: "Saugfix Hausgeräte",
          body: "Saugfix repariert Staubsauger, Wasserkocher und Bügeleisen. Wir bestellen Ersatzschläuche und Schalter und prüfen, ob sich eine Reparatur noch lohnt. Waschmaschinen und Geschirrspüler sind zu schwer für unseren Transporter, die nehmen wir nicht mit. Der Tresen im Hof der alten Post ist dienstags und freitags von zehn bis sechzehn Uhr besetzt. Ein Kostenvoranschlag ist bei Aufträgen unter achtzig Euro gratis. Bitte leeren Sie den Staubbehälter, bevor Sie das Gerät bringen.",
        },
        {
          id: "j",
          title: "Brillenwerk Klarblick",
          body: "Brillenwerk Klarblick richtet verbogene Fassungen, ersetzt lose Schrauben und setzt neue Gläser in die alte Brille. Sonnenbrillen ohne Stärke justieren wir ebenfalls. Kontaktlinsen verkaufen wir nicht, und Augen untersuchen wir auch nicht, dafür brauchen Sie eine Praxis. Der Laden an der Promenade ist montags bis freitags von neun bis achtzehn Uhr geöffnet, samstags bis dreizehn Uhr. Eine kleine Justierung an der Theke kostet oft nichts. Bitte bringen Sie das Etui mit, falls ein Scharnier fehlt.",
        },
      ],
      example: {
        prompt: "Ihr Fahrrad hat einen Platten, und die Bremse quietscht.",
        correct: "a",
        explanation: "Reifen und Bremsen repariert die Fahrradwerkstatt Radgut.",
      },
      items: [
        {
          prompt: "Das Glas Ihres Smartphones ist gesprungen.",
          correct: "b",
          explanation: "Der Displaydoktor tauscht Scheiben von Smartphones.",
        },
        {
          prompt: "Der Reißverschluss an Ihrer Jacke lässt sich nicht mehr schließen.",
          correct: "c",
          explanation: "Die Schneiderei näht Reißverschlüsse an Jacken.",
        },
        {
          prompt: "Sie möchten ein neues Auto kaufen und brauchen eine Beratung zum Modell.",
          correct: "0",
          explanation: "Keine Anzeige verkauft oder berät Autos. Alle Angebote sind Reparaturen.",
        },
        {
          prompt: "Ihr Klavier klingt seit dem Umzug deutlich verstimmt.",
          correct: "g",
          explanation: "Klavierklang Faber stimmt Klaviere vor Ort.",
        },
        {
          prompt: "Ihr Laptop bleibt beim Start schwarz und zeigt kein Bild.",
          correct: "e",
          explanation: "Laptoprettung Nord kümmert sich um Geräte, die nicht mehr starten.",
        },
        {
          prompt: "Die Sohle Ihres rechten Schuhs hat ein Loch.",
          correct: "f",
          explanation: "Die Schusterlei erneuert Sohlen und Absätze.",
        },
        {
          prompt: "Ein hölzernes Stuhlbein ist abgebrochen.",
          correct: "h",
          explanation: "Holz und Leim leimt Stuhlbeine aus Massivholz.",
        },
      ],
    },
    t4: {
      question: "Sollten Supermärkte in unserer Stadt ganz auf Plastikverpackungen verzichten?",
      proposal:
        "Ein Bürgerantrag fordert, dass Supermärkte kein Obst, keinen Käse und keine Nudeln mehr in Plastik verkaufen. Kundinnen und Kunden sollen Dosen und Beutel mitbringen. Fleisch läge offen hinter der Theke. Die Stadt würde Läden belohnen, die umstellen, und andere nach einer Frist ermahnen.",
      example: {
        name: "Petra Klein",
        body: "Ich halte den Antrag für gefährlich bei Allergien. Wenn Käse und Brot offen nebeneinanderliegen, weiß ich nicht mehr, was Spuren von Nüssen trägt. Plastik ist nicht schön, aber ein geschlossener Beutel zeigt mir die Zutaten und das Datum. Bevor die Läden alles lose anbieten, brauchen wir eine klare Kennzeichnung an der Theke. Bis dahin stimme ich gegen ein vollständiges Verbot, auch wenn ich meinen eigenen Beutel längst dabei habe.",
        correct: "nein",
        explanation: "Petra Klein ist gegen ein vollständiges Verbot, solange Allergiker die Zutaten nicht sicher erkennen.",
      },
      comments: [
        {
          name: "Svenja Holt",
          body: "Ich bin klar dafür. Seit einem Jahr kaufe ich Obst und Nudeln lose und nehme Gläser mit. Am Anfang habe ich die Dosen vergessen und mich geärgert, inzwischen stehen sie in meiner Tasche wie der Schlüssel. Der Müll unter der Spüle ist sichtbar kleiner geworden. Wenn alle Läden mitmachen, muss ich nicht mehr den einen kleinen Laden am Stadtrand suchen. Die Supermärkte können das organisieren, sie haben genug Personal für eine offene Theke.",
          correct: "ja",
          explanation: "Svenja Holt unterstützt den Verzicht auf Plastik und kauft schon jetzt lose ein.",
        },
        {
          name: "Dr. Marek",
          body: "Als Tierarzt sehe ich, was Folie in der Landschaft anrichtet, und trotzdem sage ich nein zu einem harten Verbot. Fleisch und frischer Fisch brauchen eine saubere Hülle, sonst steigt das Risiko für Keime, gerade im Sommer. Eine offene Theke ist schön, wenn alle fünf Minuten jemand das Blech wechselt. Das schaffen nicht alle Filialen. Besser wäre weniger Plastik bei Obst, aber nicht gar keines bei rohen Waren. So pauschal kann ich dem Antrag nicht zustimmen.",
          correct: "nein",
          explanation: "Dr. Marek lehnt ein vollständiges Verbot ab, weil er bei Fleisch und Fisch Hygieneprobleme sieht.",
        },
        {
          name: "Yusuf Demir",
          body: "In meinem kleinen Laden an der Schule gibt es seit dem Herbst keine Tüten aus Plastik mehr. Die Kunden haben zuerst gemeckert und bringen jetzt Beutel mit. Verloren habe ich niemanden, zwei Nachbarn kaufen sogar mehr, weil sie den Versuch gut finden. Ein großer Supermarkt kann das mindestens genauso gut, er hat mehr Platz für Spender mit Nudeln und Reis. Ich bin für den Antrag und hoffe, dass die Stadt die Umstellung mit einem Zuschuss für Waagen begleitet.",
          correct: "ja",
          explanation: "Yusuf Demir ist für den Antrag und hat in seinem Laden Plastiktüten schon abgeschafft.",
        },
        {
          name: "Hanna Krug",
          body: "Ich bin nicht dafür. Lose Ware klingt gerecht, dauert an der Kasse aber länger, und längere Schlangen treffen Leute, die in der Pause schnell einkaufen müssen. Dazu kommt der Preis. Was offen liegt, wird in manchen Läden teurer, weil mehr Personal an der Theke steht. Familien mit wenig Geld zahlen dann drauf. Ein Verbot ohne Blick auf den Preis finde ich unsozial. Lieber weniger doppelte Verpackung als ein Gesetz, das den Wocheneinkauf teurer macht.",
          correct: "nein",
          explanation: "Hanna Krug ist dagegen, weil lose Ware ihrer Meinung nach länger dauert und teurer wird.",
        },
        {
          name: "Ole Fischer",
          body: "Ja, die Supermärkte sollen umstellen. Ich angeln nicht und wohne nicht am Meer, aber ich habe Filme von Tieren gesehen, die Folie verschluckt haben, und das reicht mir als Grund. Wir schaffen es, Flaschen zurückzubringen, also schaffen wir es auch, eine Dose für den Käse dabeizuhaben. Ausnahmen für Medizin und für sehr empfindliche Ware kann man aufschreiben. Ein klares Ziel der Stadt hilft mehr als ein weiterer freiwilliger Aufkleber an der Tür.",
          correct: "ja",
          explanation: "Ole Fischer ist für die Umstellung und nennt den Schutz von Tieren als Grund.",
        },
        {
          name: "Rita Baum",
          body: "Ich stimme mit Nein. Papier und schwere Glasdosen sind nicht automatisch besser für das Klima, wenn sie von weit her kommen und viel wiegen. Eine dünne Folie um Gurken kann Lebensmittelabfall verhindern, das haben Untersuchungen in anderen Ländern gezeigt. Wer nur auf das Material schaut und nicht auf das, was in der Tonne landet, rechnet falsch. Ich möchte weniger Müll, aber nicht dieses Verbot. Die Läden sollen wählen dürfen, welches Mittel wirklich spart.",
          correct: "nein",
          explanation: "Rita Baum lehnt das Verbot ab, weil Papier und Glas nicht in jedem Fall besser seien.",
        },
        {
          name: "Herr Novak",
          body: "Nein, so nicht. Meine Mutter ist zweiundachtzig und liest kleine Schilder an offenen Kisten schlecht. In einer verschlossenen Packung sieht sie den Preis und das Datum in großer Schrift. An der losen Theke muss sie fragen und hält damit die Schlange auf, das ist ihr unangenehm. Ein Supermarkt ohne jede Plastikpackung macht den Einkauf für ältere Leute schwerer, nicht leichter. Barrierefreie Packungen wären ein besserer Antrag als ein stolzes Verbot.",
          correct: "nein",
          explanation: "Herr Novak ist dagegen, weil ältere Kundinnen und Kunden seiner Meinung nach auf klare Packungen angewiesen sind.",
        },
      ],
    },
    t5: {
      title: "Hausordnung der Jugendherberge Falkenstein",
      body: `Willkommen in der Jugendherberge Falkenstein. Gäste können von fünfzehn bis zweiundzwanzig Uhr anreisen. Nur am frühen Morgen ist die Rezeption nicht besetzt, und die ganze Nacht über öffnen wir die Tür nicht. Wer später kommt, ruft vorher an und holt einen Code für die Seitentür.

Ab zweiundzwanzig Uhr soll es im Haus ruhig sein. In der Küche darf man bis einundzwanzig Uhr kochen, danach bleiben Herd und Spülmaschine aus. Laute Musik ist auf den Zimmern und im Flur nicht erlaubt. Wer ein Instrument übt, nutzt den Kellerraum bis zwanzig Uhr.

Gruppen mit Kindern brauchen eine erwachsene Begleitperson, die im selben Haus schläft. Einzelne Erwachsene brauchen keine Begleitperson. Gäste über achtzehn dürfen allein übernachten, auch wenn sie mit dem Zug sehr spät ankommen. Jugendliche unter achtzehn nur mit Einverständnis der Eltern und nie als eigene Gruppe ohne Aufsicht.

Bettwäsche ist im Preis enthalten. Ein Schlafsack ist erlaubt, wenn er in einem Überzug steckt. Die Küche teilen sich alle Gäste, beschriften Sie bitte Ihre Dose. Fahrräder stehen im Hof, nicht im Flur. Rauchen ist im Haus und unter dem Vordach verboten.

Bei der Absage gilt: Wer drei Tage vorher absagt, zahlt nichts. Wer am selben Tag absagt, muss den Preis bezahlen. Das Bett bleibt dann nicht eine Woche reserviert, wir geben es weiter. Fundsachen heben wir vierzehn Tage auf. Beim Auszug hinterlassen Sie das Zimmer besenrein und geben den Schlüssel bis zehn Uhr ab. In den Gemeinschaftsräumen liegen Spiele, bitte räumen Sie sie nach dem Gebrauch ins Regal zurück. Hunde sind nicht erlaubt, Assistenzhunde nach Absprache schon. Das Frühstück steht von sieben bis neun Uhr im Speisesaal. Wer es nicht möchte, meldet das bei der Buchung und zahlt einen geringeren Betrag.`,
      items: [
        {
          prompt: "Wann können Gäste anreisen?",
          a: "von fünfzehn bis zweiundzwanzig Uhr",
          b: "nur am frühen Morgen",
          c: "die ganze Nacht",
          correct: "a",
          explanation: "Die Anreise ist von fünfzehn bis zweiundzwanzig Uhr möglich. Am frühen Morgen ist die Rezeption nicht besetzt, und nachts bleibt die Tür zu.",
        },
        {
          prompt: "Was gilt ab zweiundzwanzig Uhr?",
          a: "In der Küche darf man kochen.",
          b: "Im Haus soll es ruhig sein.",
          c: "Laute Musik ist erlaubt.",
          correct: "b",
          explanation: "Ab zweiundzwanzig Uhr soll es ruhig sein. Kochen ist nur bis einundzwanzig Uhr erlaubt, laute Musik gar nicht.",
        },
        {
          prompt: "Was passiert bei einer Absage am selben Tag?",
          a: "Die Gruppe zahlt nichts.",
          b: "Die Gruppe muss den Preis bezahlen.",
          c: "Das Bett bleibt eine Woche reserviert.",
          correct: "b",
          explanation: "Eine Absage am selben Tag muss bezahlt werden. Wer drei Tage vorher absagt, zahlt nichts. Das Bett wird nicht eine Woche reserviert.",
        },
        {
          prompt: "Wer braucht eine Begleitperson?",
          a: "einzelne Erwachsene",
          b: "Gruppen mit Kindern",
          c: "Gäste über achtzehn",
          correct: "b",
          explanation: "Gruppen mit Kindern brauchen eine Begleitperson. Einzelne Erwachsene und Gäste über achtzehn dürfen allein übernachten.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "E-Mail",
      situation:
        "Sie organisieren am Samstag ein Straßenfest in Ihrem Viertel. Schreiben Sie eine E-Mail an Ihren Freund Kenan. Schreiben Sie etwas zu allen drei Punkten (etwa 80 Wörter).",
      bullets: [
        "Beschreiben Sie, wie das Fest werden soll.",
        "Bitten Sie Kenan um Hilfe.",
        "Sagen Sie, was die Gäste mitbringen sollen.",
      ],
      signals: [
        ["straßenfest", "strassenfest", "samstag", "hof", "straße", "strasse"],
        ["hilfe", "helfen", "aufbauen", "tische", "musik"],
        ["mitbringen", "salat", "getränk", "getraenk", "kuchen", "stuhl"],
      ],
      structureHint: "Beginnen Sie mit einer Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
    },
    t2: {
      title: "Meinung",
      situation:
        "Sie lesen im Gästebuch der Stadt einen Beitrag über kostenlosen Nahverkehr. Schreiben Sie Ihre Meinung dazu (etwa 80 Wörter). Es gibt keine Leitpunkte.",
      post: {
        author: "Klaus Berger",
        date: "4. April",
        time: "18:25",
        text: "Kostenloser Nahverkehr klingt freundlich, aber irgendjemand muss Busse, Bahnen und Werkstatt bezahlen. Sollen das nur Autofahrer über eine extra Steuer tun, oder alle, auch Menschen, die nie ein Ticket brauchen? In unserer Stadt kostet die Monatskarte fast achtzig Euro, trotzdem lassen viele das Auto stehen. Wenn niemand zahlt, werden Linien gestrichen. Ich will wissen, wer die Rechnung am Ende übernimmt, bevor an der Haltestelle ein Schild mit dem Wort kostenlos hängt.",
      },
      signals: [
        ["kostenlos", "nahverkehr", "ticket", "bus"],
        ["zahlen", "steuer", "finanz", "bezahlen"],
        ["weil", "denn", "deshalb", "grund"],
        ["beispiel", "stadt", "auto", "meine"],
      ],
    },
    t3: {
      title: "Nachricht",
      situation: "Schreiben Sie eine Nachricht an Ihre Kursleiterin Frau Yıldız (etwa 40 Wörter).",
      bullets: [
        "Bitten Sie darum, Ihr Referat zu verschieben.",
        "Nennen Sie einen Grund.",
        "Schlagen Sie einen neuen Termin vor.",
      ],
      signals: [
        ["verschieben", "referat", "später"],
        ["weil", "krank", "termin", "arbeit", "grund"],
        ["dienstag", "donnerstag", "nächst", "datum", "uhr"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Gemeinsam planen",
      boxTitle: "Ausflug mit einer Kindergruppe",
      situation: "Sie und Ihre Partnerin betreuen am Samstag eine Kindergruppe. Planen Sie gemeinsam einen Ausflug.",
      prompts: [
        "Wohin soll der Ausflug gehen?",
        "Wie kommen Sie mit den Kindern hin?",
        "Was muss man mitnehmen?",
        "Was machen Sie, wenn ein Kind müde wird?",
      ],
      partnerName: "Leila",
      opener: "Hallo! Sollen wir mit den Kindern in den Zoo fahren oder lieber an den See?",
    },
    t2: {
      topicA: {
        id: "handy-restaurant",
        title: "Sollten Handys im Restaurant tabu sein?",
        talk: [
          "Ich möchte über die Frage sprechen, ob Handys im Restaurant tabu sein sollten. Zuerst sage ich, worum es geht, dann erzähle ich eine eigene Erfahrung, beschreibe die Lage bei uns, wäge Vorteile und Nachteile ab und schließe mit meiner Meinung.",
          "Letzte Woche saß ich mit Freunden in einem kleinen Lokal. Am Nachbartisch filmte ein Gast sein Essen sehr lange, das grelle Licht störte, und danach telefonierte er laut. Die Kellnerin musste zweimal warten, bis er sie bemerkte. Ich fand das unhöflich, obwohl ich selbst gern ein kurzes Foto mache, bevor ich anfange zu essen.",
          "In meiner Stadt haben einige Restaurants schon ein Schild an der Tür: Handy in die Tasche, Gespräch von Angesicht zu Angesicht. Andere Lokale lassen alles zu, weil Gäste Bewertungen schreiben und Bilder posten. Das bringt neue Kundschaft, sagen die Besitzer. In der Berufsschule streiten wir oft, ob so ein Verbot zu streng für junge Leute ist.",
          "Ein Vorteil eines Tabus ist die Ruhe. Man hört einander wirklich zu, das Essen wird nicht kalt, und niemand filmt fremde Tische. Ein Nachteil ist, dass jemand auf einen Anruf der Familie warten oder eine digitale Fahrkarte zeigen muss. Ein hartes Verbot ohne jede Ausnahme hilft da nicht. Ich finde, Handys sollten beim Essen in der Tasche bleiben. Eine kurze Nachricht und ein Foto sind in Ordnung, laute Telefonate nicht.",
          "Das war mein Vortrag. Danke, dass Sie zugehört haben, und ich bin gespannt auf Ihre Fragen.",
        ],
      },
      topicB: {
        id: "eigenes-auto",
        title: "Ist ein eigenes Auto heute noch nötig?",
        talk: [
          "Mein Thema ist die Frage, ob ein eigenes Auto heute noch nötig ist. Ich stelle die Frage vor, berichte von mir, schaue auf meine Stadt, nenne Vorteile und Nachteile und sage am Ende, was ich denke.",
          "Ich habe keinen eigenen Wagen. Zur Arbeit fahre ich mit dem Fahrrad, bei Regen mit der Straßenbahn. Als meine Mutter im Krankenhaus lag, habe ich mir einmal ein Auto von einem Nachbarn geliehen, weil der letzte Bus schon weg war. In dem Moment hätte ich mir einen eigenen Schlüssel gewünscht.",
          "In der Innenstadt braucht man das Auto kaum. Es gibt Bahnen im Zehnminutentakt, und Parkplätze sind teuer. Am Stadtrand und in den Dörfern dahinter sieht es anders aus. Dort fährt der Bus abends nur noch einmal, und wer Schicht arbeitet, steht sonst an einer dunklen Haltestelle. Meine Cousine auf dem Land sagt, ohne Auto käme sie nicht zur Ausbildung.",
          "Ein eigenes Auto bedeutet Freiheit und einen trockenen Sitz bei Sturm. Es bedeutet aber auch Kosten für Versicherung, Werkstatt und Sprit, dazu Stau und Abgase. Carsharing hilft in der Stadt, auf dem Land gibt es oft keine Station. Ich finde, ein eigenes Auto ist nicht für jeden nötig, aber es bleibt nötig, wo Bus und Bahn dünn sind. Die Stadt sollte zuerst den Takt verbessern, bevor sie vom eigenen Wagen abrät.",
          "Damit bin ich am Ende. Vielen Dank für Ihre Aufmerksamkeit.",
        ],
      },
    },
    t3: {
      followups: {
        "handy-restaurant": "Sie haben gesagt, ein kurzes Foto sei in Ordnung. Gilt das auch, wenn der Blitz andere Gäste blendet?",
        "eigenes-auto": "Sie sprachen über das Land. Wie sollen Auszubildende dort zur Arbeit kommen, wenn der letzte Bus fehlt?",
      },
    },
  },
};
