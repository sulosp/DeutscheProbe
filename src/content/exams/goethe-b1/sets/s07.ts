import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

const hoeren: GoetheB1Set["hoeren"] = {
  t1: {
    example: {
      situation: "Sie hören eine Meldung im Verkehrsfunk.",
      speaker: { id: "bsp", name: "Frau Lotte Greve", gender: "f", role: "announcer" },
      scene: "radio",
      lines: [
        "Hier ist der Verkehrsfunk, Lotte Greve. Die Brücke am Nordring ist seit sechs Uhr in Richtung Hafen gesperrt, weil ein Gelenk an der Fahrbahn gerissen ist. Die Umleitung führt über die Hafenstraße und dauert etwa fünfzehn Minuten länger. Buslinie zwölf hält nicht an der Brücke, sondern an der Haltestelle Werfttor. Fußgänger kommen durch, und der Seitenweg für Radfahrer bleibt offen. Der Gegenverkehr in Richtung Stadt ist frei. Die Sperrung gilt voraussichtlich bis Donnerstag, nicht nur bis heute Mittag. Wer zur Frühschicht muss, sollte früher losfahren. Aktuelle Zeiten stehen auch in der App der Stadtwerke.",
      ],
      rf: {
        prompt: "Sie hören eine Meldung über eine gesperrte Brücke.",
        correct: "richtig",
        explanation: "Der Verkehrsfunk meldet die Sperrung der Brücke am Nordring.",
      },
      mc: {
        prompt: "Was ist gesperrt?",
        a: "die Brücke in Richtung Hafen",
        b: "der Gegenverkehr",
        c: "der Seitenweg für Radfahrer",
        correct: "a",
        explanation: "Gesperrt ist die Brücke Richtung Hafen. Gegenverkehr und Seitenweg bleiben frei.",
      },
    },
    texts: [
      {
        situation: "Sie hören eine Ansage des Theaters am Telefon.",
        speaker: { id: "a", name: "Herr Armin Quast", gender: "m", role: "announcer" },
        scene: "phone",
        lines: [
          "Theater am Kai, hier spricht Armin Quast von der Abendkasse. Ihre Karten für heute Abend um zwanzig Uhr können wir nicht einlösen, die Vorstellung fällt aus, weil die Hauptdarstellerin krank ist. Die Nachmittagsvorstellung um fünfzehn Uhr findet für ein anderes Publikum statt. Ihre Karten gelten nicht für diese Nachmittagsvorstellung. Sie gelten nächsten Dienstag für dieselbe Reihe, bitte kommen Sie eine halbe Stunde früher. Eine Erstattung gibt es nicht, auch nicht an der Kasse. Bitte rufen Sie bis morgen zurück, damit wir die Plätze für Dienstag freihalten. Wir bedauern die Absage und danken für Ihr Verständnis.",
        ],
        rf: {
          prompt: "Die Vorstellung heute Abend findet statt.",
          correct: "falsch",
          explanation: "Die Abendvorstellung fällt aus. Nur die Nachmittagsvorstellung spielt, aber für andere Karten.",
        },
        mc: {
          prompt: "Was gilt für die Karten von heute Abend?",
          a: "heute Abend um zwanzig Uhr",
          b: "nächsten Dienstag dieselbe Reihe",
          c: "die Nachmittagsvorstellung um fünfzehn Uhr",
          correct: "b",
          explanation: "Die Karten gelten nächsten Dienstag für dieselbe Reihe, nicht heute Abend und nicht am Nachmittag.",
        },
      },
      {
        situation: "Sie hören eine Durchsage im Kaufhaus.",
        speaker: { id: "b", name: "Frau Nia Berg", gender: "f", role: "announcer" },
        scene: "shop",
        lines: [
          "Achtung, eine Durchsage im Kaufhaus. Ein Kind sucht seine Eltern. Der Junge heißt Emil, er ist vier Jahre alt und trägt eine grüne Jacke und blaue Schuhe. Er wartet an der Information im Erdgeschoss, neben dem Plan des Hauses. Er ist nicht im Spielwarenladen im zweiten Stock, obwohl er dort gefunden wurde. Eine Frau mit rotem Schal bleibt bei ihm, bis die Eltern kommen. Bitte nicht den Ausgang sperren, das Kind ist in Sicherheit und weint nicht mehr. Wer Emil kennt, meldet sich nur an der Information, nicht an der Kasse und nicht beim Pförtner. Wir danken für Ihre Aufmerksamkeit.",
        ],
        rf: {
          prompt: "Sie hören eine Durchsage über ein Kind.",
          correct: "richtig",
          explanation: "Die Durchsage sucht die Eltern des Kindes Emil.",
        },
        mc: {
          prompt: "Wo sollen die Eltern hin?",
          a: "in den Spielwarenladen",
          b: "zum Ausgang",
          c: "an die Information im Erdgeschoss",
          correct: "c",
          explanation: "Emil wartet an der Information im Erdgeschoss. Der Spielwarenladen war nur der Fundort.",
        },
      },
      {
        situation: "Sie hören eine Nachricht des Trainers auf der Mailbox.",
        speaker: { id: "c", name: "Herr Bastian Krehl", gender: "m", role: "character", accent: "at" },
        scene: "phone",
        lines: [
          "Hallo, hier ist Bastian Krehl, euer Trainer von der Jugendmannschaft. Das Training am Freitag fällt aus, der Rasenplatz ist nach dem Regen gesperrt. Wir treffen uns stattdessen am Samstag um neun auf dem Nebenplatz, bitte mit Schienen und einer vollen Trinkflasche. Die Trikots bleiben zu Hause, wir spielen in den grauen Trainingshemden. Wer am Samstag nicht kann, schreibt mir bis heute Abend eine kurze Nachricht. Ich bin bis zwanzig Uhr erreichbar, danach bin ich im Zug. Die Fahrt zum Turnier nächsten Monat bleibt wie besprochen, nur dieses eine Training verschiebt sich. Kommt pünktlich, wir haben nur eine Stunde.",
        ],
        rf: {
          prompt: "Das Training findet am Freitag statt.",
          correct: "falsch",
          explanation: "Freitag fällt aus. Das Training ist am Samstag um neun.",
        },
        mc: {
          prompt: "Wann trainiert die Mannschaft jetzt?",
          a: "am Samstag um neun",
          b: "am Freitag",
          c: "bis zwanzig Uhr",
          correct: "a",
          explanation: "Der neue Termin ist Samstag um neun. Zwanzig Uhr ist nur die Erreichbarkeit des Trainers.",
        },
      },
      {
        situation: "Sie hören Tipps im Radio.",
        speaker: { id: "d", name: "Frau Meike Soltau", gender: "f", role: "announcer" },
        scene: "radio",
        lines: [
          "Kulturradio, Meike Soltau mit den Tipps für das Konzert am Samstag im Stadtpark. Die Band beginnt um neunzehn Uhr, der Einlass ist schon um achtzehn Uhr am Osttor. Der Eintritt ist frei. Eine Decke sollten Sie mitbringen, Stühle gibt es nicht, der Boden kann kühl sein. Bei Regen ziehen wir in die Halle neben dem Park, nicht ins Theater an der Promenade. Getränke verkauft ein Stand, eigenes Glas ist verboten, auch für Wasser. Die Zugabe dauert meist eine halbe Stunde. Kinder sitzen vorn auf der Wiese, Erwachsene bleiben auf den Wegen. Wir empfehlen die frühe Bahn, danach fahren die Busse nur noch selten.",
        ],
        rf: {
          prompt: "Sie hören Tipps für ein Theaterstück.",
          correct: "falsch",
          explanation: "Es geht um ein Konzert im Stadtpark. Das Theater ist nur der Ort, der bei Regen nicht genutzt wird.",
        },
        mc: {
          prompt: "Was sollen die Zuhörer mitbringen?",
          a: "Stühle",
          b: "eine Decke",
          c: "eigenes Glas",
          correct: "b",
          explanation: "Mitbringen soll man eine Decke. Stühle gibt es nicht, eigenes Glas ist verboten.",
        },
      },
      {
        situation: "Sie hören einen Wetterbericht für die Berge.",
        speaker: { id: "e", name: "Herr Reto Bachmann", gender: "m", role: "announcer", accent: "ch" },
        scene: "radio",
        lines: [
          "Bergwetter für die Alpen, hier Reto Bachmann. Oberhalb von zweitausend Metern gibt es heute Neuschnee, etwa zwanzig Zentimeter, die Gipfel bleiben weiß. Die Täler bleiben frei, dort ist es nass, aber ohne neue Schneedecke. Wanderungen auf die Gipfel empfehlen wir nicht, die Hütten sind trotzdem offen und bewirtschaftet. Lawinengefahr gilt in den Rinnen, nicht auf den präparierten Pisten im Tal. Der Wind auf den Graten ist stürmisch, Böen reißen an den Seilen. Morgen soll die Sonne zurückkommen, heute bleibt es grau und die Sicht ist kurz. Skifahrer brauchen Vorsicht an den Rändern. Spaziergänger im Tal können ihren Weg normal gehen.",
        ],
        rf: {
          prompt: "In den höheren Lagen gibt es Neuschnee.",
          correct: "richtig",
          explanation: "Oberhalb von zweitausend Metern fallen etwa zwanzig Zentimeter Neuschnee.",
        },
        mc: {
          prompt: "Was gilt heute für die Täler?",
          a: "Neuschnee auf die Gipfel",
          b: "Lawinengefahr in den Rinnen",
          c: "die Täler bleiben frei",
          correct: "c",
          explanation: "Die Täler bleiben frei. Neuschnee liegt auf den Gipfeln, Lawinengefahr in den Rinnen.",
        },
      },
    ],
  },
  t2: {
    situation: "Sie nehmen an einer Hofführung für Kinder und Lehrkräfte teil.",
    speaker: { id: "holt", name: "Frau Maren Holt", gender: "f", role: "character" },
    lines: [
      "Herzlich willkommen auf dem Hof Lindenacker. Ich bin Maren Holt und führe Sie heute über die Weiden, in den Stall und zum Schluss in den Hofladen. Die Führung ist für Kinder und Lehrkräfte gedacht, nicht als Ausflug nur für Eltern und auch nicht nur für Lehrkräfte ohne Klasse.",
      "Bitte schauen Sie auf die Uhr. Der Hofladen nimmt um zehn die ersten Gäste an, die eigentliche Führung beginnt um elf am Tor zum Kuhstall, und der Bus zurück zur Schule fährt um vierzehn vom Parkplatz. Wer um zehn schon da ist, kann draußen warten, der Stall ist vorher noch in Ruhe.",
      "Mit den Kindern füttern wir die Kühe, aber nur mit dem Heu, das ich austeile. Traktor fahren dürfen die Kinder nicht, der Trecker bleibt stehen und wird nur erklärt. Käse selbst pressen bieten wir in dieser kurzen Führung nicht an, das wäre ein eigener Kurs am Nachmittag für Erwachsene.",
      "Lehrkräfte bringen bitte festes Schuhwerk mit, Gummistiefel sind ideal, auf dem Hof ist es auch bei Sonne matschig. Stiefel leihen können wir nicht, die Größen reichen nicht für eine ganze Klasse. Ein Mittagessen ist nicht inklusive. Wer Hunger hat, kauft im Laden Brot und Apfelsaft, oder die Klasse bringt Dosen von zu Hause mit.",
      "Jetzt zur wichtigsten Regel unseres Service: Tiere nur mit der Führung anfassen, nie allein und nie von hinten. Hunde ohne Leine haben hier nichts zu suchen, am besten bleiben Hunde zu Hause, auch kleine. Äpfel vom Boden mitnehmen ist nicht erlaubt, die Früchte gehören zur Ernte und nicht in die Jackentasche.",
      "Im Stall erkläre ich, warum die Kühe Hörner haben und wie oft sie gemolken werden. Die Kinder dürfen die Namen der Tiere vorlesen, die Tafeln hängen an den Boxen. Bitte nicht rennen, die Tiere erschrecken leicht, und ein ruhiger Ton ist Teil der Höflichkeit auf dem Hof.",
      "Danach gehen wir zum Gemüsefeld. Wir zeigen Möhren, Lauch und eine Fläche, die gerade brachliegt, damit der Boden sich erholt. Die Lehrkräfte bekommen ein Blatt mit drei Fragen für den Unterricht am nächsten Tag. Die Antworten stehen nicht auf dem Blatt, die Kinder sollen sie hier hören.",
      "Zum Schluss gibt es zehn Minuten im Hofladen. Honig, Eier und Saft kann man kaufen, das Geld bitte passend, wir haben wenig Wechselgeld. Eine Kollegin packt ein, ich bleibe bei der Gruppe an der Tür. Wer etwas für die Schulküche bestellen will, nimmt die Liste mit und schickt sie später.",
      "Wenn jemand sich unwohl fühlt, sagen Sie mir Bescheid, die Bank unter der Linde ist ein ruhiger Platz. Toiletten sind neben dem Laden, nicht im Stall. Ich freue mich auf Ihre Fragen und auf eine Gruppe, die zuhört, bevor sie fotografiert.",
    ],
    items: [
      {
        prompt: "Für wen ist die Führung gemacht?",
        a: "nur für Lehrkräfte",
        b: "nur für Eltern",
        c: "für Kinder und Lehrkräfte",
        correct: "c",
        explanation: "Frau Holt sagt, die Führung sei für Kinder und Lehrkräfte.",
      },
      {
        prompt: "Wann beginnt die Führung am Stall?",
        a: "um zehn",
        b: "um elf",
        c: "um vierzehn",
        correct: "b",
        explanation: "Um zehn öffnet der Laden, um elf beginnt die Führung, um vierzehn fährt der Bus.",
      },
      {
        prompt: "Was dürfen die Kinder auf dem Hof tun?",
        a: "Kühe füttern",
        b: "Traktor fahren",
        c: "Käse selbst pressen",
        correct: "a",
        explanation: "Die Kinder füttern die Kühe mit Heu. Trecker und Käsepressen sind nicht Teil der Führung.",
      },
      {
        prompt: "Was sollen die Lehrkräfte mitbringen?",
        a: "Stiefel leihen",
        b: "ein Mittagessen inklusive",
        c: "festes Schuhwerk",
        correct: "c",
        explanation: "Sie sollen festes Schuhwerk mitbringen. Leihen geht nicht, Essen ist nicht inklusive.",
      },
      {
        prompt: "Welche Regel gilt bei den Tieren?",
        a: "Hunde ohne Leine",
        b: "Tiere nur mit der Führung anfassen",
        c: "Äpfel vom Boden mitnehmen",
        correct: "b",
        explanation: "Tiere darf man nur zusammen mit der Führung anfassen. Hunde ohne Leine und Äpfel vom Boden sind verboten.",
      },
    ],
  },
  t3: {
    situation: "Sie stehen an einer Bushaltestelle in Graz und hören ein Gespräch zwischen einer Mutter und einem Lehrer.",
    speakers: [
      { id: "sutter", name: "Frau Sutter", gender: "f", role: "character" },
      { id: "aigner", name: "Herr Aigner", gender: "m", role: "character", accent: "at" },
    ],
    lines: [
      { speaker: "sutter", text: "Guten Tag, Herr Aigner. Gut, dass ich Sie hier treffe. Ich wollte noch einmal wegen des Schüleraustauschs meiner Tochter Lena fragen, bevor der Bus kommt." },
      { speaker: "aigner", text: "Guten Tag, Frau Sutter. Der Austausch mit der Partnerschule in Lübeck beginnt im Mai, nicht schon in den Osterferien. Lena ist auf der Liste, der Platz ist sicher." },
      { speaker: "sutter", text: "Im Mai, gut. Ich dachte, die Abreise sei am Montag nach den Ferien. In meinem Kalender steht das noch so." },
      { speaker: "aigner", text: "Der Montag war nur ein Vorschlag der Elternrunde. Die Abreise ist am Mittwoch, früh um sieben am Hauptbahnhof, nicht an dieser Haltestelle." },
      { speaker: "sutter", text: "Fahre ich mit, oder bleibt die Begleitung bei der Schule? Lena ist erst vierzehn, ich wäre ungern ganz außen vor." },
      { speaker: "aigner", text: "Sie fahren nicht mit. Ich bringe die Gruppe selbst zum Bahnhof und fahre auch im Zug mit, zusammen mit Frau Kolb. Zwei Lehrkräfte reichen." },
      { speaker: "sutter", text: "Dann packe ich wenigstens den Koffer. Wir hatten zuerst ein Hotel für alle Kinder geplant, mit Frühstück im Haus." },
      { speaker: "aigner", text: "Aus dem Hotel wird nichts. Jedes Kind wohnt bei einer Gastfamilie. Lenas Familie hat schon geschrieben, ein kurzer Brief mit einem Foto vom Garten." },
      { speaker: "sutter", text: "Das beruhigt mich. Wie lange bleiben die Kinder, drei Tage oder länger? Drei Tage hatte ich im Kopf, weil das Wochenende kurz ist." },
      { speaker: "aigner", text: "Drei Tage wären zu knapp für die Schule dort. Die Rückkehr ist nach zehn Tagen, am übernächsten Freitag, wieder hier in Graz am Abend." },
      { speaker: "sutter", text: "Zehn Tage, verstanden. Muss Lena Taschengeld in bar mitnehmen, oder reicht eine Karte?" },
      { speaker: "aigner", text: "Etwas Bargeld ja, etwa fünfzig Euro, für kleine Dinge. Die Karte funktioniert, aber nicht jeder Bäcker nimmt sie. Das Essen zahlt die Gastfamilie." },
      { speaker: "sutter", text: "Und das Handy? Darf sie es immer anlassen, damit ich abends anrufen kann?" },
      { speaker: "aigner", text: "Abends ja, eine halbe Stunde. Tagsüber bleibt es im Rucksack, die Partnerschule wünscht das so. Ich sammle die Geräte nicht ein." },
      { speaker: "sutter", text: "Einverstanden. Wer sagt Lena, in welcher Familie sie schläft, Sie oder die Schule in Lübeck?" },
      { speaker: "aigner", text: "Ich gebe ihr am Mittwoch den Zettel mit Namen und Adresse. Die Familie holt sie am Bahnhof in Lübeck ab, nicht wir im Hotel, das es ja nicht gibt." },
      { speaker: "sutter", text: "Gut. Ich komme am Mittwoch trotzdem mit zum Bahnhof, nur zum Abschied, und fahre dann wieder nach Hause." },
      { speaker: "aigner", text: "Das dürfen Sie gern. Der Zug fährt um sieben Uhr vierzig. Bitte seien Sie zwanzig Minuten vorher da, der Bahnsteig ist lang." },
      { speaker: "sutter", text: "Werde ich. Und wenn Lena krank wird, rufen Sie mich an, nicht nur die Gastmutter?" },
      { speaker: "aigner", text: "Zuerst rufe ich Sie an, danach die Gastfamilie, falls sie es noch nicht weiß. Ihre Nummer steht ganz oben auf dem Bogen." },
      { speaker: "sutter", text: "Danke. Dann sehe ich Sie am Mittwoch am Bahnhof, nicht schon am Montag, und nicht hier an der Haltestelle." },
      { speaker: "aigner", text: "Genau so. Der Bus kommt gerade. Einen schönen Tag noch, Frau Sutter, und grüßen Sie Lena von mir." },
    ],
    items: [
      {
        prompt: "Der Austausch beginnt im Mai.",
        correct: "richtig",
        explanation: "Herr Aigner sagt, der Austausch beginne im Mai, nicht in den Osterferien.",
      },
      {
        prompt: "Frau Sutter fährt mit der Gruppe im Zug mit.",
        correct: "falsch",
        explanation: "Herr Aigner fährt mit. Die Mutter kommt nur zum Abschied an den Bahnhof.",
      },
      {
        prompt: "Die Gastfamilie hat der Schülerin schon geschrieben.",
        correct: "richtig",
        explanation: "Die Familie hat einen Brief mit einem Foto geschickt.",
      },
      {
        prompt: "Die Abreise ist am Montag.",
        correct: "falsch",
        explanation: "Der Montag war nur ein Vorschlag. Die Abreise ist am Mittwoch.",
      },
      {
        prompt: "Die Kinder wohnen in einem Hotel.",
        correct: "falsch",
        explanation: "Ein Hotel war geplant, tatsächlich wohnt jedes Kind bei einer Gastfamilie.",
      },
      {
        prompt: "Der Lehrer bringt die Gruppe zum Bahnhof.",
        correct: "richtig",
        explanation: "Herr Aigner bringt die Gruppe selbst zum Bahnhof und fährt mit.",
      },
      {
        prompt: "Die Kinder bleiben nur drei Tage.",
        correct: "falsch",
        explanation: "Die Rückkehr ist nach zehn Tagen, nicht nach drei.",
      },
    ],
  },
  t4: {
    situation: "Sie hören eine Diskussion im Radio. Die Sendung heißt Bildung live und fragt, ob Hausaufgaben abgeschafft werden sollen.",
    speakers: [
      { id: "mod", name: "Herr Nils Faber", gender: "m", role: "moderator" },
      { id: "dorn", name: "Frau Heike Dorn", gender: "f", role: "guest" },
      { id: "yildiz", name: "Herr Cem Yildiz", gender: "m", role: "guest" },
    ],
    options: [
      { id: "a", label: "Herr Faber" },
      { id: "b", label: "Frau Dorn" },
      { id: "c", label: "Herr Yildiz" },
    ],
    example: {
      prompt: "An den Aufgaben nach der Schule sieht man, wer den Stoff noch nicht kann.",
      correct: "b",
      explanation: "Frau Dorn sagt, sie erkenne an den Hausaufgaben, wer den Stoff nicht verstanden hat.",
    },
    lines: [
      { speaker: "mod", text: "Guten Abend zu Bildung live. Ich bin Nils Faber. Heute fragen wir, ob Schulen die Hausaufgaben abschaffen sollen. Eine erste Zahl: Schülerinnen und Schüler verbringen nach einer Elternumfrage im Schnitt fünfundvierzig Minuten am Tag mit Aufgaben nach dem Unterricht. Bei mir sind die Lehrerin Heike Dorn und der Vater Cem Yildiz, dessen Sohn in der siebten Klasse ist." },
      { speaker: "dorn", text: "Danke. Ich gebe ungern viel auf, aber ich sehe an den Hausaufgaben, wer den Stoff nicht verstanden hat. Im Unterricht nickt fast jeder. Zu Hause, allein mit drei Aufgaben, zeigt sich die Lücke. Ohne diese Rückmeldung unterrichte ich am nächsten Tag ins Leere." },
      { speaker: "yildiz", text: "Bei uns ist der Abend schon voll. Training, Essen, und dann noch die Mappe. Nach der Schule bleibt kaum freie Zeit, in der mein Sohn einfach Kind sein kann. Fünfundvierzig Minuten klingen kurz, bei uns werden daraus oft neunzig, weil er feststeckt und ich daneben sitze." },
      { speaker: "mod", text: "Herr Yildiz, Sie sprechen von neunzig Minuten. Ich lege eine zweite Zahl dazu. An einer Schule im Norden lief zwei Jahre lang ein Versuch ganz ohne Hausaufgaben. Die Noten blieben im Schnitt gleich, die Streitereien zu Hause wurden weniger. Frau Dorn, überzeugt Sie das?" },
      { speaker: "dorn", text: "Ein Versuch über zwei Jahre ist ernst, und gleiche Noten freuen mich. Trotzdem vermisse ich in so einem Modell die kurze Kontrolle. Ich wäre bereit, Arbeitsblätter zu streichen. Eine kleine Leseaufgabe zu Hause kann bleiben, zehn Minuten, ohne Note, nur damit die Sprache nicht abreißt." },
      { speaker: "yildiz", text: "Lesen ja, Arbeitsblätter nein. Was mich belastet, ist etwas anderes. Eltern müssen zu Hause Unterricht ersetzen, obwohl sie den Stoff von früher nicht mehr können oder spät aus der Schicht kommen. Ich bin kein Lehrer, und ich will um acht Uhr abends keiner sein." },
      { speaker: "mod", text: "Punkt eins, die Zeit. Punkt zwei, der Versuch von zwei Jahren. Punkt drei ist die Lage der Eltern. Dreißig Prozent der Befragten sagen, sie fühlen sich mit den Aufgaben überfordert. Das ist meine dritte Zahl, Herr Yildiz, sie passt zu dem, was Sie gerade beschreiben." },
      { speaker: "yildiz", text: "Genau diese dreißig Prozent kenne ich vom Elternabend. Am Wochenende soll die Schule aufhören. Samstag gehört bei uns dem Sport und der Familie, nicht der Mappe. Wenn freitags noch Aufgaben für Montag kommen, ist von Freizeit nur der Sonntagvormittag übrig, und der ist oft schon verplant." },
      { speaker: "dorn", text: "Am Wochenende gebe ich nichts auf, das ist bei mir schon so. Unter der Woche brauche ich aber eine Spur. Wer alles in den Vormittag presst, braucht längere Tage oder mehr Personal. Beides habe ich nicht, auch wenn ich die Müdigkeit der Familien ernst nehme." },
      { speaker: "mod", text: "Wir haben in der Stadt vier Schulen, die das Modell prüfen wollen, nicht nur die eine aus dem Norden. Vier ist die nächste Zahl. Sollen die vier einfach aufhören, Aufgaben zu geben, oder brauchen sie etwas statt der Mappe?" },
      { speaker: "dorn", text: "Sie brauchen Lernzeiten am Nachmittag im Haus, mit einer Aufsicht, die nicht die Mutter ist. Dann kann die kurze Übung in der Schule bleiben und das Wohnzimmer wird frei. Das ist kein Verbot von Lernen, es ist ein anderer Ort." },
      { speaker: "yildiz", text: "Eine Lernzeit bis fünfzehn Uhr würde uns retten. Danach wäre der Abend wirklich frei, und ich müsste nicht mehr erklären, was ein Bruch ist. Dafür zahle ich gern denselben Beitrag, den ich jetzt für Nachhilfe ausgebe, wenn die Schule das selbst anbietet." },
      { speaker: "mod", text: "Nachhilfe ist ein eigenes Thema. In der Umfrage zahlen zwanzig Prozent der Familien regelmäßig dafür. Schon wieder eine Zahl, diesmal zwanzig. Verschwindet die Nachhilfe, wenn die Hausaufgaben verschwinden, oder wächst sie dann woanders?" },
      { speaker: "yildiz", text: "Sie wächst, wenn die Schule die Lücken nicht selbst schließt. Ich habe ein Jahr lang bezahlt, damit jemand in Ruhe mit ihm übt, weil ich nach der Arbeit zu ungeduldig bin. Das ist kein Ruhmesblatt, das ist Alltag." },
      { speaker: "dorn", text: "Ungeduld zu Hause kenne ich aus den Elterngesprächen. Deshalb will ich die schwere Übung nicht an den Küchentisch legen. Eine kleine Leseaufgabe bleibt meine Grenze. Alles, was korrigiert werden muss, gehört in meine Stunde, nicht in Ihren Feierabend." },
      { speaker: "mod", text: "Ich höre von Frau Dorn eine Grenze und von Herrn Yildiz ein klares Wochenende. Bevor wir schließen, noch die Frage der Ferien. In den Ferien geben manche Kolleginnen Aufgaben mit. Ist das bei Ihnen so?" },
      { speaker: "dorn", text: "In den Ferien nie. Wer in den Ferien übt, tut das freiwillig mit einem Buch, nicht mit einem Arbeitsblatt von mir. Die Pflicht hat dort Pause, sonst ist der erste Schultag schon wieder müde." },
      { speaker: "yildiz", text: "Das höre ich gern. Ferien ohne Mappe haben wir schon. Ich wünsche mir denselben Ton für den Samstag und für den Abend nach zwanzig Uhr. Dann kann ich den Vorschlag mittragen, auch wenn nicht jede Aufgabe aus der Welt ist." },
      { speaker: "mod", text: "Eine letzte Zahl noch, diesmal aus der Grundschule. In der dritten Klasse sind es nach derselben Umfrage noch etwa zwanzig Minuten am Tag, nicht fünfundvierzig. Ich frage Sie, ob man dort anders entscheiden sollte als in der siebten Klasse." },
      { speaker: "dorn", text: "In der Grundschule üben Kinder das Lesen überhaupt erst. Dort kann eine kurze Aufgabe zu Hause sinnvoller sein als bei Jugendlichen, die schon den ganzen Vormittag sitzen. Ich unterrichte die älteren Jahrgänge und würde die beiden Altersstufen nicht über einen Kamm scheren." },
      { speaker: "yildiz", text: "Meine jüngere Tochter ist in der dritten Klasse und hat wenig auf. Das spüren wir als Entlastung, nicht als Mangel. Wenn die Großen ähnlich knapp üben würden, wäre der Abend bei uns friedlicher, und niemand müsste um neun noch Brüche erklären." },
      { speaker: "mod", text: "Zum Schluss die Zahlen in einer Reihe: fünfundvierzig Minuten im Schnitt, ein Versuch über zwei Jahre, dreißig Prozent überforderte Eltern, vier Schulen in der Stadt, zwanzig Prozent mit Nachhilfe, und zwanzig Minuten in der dritten Klasse. Ob die Mappe bleibt, entscheidet nicht diese Sendung. Danke Ihnen beiden und gute Nacht." },
    ],
    items: [
      {
        prompt: "Nach der Schule bleibt für viele noch eine längere Arbeitszeit.",
        correct: "a",
        explanation: "Herr Faber nennt im Schnitt fünfundvierzig Minuten Aufgaben am Tag.",
      },
      {
        prompt: "Der Nachmittag und der Abend sind für Kinder schon ohne Schule dicht gefüllt.",
        correct: "c",
        explanation: "Herr Yildiz sagt, nach der Schule bleibe kaum freie Zeit.",
      },
      {
        prompt: "Eine Schule hat längere Zeit ganz auf Hausaufgaben verzichtet.",
        correct: "a",
        explanation: "Herr Faber berichtet von einem Versuch über zwei Jahre ohne Hausaufgaben.",
      },
      {
        prompt: "Ein kurzes Lesen zu Hause wäre auch ohne Arbeitsblätter sinnvoll.",
        correct: "b",
        explanation: "Frau Dorn möchte Arbeitsblätter streichen, eine kleine Leseaufgabe aber behalten.",
      },
      {
        prompt: "Mütter und Väter sollen abends nicht die Rolle der Lehrkraft übernehmen.",
        correct: "c",
        explanation: "Herr Yildiz kritisiert, dass Eltern zu Hause Unterricht ersetzen müssen.",
      },
      {
        prompt: "Ein beträchtlicher Teil der Eltern kommt mit den Aufgaben nicht gut zurecht.",
        correct: "a",
        explanation: "Herr Faber nennt dreißig Prozent, die sich überfordert fühlen.",
      },
      {
        prompt: "Der Samstag sollte frei von schulischen Pflichten sein.",
        correct: "c",
        explanation: "Herr Yildiz sagt, am Wochenende solle die Schule aufhören.",
      },
      {
        prompt: "Üben kann in der Schule am Nachmittag stattfinden, nicht im Wohnzimmer.",
        correct: "b",
        explanation: "Frau Dorn schlägt Lernzeiten am Nachmittag in der Schule vor.",
      },
    ],
  },
};

