import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[2],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören eine Nachricht auf Ihrer Mailbox.",
        speaker: { id: "bsp", name: "Lena Krug", gender: "f", role: "announcer" },
        scene: "phone",
        lines: [
          "Guten Tag, hier ist die Zahnarztpraxis Dr. Holm, mein Name ist Lena Krug. Ich rufe wegen Ihres Termins am Donnerstag um halb drei an. Leider muss die Ärztin an diesem Nachmittag zu einem Notfall ins Krankenhaus, deshalb fällt der Termin am Donnerstag aus. Am Freitag um zehn Uhr ist ein Behandlungsplatz frei. Am Montag haben wir ohne Sprechstunde nur Bürozeit, an dem Tag verschicken wir Unterlagen, behandeln aber niemanden. Bitte rufen Sie bis morgen Mittag zurück, die Nummer ist 0711 448290. Wenn Sie sich nicht melden, streichen wir den alten Termin und vergeben den Platz neu. Bringen Sie zum nächsten Besuch Ihre Versichertenkarte mit. Vielen Dank und auf Wiederhören.",
        ],
        rf: {
          prompt: "Der Termin am Donnerstag findet wie geplant statt.",
          correct: "falsch",
          explanation: "Die Ärztin muss ins Krankenhaus, deshalb fällt der Termin am Donnerstag aus.",
        },
        mc: {
          prompt: "Welcher neue Termin ist möglich?",
          a: "am Freitag um zehn Uhr",
          b: "am Donnerstag um halb drei",
          c: "am Montag ohne Sprechstunde",
          correct: "a",
          explanation: "Frei ist ein Platz am Freitag um zehn Uhr. Donnerstag fällt aus, am Montag gibt es keine Sprechstunde.",
        },
      },
      texts: [
        {
          situation: "Sie hören eine Verkehrsmeldung im Radio.",
          speaker: { id: "a", name: "Herr Kellner", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Guten Morgen, hier ist der Verkehrsfunk von Radio Nord. Auf der Ringstraße gibt es Bauarbeiten zwischen dem Theater und der Brücke. Die linke Spur ist gesperrt, rechnen Sie mit zwanzig Minuten Wartezeit. Die Umleitung führt über die Hafenstraße und den Marktplatz. Die Hafenstraße selbst ist nicht geschlossen, dort fließt der Verkehr normal. Die Arbeiten dauern bis Freitag, am Wochenende ist die Spur wieder frei. Wer zur Arbeit in die Innenstadt muss, sollte die Bahn nehmen oder früher losfahren. Ein Unfall auf der Autobahn Richtung Süden ist bereits geräumt, dort rollt der Verkehr wieder. Das war der Verkehrsfunk, die nächste Meldung kommt um acht Uhr.",
          ],
          rf: {
            prompt: "Sie hören eine Meldung zum Straßenverkehr.",
            correct: "richtig",
            explanation: "Es geht um Bauarbeiten, eine gesperrte Spur, eine Umleitung und einen geräumten Unfall.",
          },
          mc: {
            prompt: "Was gilt auf der Ringstraße?",
            a: "Die linke Spur ist gesperrt.",
            b: "Die Hafenstraße ist geschlossen.",
            c: "Der Unfall ist noch nicht geräumt.",
            correct: "a",
            explanation: "Gesperrt ist die linke Spur der Ringstraße. Die Hafenstraße ist offen, der Unfall ist schon geräumt.",
          },
        },
        {
          situation: "Sie rufen bei der Stadtbibliothek an.",
          speaker: { id: "b", name: "Frau Ostermann", gender: "f", role: "announcer" },
          scene: "phone",
          lines: [
            "Willkommen bei der Stadtbibliothek, mein Name ist Frau Ostermann. Im Moment sind alle Plätze besetzt, bitte warten Sie einen Augenblick. Unsere Ausleihe ist dienstags bis freitags von zehn bis achtzehn Uhr geöffnet. Montags haben wir nur einen Halbtag und schließen schon um vierzehn Uhr. Heute Abend findet um neunzehn Uhr eine Lesung im Saal statt. Der Eintritt ist frei, eine Anmeldung ist nicht nötig. Wenn Sie ein Buch verlängern möchten, geht das auch online mit Ihrer Lesernummer. Für Fragen zu überfälligen Medien wählen Sie bitte die Taste drei. Wir schicken keine Erinnerung mehr per Post, alles läuft über die E-Mail. Vielen Dank für Ihren Anruf.",
          ],
          rf: {
            prompt: "Die Lesung heute Abend kostet Eintritt.",
            correct: "falsch",
            explanation: "Der Eintritt zur Lesung ist frei, und eine Anmeldung ist nicht nötig.",
          },
          mc: {
            prompt: "Wie lange ist montags geöffnet?",
            a: "bis achtzehn Uhr",
            b: "bis vierzehn Uhr",
            c: "am Montag gar nicht",
            correct: "b",
            explanation: "Montags ist nur bis vierzehn Uhr geöffnet. Bis achtzehn Uhr gilt von Dienstag bis Freitag.",
          },
        },
        {
          situation: "Sie hören Kinotipps im Radio.",
          speaker: { id: "c", name: "Frau Salim", gender: "f", role: "announcer" },
          scene: "radio",
          lines: [
            "Hier sind die Kinotipps von Radio Nord für das Wochenende. Am Samstag läuft um fünfzehn Uhr der Familienfilm Wolke sieben, geeignet für Kinder ab sechs Jahren. Am Abend zeigt das Kino den Krimi Hafenlicht, der ist erst ab sechzehn Jahren freigegeben. Am Sonntag gibt es um elf Uhr eine kurze Dokumentation über die Stadt, die Karten dafür sind schon fast weg. Der Familienfilm kostet acht Euro, der Krimi zehn Euro, die Dokumentation ist im Eintritt des Sonntags enthalten. Karten bekommen Sie an der Kasse oder im Internet. Wir wünschen viel Spaß im Kino und einen schönen Abend.",
          ],
          rf: {
            prompt: "Sie hören Tipps für Kinofilme.",
            correct: "richtig",
            explanation: "Die Sprecherin stellt drei Filme, Uhrzeiten und Preise für das Wochenende vor.",
          },
          mc: {
            prompt: "Welcher Film ist für Kinder geeignet?",
            a: "der Krimi Hafenlicht",
            b: "die Dokumentation über die Stadt",
            c: "der Familienfilm Wolke sieben",
            correct: "c",
            explanation: "Wolke sieben ist ein Familienfilm ab sechs Jahren. Der Krimi ist erst ab sechzehn.",
          },
        },
        {
          situation: "Sie hören eine Durchsage am Flughafen.",
          speaker: { id: "d", name: "Herr Duarte", gender: "m", role: "announcer" },
          scene: "plane",
          lines: [
            "Sehr geehrte Fluggäste des Fluges nach Hamburg, bitte beachten Sie eine Änderung. Der Abflug erfolgt nicht mehr an Gate 12, sondern an Gate 18. Bitte gehen Sie jetzt zum neuen Gate, der Fußweg dauert etwa acht Minuten. Das Flugzeug startet pünktlich. Wir starten nicht später, eine Verspätung gibt es nicht. Passagiere mit Kindern oder mit wenig Zeit können den Wagen am Informationsschalter nutzen. Große Koffer lassen Sie nicht beim Passagier auf dem Sitz, sie sind schon im Flugzeug. Das Handgepäck bleibt bei Ihnen. Wir wünschen einen angenehmen Flug und danken für Ihr Verständnis.",
          ],
          rf: {
            prompt: "Der Abflug bleibt an Gate 12.",
            correct: "falsch",
            explanation: "Der Abflug ist nicht mehr an Gate 12, die Gäste sollen zum neuen Gate 18 gehen.",
          },
          mc: {
            prompt: "Was sollen die Fluggäste jetzt tun?",
            a: "zum neuen Gate gehen",
            b: "später starten, eine Verspätung",
            c: "große Koffer beim Passagier lassen",
            correct: "a",
            explanation: "Sie sollen zum neuen Gate gehen. Eine Verspätung gibt es nicht, große Koffer sind schon im Flugzeug.",
          },
        },
        {
          situation: "Sie hören den Wetterbericht im Radio.",
          speaker: { id: "e", name: "Frau Huber", gender: "f", role: "announcer", accent: "at" },
          scene: "radio",
          lines: [
            "Servus aus Linz, hier ist Radio Donau mit dem Wetter. Am Vormittag scheint die Sonne, es hat angenehme sechzehn Grad. Am Nachmittag zieht ein Schauer über die Stadt. Bitte einen Schirm mitnehmen, sonst werden Sie nass. Der Föhn bleibt heute aus, deshalb wird es nicht schwül. In den Bergen oberhalb von tausend Metern kann es sogar schneien, dort ist es schon kalt. Morgen wird es wieder freundlicher, mit zwölf Grad und nur wenig Wolken. Für das Wochenende erwarten wir trockenes Wetter und bis zu achtzehn Grad. Das war der Wetterbericht. Auf Wiederhören und einen feinen Tag.",
          ],
          rf: {
            prompt: "Am Nachmittag bleibt es trocken.",
            correct: "falsch",
            explanation: "Am Nachmittag zieht ein Schauer auf. Die Hörerin soll einen Schirm mitnehmen.",
            glossary: [
              { term: "es hat", note: "in Österreich oft statt „es ist“ bei Temperaturen" },
              { term: "Schauer", note: "kurzer, kräftiger Regen" },
              { term: "Föhn", note: "warmer, trockener Wind aus den Bergen" },
              { term: "feinen Tag", note: "österreichisch für einen schönen Tag" },
            ],
          },
          mc: {
            prompt: "Was empfiehlt der Wetterbericht für heute Nachmittag?",
            a: "in den Bergen schneien",
            b: "einen Schirm mitnehmen",
            c: "am Vormittag einen Schauer",
            correct: "b",
            explanation: "Der Schauer kommt am Nachmittag, deshalb soll man einen Schirm mitnehmen. Schnee ist nur in den Bergen möglich.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie nehmen an einer Führung durch eine Schokoladenmanufaktur teil.",
      speaker: { id: "guide", name: "Frau Leitner", gender: "f", role: "character" },
      lines: [
        "Herzlich willkommen in unserer Schokoladenmanufaktur, mein Name ist Frau Leitner und ich begleite Sie heute. Bitte bleiben Sie bei der Gruppe, die Böden in der Werkstatt können rutschig sein. Die Manufaktur besteht in dieser Halle seit 1998. Ein altes Familienrezept stammt schon seit 1975, der Verkaufsladen an der Straße ist seit 2010 geöffnet. Heute arbeiten hier 26 Personen. An einem normalen Tag entstehen etwa 800 Tafeln, und wir liefern in 14 Städte. Bitte merken Sie sich diese drei Zahlen nicht falsch: es sind nicht 26 Tafeln und nicht 14 Tafeln, sondern 26 Personen, 800 Tafeln und 14 Städte.",
        "Wir beginnen bei den Bohnen. Sie kommen aus Ecuador und aus Ghana, nicht aus einem Garten hinter dem Haus. In der Trommel rösten wir sie zwölf Minuten lang. Danach wird die Masse drei Tage lang gerührt, bis sie ganz glatt ist. Früher hat das eine Person mit der Hand gemacht, heute hilft eine Maschine, aber das Rezept bleibt gleich. Zucker, Kakaobutter und Milchpulver mischen wir nach einer festen Tabelle. Für die dunkle Sorte nehmen wir weniger Zucker, für die helle Sorte etwas mehr Milch.",
        "Die Führung dauert heute 75 Minuten. Vor fünf Jahren waren es 60 Minuten, ganz am Anfang nur 45 Minuten, weil es weniger Stationen gab. Wir bleiben an jeder Maschine kurz stehen. Fragen an das Personal sind willkommen, nur nicht, während die Maschine laut läuft. Bitte fassen Sie heiße Teile nicht an. In der Werkstatt ist das Fotografieren verboten, weil hier Rezepte an der Wand hängen. Im Laden dürfen Sie später Bilder machen. Das Probieren im Laden ist erlaubt, dort liegen kleine Stücke bereit.",
        "Am Ende der Führung gibt es eine Verkostung mit drei Sorten Schokolade: dunkel, mit Nuss und mit Orange. Ein warmes Mittagessen gibt es bei uns nicht. Kaffee aus der Kantine bekommen nur die Mitarbeitenden, nicht die Gäste. Wer eine ganze Kiste kaufen möchte, kann das ab zehn Tafeln im Laden tun. Einen Gutschein für einen Kochkurs verkaufen wir nicht, das machen andere Betriebe in der Stadt. Wenn Sie eine Sorte besonders mögen, sagen Sie es mir, ich hole dann ein kleines Stück nach.",
        "Zum Schluss die Regeln für den Service. Jacken und große Taschen bleiben im Schrank am Eingang. Wer die Gruppe verlässt, findet uns an der roten Tür. Kinder unter sechs Jahren nehmen wir nur in Begleitung mit, und Hunde bleiben draußen, außer einem Assistenzhund. Bitte werfen Sie die Verpackung in die Tonnen neben der Treppe. Bezahlen können Sie bar oder mit Karte. Gruppen ab acht Personen brauchen eine Reservierung, einzelne Gäste können ohne Anmeldung kommen. Am Samstag ist der Andrang groß, kommen Sie deshalb lieber am Vormittag. Ich bleibe nach der Führung noch zehn Minuten für Fragen da und wünsche Ihnen einen süßen Einkauf.",
      ],
      items: [
        {
          prompt: "Seit wann besteht die Manufaktur in dieser Halle?",
          a: "seit 1975",
          b: "seit 1998",
          c: "seit 2010",
          correct: "b",
          explanation: "In dieser Halle besteht die Manufaktur seit 1998. 1975 ist das Rezept, 2010 der Laden.",
        },
        {
          prompt: "Wie viele Tafeln entstehen an einem normalen Tag?",
          a: "26 Tafeln",
          b: "14 Tafeln",
          c: "800 Tafeln",
          correct: "c",
          explanation: "800 ist die Zahl der Tafeln. 26 sind die Personen, 14 die Städte.",
        },
        {
          prompt: "Was bekommen die Gäste am Ende der Führung?",
          a: "drei Sorten Schokolade",
          b: "ein warmes Mittagessen",
          c: "Kaffee aus der Kantine",
          correct: "a",
          explanation: "Es gibt eine Verkostung mit drei Sorten. Mittagessen und Kaffee aus der Kantine sind nicht für Gäste.",
        },
        {
          prompt: "Wie lange dauert die Führung heute?",
          a: "45 Minuten",
          b: "60 Minuten",
          c: "75 Minuten",
          correct: "c",
          explanation: "Heute dauert die Führung 75 Minuten. 45 und 60 Minuten waren frühere Zeiten.",
        },
        {
          prompt: "Was ist in der Werkstatt verboten?",
          a: "Fragen an das Personal",
          b: "Fotografieren",
          c: "das Probieren im Laden",
          correct: "b",
          explanation: "Fotografieren ist in der Werkstatt verboten. Fragen sind willkommen, Probieren im Laden ist erlaubt.",
        },
      ],
    },
    t3: {
      situation: "Sie sitzen in der Straßenbahn und hören ein Gespräch zwischen zwei Studentinnen.",
      speakers: [
        { id: "nora", name: "Nora", gender: "f", role: "character" },
        { id: "sema", name: "Sema", gender: "f", role: "character" },
      ],
      lines: [
        { speaker: "nora", text: "Na ja, Sema, du schaust schon wieder aufs Handy. Hast du schon eine Antwort wegen der WG bekommen, oder suchst du in der Stadt noch weiter?" },
        { speaker: "sema", text: "Hm, noch nicht. Ich suche seit April ein Zimmer, nicht seit März, und langsam wird die Suche wirklich anstrengend, weil vieles schon weg ist." },
        { speaker: "nora", text: "Ich wohne schon seit einem Jahr in einer WG am Fluss, und das klappt mit den anderen Frauen gut." },
        { speaker: "sema", text: "Wie viele seid ihr denn dort, und wird bei euch in nächster Zeit ein Zimmer frei?" },
        { speaker: "nora", text: "Wir sind drei Frauen. Das vierte Zimmer ist ab Juni frei, es ist hell und liegt ruhig zum Hof." },
        { speaker: "sema", text: "Oh, das wäre perfekt für mich. Was kostet das Zimmer im Monat, mit allem zusammen?" },
        { speaker: "nora", text: "Die Miete liegt bei dreihundertachtzig Euro, also klar unter vierhundert. Mehr will die WG auf keinen Fall nehmen." },
        { speaker: "sema", text: "Und gibt es einen Balkon? Ich brauche keinen Balkon. Mir ist ein ruhiges Zimmer zum Lernen wichtig." },
        { speaker: "nora", text: "Den Balkon will ich eigentlich selbst behalten. Dein Zimmer geht zum Hof und bleibt auch abends leise." },
        { speaker: "sema", text: "Gut, das klingt passend. Wann kann ich es ansehen? Am Donnerstag hätte ich nach dem Kurs noch Zeit." },
        { speaker: "nora", text: "Am Donnerstag sind die anderen beiden in einem Seminar und nicht zu Hause. Die Besichtigung ist am Freitag um sechs." },
        { speaker: "sema", text: "Freitag passt sogar besser als gedacht. Kommst du mit zur Besichtigung, oder soll ich dort allein klingeln?" },
        { speaker: "nora", text: "Ja, ich komme mit und stelle dich den anderen vor. Allein musst du an der Tür nicht stehen." },
        { speaker: "sema", text: "Hm, und die Anzeige im Netz, habt ihr die schon beantwortet? Ich will dieselbe Mail nicht doppelt schicken." },
        { speaker: "nora", text: "Nein, beantwortet ist sie noch nicht. Wir planen, heute Abend zu schreiben. Das ist bisher nur ein Plan, kein Fakt." },
        { speaker: "sema", text: "Na ja, dann schicke ich meine kurze Nachricht auch heute Abend und nicht schon gestern Nacht." },
        { speaker: "nora", text: "Genau, so machen wir es. Bring bitte eine kurze Vorstellung mit, so fünf Sätze über dich und dein Studium." },
        { speaker: "sema", text: "Mache ich heute noch. Ist die Küche groß genug für vier Leute, oder steht man sich dort ständig im Weg?" },
        { speaker: "nora", text: "Die Küche ist klein, aber hell. Wir kochen oft zusammen und putzen danach jede ihre eigenen Sachen." },
        { speaker: "sema", text: "Das mag ich sehr. Ich koche gern, nur nicht jeden Abend allein vor dem Laptop in einem stillen Zimmer." },
        { speaker: "nora", text: "Dann passt du gut zu uns. Die Straßenbahn hält direkt vor der Tür, von der Uni brauchst du etwa zwanzig Minuten." },
        { speaker: "sema", text: "Super, das ist praktisch. Dann sehen wir uns am Freitag um sechs an der Haltestelle und gehen zusammen nach oben. Ich freue mich schon sehr darauf und schreibe heute Abend noch die fünf Sätze." },
      ],
      items: [
        {
          prompt: "Sema sucht schon seit März ein Zimmer.",
          correct: "falsch",
          explanation: "Sema sucht seit April, nicht seit März.",
        },
        {
          prompt: "Nora wohnt bereits in einer WG.",
          correct: "richtig",
          explanation: "Nora sagt, dass sie schon seit einem Jahr in einer WG am Fluss wohnt.",
        },
        {
          prompt: "Die Besichtigung ist am Donnerstag.",
          correct: "falsch",
          explanation: "Am Donnerstag sind die anderen im Seminar. Die Besichtigung ist am Freitag um sechs.",
        },
        {
          prompt: "Sema möchte unbedingt einen Balkon.",
          correct: "falsch",
          explanation: "Sema braucht keinen Balkon. Den Balkon will Nora selbst behalten.",
        },
        {
          prompt: "Die Miete soll unter 400 Euro liegen.",
          correct: "richtig",
          explanation: "Das Zimmer kostet 380 Euro, also unter 400. Mehr will die WG nicht.",
        },
        {
          prompt: "Die beiden haben die Anzeige schon beantwortet.",
          correct: "falsch",
          explanation: "Die Anzeige ist noch nicht beantwortet. Sie planen nur, heute Abend zu schreiben.",
        },
        {
          prompt: "Nora kommt mit zur Besichtigung.",
          correct: "richtig",
          explanation: "Nora sagt, dass sie mitkommt und Sema den anderen vorstellt.",
        },
      ],
    },
    t4: {
      situation: "In der Radiosendung „Treffpunkt Wien“ sprechen ein Moderator, eine Hausmeisterin und ein Student über Lärm in der Nachbarschaft.",
      speakers: [
        { id: "kranz", name: "Herr Kranz", gender: "m", role: "moderator" },
        { id: "polat", name: "Frau Polat", gender: "f", role: "guest" },
        { id: "aydin", name: "Herr Aydin", gender: "m", role: "guest" },
      ],
      options: [
        { id: "a", label: "Moderator Herr Kranz" },
        { id: "b", label: "Hausmeisterin Frau Polat" },
        { id: "c", label: "Student Herr Aydin" },
      ],
      example: {
        prompt: "Die heutige Sendung behandelt Lärm in der Nachbarschaft.",
        correct: "a",
        explanation: "Der Moderator stellt zu Beginn das Thema der Sendung vor.",
      },
      lines: [
        { speaker: "kranz", text: "Guten Abend, ich bin Herr Kranz. In der Sendung Treffpunkt Wien sprechen wir heute über Lärm in der Nachbarschaft. Im vergangenen Jahr haben die Behörden in Wien rund 18.000 Beschwerden gezählt. Das sind mehr Meldungen als im Jahr davor, und die meisten Anrufe kommen am Wochenende. Bei mir im Studio sind Frau Polat und Herr Aydin. Schön, dass Sie da sind." },
        { speaker: "polat", text: "Guten Abend. Ich bin Hausmeisterin in einem Altbau mit vierzig Wohnungen, mitten in einem belebten Viertel. Ich höre den Lärm oft zuerst, lange bevor jemand die Polizei ruft. Deshalb kenne ich beide Seiten, die müden Nachbarn und die Leute, die einfach Besuch haben." },
        { speaker: "aydin", text: "Guten Abend. Ich studiere Maschinenbau und wohne in einer WG im dritten Stock. Ich möchte heute erklären, warum bei uns nicht jede Feier ein Skandal ist. Wir lernen viel, und abends brauchen wir auch einmal Menschen um uns." },
        { speaker: "kranz", text: "Frau Polat, viele Hörer fragen nach der Uhrzeit. Ab wann erwarten Sie Ruhe im Haus, und wo steht das?" },
        { speaker: "polat", text: "Bei uns beginnt die Ruhezeit um 22 Uhr und endet um 6 Uhr morgens. Das steht klar in der Hausordnung, und ich erinnere neue Mieter schon beim Einzug daran. Leise Gespräche und eine kurze Dusche bleiben erlaubt. Laute Musik durch die Decke ist es nicht." },
        { speaker: "aydin", text: "Na ja, 22 Uhr ist früh, wenn man um acht erst aus der Bibliothek kommt. Freunde zu treffen gehört für mich zum Studium dazu. Studenten dürfen zu Hause Besuch haben, ohne sich dafür schämen zu müssen. Ein Gespräch in der Küche ist noch kein Lärm." },
        { speaker: "kranz", text: "Ein zweiter Fakt aus dem städtischen Bericht: Rund 40 Prozent der Beschwerden betreffen Musik, nicht Streit und nicht Bohrmaschinen. Das hat die Stadt schon 2019 so festgehalten, und an der Verteilung hat sich wenig geändert." },
        { speaker: "polat", text: "Genau das erlebe ich jede Woche. Musik durch den Boden ist das häufigste Problem in meinen Häusern. Bevor jemand die Polizei anruft, soll er zuerst mit den Nachbarn sprechen. Ein Gespräch an der Tür löst mehr als ein Protokoll um Mitternacht. Ich begleite das gern, wenn beide Seiten unsicher sind." },
        { speaker: "aydin", text: "Einmal im Monat eine Feier finde ich in Ordnung, wenn wir vorher Bescheid sagen und um elf Schluss machen. Danach ist bei uns Ruhe, das ist eine klare Absprache. Wer das als Dauerparty bezeichnet, übertreibt und kennt unseren Alltag nicht." },
        { speaker: "kranz", text: "Herr Aydin, verstehen Sie den Ärger der anderen Mieter, die früh zur Arbeit müssen?" },
        { speaker: "aydin", text: "Ja, ich verstehe ihn gut. Niemand möchte nachts wach liegen und am nächsten Tag unkonzentriert sein. Aber ein Wohnhaus ist kein Museum. Wir lernen tagsüber in der Uni, abends brauchen wir Menschen. Wenn die Wände dünn sind, ist das auch ein Problem des alten Gebäudes, nicht nur unseres Verhaltens." },
        { speaker: "polat", text: "Dünne Wände kenne ich aus beiden Häusern. Teppiche und Filzgleiter unter den Stühlen helfen wirklich, das sage ich jedem neuen Mieter. Das kostet wenig und macht Schritte leiser. Im Keller leihe ich sogar einen kleinen Koffer mit solchen Gleitern aus." },
        { speaker: "kranz", text: "Wie groß ist Ihr Bereich, Frau Polat? Schaffen Sie das allein?" },
        { speaker: "polat", text: "Ich bin für zwei Häuser zuständig, zusammen siebzig Wohnungen. Allein schaffe ich nicht jeden Streit an einem Abend. Deshalb bitte ich die Mieter, zuerst selbst zu reden und mir erst dann zu schreiben, wenn das Gespräch nichts gebracht hat." },
        { speaker: "aydin", text: "Schreiben ist in Ordnung, aber bitte nicht heimlich und nicht mit einem Schlüssel in der Hand. Die Hausmeisterin darf nicht einfach in die Wohnung kommen. Sie muss einen Besuch vorher ankündigen. Das ist mein Zuhause, auch wenn ich nur zur Miete wohne und das Zimmer klein ist." },
        { speaker: "polat", text: "Das tue ich auch so. Ich klingele und sage den Grund, bevor ich eintrete. Ohne Termin gehe ich nicht hinein, außer bei einem Wasserschaden, wenn wirklich Gefahr besteht. Das ist Respekt, und denselben Respekt erwarte ich bei der Lautstärke nach zehn." },
        { speaker: "kranz", text: "Die Stadt hat seit 2019 eine eigene Hotline für Lärm. Sie ist werktags bis 21 Uhr besetzt. Am Wochenende notiert ein Dienst die Fälle und gibt sie am Montag an die Bezirke weiter. Die Nummer steht auf der Seite der Stadt." },
        { speaker: "aydin", text: "Eine Hotline ersetzt für mich kein Gespräch im Treppenhaus. Ich möchte, dass man zuerst klopft und normal redet. Wenn wir zu laut sind, drehen wir die Musik leiser. Das ist bei uns schon oft passiert, ganz ohne Formular und ohne Streit." },
        { speaker: "polat", text: "Klopfen ist der richtige erste Schritt, da sind wir uns einig. Wer aber jede Woche bis Mitternacht feiert, muss mit einer schriftlichen Abmahnung rechnen. Das steht so im Mietvertrag, und ich setze das durch, wenn Gespräche über Monate nichts ändern." },
        { speaker: "aydin", text: "Jede Woche feiern wir nicht, das möchte ich klar sagen. In der Prüfungszeit ist es bei uns sogar stiller als im Sommer, weil alle lernen. Man sollte das Semester mitdenken und nicht jeden Studenten über einen einzigen Abend beurteilen." },
        { speaker: "kranz", text: "Zum Schluss noch eine Zahl aus demselben Bericht. In jedem zehnten Fall war die Beschwerde unbegründet, weil der Lärm von der Straße kam und nicht aus der Wohnung. Das wird in der Debatte oft vergessen." },
        { speaker: "polat", text: "Das erlebe ich auch regelmäßig. Motorräder und die frühe Müllabfuhr sind laut, dafür kann kein Mieter etwas. Ich notiere dann ausdrücklich, dass der Lärm von draußen kommt, damit niemand zu Unrecht Ärger mit dem Vermieter bekommt." },
        { speaker: "aydin", text: "Genau. Und wenn wir doch feiern, schließen wir die Fenster zur Straße. Das ist ein kleiner Dienst an den Nachbarn und kostet uns nichts. Danach lüften wir erst am Morgen, wenn das Haus wieder wach ist." },
        { speaker: "kranz", text: "Ich danke Ihnen beiden für die klare Runde. Wer eine Hausordnung sucht, findet ein Muster auf der Seite der Stadt. Hörerinnen und Hörer können uns bis Freitag schreiben. Damit beenden wir Treffpunkt Wien für heute." },
      ],
      items: [
        {
          prompt: "Im letzten Jahr gingen in Wien sehr viele offizielle Lärmbeschwerden ein.",
          correct: "a",
          explanation: "Nur der Moderator nennt die Zahl von rund 18.000 Beschwerden im vergangenen Jahr.",
        },
        {
          prompt: "Im Haus soll es ab 22 Uhr ruhig sein.",
          correct: "b",
          explanation: "Die Hausmeisterin erklärt die Ruhezeit von 22 bis 6 Uhr aus der Hausordnung.",
        },
        {
          prompt: "Studierende sollen zu Hause Besuch empfangen dürfen.",
          correct: "c",
          explanation: "Der Student sagt, dass Freunde und Besuch zum Studium dazugehören.",
        },
        {
          prompt: "Die meisten Beschwerden beziehen sich auf Musik.",
          correct: "a",
          explanation: "Der Moderator zitiert den Bericht: rund 40 Prozent der Beschwerden betreffen Musik.",
        },
        {
          prompt: "Vor einem Anruf bei der Polizei sollte man mit den Nachbarn sprechen.",
          correct: "b",
          explanation: "Die Hausmeisterin rät, zuerst an der Tür zu reden, und bietet an, das Gespräch zu begleiten.",
        },
        {
          prompt: "Eine Feier im Monat mit Schluss um 23 Uhr ist vertretbar.",
          correct: "c",
          explanation: "Der Student hält eine Feier im Monat für in Ordnung, wenn sie um elf endet.",
        },
        {
          prompt: "Teppiche und Filz unter den Möbeln machen ein Haus leiser.",
          correct: "b",
          explanation: "Die Hausmeisterin empfiehlt Teppiche und Filzgleiter und verleiht sie sogar.",
        },
        {
          prompt: "In der Prüfungszeit ist die WG leiser als im Sommer.",
          correct: "c",
          explanation: "Nur der Student sagt, dass es in der Prüfungszeit stiller ist als im Sommer, weil alle lernen.",
        },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Mein Jahr im Tierheim Pfotenruh",
      body: `Im September habe ich ein freiwilliges Jahr im Tierheim Pfotenruh in Nordhafen begonnen. Ich bin keine Tierärztin und wohne auch nicht auf dem Gelände. Drei Straßen weiter habe ich ein kleines Zimmer bei einer Familie gemietet. Trotzdem bin ich fast jeden Tag bei den Tieren, oft länger als geplant.

Mein Dienst beginnt häufig um sieben Uhr. Zuerst öffne ich die Zwinger, fülle Wassernäpfe und gehe mit den ruhigen Hunden in den Hof. Die scheuen Tiere überlasse ich den Kollegen, die schon länger da sind. Medikamente gebe ich nie allein. Eine Fachkraft zeigt mir die Dosis, und ich darf sie nur nach dieser Anleitung reichen. Am Anfang hatte ich Angst, etwas zu verwechseln. Inzwischen frage ich lieber einmal mehr.

Am Vormittag kommen manchmal Schulklassen. Ich erkläre dann, warum ein Hund kein Geschenk ist und wie viel Zeit ein Tier braucht. Der Kontakt zu den Besucherinnen und Besuchern gefällt mir besonders. Viele haben Angst, etwas falsch zu machen, und werden ruhiger, wenn jemand in Ruhe antwortet. Nachmittags putze ich Decken, telefoniere mit Menschen, die ein Tier abgeben müssen, und schreibe kurze Berichte für die Vermittlung.

Schwierig sind die Tage, an denen ein Tier krank ist oder lange niemand es haben will. Im Winter habe ich eine alte Katze gepflegt. Als endlich eine Rentnerin kam und sie mitnahm, habe ich im Hof vor Freude geweint. Solche Momente tragen mich durch die frühen Dienste und durch das nasse Wetter im Hof.

Samstags ist bei uns am meisten los. Familien schauen sich Hunde an, und ich führe sie durch die Regeln der Vermittlung. Das Tierheim ist am Wochenende also nicht geschlossen, im Gegenteil. Sonntags arbeite ich nur bis zwölf Uhr, danach lerne ich für einen Kurs an der Volkshochschule.

Geld bekomme ich wenig. Dafür gibt es ein Ticket für Bus und Bahn und ein Mittagessen in der Küche des Heims. Meine Freunde fragen manchmal, ob ich das Jahr bereue. Das tue ich nicht. Nach dem Jahr möchte ich nicht ganz aufhören. Ich will einen Tag in der Woche bleiben und weiter Hunde begleiten, auch wenn ich dann wieder eine normale Stelle suche. Tiere brauchen Zeit, klare Worte und Menschen, die wiederkommen.`,
      example: {
        prompt: "Die Autorin verbringt ein Jahr in einem Tierheim.",
        correct: "richtig",
        explanation: "Sie beschreibt ihr freiwilliges Jahr im Tierheim Pfotenruh.",
      },
      items: [
        {
          prompt: "Sie wohnt während des Jahres im Tierheim.",
          correct: "falsch",
          explanation: "Sie hat ein Zimmer bei einer Familie drei Straßen weiter gemietet.",
        },
        {
          prompt: "Die Arbeit beginnt oft früh am Morgen.",
          correct: "richtig",
          explanation: "Ihr Dienst beginnt häufig um sieben Uhr.",
        },
        {
          prompt: "Sie darf Medikamente ohne Anleitung geben.",
          correct: "falsch",
          explanation: "Medikamente gibt sie nie allein, sondern nur nach Anleitung einer Fachkraft.",
        },
        {
          prompt: "Der Kontakt zu den Besuchern gefällt ihr.",
          correct: "richtig",
          explanation: "Sie schreibt, dass ihr der Kontakt zu den Besucherinnen und Besuchern besonders gefällt.",
        },
        {
          prompt: "Sie möchte nach dem Jahr sofort ganz aufhören.",
          correct: "falsch",
          explanation: "Sie will danach einen Tag in der Woche im Tierheim bleiben.",
        },
        {
          prompt: "Samstags kommen besonders viele Menschen.",
          correct: "richtig",
          explanation: "Samstags ist am meisten los, weil Familien Hunde anschauen.",
        },
      ],
    },
    t2: {
      a: {
        title: "Reparieren statt wegwerfen",
        body: `Im Bürgerhaus Süd öffnet einmal im Monat der Reparaturtreff seine Türen. Immer am ersten Samstag stellen Freiwillige Tische auf, legen Werkzeug aus und kochen Kaffee. Die Idee stammt von zwei Nachbarn, die vor drei Jahren keine Lust mehr auf volle Mülltonnen hatten. Inzwischen kommen an einem Vormittag oft dreißig Menschen mit kaputten Dingen.

Repariert wird kostenlos. Wer möchte, legt eine Spende in eine Blechdose, das Geld kauft neues Lötzinn, Leim und Ersatzkabel. Eine Rechnung gibt es nicht, und einen Anspruch auf Erfolg auch nicht. Die Helfer sind Rentner, eine Fahrradmechanikerin und zwei Studierende aus einem Technikverein. Sie erklären jeden Schritt laut, damit die Gäste das nächste Mal selbst etwas versuchen.

Mitbringen soll man den defekten Gegenstand und, wenn vorhanden, die Anleitung oder das Ladegerät. Gut klappt es bei Lampen, Toastern, Hosen mit offener Naht und Fahrrädern mit schlaffer Kette. Nicht angenommen werden nasse Telefone, große Möbel und Geräte, bei denen ein Sicherheitszeichen fehlt. Dafür ist die Werkstatt nicht versichert.

Wer um neun kommt, ist meist vor zwölf fertig. Ab zehn bildet sich eine Schlange, und nicht jedes Teil schafft es an diesem Tag. Was liegen bleibt, kann beim nächsten Treff wieder mitgebracht werden. Die Organisatoren bitten darum, vorher zu Hause zu prüfen, ob noch Garantie besteht. Ein Gerät im ersten Jahr gehört in den Laden, nicht auf den Reparaturtisch.

Der Treff will kein Ersatz für Fachgeschäfte sein. Er will zeigen, dass viele Schäden klein sind. Nebenbei entsteht Gespräch. Leute, die sich nur vom Hausflur kannten, stehen plötzlich gemeinsam über einem Wasserkocher. Genau das finden die Gründer fast so wichtig wie die gesparten Müllsäcke.`,
        items: [
          {
            prompt: "Was kostet eine Reparatur im Treff?",
            a: "einen festen Preis nach Gerät",
            b: "nichts, eine Spende ist freiwillig",
            c: "nur die Ersatzteile vom Händler",
            correct: "b",
            explanation: "Repariert wird kostenlos. Eine Spende ist möglich, aber keine Pflicht.",
          },
          {
            prompt: "Was soll man nach Möglichkeit mitbringen?",
            a: "die Anleitung oder das Ladegerät",
            b: "ein neues Gerät zum Vergleich",
            c: "eine Mitgliedskarte vom Bürgerhaus",
            correct: "a",
            explanation: "Erwünscht sind der defekte Gegenstand und, wenn vorhanden, Anleitung oder Ladegerät.",
          },
          {
            prompt: "Welche Dinge werden nicht repariert?",
            a: "Hosen mit offener Naht",
            b: "Fahrräder mit lockerer Kette",
            c: "nasse Telefone und große Möbel",
            correct: "c",
            explanation: "Nasse Telefone, große Möbel und Geräte ohne Sicherheitszeichen werden abgelehnt.",
          },
        ],
      },
      b: {
        title: "Nachts durchs Land, morgens am Berg",
        body: `Ab dem kommenden Fahrplan fährt der Nachtkurier der Nordbahn jedes Wochenende von Nordhafen nach Bergstedt. Der Zug verlässt den Hauptbahnhof freitags um 22 Uhr 40 und kommt samstags gegen 6 Uhr 10 an. Zurück geht es sonntags in der Nacht. Die Stadt wirbt damit, dass man eine Hotelübernachtung spart und den Samstag ganz in den Bergen hat.

Es gibt Liegewagen und normale Sitzwagen. In den Liegen teilen sich bis zu sechs Personen ein Abteil, Vorhänge gibt es, aber keine Türen mit Schloss. Wer allein fährt, kann ein Einzelabteil nur gegen Aufpreis buchen, und das auch nur, wenn noch Platz ist. Decken liegen bereit, Kissen muss man selbst mitnehmen oder im Zug für drei Euro kaufen.

Ein Frühstück ist nicht im Ticket enthalten. Ein kleiner Kiosk verkauft ab fünf Uhr Tee, Brötchen und Obst, solange der Vorrat reicht. Wer früher essen will, soll sich etwas von zu Hause einpacken. Die Bahn bittet außerdem, warme Speisen mit starkem Geruch zu Hause zu lassen, weil die Luft im Liegewagen steht.

Fahrräder sind erlaubt, kosten aber extra und müssen angemeldet werden. Im Winter fällt diese Buchung oft aus, weil die Haken vereisen und der Wagen dann nicht mitfährt. Die Bahn weist ehrlich darauf hin, dass der Zug in der kalten Jahreszeit häufig zwanzig bis vierzig Minuten Verspätung hat. Schnee auf der Strecke in den Mittelgebirgen ist der häufigste Grund.

Wer früh bucht, zahlt weniger als für einen Flug und einen frühen Transfer. Wer erst am Donnerstag schaut, findet oft nur noch Sitze. Die Nordbahn möchte im nächsten Jahr eine zweite Garnitur einsetzen. Dafür fehlen aber noch Gleise am Randbahnhof. Bis dahin bleibt der Nachtkurier ein Angebot für Leute, die planen können und leichte Verspätung akzeptieren.`,
        items: [
          {
            prompt: "Wann kommt der Nachtkurier in Bergstedt an?",
            a: "freitags um 22 Uhr 40",
            b: "samstags am späten Vormittag",
            c: "samstags gegen 6 Uhr 10",
            correct: "c",
            explanation: "Die Abfahrt in Nordhafen ist freitags um 22 Uhr 40, die Ankunft samstags gegen 6 Uhr 10.",
          },
          {
            prompt: "Was gilt für das Frühstück?",
            a: "Es ist im Ticket enthalten.",
            b: "Man kann ab fünf Uhr am Kiosk kaufen.",
            c: "Der Zug hat kein Essen und keine Getränke.",
            correct: "b",
            explanation: "Frühstück ist nicht inklusive. Ab fünf Uhr verkauft ein Kiosk Tee, Brötchen und Obst.",
          },
          {
            prompt: "Welches Problem nennt der Text für den Winter?",
            a: "Der Zug fährt im Winter gar nicht.",
            b: "Fahrräder und die Pünktlichkeit machen Schwierigkeiten.",
            c: "Einzelabteile sind im Winter billiger.",
            correct: "b",
            explanation: "Fahrradwagen fallen bei Vereisung oft aus, und der Zug hat im Winter häufig Verspätung.",
          },
        ],
      },
    },
    t3: {
      ads: [
        {
          id: "a",
          title: "Ton und Schale",
          body: "Im Atelier Lehm und Form lernen Erwachsene an acht Abenden, aus Ton Schalen und Becher zu formen. Der Kurs startet am 6. Mai um 18 Uhr 30 und kostet 96 Euro, der Ton ist im Preis. Vorkenntnisse brauchen Sie nicht. Eine Schürze liegt im Atelier bereit. Bitte melden Sie sich bis zum 28. April im Bürgerhaus an. Die Gruppe hat nur zwölf Plätze, danach gibt es eine Warteliste.",
        },
        {
          id: "b",
          title: "Chor für neue Stimmen",
          body: "Der Chor Klangbrücke sucht Erwachsene ohne Notenkenntnisse. Geprobt wird dienstags von 19 bis 20 Uhr 30 im Saal der Schule am Hafen. Im Dezember singen wir zwei Lieder beim Stadtlichtfest. Der Beitrag beträgt 40 Euro für das Halbjahr, Notenblätter gibt es von uns. Ein Vorsingen ist nicht nötig. Kommen Sie zum Schnupperabend am 12. Mai einfach vorbei.",
        },
        {
          id: "c",
          title: "Klettern in der Halle",
          body: "In der Kletterhalle Seilgut starten Anfänger montags um 18 Uhr. Sie lernen Sicherung, Knoten und den Weg an der Innenwand, draußen klettern wir in diesem Kurs nicht. Leihschuhe und Gurt kosten nichts extra, der Kurs selbst 120 Euro für sechs Abende. Bitte bringen Sie eng anliegende Kleidung mit. Ab 16 Jahren, maximal acht Personen. Anmeldung über die Halle.",
        },
        {
          id: "d",
          title: "Spanisch für den Herbst",
          body: "An der Volkshochschule beginnt am 4. Mai ein Spanischkurs der Stufe A2. Unterricht ist mittwochs von 17 Uhr 45 bis 19 Uhr 15, zehn Termine, 110 Euro. Wir üben Dialoge für Reisen, Einkäufe und Besuche bei Verwandten. Das Buch müssen Sie selbst kaufen, es kostet etwa 22 Euro. Der Kurs findet im Raum 3.04 statt. Online-Anmeldung bis eine Woche vorher.",
        },
        {
          id: "e",
          title: "Küche ohne Fleisch",
          body: "Im Kochstudio Blatt lernen Sie vier Gerichte ganz ohne Fleisch und Fisch. Der Kurs ist am 18. Mai von 16 bis 20 Uhr und kostet 75 Euro inklusive Zutaten. Sie kochen Suppe, einen Auflauf, ein Brot und ein Dessert und essen danach gemeinsam. Bitte sagen Sie Allergien bei der Anmeldung. Schürze und Behälter für Reste bringen Sie mit. Acht Plätze.",
        },
        {
          id: "f",
          title: "Porträts bei Tageslicht",
          body: "Der Fotokurs Blickfang zeigt, wie man Menschen am Fenster und im Park fotografiert. Zwei Samstage im Juni, jeweils 10 bis 14 Uhr, 89 Euro. Eine eigene Kamera ist nötig, das Handy reicht nicht, weil wir Blende und Zeit einstellen. Modelle kommen aus dem Kurs selbst. Ein Stativ können Sie leihen. Vorkenntnisse aus einem Grundkurs sind erwünscht, aber kein Abschluss.",
        },
        {
          id: "g",
          title: "Schwimmen für Erwachsene",
          body: "Im Stadtbad Nord üben Erwachsene, die unsicher im Wasser sind, jeden Donnerstag um 20 Uhr. Sechs Termine kosten 70 Euro. Wir beginnen im Nichtschwimmerbecken und gehen erst später auf die Bahn. Eine Badekappe ist Pflicht, eine Brille können Sie leihen. Der Kurs ist nicht für Kinder und nicht zur Rettungsschwimmerprüfung gedacht. Anmeldung an der Kasse des Bads bis zum 2. Mai.",
        },
        {
          id: "h",
          title: "Ruhe am Morgen",
          body: "Yoga ohne Geräte, dienstags und freitags von 7 bis 7 Uhr 45 im Raum über der Bibliothek. Sie brauchen nur bequeme Kleidung und eine Matte, Leihmatten liegen im Schrank. Der Monat kostet 36 Euro, ein Schnuppermorgen ist frei. Wir arbeiten mit ruhigen Haltungen und Atmung, nicht mit Sportgeräten und nicht mit Musik. Einstieg jederzeit, auch ohne Erfahrung. Maximal fünfzehn Personen.",
        },
        {
          id: "i",
          title: "Das eigene Rad richten",
          body: "In der Werkstatt Speiche lernen Sie an drei Abenden, Ihr eigenes Fahrrad zu pflegen. Wir üben Reifen, Bremse, Kette und Licht. Der Kurs kostet 65 Euro, Ersatzteile zahlen Sie selbst, wenn etwas kaputt ist. Werkzeug liegt bereit, bitte bringen Sie Ihr Rad mit in den Hof. Termine: 7., 14. und 21. Mai, jeweils 18 Uhr 30. Keine Reparatur von E-Bikes.",
        },
        {
          id: "j",
          title: "Salsa am Freitag",
          body: "Im Tanzhaus Paso gibt es freitags von 19 bis 20 Uhr 30 Salsa für Leute ohne Tanzerfahrung. Sie brauchen keine feste Partnerin und keinen Partner, wir wechseln. Bequeme Schuhe mit glatter Sohle sind wichtig, Sportschuhe bremsen zu stark. Acht Abende kosten 80 Euro. Der erste Abend kann einzeln für 12 Euro probiert werden. Anmeldung im Tanzhaus oder an der Abendkasse, solange Platz ist.",
        },
      ],
      example: {
        prompt: "Sie möchten Spanisch auffrischen, weil Sie im Herbst Verwandte besuchen.",
        correct: "d",
        explanation: "Anzeige d ist ein Spanischkurs A2 mit Dialogen für Reisen und Besuche bei Verwandten.",
      },
      items: [
        {
          prompt: "Sie möchten Ihr Fahrrad selbst pflegen können, nicht abgeben.",
          correct: "i",
          explanation: "Anzeige i bringt bei, das eigene Rad zu pflegen. Man bringt das Fahrrad mit.",
        },
        {
          prompt: "Sie singen gern und suchen eine Gruppe ohne Notenkenntnisse.",
          correct: "b",
          explanation: "Der Chor sucht Erwachsene ohne Notenkenntnisse und verlangt kein Vorsingen.",
        },
        {
          prompt: "Sie möchten früh am Morgen ruhig üben, ohne Sportgeräte.",
          correct: "h",
          explanation: "Das Yoga am Morgen arbeitet ohne Geräte, nur mit Haltung und Atmung.",
        },
        {
          prompt: "Sie möchten Gerichte ohne Fleisch kochen und danach gemeinsam essen.",
          correct: "e",
          explanation: "Im Kochstudio werden vier Gerichte ohne Fleisch gekocht und gemeinsam gegessen.",
        },
        {
          prompt: "Sie suchen am Sonntagvormittag einen Segelkurs für Ihr Kind.",
          correct: "0",
          explanation: "Keine Anzeige bietet Segeln, einen Sonntagvormittag oder einen Kurs für Kinder an.",
        },
        {
          prompt: "Sie möchten in der Halle klettern lernen, nicht im Freien.",
          correct: "c",
          explanation: "Die Kletterhalle übt an der Innenwand und klettert in diesem Kurs nicht draußen.",
        },
        {
          prompt: "Sie möchten aus Ton Schalen formen, auch ohne Erfahrung.",
          correct: "a",
          explanation: "Das Atelier formt Schalen und Becher aus Ton und verlangt keine Vorkenntnisse.",
        },
      ],
    },
    t4: {
      question: "Sollten Restaurants übrig gebliebenes Essen auf Wunsch in einer Box mitgeben müssen?",
      proposal:
        "In Nordhafen sollen Restaurants verpflichtet werden, Reste auf Wunsch der Gäste in einer Box mitzugeben. Die Box soll zum Preis der Mahlzeit gehören und nicht extra kosten. Wer nichts mitnehmen will, lässt die Reste wie bisher in der Küche. Die Stadt hofft, so weniger essbare Lebensmittel im Müll zu sehen.",
      example: {
        name: "Benno Albrecht",
        body: "Ich finde den Vorschlag richtig. Bei uns bleiben oft Beilagen übrig, und zu Hause wird daraus noch eine Mahlzeit. Wenn die Box im Preis ist, traut sich auch niemand, sie aus Höflichkeit abzulehnen. Die Küche muss nur saubere Dosen bereithalten. Das ist wenig Aufwand für weniger Müll.",
        correct: "ja",
        explanation: "Benno unterstützt die Pflicht und findet den Aufwand klein.",
      },
      comments: [
        {
          name: "Lena Vogt",
          body: "Ich stimme klar zu. In meiner Straße stehen abends die Tonnen voller Reis und Brot, das mittags noch gut war. Eine Box ändert die Menge nicht auf null, aber sie gibt Gästen eine einfache Möglichkeit. Wichtig ist, dass das Personal freundlich fragt und niemand erklären muss, warum er Reste mitnimmt. Wenn die Box im Preis steckt, wirkt es normal und nicht wie ein Bittgang. Genau so stelle ich mir die Regel vor.",
          correct: "ja",
          explanation: "Lena ist eindeutig für die Pflicht, weil sonst gutes Essen im Müll landet.",
        },
        {
          name: "Horst Bader",
          body: "Ich bin dagegen. Eine Pflicht bringt Hygieneprobleme, weil Soße in der Bahn ausläuft und die Dose am nächsten Tag zu warm in der Tasche liegt. Außerdem müssen kleine Lokale Dosen kaufen, lagern und spülen oder Berge von Pappe entsorgen. Das kostet Geld, auch wenn die Box angeblich inklusive ist. Gäste können selbst eine Dose mitbringen, wenn ihnen das wichtig ist. Dafür braucht es kein Gesetz und keine Kontrolle durch die Stadt.",
          correct: "nein",
          explanation: "Horst lehnt die Pflicht wegen Hygiene und Kosten für kleine Lokale ab.",
        },
        {
          name: "Aylin Demir",
          body: "Eigentlich stört mich, wenn die Stadt Restaurants vorschreibt, was mit dem Teller passiert. Ich nehme Reste selten mit, weil ich ungern mit einer Tüte durch die Stadt laufe. Trotzdem stimme ich dem Vorschlag zu. Zu viel gutes Essen landet im Müll, und eine kleine Box ändert das ohne großen Aufwand. Die Betriebe sollen die Box aber wirklich nicht extra berechnen, sonst wird der Abend für Gäste teurer. Also ja, aber bitte unkompliziert und ohne Formular.",
          correct: "ja",
          explanation: "Aylin ist zögernd, stimmt am Ende aber zu, wenn die Box nichts extra kostet.",
        },
        {
          name: "Piet Kramer",
          body: "Na wunderbar, dann wird aus jedem Gasthaus ein Verpackungsladen mit Öffnungszeiten für übrig gebliebene Nudeln. Ich setze mich doch hin, um dort zu essen, nicht um am nächsten Tag kalte Soße aus der Jackentasche zu löffeln. Wenn der Staat schon Boxen befiehlt, soll er gleich den Abwasch, das Trinkgeld und die Sitzzeit regeln. So eine Pflicht hilft niemandem. Sie macht die Rechnung länger und das Personal müde. Ich bin klar dagegen.",
          correct: "nein",
          explanation: "Piet lehnt den Vorschlag ironisch ab und will keine staatliche Verpackungspflicht.",
        },
        {
          name: "Sofia Martens",
          body: "Der Gedanke gegen Lebensmittelmüll ist gut, die Lösung finde ich falsch. Reste auf dem Teller sind oft schon angefasst oder mit Soße vermischt. Sinnvoller wäre, die Küche plant kleinere Portionen und gibt unberührte Speisen an Tafeln. Eine Box für jeden Gast erzeugt neuen Müll, wenn sie aus Plastik ist und nur einmal läuft. Ich würde die Pflicht ablehnen und stattdessen die Zusammenarbeit mit sozialen Einrichtungen fördern. Dafür spende ich lieber, als kaltes Essen nach Hause zu tragen.",
          correct: "nein",
          explanation: "Sofia will keine Mitgabepflicht, sondern kleinere Portionen und Spenden an Tafeln.",
        },
        {
          name: "Jonas Heller",
          body: "Ich bin dafür, und zwar aus der eigenen Woche. Nach dem Essen mit Kollegen bleibt bei mir fast immer die Hälfte der Beilage übrig. Bisher fragt kaum ein Lokal, und ich traue mich nicht, um Papier zu bitten. Wenn die Box selbstverständlich wäre, würde ich sie nutzen und am nächsten Mittag weniger neu kochen. Das spart Geld und Abfall. Die Regel muss für alle Betriebe gelten, sonst machen es nur die großen Ketten und die kleinen drücken sich.",
          correct: "ja",
          explanation: "Jonas unterstützt die Pflicht, weil er Reste oft mitnehmen möchte und sich bisher nicht traut.",
        },
        {
          name: "Ruth Steiner",
          body: "Ich sehe den Müll auch, aber eine Pflicht zur Box überzeugt mich nicht. Viele Gäste lassen die Dose dann doch in der Bahn liegen oder werfen sie ungeöffnet weg. Damit ist nichts gewonnen, nur die Verpackung ist neu. Besser finde ich, Restaurants bieten von sich aus kleinere Portionen an und schreiben das auf die Karte. Wer wenig Hunger hat, bestellt klein. Das braucht kein Gesetz. Ich stimme dem Vorschlag der Stadt deshalb nicht zu.",
          correct: "nein",
          explanation: "Ruth ist gegen die Pflicht und bevorzugt kleinere Portionen ohne Gesetz.",
        },
      ],
    },
    t5: {
      title: "Hausordnung des Wohnheims Eichenhof",
      body: `Das Wohnheim Eichenhof vermietet Zimmer an Studierende. Mit dem Vertrag gilt diese Hausordnung. Sie hängt in jeder Etage aus und liegt der Schlüsselübergabe bei.

Ruhezeit ist von 22 Uhr bis 7 Uhr. In dieser Zeit sind Musik, laute Gespräche auf dem Flur und der Gebrauch der Waschmaschine nicht erlaubt. Lernen in der eigenen Küche bleibt möglich, wenn die Tür zu ist. Beschwerden nimmt die Hausleitung am nächsten Werktag entgegen, nicht nachts über den Notruf des Hauses. Der Notruf ist nur für Feuer, Wasser und medizinische Notfälle.

Besuch ist willkommen. Übernachten darf eine Person höchstens zwei Nächte hintereinander und nur, wenn sie vorher an der Pforte genannt wird. Eine dritte Nacht ist auch bei Verwandten nicht möglich. Tagsüber können Gäste ohne Anmeldung in die Gemeinschaftsküche, das Zimmer selbst öffnet nur die Bewohnerin oder der Bewohner.

Jede Küche auf der Etage wird von den Personen genutzt, die dort wohnen. Wer kocht, spült am selben Tag sein Geschirr und wischt das Kochfeld. Stehen gelassene Töpfe räumt die Etage nach 24 Stunden in eine Kiste, danach wirft die Hausleitung sie am Freitag weg. Geschirr aus dem Gemeinschaftsschrank bleibt auf der Etage und geht nicht mit ins Zimmer.

Müll wird getrennt. Restmüll, Papier und Verpackung haben Tonnen im Hof. Glas gehört in den Container an der Straße, nicht in den Restmüll. Sperrige Kartons faltet man auseinander. Wer eine Tonne falsch füllt, kann von der Hausleitung zur Nachsortierung aufgefordert werden.

Der Zimmerschlüssel ist persönlich. Bei Verlust kostet der Ersatz 40 Euro, die Rechnung kommt mit der nächsten Miete. Die Hausleitung öffnet tagsüber einmal kostenlos, wenn jemand den Schlüssel vergessen hat. Ein zweites Mal im selben Monat ist kostenpflichtig. Schlüssel dürfen nicht an Gäste weitergegeben und nicht nachgemacht werden.`,
      items: [
        {
          prompt: "Was gilt in der Ruhezeit?",
          a: "Die Waschmaschine darf nicht laufen.",
          b: "Auch leises Lernen in der Küche ist verboten.",
          c: "Beschwerden gehen nachts an den Notruf.",
          correct: "a",
          explanation: "In der Ruhezeit ist die Waschmaschine verboten. Lernen bei geschlossener Tür bleibt erlaubt, der Notruf ist nur für echte Notfälle.",
        },
        {
          prompt: "Wie lange darf Besuch übernachten?",
          a: "eine Nacht, ohne Meldung",
          b: "so lange wie Verwandte möchten",
          c: "höchstens zwei Nächte, mit Meldung an der Pforte",
          correct: "c",
          explanation: "Höchstens zwei Nächte hintereinander, und die Person muss vorher an der Pforte genannt werden.",
        },
        {
          prompt: "Was passiert mit Geschirr, das stehen bleibt?",
          a: "Es wird sofort weggeworfen.",
          b: "Nach 24 Stunden kommt es in eine Kiste, freitags kann es entsorgt werden.",
          c: "Die Hausleitung spült es jeden Abend.",
          correct: "b",
          explanation: "Nach 24 Stunden räumt die Etage die Töpfe in eine Kiste. Am Freitag kann die Hausleitung sie wegwerfen.",
        },
        {
          prompt: "Was kostet ein verlorener Schlüssel?",
          a: "nichts, die Hausleitung öffnet immer kostenlos",
          b: "10 Euro, zahlbar an der Pforte",
          c: "40 Euro, mit der nächsten Miete",
          correct: "c",
          explanation: "Der Ersatz kostet 40 Euro und kommt mit der nächsten Miete. Einmaliges Öffnen am Tag ist kostenlos, der zweite Vorgang im Monat nicht.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "E-Mail an eine Freundin",
      situation: "Ihre Freundin Lea hat Ihnen beim Umzug in eine neue Wohnung geholfen. Schreiben Sie eine E-Mail an Lea.",
      bullets: [
        "Beschreiben Sie Ihre neue Wohnung.",
        "Bedanken Sie sich für die Hilfe beim Umzug.",
        "Laden Sie Lea zum Abendessen ein.",
      ],
      signals: [
        ["wohnung", "zimmer", "balkon", "hell", "küche", "lage"],
        ["danke", "vielen dank", "umzug", "kisten", "hilfe", "geholfen"],
        ["einlad", "essen", "abend", "kochen", "komm", "zeit"],
      ],
      structureHint: "Beginnen Sie mit einer Anrede und beenden Sie die E-Mail mit einem passenden Gruß.",
    },
    t2: {
      title: "Leben ohne Auto in der Stadt",
      situation: "Sie lesen den folgenden Eintrag im Gästebuch der Stadtzeitung. Schreiben Sie Ihre Meinung dazu.",
      post: {
        author: "Karim Ostermann",
        date: "4. April",
        time: "08:15",
        text: "Ohne Auto kann eine Familie in dieser Stadt nicht leben. Die Bahn fährt abends selten, und der Supermarkt liegt nicht an der Linie. Mit zwei Kindern, Sporttaschen und einem Wochenendbesuch bei den Großeltern ist das Fahrrad keine Lösung. Wer das Auto aus der Stadt drängen will, trifft die Familien und nicht die kurzen Wege der Singles. Ein Wagen vor der Tür bleibt für uns notwendig.",
      },
      signals: [
        ["meiner meinung", "ich finde", "ich denke", "nicht einverstanden", "anderer meinung", "stimme"],
        ["weil", "denn", "grund", "bahn", "bus", "familie", "kinder"],
        ["zum beispiel", "beispiel", "bei uns", "bei mir", "einmal", "zuletzt"],
        ["karim", "ostermann", "eintrag", "sie schreiben", "ihrem beitrag"],
      ],
    },
    t3: {
      title: "Nachricht an die Vermieterin",
      situation: "Die Heizung in Ihrer Wohnung ist kaputt. Schreiben Sie eine Nachricht an Ihre Vermieterin Frau Kraus.",
      bullets: [
        "Schreiben Sie, dass die Heizung nicht funktioniert.",
        "Beschreiben Sie kurz, was in der Wohnung kalt bleibt.",
        "Schlagen Sie eine Zeit für den Techniker vor.",
      ],
      signals: [
        ["heizung", "kaputt", "defekt", "funktioniert nicht", "geht nicht"],
        ["kalt", "wohnzimmer", "heizkörper", "zimmer", "nicht warm"],
        ["techniker", "termin", "uhr", "vormittag", "nachmittag", "montag", "dienstag"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Picknick für den Deutschkurs",
      boxTitle: "Picknick planen",
      situation: "Ihr Deutschkurs möchte bei schönem Wetter ein Picknick machen. Planen Sie das Picknick gemeinsam mit Ihrer Partnerin.",
      prompts: [
        "Ort (Wo soll das Picknick stattfinden?)",
        "Essen (Was bringen wir mit?)",
        "Spiele (Welche Spiele machen wir?)",
        "Regen (Was machen wir, wenn es regnet?)",
      ],
      partnerName: "Nora",
      opener: "Hallo! Schön, dass wir das Picknick für den Kurs planen. Ich hätte Lust auf den Stadtpark. Was meinst du?",
    },
    t2: {
      topicA: {
        id: "offline-urlaub",
        title: "Sollte man im Urlaub offline sein?",
        talk: [
          "Ich spreche heute über die Frage, ob man im Urlaub offline sein sollte. Zuerst sage ich, was ich damit meine. Danach erzähle ich von einem eigenen Urlaub, dann von der Situation in meiner Stadt. Am Ende nenne ich Vorteile, Nachteile und meine Meinung.",
          "Letzten Sommer war ich zehn Tage an der Ostsee. Das Handy blieb in der Tasche, Nachrichten habe ich nur abends gelesen. Am Anfang war das ungewohnt, ich habe oft auf die Uhr gesehen. Nach drei Tagen habe ich besser geschlafen und länger mit meinen Freunden geredet. Einmal habe ich den Weg ohne Karte nicht gefunden, das war stressig. Trotzdem war der Urlaub ruhiger als in anderen Jahren.",
          "In meiner Stadt sind viele Menschen auch im Urlaub erreichbar. Die Arbeit schickt Mails, und die Familie schreibt in die Gruppe. Manche Cafés werben schon mit einer Stunde ohne Bildschirm. In den Schulen gibt es Tage, an denen Jugendliche das Handy in einer Kiste lassen. Es ist also ein Thema, nicht nur etwas für den Strand.",
          "Ein Vorteil ist die Erholung. Man sieht mehr von dem Ort und ist weniger abgelenkt. Ein Nachteil ist die Sicherheit. Wer allein unterwegs ist, möchte ein Handy für Notfälle. Auch Fahrkarten und das Hotel sind oft digital. Ich finde deshalb eine mittlere Lösung gut. Das Handy bleibt für Notfälle und Tickets an, aber soziale Medien und die Arbeit haben Pause. So kommt man zur Ruhe und ist trotzdem nicht abgeschnitten. Vielen Dank fürs Zuhören.",
        ],
      },
      topicB: {
        id: "wg-allein",
        title: "Ist eine WG besser als allein wohnen?",
        talk: [
          "Mein Thema ist die Frage, ob eine WG besser ist als eine Wohnung allein. Ich stelle die Frage kurz vor, erzähle von meiner Erfahrung, beschreibe die Lage bei uns und sage dann, was dafür und was dagegen spricht.",
          "Ich habe zwei Jahre allein in einem kleinen Apartment gewohnt und wohne jetzt mit zwei Mitbewohnerinnen zusammen. Allein war es still, ich konnte lernen, wann ich wollte. Aber die Miete war hoch, und abends habe ich oft niemanden gesprochen. In der WG teilen wir uns Miete und Einkauf. Manchmal ist die Küche unordentlich, dann ärgere ich mich. Trotzdem esse ich öfter mit anderen und nicht vor dem Laptop.",
          "In meiner Stadt sind Wohnungen für eine Person teuer. Viele Studierende und auch Berufsanfänger suchen deshalb Zimmer in WGs. Es gibt Gruppen, in denen man Mitbewohner findet, und Wohnheime mit langen Listen. Familien wohnen eher allein oder zu zweit, weil sie mehr Ruhe brauchen. Alleinwohnen ist also auch eine Frage des Geldes und nicht nur des Charakters.",
          "Für die WG sprechen die niedrigeren Kosten und die Gesellschaft. Man hilft sich bei Formularen und beim Kochen. Dagegen sprechen Lärm, verschiedene Tageszeiten und der Streit um den Putzplan. Ich finde eine WG besser, solange die Menschen ähnlich leben und Regeln klar sind. Wer sehr unregelmäßig arbeitet oder viel Ruhe braucht, ist allein wohler. Für mich im Studium ist die WG die bessere Form. Danke für Ihre Aufmerksamkeit.",
        ],
      },
    },
    t3: {
      followups: {
        "offline-urlaub": "Sie haben gesagt, dass das Handy für Notfälle anbleiben soll. Wie lange schaffen Sie es selbst, nicht in die Nachrichten zu schauen?",
        "wg-allein": "Sie finden eine WG besser. Was macht man, wenn die Mitbewohner sehr laut sind und der Putzplan nicht funktioniert?",
      },
    },
  },
};