const lesen: GoetheB1Set["lesen"] = {
  t1: {
    title: "Ein Jahr ohne eigenes Auto",
    body: "Im letzten März habe ich den Schlüssel meines Autos an meinen Bruder gegeben und mir vorgenommen, zwölf Monate ohne eigenes Fahrzeug auszukommen. Den Führerschein habe ich behalten, er liegt weiter in der Schublade. Verkauft habe ich den Wagen nicht sofort, er stand bei meinem Bruder und ist erst im Winter auf seinen Namen umgeschrieben worden.\n\nDer Sommer war leicht. Ich bin mit dem Rad zur Arbeit gefahren, acht Kilometer, und habe den Zug genommen, wenn es geregnet hat. Der Winter war am schwierigsten. An drei Tagen lag so viel Schnee, dass das Rad im Keller blieb und ich zu Fuß zur Haltestelle gestapft bin. Ein Taxi habe ich einmal genommen, als ich Fieber hatte, nicht als Gewohnheit.\n\nFür einen Schrank und später für einen Waschtrockner habe ich zweimal ein Auto aus der gemeinsamen Flotte gebucht, jeweils für zwei Stunden. Mehr war nicht nötig. Ich bin also nicht das ganze Jahr nur mit dem Fahrrad unterwegs gewesen. Zug, Straßenbahn und diese zwei Buchungen gehörten dazu.\n\nGeld gespart habe ich, aber weniger, als ich gehofft hatte. Die Bahnkarte war teuer, die Werkstattrechnung fehlte dafür ganz. Nerven gespart habe ich mehr als Euro. Ich will mir nicht sofort wieder ein Auto kaufen. Wenn ich eines brauche, buche ich es für den Tag und gebe es abends zurück. Freunde haben zuerst gelacht und dann nach der Bahnkarte gefragt. Ein Kollege ist zweimal mit mir gefahren, weil sein Wagen in der Werkstatt stand, und hat gesagt, der Umstieg sei weniger dramatisch als gedacht. Ich vermisse das Auto vor allem sonntags außerhalb der Stadt, wenn die Busse nur alle zwei Stunden fahren. Dafür vermisse ich nicht die Suche nach einem Parkplatz vor dem Büro. Der Fahrradkeller im Haus ist eng, aber er reicht, seit ich einen Haken dazu gemietet habe. Wer dasselbe versuchen will, sollte die Bahnkarte vor dem ersten Schneetag kaufen und nicht erst, wenn die Reifen schon platzen.",
    example: {
      prompt: "Der Text handelt von einem Jahr ohne eigenes Auto.",
      correct: "richtig",
      explanation: "Die Autorin beschreibt zwölf Monate ohne eigenes Fahrzeug.",
    },
    items: [
      {
        prompt: "Sie hat zwölf Monate auf ein eigenes Auto verzichtet.",
        correct: "richtig",
        explanation: "Sie hat sich zwölf Monate ohne eigenes Fahrzeug vorgenommen und beschreibt dieses Jahr.",
      },
      {
        prompt: "Im Winter fiel ihr das Leben ohne Auto am schwersten.",
        correct: "richtig",
        explanation: "Sie schreibt, der Winter sei am schwierigsten gewesen.",
      },
      {
        prompt: "Sie hat den Führerschein abgegeben.",
        correct: "falsch",
        explanation: "Den Führerschein hat sie behalten. Abgegeben hat sie den Autoschlüssel.",
      },
      {
        prompt: "Für große Geräte hat sie zweimal ein geteiltes Auto genutzt.",
        correct: "richtig",
        explanation: "Schrank und Waschtrockner hat sie mit zwei Buchungen aus der Flotte transportiert.",
      },
      {
        prompt: "Sie ist das ganze Jahr ausschließlich mit dem Fahrrad gefahren.",
        correct: "falsch",
        explanation: "Sie nutzte auch Zug, Straßenbahn, einmal ein Taxi und zweimal ein geteiltes Auto.",
      },
      {
        prompt: "Sie möchte sich bald wieder ein eigenes Auto kaufen.",
        correct: "falsch",
        explanation: "Sie will nicht sofort wieder ein Auto kaufen, sondern bei Bedarf eines für den Tag buchen.",
      },
    ],
  },
  t2: {
    a: {
      title: "Lesepaten in der Grundschule",
      body: "An der Schule am Stadtpark lesen seit zwei Jahren Erwachsene einmal in der Woche mit Kindern, die zu Hause wenig vorgelesen bekommen. Die Paten sind keine Lehrkräfte. Sie kommen aus Büros, aus dem Ruhestand und aus der Nachbarschaft. Eine Stunde dauert vierzig Minuten, immer dienstags in der dritten Stunde, in einem kleinen Raum neben der Bibliothek.\n\nKoordiniert wird das von Herrn Pavel. Er sagt, das Wichtigste sei Verlässlichkeit. Wer zusagt, kommt zwölf Wochen lang, danach kann man pausieren. Ein Polizeiliches Führungszeugnis ist Pflicht, ein Studium nicht. Die Kinder suchen sich das Buch oft selbst aus, der Pate liest nicht vor, sondern hört zu und stellt zwei Fragen.\n\nDie Schulleitung möchte das Angebot auf den Donnerstag ausweiten, hat aber noch zu wenige Personen. Eltern dürfen mitmachen, allerdings nicht beim eigenen Kind, damit die Stunde kein verlängertes Wohnzimmer wird. Im letzten Halbjahr haben die beteiligten Kinder lauter und länger gelesen, sagt die Klassenlehrerin. Noten gibt es dafür nicht. Wer Pate werden will, kommt zuerst zu einem Abend, an dem eine Stunde gezeigt wird, und entscheidet danach. Die Bücher stehen in einer Kiste mit großen Buchstaben und kurzen Kapiteln, damit niemand ein zu schweres Buch erwischt. Pavel notiert nur den Vornamen des Kindes und den Wochentag, keine Noten und keine Diagnosen. Einmal im Halbjahr gibt es Kaffee für die Paten, mehr Dank erwartet niemand. Zwei Personen sind im letzten Jahr ausgestiegen, weil der Dienstag mit der Schicht kollidierte, nicht weil die Kinder schwierig waren. Die Schule hofft auf Menschen, die ruhig zuhören können, auch wenn ein Satz dreimal kommt.",
      items: [
        {
          prompt: "Was sind die Lesepaten von Beruf?",
          a: "Sie sind allesamt Lehrkräfte der Schule.",
          b: "Sie kommen aus verschiedenen Bereichen, nicht aus dem Kollegium.",
          c: "Sie sind ausschließlich Schüler der Oberstufe.",
          correct: "b",
          explanation: "Die Paten sind keine Lehrkräfte, sondern kommen aus Büros, Ruhestand und Nachbarschaft.",
        },
        {
          prompt: "Was müssen neue Paten mitbringen?",
          a: "Ein abgeschlossenes Studium.",
          b: "Eine Note der Klassenlehrerin.",
          c: "Ein Führungszeugnis und die Zusage für zwölf Wochen.",
          correct: "c",
          explanation: "Pflicht sind Führungszeugnis und Verlässlichkeit über zwölf Wochen. Ein Studium ist nicht nötig.",
        },
        {
          prompt: "Warum lesen Eltern nicht mit dem eigenen Kind?",
          a: "Damit die Stunde nicht wie zu Hause weitergeht.",
          b: "Weil Eltern das Gebäude nicht betreten dürfen.",
          c: "Weil die Kinder nur am Donnerstag Zeit haben.",
          correct: "a",
          explanation: "Eltern dürfen kommen, aber nicht zum eigenen Kind, damit es kein verlängertes Wohnzimmer wird.",
        },
      ],
    },
    b: {
      title: "Der Garten hinter der Turnhalle",
      body: "Hinter der alten Turnhalle lag jahrelang eine Rasenfläche, die niemand nutzte. Im Frühjahr hat eine Gruppe aus der Siedlung dort einen Gemeinschaftsgarten eröffnet. Zwanzig Beete sind vergeben, fünf bleiben für die Schule, damit Klassen Radieschen ziehen können. Wasser kommt aus einer Tonne, nicht aus dem Trinknetz, und ein Schuppen hält die Geräte trocken.\n\nGegärtnert wird gemeinsam am Samstagvormittag. Unter der Woche darf jeder sein Beet pflegen, aber keine Musik aufstellen und keinen Grill anmachen. Die erste Ernte im Juni war klein, weil der Mai zu trocken war. Trotzdem haben die Nachbarn Salat geteilt, auch mit Leuten ohne eigenes Beet.\n\nStreit gab es um die Hecke. Einige wollten sie niedrig, andere hoch wegen der Straße. Jetzt ist sie mittelhoch, und ein Protokoll hängt im Schuppen. Im Herbst soll eine Bank dazu kommen, bezahlt aus dem Beitrag von dreißig Euro im Jahr. Die Stadt hat den Boden nur geliehen, der Vertrag läuft drei Jahre und kann enden, wenn der Rasen wieder Sportfläche werden soll. Bis dahin pflanzen die Leute weiter. Gegossen wird aus der Tonne mit Kannen, ein Schlauch ist nicht da, damit niemand die Beete überschwemmt. Samen teilt die Gruppe im Frühjahr aus einer gemeinsamen Kiste, gekauft wird nur, was fehlt. Im Schuppen hängt auch ein Plan, wer den Weg harkt. Neue Mitglieder warten derzeit auf ein Beet, die Liste hat sechs Namen. Kinder der Schule dürfen an zwei Samstagen im Monat mitgraben, aber nicht die erntereifen Pflanzen mit nach Hause nehmen, die bleiben für die Klasse. Wer den Schlüssel verliert, zahlt fünf Euro in die Kasse und bekommt einen neuen.",
      items: [
        {
          prompt: "Wofür sind fünf Beete reserviert?",
          a: "Für die Schule.",
          b: "Für den Sportverein.",
          c: "Für Leute, die die Hecke schneiden.",
          correct: "a",
          explanation: "Fünf Beete bleiben für die Schule, zwanzig sind an die Siedlung vergeben.",
        },
        {
          prompt: "Was ist unter der Woche nicht erlaubt?",
          a: "Das eigene Beet zu gießen.",
          b: "Musik und Grill.",
          c: "Den Schuppen zu öffnen.",
          correct: "b",
          explanation: "Unter der Woche darf man das Beet pflegen, aber keine Musik aufstellen und nicht grillen.",
        },
        {
          prompt: "Wie sicher ist der Garten auf Dauer?",
          a: "Der Boden gehört der Gruppe für immer.",
          b: "Die Stadt hat ihn für drei Jahre geliehen und kann ihn zurückholen.",
          c: "Der Vertrag endet jeden Juni automatisch.",
          correct: "b",
          explanation: "Die Stadt hat den Boden geliehen. Der Vertrag läuft drei Jahre und kann enden.",
        },
      ],
    },
  },
  t3: {
    ads: [
      { id: "a", title: "Eisdiele am Nachmittag", body: "Die Eisdiele Flora sucht eine Aushilfe ab sechzehn Jahren für den Nachmittag und das Wochenende. Sie reichen Kugeln, wischen Tische und bleiben freundlich, auch wenn die Schlange lang ist. Arbeitszeit ist etwa fünfzehn bis zwanzig Uhr, samstags auch früher. Nachtarbeit gibt es nicht. Erfahrung ist nicht nötig, ein Gesundheitszeugnis schon. Der Lohn wird nach Stunde gezahlt, Trinkgeld bleibt bei Ihnen. Bitte persönlich zwischen zwei und vier Uhr vorbeikommen, nicht nur eine Mail schicken." },
      { id: "b", title: "Akten am Vormittag", body: "Ein Architekturbüro sucht jemanden ab achtzehn für leichte Büroarbeit am Vormittag, montags bis donnerstags von acht bis zwölf. Sie sortieren Pläne und scannen Ordner. Publikum gibt es kaum, das Telefon übernehmen wir selbst. Kinderbetreuung oder Eisverkauf ist das nicht. Homeoffice gibt es nicht, der Schrank steht im Haus. Vier Wochen im Juli, danach sehen wir weiter. Bewerbung mit zwei Sätzen an buero.flora.example, kein Foto nötig." },
      { id: "c", title: "Hunde am Morgen", body: "Ich suche eine zuverlässige Person, die wochentags zwischen sieben und neun Uhr zwei ruhige Hunde aus der Nordstraße ausführt. Sie müssen Hunde mögen und pünktlich sein, einen Führerschein brauchen Sie nicht. Das Viertel ist klein, ein Auto auch. Bezahlung zwölf Euro am Morgen, auch bei Regen. Am Wochenende gehe ich selbst. Schreiben Sie an hunde.nord.example und nennen Sie, ab wann Sie können. Kinder unter sechzehn bitte nicht." },
      { id: "d", title: "Ernte im August", body: "Der Hof Brunn braucht für zwei Wochen im August Hilfe bei der Ernte von Bohnen und Äpfeln. Unterkunft im Mehrbettzimmer ist frei, Verpflegung auch. Die Arbeit ist draußen und körperlich, Beginn oft um sechs. Geeignet ab siebzehn, auch ohne Erfahrung auf dem Land. Ein einzelner Samstag reicht nicht, wir brauchen die ganzen zwei Wochen. Anmeldung bis Ende Juni über die Seite hofbrunn.example. Eigene feste Schuhe mitbringen." },
      { id: "e", title: "Ferienspiele im Juli", body: "Das Jugendhaus sucht Betreuung für die Ferienspiele im Juli, ganztags von acht bis sechzehn Uhr, nicht am Wochenende. Sie sollten schon mit Kindern gearbeitet oder Geschwister betreut haben. Gemeinsam kochen, spielen und zum Bad gehen gehört dazu. Mindestalter achtzehn. Die Stelle ist für drei Wochen, Lohn nach Tarif, Mittagessen frei. Nachtwache gibt es nicht. Bewerbung bis Freitag im Jugendhaus, Zimmer zwei, mit einem kurzen Gespräch." },
      { id: "f", title: "Bäckerei in der Nacht", body: "Die Backstube Kern sucht eine Aushilfe ab achtzehn für die Nacht, von zwei bis sechs Uhr früh, dreimal in der Woche. Sie belegen Bleche und räumen Körbe, der Ofen bleibt Sache der Gesellen. Erfahrung ist willkommen, aber nicht Bedingung. Wer nur am Nachmittag kann, passt nicht. Der Lohn enthält einen Nachtzuschlag. Feste Schuhe sind Pflicht. Melden Sie sich persönlich am Spätnachmittag, wenn der Laden noch offen ist." },
      { id: "g", title: "Rad in der Mittagszeit", body: "Ein kleines Essen-auf-Rädern-Projekt sucht Fahrerinnen und Fahrer mit eigenem funktionierendem Fahrrad. Die Touren laufen werktags von elf bis vierzehn Uhr nur in der Innenstadt, keine Nacht, kein Umland. Sie bringen warme Schalen in Büros. Alter ab achtzehn, Verkehrssicher und freundlich. Pro Tour achtzehn Euro. Ein E-Bike können wir nicht stellen. Schreiben Sie an radmittags.example und nennen Sie Ihre Stadtteilkenntnis. Start ist am Brunnen." },
      { id: "h", title: "Garderobe am Sonntag", body: "Das Stadtmuseum sucht sonntags von zehn bis siebzehn Uhr eine ruhige Person für die Garderobe und den Infotisch. Deutsch und einfaches Englisch sollten Sie sprechen, weil Gäste nach dem Weg fragen. Schwere Arbeit ist das nicht. Alter ab achtzehn, Erfahrung im Service ist ein Plus, aber kein Muss. Ein Sonntag im Monat reicht uns nicht, wir brauchen zwei im Monat bis Dezember. Bewerbung an museum.sonntag.example." },
      { id: "i", title: "Aufsicht am Becken", body: "Das Hallenbad sucht am Vormittag eine Ergänzung für die Aufsicht, aber nur mit gültigem Rettungsschwimmerschein. Ohne Schein können wir Sie nicht einsetzen, auch nicht an der Kasse. Zeiten sind montags und mittwochs von sechs bis zehn Uhr. Sie beobachten das Becken und geben kurze Hinweise. Mindestalter achtzehn. Der Schein darf nicht älter als zwei Jahre sein. Bewerbung mit Kopie des Scheins an bad.aufsicht.example." },
      { id: "j", title: "Obst am Samstag", body: "Der Stand Apfelrot auf dem Wochenmarkt sucht samstags Hilfe von sechs bis dreizehn Uhr. Sie bauen den Stand auf, heben Kisten und bedienen Kundschaft. Der Tag ist lang und früh, dafür ist der Nachmittag frei. Alter ab sechzehn, ein Gesundheitszeugnis brauchen Sie. Nur ein einzelner Samstag im Monat ist uns zu wenig, wir suchen jemanden für die Saison. Kommen Sie freitags um siebzehn Uhr zum Wagen an der Markthalle." },
    ],
    example: {
      prompt: "Eine Siebzehnjährige möchte nachmittags und am Wochenende in einer Eisdiele arbeiten, nicht in der Nacht.",
      correct: "a",
      explanation: "Die Eisdiele sucht ab sechzehn für Nachmittag und Wochenende, ohne Nachtarbeit.",
    },
    items: [
      {
        prompt: "Jemand möchte wochentags früh am Morgen Hunde ausführen.",
        correct: "c",
        explanation: "Die Anzeige sucht eine Person zwischen sieben und neun Uhr für zwei Hunde.",
      },
      {
        prompt: "Eine Jugendliche kann zwei ganze Wochen im August auf einem Hof bei der Ernte helfen und dort schlafen.",
        correct: "d",
        explanation: "Der Hof braucht für zwei Wochen im August Erntehilfe mit Unterkunft.",
      },
      {
        prompt: "Eine Achtzehnjährige hat schon Kinder betreut und sucht im Juli eine Ganztagsstelle bei Ferienspielen.",
        correct: "e",
        explanation: "Das Jugendhaus sucht für die Ferienspiele im Juli Betreuung mit Erfahrung.",
      },
      {
        prompt: "Jemand spricht Deutsch und etwas Englisch und möchte sonntags ruhig in einem Museum arbeiten.",
        correct: "h",
        explanation: "Das Museum sucht sonntags Garderobe und Infotisch mit Deutsch und einfachem Englisch.",
      },
      {
        prompt: "Eine Fahrerin hat ein eigenes Fahrrad und kann werktags in der Mittagszeit in der Innenstadt ausliefern.",
        correct: "g",
        explanation: "Die Radtouren laufen von elf bis vierzehn Uhr in der Innenstadt mit eigenem Rad.",
      },
      {
        prompt: "Ein Schüler möchte samstags sehr früh auf dem Markt Obst verkaufen und Kisten tragen.",
        correct: "j",
        explanation: "Der Obststand sucht samstags von sechs bis dreizehn Uhr Hilfe ab sechzehn.",
      },
      {
        prompt: "Eine examinierte Krankenschwester sucht Nachtdienst in einem Krankenhaus.",
        correct: "0",
        explanation: "Keine Anzeige bietet Krankenpflege. Die Nacht in der Bäckerei ist eine andere Arbeit.",
      },
    ],
  },
  t4: {
    question: "Soll der Bus in der Stadt für alle kostenlos werden?",
    proposal:
      "Der Stadtrat prüft, Bus und Bahn im Stadtgebiet ohne Fahrkarte anzubieten. Finanziert würde das über einen festen Betrag pro Haushalt im Jahr, auch für Menschen, die selten fahren. Kinder und Gäste wären automatisch dabei.",
    example: {
      name: "Ines Paluch",
      body: "Ich lasse das Auto dann stehen. Ein Betrag pro Haushalt ist mir lieber als das Suchen nach Kleingeld an der Tür. Ich wäre für den Vorschlag.",
      correct: "ja",
      explanation: "Ines unterstützt den kostenlosen Nahverkehr und die Umlage.",
    },
    comments: [
      {
        name: "Tarek Blum",
        body: "Ich fahre jeden Tag mit dem Bus zur Schicht und zahle im Monat schon mehr, als der neue Haushaltsbetrag wäre. Für mich wird es also billiger und einfacher, weil ich die Karte nicht mehr entwerten muss. Gäste in der Stadt finden den richtigen Bus leichter, wenn an der Tür nicht zuerst das Geld zählt. Ich bin für den Vorschlag. Wer selten fährt, zahlt mit, das ist wie beim Schulweg, den auch Leute ohne Kinder mittragen. Die Alternative ist mehr Autoverkehr in denselben Straßen.",
        correct: "ja",
        explanation: "Tarek ist für den kostenlosen Bus und die Umlage über die Haushalte.",
      },
      {
        name: "Erika Voss",
        body: "Ich gehe zu Fuß und brauche den Bus höchstens zweimal im Jahr. Trotzdem soll ich einen festen Betrag zahlen, damit andere umsonst fahren. Das finde ich nicht gerecht. Wer fährt, soll lösen, und wer wenig Geld hat, bekommt eine ermäßigte Karte, so wie jetzt. Ein Zwang für jeden Haushalt trifft Rentner in der Wohnung ohne Anschluss. Ich bin gegen den Vorschlag. Die Stadt soll lieber die Takte am Abend dichter machen, das nützt mehr als ein Schild mit dem Wort kostenlos.",
        correct: "nein",
        explanation: "Erika lehnt die Umlage ab und will, dass Fahrgäste selbst zahlen.",
      },
      {
        name: "Samir Haddad",
        body: "In meiner Klasse kommen mehrere zu spät, weil das Geld für die Karte am Monatsanfang fehlt. Kostenlos wäre für diese Kinder keine Bequemlichkeit, sondern Ankommen. Den Betrag pro Haushalt kann man nach Einkommen staffeln, das steht so nicht im Vorschlag, wäre aber leicht. Ich bin trotzdem dafür, weil der Grundgedanke stimmt. Lieber ein einfacher Bus als ein Kontrollgerät an jeder Tür. Die Stadt atmet auf, wenn mehr Leute die Bahn nehmen statt den kurzen Weg mit dem Auto.",
        correct: "ja",
        explanation: "Samir unterstützt den Vorschlag, vor allem für Kinder ohne Geld für die Karte.",
      },
      {
        name: "Lotta Engel",
        body: "Kostenlos klingt freundlich und wird voll. Wenn niemand zahlt, steigen mehr Leute ein, und die Bahn, die ich zur Arbeit brauche, ist schon jetzt zu eng. Ohne zusätzliche Wagen wird der Vorschlag ein Gedränge mit besserem Gewissen. Ich bin dagegen, solange der Fuhrpark nicht mitwächst. Erst mehr Bahnen, dann über den Preis reden. Ein Haushaltsbeitrag, der nur das Loch der fehlenden Karten stopft und keine neuen Fahrzeuge bringt, löst das nicht.",
        correct: "nein",
        explanation: "Lotta ist dagegen, solange es keine zusätzlichen Fahrzeuge gibt.",
      },
      {
        name: "Bruno Seidel",
        body: "Ich verkaufe Fahrkarten am Schalter und weiß, wie viele Menschen an der Maschine scheitern. Ein System ohne Karte nimmt diese Hürde weg. Meine eigene Stelle müsste sich ändern, ich könnte Auskunft geben statt Papier verkaufen. Das macht mir wenig Angst. Ich bin für den Vorschlag, wenn das Personal bleibt und nicht mit den Automaten verschwindet. Gäste und Kinder ohne Kleingeld wären die Ersten, die profitieren. Der Betrag pro Haushalt ist ehrlicher als ein Preis, den viele schon nicht verstehen.",
        correct: "ja",
        explanation: "Bruno ist für ein System ohne Fahrkarte und akzeptiert die Umlage.",
      },
      {
        name: "Petra Lang",
        body: "Ich wohne hinter der Stadtgrenze und dürfte weiter zahlen, während die Nachbarn im Gebiet umsonst fahren. Der Vorschlag endet an einer Linie auf der Karte und vergisst die Leute, die den Bus in die Stadt überhaupt erst füllen. Das finde ich schief. Ich stimme dagegen, bis das Umland mitgedacht wird. Sonst gewinnen die kurzen Wege in der Mitte und die langen Wege bleiben teuer. Ein fester Betrag nur für städtische Haushalte ist dann keine Solidarität, sondern eine Grenze.",
        correct: "nein",
        explanation: "Petra ist dagegen, weil das Umland weiter zahlen müsste.",
      },
      {
        name: "Milan Koch",
        body: "Ich fahre gern Rad und würde den Bus nur bei Regen nutzen. Trotzdem soll ich jährlich mitzahlen. Dafür bekomme ich volle Wagen und vielleicht weniger Platz für Räder am Haken. Der Vorschlag überzeugt mich nicht. Wer das Auto stehen lässt, tut das wegen guter Takte und sicherer Abstellplätze, nicht wegen eines Preises von null. Ich bin dagegen. Das Geld aus dem Haushaltsbetrag sollte in Wege und Abstellbügel fließen, nicht in geschenkte Fahrten für alle.",
        correct: "nein",
        explanation: "Milan lehnt den Vorschlag ab und will das Geld lieber für Radwege.",
      },
    ],
  },
  t5: {
    title: "Bedienung der Kaffeemaschine im Bürgerhaus",
    body: "Die Maschine in der Teeküche gehört dem Bürgerhaus. Benutzen dürfen sie nur Personen, die eine kurze Einweisung hatten. Gäste bedienen sie nicht allein, auch nicht wenn sie eine Tasse mitbringen. Zuerst prüfen Sie die Lampe. Leuchtet sie rot, ist der Wassertank leer oder schief eingesetzt. Füllen Sie ihn bis zur Markierung, erst dann wird die Lampe weiß. Eine rote Lampe bedeutet nicht, dass der Becher fehlt.\n\nFür Kaffee ohne Milch drücken Sie die linke Taste einmal. Für Kaffee mit Milch die mittlere Taste. Die rechte Taste spült nur und gibt keinen Kaffee aus. Die Milch steht in einem kleinen Krug im Kühlschrank, nicht in der Maschine. Nach dem letzten Kaffee des Vormittags spülen Sie den Krug von Hand. Er darf nicht in die Spülmaschine, das Metall wird sonst blind.\n\nDer Satzbehälter ist nach acht Tassen zu leeren, auch wenn er noch nicht überläuft. Den Kaffeesatz geben Sie in den Eimer mit dem grünen Deckel, nicht in den Ausguss. Bohnen füllt nur das Personal am Morgen nach, aus der Dose im Hängeschrank. Kinder unter vierzehn Jahren benutzen die Maschine nicht. Um zwanzig Uhr schalten Sie das Gerät am Schalter links aus und wischen die Schale. Eine Entkalkung macht das Hauspersonal einmal im Monat, nicht die Gruppen. Wenn die Maschine piept, obwohl die Lampe weiß ist, steht meist der Satzbehälter schief. Setzen Sie ihn gerade ein und drücken Sie erst danach wieder eine Taste. Tassen holen Sie aus dem Schrank über der Spüle, nicht aus dem Geschirr der Gruppen im Nebenraum. Zucker und Löffel liegen in der Schublade, Milchersatz gibt es nicht. Wer einen Becher vergisst, stellt ihn nicht auf die Heizung, sondern in die Spüle. Am Freitag wischt der Spätdienst die Fläche extra, weil am Wochenende Kurse die Küche nutzen. Störungen melden Sie auf dem Zettel an der Tür, nicht nur mündlich im Flur.",
    items: [
      {
        prompt: "Was bedeutet die rote Lampe?",
        a: "Der Becher steht falsch.",
        b: "Der Wassertank ist leer oder sitzt nicht richtig.",
        c: "Die Maschine muss entkalkt werden.",
        correct: "b",
        explanation: "Rot heißt, der Tank ist leer oder schief. Entkalken macht das Personal monatlich, das zeigt die Lampe nicht an.",
      },
      {
        prompt: "Welche Taste macht Kaffee mit Milch?",
        a: "Die linke Taste.",
        b: "Die rechte Taste.",
        c: "Die mittlere Taste.",
        correct: "c",
        explanation: "Mitte ist Kaffee mit Milch, links ohne Milch, rechts nur Spülen.",
      },
      {
        prompt: "Was gilt für den Milchkrug?",
        a: "Er wird von Hand gespült und nicht in die Spülmaschine gestellt.",
        b: "Er bleibt über Nacht in der Maschine.",
        c: "Er kommt nach jeder Tasse in den Geschirrspüler.",
        correct: "a",
        explanation: "Der Krug wird von Hand gespült und darf nicht in die Spülmaschine.",
      },
      {
        prompt: "Wann ist der Satzbehälter zu leeren?",
        a: "Nach jeder einzelnen Tasse.",
        b: "Nach acht Tassen.",
        c: "Nur einmal im Monat bei der Entkalkung.",
        correct: "b",
        explanation: "Nach acht Tassen kommt der Satz in den Eimer mit dem grünen Deckel.",
      },
    ],
  },
};

const schreiben: GoetheB1Set["schreiben"] = {
  t1: {
    title: "Antwort auf eine Absage",
    situation: "Ihre Freundin Nora kann nicht zu Ihrem Geburtstag kommen. Schreiben Sie ihr eine E-Mail. Schreiben Sie etwas zu allen drei Punkten.",
    bullets: ["wie leid es Ihnen tut, dass sie nicht dabei ist", "wie die Feier ablaufen wird", "Vorschlag, sich an einem anderen Tag zu treffen"],
    signals: [
      ["schade", "leid", "leider", "vermisse", "traurig"],
      ["feier", "party", "geburtstag", "gäste", "gaeste", "essen"],
      ["treffen", "anderer tag", "nächste", "naechste", "kaffee", "vorschla", "wann"],
    ],
    structureHint: "Beginnen Sie mit einer Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
  },
  t2: {
    title: "Ein freiwilliges soziales Jahr",
    situation: "Sie lesen einen Beitrag im Gästebuch einer Jugendseite. Schreiben Sie Ihre Meinung zum freiwilligen sozialen Jahr, etwa 80 Wörter. Gehen Sie auf den Beitrag ein.",
    post: {
      author: "Marek Holl",
      date: "9. Mai",
      time: "21:05",
      text: "Ein freiwilliges soziales Jahr ist verschenkte Zeit. Wer mit der Schule fertig ist, sollte sofort studieren oder eine Ausbildung anfangen und Geld verdienen. In dem Jahr lernt man wenig, das später zählt, und man hängt ein Jahr hinter den anderen her. Wer helfen will, kann das am Wochenende tun. Ich würde keinem raten, ein ganzes Jahr dafür herzugeben.",
    },
    signals: [
      ["freiwillig", "sozial", "jahr"],
      ["zeit", "lernen", "ausbildung", "studium"],
      ["weil", "denn", "finde", "meiner meinung", "glaube"],
      ["marek", "holl"],
    ],
  },
  t3: {
    title: "Nachricht an das Fitnessstudio",
    situation: "Sie möchten Ihren Vertrag im Fitnessstudio Pause einlegen. Schreiben Sie eine Nachricht an das Studio Kraftwerk.",
    bullets: ["ab wann die Pause gelten soll", "warum Sie pausieren möchten", "Bitte um eine kurze Bestätigung"],
    signals: [
      ["pause", "pausieren", "vertrag", "ab"],
      ["weil", "grund", "krank", "reise", "verletzung", "umzug"],
      ["bestätigung", "bestaetigung", "bescheid", "antworten", "bitte"],
    ],
  },
};

const sprechen: GoetheB1Set["sprechen"] = {
  t1: {
    title: "Gemeinsam planen",
    boxTitle: "Ein Fest in der Nachbarschaft",
    situation: "Sie möchten mit Ihrer Partnerin ein Fest für die Nachbarschaft planen. Planen Sie gemeinsam.",
    prompts: [
      "Wo und wann soll das Fest stattfinden?",
      "Wen laden Sie ein?",
      "Was gibt es zu essen und zu trinken?",
      "Wer übernimmt welche Aufgaben?",
    ],
    partnerName: "Nora",
    opener: "Hallo! Sollen wir im Hof ein Fest für die Nachbarn organisieren?",
  },
  t2: {
    topicA: {
      id: "teilzeit",
      title: "Ist Teilzeitarbeit ein Modell für alle?",
      talk: [
        "Ich spreche über die Frage, ob Teilzeitarbeit ein Modell für alle ist. Zuerst kläre ich den Begriff, dann erzähle ich ein Beispiel, danach die Lage bei uns, dann Vorteile und Nachteile, und zum Schluss meine Meinung.",
        "Eine Kollegin in meinem Büro arbeitet vier Tage und hat den fünften frei. Sie holt ihr Kind ab und ist am Montag wieder pünktlich und ausgeruht. Weniger Geld hat sie akzeptiert. Ein Kollege wollte dasselbe, die Leitung hat gezögert, weil ein Projekt dann liegen bleibt und niemand die Stunden übernimmt.",
        "In meiner Stadt ist Teilzeit in Kitas und im Verkauf häufig, in Werkstätten und in vielen Büros noch die Ausnahme. Männer nutzen sie seltener als Frauen. Wer wenig verdient, kann sich die kürzere Woche oft nicht leisten, auch wenn die Familie sie brauchte. Stellen werden manchmal nur voll ausgeschrieben.",
        "Der Vorteil ist Zeit für Kinder, Pflege oder eine Ausbildung neben der Arbeit. Der Nachteil ist weniger Lohn und manchmal weniger Aufstieg. Ich finde Teilzeit gut als Wahl, aber nicht als Modell, das alle nehmen müssen. Wer voll arbeiten will und kann, soll das tun. Wer kürzer braucht, soll es dürfen, ohne um den Platz zu kämpfen.",
        "Deshalb sage ich: Teilzeit ist ein gutes Angebot, kein Gesetz für jedes Leben. Danke fürs Zuhören.",
      ],
    },
    topicB: {
      id: "haustiere",
      title: "Sind Haustiere gut für Kinder?",
      talk: [
        "Mein Thema ist die Frage, ob Haustiere gut für Kinder sind. Ich sage, was ich meine, gebe ein Beispiel, beschreibe die Lage in den Familien, die ich kenne, nenne Vorteile und Nachteile und ende mit meiner Meinung.",
        "Als Kind hatte ich eine Katze. Ich habe gefüttert und gelernt, dass ein Tier nicht nur da ist, wenn mir langweilig ist. Einmal waren wir im Urlaub, und die Nachbarin musste kommen, weil wir zu spät an die Pflege gedacht hatten. Das war eine ruhige Lehre, kein Unglück, aber ich habe sie behalten.",
        "Bei uns in der Siedlung haben viele Wohnungen einen Hund oder eine Katze, manche auch nur weil das Kind darum gebeten hat. Nach einigen Monaten ist das Interesse oft kleiner, und die Eltern übernehmen das Gassi oder die Streu. In engen Wohnungen ohne Aufzug ist ein großer Hund außerdem anstrengend.",
        "Ein Tier kann Verantwortung und Ruhe beibringen, und manche Kinder reden mit ihm, wenn der Tag laut war. Das ist ein wirklicher Vorteil. Der Nachteil ist Allergie, Kosten und das Tier, das leidet, wenn niemand Zeit hat. Ich finde Haustiere gut, wenn die ganze Familie die Pflege will, nicht nur das Kind an einem Nachmittag.",
        "Mein Schluss: Ein Tier ist kein Spielzeug und kein Muss. Wenn die Pflege klar ist, kann es gut für ein Kind sein. Danke, ich höre Ihnen gern zu.",
      ],
    },
  },
  t3: {
    followups: {
      teilzeit: "Wer sollte entscheiden, ob eine Stelle auch in Teilzeit ausgeschrieben wird?",
      haustiere: "Was sollten Eltern klären, bevor sie einem Kind ein Tier versprechen?",
    },
  },
};

export const goetheB1Set: GoetheB1Set = { topics: GOETHE_B1_TOPICS[7], hoeren, lesen, schreiben, sprechen };
