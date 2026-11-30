import { GOETHE_B1_TOPICS } from "@/content/exams/goethe-b1/topics";
import type { GoetheB1Set } from "@/content/exams/goethe-b1/types";

export const goetheB1Set: GoetheB1Set = {
  topics: GOETHE_B1_TOPICS[11],
  hoeren: {
    t1: {
      example: {
        situation: "Sie hören eine Nachricht im Radio.",
        speaker: { id: "bsp", name: "Frau Aigner", gender: "f", role: "announcer" },
        scene: "radio",
        lines: [
          "Meldung der Bergrettung aus dem Nebeltal.",
          "Eine Gruppe von vier Wanderern sitzt auf dem Nebelgrat fest, nicht am See und nicht in der Hütte.",
          "Nebel liegt tief, der Hubschrauber kann erst starten, wenn es nach vierzehn Uhr aufklart.",
          "Ein Team ist bereits zu Fuß unterwegs und hat Funkkontakt.",
          "Wer heute noch eine Tour planen wollte, bleibt bitte im Tal.",
          "Die markierten Wege sind rutschig, feste Schuhe reichen bei diesem Wetter nicht als Mutprobe.",
          "Die Hütte selbst ist geöffnet und versorgt die Leute, die schon oben sind.",
          "Weitere Hinweise geben wir in der nächsten Stunde.",
        ],
        rf: {
          prompt: "Die Wanderer sitzen in der Hütte fest.",
          correct: "falsch",
          explanation: "Die Gruppe ist auf dem Nebelgrat. Die Hütte ist geöffnet, aber nicht der Ort der Gruppe.",
        },
        mc: {
          prompt: "Wo ist die Gruppe?",
          a: "am See",
          b: "auf dem Nebelgrat",
          c: "in der Hütte",
          correct: "b",
          explanation: "Die Bergrettung sucht die Wanderer auf dem Nebelgrat.",
        },
      },
      texts: [
        {
          situation: "Sie hören eine Ansage der Sprachschule.",
          speaker: { id: "a", name: "Herr Bloch", gender: "m", role: "announcer" },
          scene: "phone",
          lines: [
            "Guten Tag, hier ist die Sprachschule Brücke mit einer Änderung für den Kurs B eins.",
            "Der Kurs beginnt am Montag, nicht am Dienstag, wie in der ersten Mail stand.",
            "Wir treffen uns in Raum zwölf im zweiten Stock, nicht in Raum vier.",
            "Das Buch bringen Sie bitte selbst mit. Diese Woche verkaufen wir es nicht an der Kasse.",
            "Die Kursgebühr überweisen Sie, Bargeld nehmen wir im Büro nicht an.",
            "Der Einstufungstest ist am Donnerstag um neun Uhr.",
            "Wer den Test verpasst, ruft uns an, eine Mail allein reicht nicht.",
            "Wir freuen uns auf den Start und wünschen eine gute Anreise.",
          ],
          rf: {
            prompt: "Der Kurs beginnt am Dienstag.",
            correct: "falsch",
            explanation: "Der Kurs beginnt am Montag. Dienstag stand nur in der ersten, falschen Mail.",
          },
          mc: {
            prompt: "In welchem Raum findet der Kurs statt?",
            a: "in Raum vier",
            b: "in Raum zwölf",
            c: "im Büro an der Kasse",
            correct: "b",
            explanation: "Getroffen wird sich in Raum zwölf. Raum vier gilt nicht mehr.",
          },
        },
        {
          situation: "Sie hören eine Durchsage am Bahnhof.",
          speaker: { id: "b", name: "Frau Hess", gender: "f", role: "announcer" },
          scene: "station",
          lines: [
            "Achtung auf Gleis drei. Der Zug aus Hamburg wird in Neustadt geteilt.",
            "Der vordere Teil fährt weiter nach Kiel, der hintere Teil nach Lübeck.",
            "Fahrgäste nach Lübeck setzen sich bitte nach hinten, in die Wagen acht bis zwölf.",
            "Wagen eins gehört zum Kieler Teil und ist für Lübeck falsch.",
            "Das Bordbistro liegt im vorderen Teil und fährt nicht nach Lübeck mit.",
            "Die Türen des hinteren Teils bleiben bis zur Teilung geschlossen.",
            "Bitte beschriften Sie nichts an den Scheiben und bleiben Sie sitzen, bis der Zug steht.",
            "Wir wünschen eine gute Fahrt und danken für Ihre Aufmerksamkeit.",
          ],
          rf: {
            prompt: "Der Text ist eine Durchsage am Bahnhof.",
            correct: "richtig",
            explanation: "Die Ansage erklärt auf dem Bahnsteig, wie der Zug geteilt wird.",
          },
          mc: {
            prompt: "Wo sollen Fahrgäste nach Lübeck sitzen?",
            a: "hinten in den Wagen acht bis zwölf",
            b: "in Wagen eins",
            c: "im Bordbistro",
            correct: "a",
            explanation: "Lübeck ist der hintere Teil. Wagen eins und das Bordbistro fahren nach Kiel.",
          },
        },
        {
          situation: "Sie hören eine Nachricht auf der Mailbox.",
          speaker: { id: "c", name: "Armin", gender: "m", role: "character" },
          scene: "phone",
          lines: [
            "Hallo, hier ist Armin aus dem Büro. Ich erwische dich nicht persönlich.",
            "Die Besprechung ist von neun auf elf Uhr verschoben, nicht auf den Nachmittag.",
            "Den Projektor kann ich nicht mitbringen, er ist in der Reparatur.",
            "Bitte druck die Tagesordnung aus, auf dem Bildschirm sehen das nicht alle.",
            "Ich bin im Büro, nicht im Homeoffice, und komme direkt aus der Bahn.",
            "Den Kaffee gebe ich aus, das habe ich letzte Woche versprochen.",
            "Wenn elf Uhr für dich zu knapp ist, ruf kurz zurück. Bis dann.",
          ],
          rf: {
            prompt: "Der Text ist ein Werbespot.",
            correct: "falsch",
            explanation: "Armin hinterlässt eine Mailbox-Nachricht zur Besprechung. Es ist keine Werbung.",
          },
          mc: {
            prompt: "Wann ist die Besprechung?",
            a: "um neun Uhr",
            b: "am Nachmittag",
            c: "auf elf Uhr verschoben",
            correct: "c",
            explanation: "Sie wurde von neun auf elf verschoben, nicht auf den Nachmittag.",
          },
        },
        {
          situation: "Sie hören den Wetterbericht aus Österreich.",
          speaker: { id: "d", name: "Frau Leitner", gender: "f", role: "announcer", accent: "at" },
          scene: "radio",
          lines: [
            "Servus, hier ist der Wetterdienst mit dem Blick aufs Wochenende in Österreich.",
            "Am Samstag bringt Föhn warme Luft. In den Tälern werden es bis zu zweiundzwanzig Grad.",
            "Der Wind ist spürbar, ein Sturm ist für die Städte aber nicht angesagt.",
            "Am Sonntag zieht von Westen eine Kaltfront herein, am Nachmittag folgt Regen.",
            "Schnee fällt nur oberhalb von tausendachthundert Metern, nicht in der Stadt.",
            "Wien bleibt länger trocken als der Westen, dort setzt der Regen früher ein.",
            "Für Wanderungen am Samstag reicht eine Jacke, am Sonntag besser der frühe Start.",
            "Eine Sturmwarnung für die Landeshauptstadt gibt es heute nicht.",
          ],
          rf: {
            prompt: "Für die Stadt wird vor einem Sturm gewarnt.",
            correct: "falsch",
            explanation: "Ein Sturm ist für die Städte nicht angesagt. Es gibt keine Sturmwarnung.",
          },
          mc: {
            prompt: "Wie wird das Wetter am Samstag?",
            a: "Regen am Nachmittag",
            b: "Föhn und warm",
            c: "Schnee in der Stadt",
            correct: "b",
            explanation: "Der Samstag ist föhnig und warm. Regen kommt am Sonntag, Schnee nur weit oben.",
          },
        },
        {
          situation: "Sie hören Tipps im Radio.",
          speaker: { id: "e", name: "Herr Moos", gender: "m", role: "announcer" },
          scene: "radio",
          lines: [
            "Tipps für den Theaterabend im Haus am Fluss.",
            "Das Stück beginnt um neunzehn Uhr dreißig, die Türen öffnen um neunzehn Uhr.",
            "Wer zu spät kommt, darf erst in der Pause in den Saal.",
            "Große Taschen gehören an die Garderobe, das ist Pflicht und kein Vorschlag.",
            "Gespielt wird eine Komödie, keine Tragödie und auch kein Musical.",
            "Für Donnerstag gibt es an der Kasse noch Karten.",
            "Freitag ist ausverkauft, auch die Zusatzstühle sind weg.",
            "Handys bleiben stumm. Wir wünschen einen heiteren Abend.",
          ],
          rf: {
            prompt: "Für Donnerstag sind noch Karten zu haben.",
            correct: "richtig",
            explanation: "Donnerstag hat die Kasse noch Karten. Freitag ist ausverkauft.",
          },
          mc: {
            prompt: "Was für ein Stück wird gespielt?",
            a: "eine Komödie",
            b: "eine Tragödie",
            c: "ein Musical",
            correct: "a",
            explanation: "Es ist eine Komödie. Tragödie und Musical werden ausgeschlossen.",
          },
        },
      ],
    },
    t2: {
      situation: "Sie hören eine Führung durch ein Salzbergwerk in Österreich.",
      speaker: { id: "gruber", name: "Herr Gruber", gender: "m", role: "character", accent: "at" },
      lines: [
        "Grüß Sie, mein Name ist Gruber und ich nehme Sie heute mit ins Salzbergwerk.",
        "Oben sind es vielleicht zwanzig Grad, unten bleiben es das ganze Jahr etwa acht Grad.",
        "Unter null fällt das Thermometer hier nicht, das Salz hält die Temperatur ruhig.",
        "Die Führung dauert neunzig Minuten, nicht dreißig Minuten und schon gar nicht drei Stunden.",
        "Wer nur kurz schauen will, ist bei uns falsch, der Rundgang hat einen festen Takt.",
        "Ziehen Sie feste Schuhe an. Sandalen sind auf den Stufen verboten, eine kurze Hose auch, die Wände sind feucht und kühl.",
        "Jacken können Sie oben lassen oder mitnehmen, die meisten frieren ohne etwas Warmes.",
        "Helme bekommen Sie von uns, bitte nicht selbst mitbringen, unsere passen zum Licht.",
        "Wir fahren mit der Grubenbahn hinein, zu Fuß wäre der Weg zu lang und zu dunkel.",
        "Unterwegs sehen Sie eine Rutsche. Sie ist im Ticket enthalten, niemand muss extra zahlen.",
        "Wer nicht rutschen will, geht die Treppe daneben, das ist kein Problem und kein Zeichen von Angst.",
        "Fotos sind erlaubt, aber ohne Blitz. Das Licht stört die Gruppe und spiegelt im Salz.",
        "Ein Film am Eingang erklärt die Geschichte, den schauen wir nicht gemeinsam, dafür fehlt die Zeit.",
        "Das Salz hier wurde schon vor Jahrhunderten abgebaut, heute holen wir nur noch wenig für die Straßen im Winter.",
        "Bitte lecken Sie nicht an den Wänden, auch wenn es verlockend aussieht. Das ist unhygienisch und stumpf für das Gestein.",
        "Kinder unter vier Jahren nehmen wir nicht mit, die Stufen sind zu hoch.",
        "Im Ticket ist kein Essen enthalten. Die Jause gibt es oben in der Stube, bar oder mit Karte.",
        "Wer klaustrophobisch ist, sagt mir das jetzt. Es gibt eine kürzere Variante ohne die enge Kammer.",
        "Handys haben unten kaum Empfang. Wer oben jemanden erreichen muss, erledigt das vorher.",
        "Am Ende kommen wir wieder ans Tageslicht und Sie geben den Helm an der Theke ab.",
        "Bitte nicht als Andenken mitnehmen, die Dinger sind gezählt.",
        "Wenn jemand die Rutsche schon kennt und lieber steht, wartet er unten auf die Gruppe, nicht irgendwo im Gang.",
        "Ich erzähle Ihnen noch von dem See aus Sole, der so salzig ist, dass man oben liegt wie in einem Bad.",
        "Hineinsteigen tun wir heute nicht, das Wasser ist für einen anderen Termin reserviert.",
        "Noch einmal kurz: acht Grad, neunzig Minuten, feste Schuhe, die Rutsche gehört dazu, Fotos ohne Blitz.",
        "Folgen Sie mir zur Bahn, und halten Sie den Helm fest, wenn Sie den Kopf einziehen.",
      ],
      items: [
        {
          prompt: "Wie warm ist es im Bergwerk?",
          a: "etwa acht Grad",
          b: "etwa zwanzig Grad",
          c: "unter null",
          correct: "a",
          explanation: "Unten sind es etwa acht Grad. Zwanzig Grad sind oben, unter null wird es nicht.",
        },
        {
          prompt: "Wie lange dauert die Führung?",
          a: "dreißig Minuten",
          b: "drei Stunden",
          c: "neunzig Minuten",
          correct: "c",
          explanation: "Die Führung dauert neunzig Minuten, nicht die kurze oder die sehr lange Variante.",
        },
        {
          prompt: "Was soll man anziehen?",
          a: "Sandalen",
          b: "feste Schuhe",
          c: "eine kurze Hose",
          correct: "b",
          explanation: "Verlangt werden feste Schuhe. Sandalen und kurze Hose sind ungeeignet.",
        },
        {
          prompt: "Ist die Rutsche im Preis enthalten?",
          a: "Ja, sie gehört zum Ticket.",
          b: "Nein, sie kostet extra.",
          c: "Es gibt keine Rutsche.",
          correct: "a",
          explanation: "Die Rutsche ist im Ticket enthalten. Wer nicht will, nimmt die Treppe.",
        },
        {
          prompt: "Wie darf man fotografieren?",
          a: "gar nicht",
          b: "nur mit Blitz",
          c: "ohne Blitz",
          correct: "c",
          explanation: "Fotos sind erlaubt, aber ohne Blitz.",
        },
      ],
    },
    t3: {
      situation: "Sie hören ein Gespräch im Bus. Zwei Kolleginnen und Kollegen sprechen über Homeoffice.",
      speakers: [
        { id: "kerber", name: "Frau Kerber", gender: "f", role: "character" },
        { id: "soto", name: "Herr Soto", gender: "m", role: "character" },
      ],
      lines: [
        { speaker: "kerber", text: "Hast du die neue Regel gelesen? Zwei Tage Homeoffice sind erlaubt, nicht drei, wie letzte Woche noch gerüchtet wurde. Ich hatte auf drei gehofft." },
        { speaker: "soto", text: "Zwei reichen mir ehrlich gesagt nicht als Wunsch, ich mag das Büro. Die Küche, die Leute, das kurze Gespräch am Drucker. Zu Hause werde ich still und langsam." },
        { speaker: "kerber", text: "Ich werde zu Hause schneller, aber nur vormittags. Mein Kind ist dann in der Schule, nach eins wird es laut, weil die Hausaufgaben am Tisch liegen." },
        { speaker: "soto", text: "Freitag müssen alle ins Büro, das hat die Chefin klar gesagt. Wer freitags zu Hause bleibt, fehlt bei der Wochenrunde, und die ist nicht freiwillig." },
        { speaker: "kerber", text: "Montag geht bei mir auch nicht. Da ist die Teamsitzung, und die will ich nicht vom Küchentisch aus führen. Ich sehe die Gesichter lieber im Raum." },
        { speaker: "soto", text: "Dann bleiben dir Dienstag und Donnerstag, wenn du die zwei Tage überhaupt nimmst. Ich nehme vielleicht einen, nicht beide." },
        { speaker: "kerber", text: "Genau so habe ich es mir notiert. Dienstag und Donnerstag zu Hause, Montag und Freitag im Haus, Mittwoch schaue ich nach der Arbeit der anderen." },
        { speaker: "soto", text: "Mein Stuhl zu Hause ist eine Katastrophe. Nach zwei Stunden tut der Rücken weh. Im Büro habe ich einen richtigen Stuhl, den gebe ich nicht für eine Decke auf dem Sofa her." },
        { speaker: "kerber", text: "Bei mir ist der Tisch in Ordnung, das Licht auch. Das Internet ist das Problem. Letzte Woche ist es am Vormittag ausgefallen, ich saß eine Stunde ohne Verbindung." },
        { speaker: "soto", text: "Dann ist dein Netz nicht immer stabil. Bei mir hält die Leitung, aber die Wohnung ist dunkel. Ich würde nicht beantragen, ganz von zu Hause zu arbeiten." },
        { speaker: "kerber", text: "Ich auch nicht komplett. Zwei Tage sind ein Versuch, kein Auszug aus dem Team. Wenn die Chefin nach einem Monat fragt, sage ich ehrlich, wie laut es nach eins wird." },
        { speaker: "soto", text: "Die Chefin will eine Liste bis morgen. Nicht bis nächsten Montag. Wer zu spät ist, bleibt vorläufig an allen Tagen im Büro." },
        { speaker: "kerber", text: "Ich trage Dienstag und Donnerstag ein und schreibe dazu, dass Freitag fix im Büro bleibt. Damit niemand denkt, ich schleiche mich aus der Runde." },
        { speaker: "soto", text: "Schreib auch das mit dem Internet, sonst glauben sie, du seist unerreichbar aus Bequemlichkeit. Eine Stunde Ausfall ist ein Grund, kein Charakterfehler." },
        { speaker: "kerber", text: "Mache ich. Und du? Bleibst du bei einem Tag oder lässt du die Zeile leer?" },
        { speaker: "soto", text: "Ich nehme den Mittwoch, weil da keine feste Sitzung ist. Montag, Freitag und die anderen Tage bleibe ich sichtbar im Großraumbüro." },
        { speaker: "kerber", text: "Dann sehen wir uns am Mittwoch nicht. Schick mir die Zahlen trotzdem bis zehn, ich brauche sie für die Tabelle, egal wo ich sitze." },
        { speaker: "soto", text: "Die Zahlen kommen um neun, das schaffe ich auch von unterwegs. Der Bus ist heute mein Büro, leise geht es nicht, aber die Datei ist klein." },
        { speaker: "kerber", text: "Nächste Haltestelle ist meine. Danke für die klare Ansage zum Freitag, ich hätte ihn sonst aus Versehen mit eingetragen." },
        { speaker: "soto", text: "Gern. Und hol dir für zu Hause einen besseren Stuhl, bevor der Rücken die Regel kippt. Zwei Tage auf einem Hocker sind kein Fortschritt." },
      ],
      items: [
        { prompt: "Die Firma erlaubt zwei Tage Homeoffice.", correct: "richtig", explanation: "Die neue Regel nennt zwei Tage, nicht drei." },
        { prompt: "Freitag darf jede Person frei zwischen Büro und Wohnung wählen.", correct: "falsch", explanation: "Freitag müssen alle ins Büro, die Wochenrunde ist nicht freiwillig." },
        { prompt: "Herr Soto möchte am liebsten nur noch von zu Hause arbeiten.", correct: "falsch", explanation: "Er mag das Büro und will nicht beantragen, ganz von zu Hause zu arbeiten." },
        { prompt: "Bei Frau Kerber ist es den ganzen Tag still.", correct: "falsch", explanation: "Nur vormittags ist es ruhig, weil das Kind in der Schule ist. Nach eins wird es laut." },
        { prompt: "Die Teamsitzung ist am Montag im Büro wichtig.", correct: "richtig", explanation: "Montag ist die Teamsitzung, die Frau Kerber nicht vom Küchentisch aus führen will." },
        { prompt: "Das Internet bei Frau Kerber ist immer stabil.", correct: "falsch", explanation: "Letzte Woche ist es am Vormittag eine Stunde ausgefallen." },
        { prompt: "Die Liste für die Chefin kann bis nächsten Montag warten.", correct: "falsch", explanation: "Die Liste muss bis morgen da sein, nicht bis nächsten Montag." },
      ],
    },
    t4: {
      situation: "Sie hören eine Diskussion in der Sendung Arbeitswelt. Es geht um die Vier-Tage-Woche.",
      speakers: [
        { id: "abel", name: "Frau Abel", gender: "f", role: "moderator" },
        { id: "wiegand", name: "Herr Wiegand", gender: "m", role: "guest" },
        { id: "costa", name: "Frau Costa", gender: "f", role: "guest" },
      ],
      options: [
        { id: "a", label: "Frau Abel" },
        { id: "b", label: "Herr Wiegand" },
        { id: "c", label: "Frau Costa" },
      ],
      example: {
        prompt: "Die Sendung wird mit einem Gruß an das Publikum eröffnet.",
        correct: "a",
        explanation: "Frau Abel begrüßt die Zuhörenden zu Arbeitswelt.",
      },
      lines: [
        { speaker: "abel", text: "Guten Tag, hier ist Arbeitswelt. Ich bin Irene Abel und begrüße Sie zu einer Stunde über die Vier-Tage-Woche. Wir fragen, ob vier lange Tage besser sind als fünf normale. Schreiben kann man uns bis Donnerstag, danach schließen wir die Redaktionsliste für dieses Thema." },
        { speaker: "wiegand", text: "Ich leite den Personalbereich eines Betriebs mit dreihundert Leuten. Vier Tage bedeuten bei uns nicht weniger Arbeit, sondern längere Tage. Wer von fünf auf vier wechselt, bleibt an den Arbeitstagen oft eine Stunde länger, sonst gehen Aufträge verloren." },
        { speaker: "costa", text: "Ich bin Sachbearbeiterin und würde den freien Tag für meinen Vater nutzen. Er braucht Begleitung zu Ärzten, und bisher schiebe ich das auf den Samstag, an dem die Praxen zu sind. Ein Wochentag wäre für uns mehr wert als ein längerer Freitagabend." },
        { speaker: "abel", text: "Herr Wiegand, kann jede Abteilung denselben freien Tag nehmen?" },
        { speaker: "wiegand", text: "Nein. Nicht jede Abteilung kann freitags schließen. Die Annahme und die Auslieferung müssen erreichbar bleiben, sonst stehen Lastwagen vor einem dunklen Tor. Wir würden die freien Tage staffeln, nicht das ganze Haus am selben Morgen leer lassen." },
        { speaker: "costa", text: "Genau das fürchte ich auch als Falle. Ich beantworte schon jetzt am Sonntag Mails, obwohl niemand das laut verlangt. Wenn der freie Tag nur dazu dient, die liegen gebliebene Post aufzuholen, haben wir nichts gewonnen. Damit muss Schluss sein, sonst ist es eine kürzere Woche nur auf dem Papier." },
        { speaker: "abel", text: "Bleibt das Gehalt in so einem Versuch gleich, oder wird es gekürzt?" },
        { speaker: "wiegand", text: "Im Pilot, den wir planen, bleibt das Gehalt gleich. Wir kürzen nicht, solange die Aufträge in der längeren Schicht liegen. Wer weniger Stunden will, kann in Teilzeit gehen, das ist ein anderes Modell und nicht dieser Versuch." },
        { speaker: "costa", text: "Das Gehalt ist für mich nicht der erste Punkt, die Grenze schon. Ich habe Angst, dass der freie Tag ein Nachholtag wird: Wäsche, Behörde, und abends doch der Laptop. Wenn das passiert, lehne ich das Modell für mich ab, auch bei vollem Lohn." },
        { speaker: "abel", text: "Sie hören zwei vorsichtige Stimmen. Hörerpost zu dieser Sendung nehmen wir nur bis Donnerstag an, am Freitag werten wir aus und rufen nicht mehr zurück." },
        { speaker: "wiegand", text: "Vorsicht ist angebracht, weil Schichtbetriebe anders ticken als Büros. In der Pflege kann ich nicht einfach einen Tag streichen, ohne den Plan mit den Nachbarhäusern abzustimmen. Ein pauschales Gesetz für alle Branchen wäre mir zu grob." },
        { speaker: "costa", text: "Im Büro geht mehr als in der Pflege, das sehe ich. Trotzdem will ich, dass die Führung die Mails am freien Tag nicht als normal behandelt. Eine automatische Abwesenheitsnotiz sollte reichen, und wer anruft, wartet bis zum nächsten Morgen." },
        { speaker: "abel", text: "Nach der Musik sprechen wir über den Einstieg. Die nächste Sendung von Arbeitswelt handelt von der Ausbildung, nicht noch einmal von der Wochenlänge. Bleiben Sie bis zum Schluss, die Nummer der Personalberatung lesen wir langsam vor." },
        { speaker: "wiegand", text: "Wer einsteigt, sollte vorher messen, wie lang die Tage wirklich werden. Wir haben in einer kleinen Gruppe ausprobiert und gesehen, dass die letzte Stunde oft die Fehlerstunde ist. Müde Leute unterschreiben ungenau, das kostet mehr als der freie Tag spart." },
        { speaker: "costa", text: "Diese letzte Stunde kenne ich. Um siebzehn Uhr bin ich noch brauchbar, um neunzehn Uhr nicht mehr freundlich. Ein längerer Tag nützt nichts, wenn die Qualität der letzten Mails sinkt und die Kunden am nächsten Morgen nachfragen." },
        { speaker: "abel", text: "Dann ist die Grenze auch eine Frage der Uhr und nicht nur der Anzahl der Tage. Frau Costa, würde Ihr Vater den freien Tag überhaupt annehmen, oder wäre ihm die Hilfe unangenehm?" },
        { speaker: "costa", text: "Er würde ihn annehmen, wenn ich nicht gestresst daneben sitze. Eine ruhige Stunde im Wartezimmer ist für ihn Gesellschaft, kein Pflegeeinsatz. Ich bin keine Ersatzkraft für einen Dienst, ich bin die Tochter, und das soll so bleiben." },
        { speaker: "wiegand", text: "Genau solche privaten Gründe gehören in das Gespräch mit der Führung, nicht nur die Produktivität. Wer den freien Tag für Pflege nutzt, soll das sagen dürfen, ohne sich zu rechtfertigen wie bei einem Urlaubsantrag." },
        { speaker: "abel", text: "Wir öffnen gleich die Leitungen nicht, das holen wir nächste Woche nach. Heute bleibt es bei den beiden Gästen, damit die Argumente nicht in kurzen Anrufen untergehen." },
        { speaker: "costa", text: "Ein letzter Wunsch an die Betriebe: Fragt die Leute, welchen Tag sie brauchen, statt den Freitag für alle zu dekretieren. Manche wollen den Mittwoch, weil da die Ärzte offen haben. Der Freitag ist nicht automatisch der beste freie Tag." },
        { speaker: "wiegand", text: "Dem kann ich folgen. In der Personalabteilung werden wir Wahlmöglichkeiten anbieten, mit Grenzen dort, wo der Betrieb sonst steht. Wahl ohne Grenze ist ein schönes Wort und ein schlechter Dienstplan." },
        { speaker: "abel", text: "Damit ist der Rahmen klar: längere Tage, gleiches Gehalt im Versuch, nicht jede Abteilung am selben Tag zu. Ich danke Ihnen beiden für die konkreten Bilder." },
        { speaker: "costa", text: "Danke für die Einladung. Wer zu Hause jemanden begleitet, weiß, dass ein freier Werktag mehr verändert als ein weiterer freier Samstag. Das wollte ich heute laut sagen." },
        { speaker: "wiegand", text: "Danke ebenfalls. Betriebe sollen rechnen und zuhören, in dieser Reihenfolge, und den Versuch befristen. Ein Jahr ist lang genug, um zu sehen, ob die Fehlerstunde wächst oder schrumpft." },
        { speaker: "abel", text: "Das war Arbeitswelt. Nächste Woche geht es um die Ausbildung, wie angekündigt. Machen Sie einen guten Feierabend, ob der am Donnerstag oder am Freitag beginnt." },
        { speaker: "costa", text: "Und lassen Sie den Laptop an dem freien Tag wirklich zu. Sonst war die ganze Debatte nur ein neues Wort für dasselbe Arbeitspensum, und der freie Tag bleibt dann nur eine Illusion auf dem Papier." },
      ],
      items: [
        { prompt: "Weniger Arbeitstage bedeuten in seinem Betrieb längere Einzeltage.", correct: "b", explanation: "Herr Wiegand sagt, vier Tage bedeuten längere Tage, oft eine Stunde mehr." },
        { prompt: "Den freien Tag würde sie für Begleitung in der Familie nutzen.", correct: "c", explanation: "Frau Costa möchte den Tag für Arztbesuche ihres Vaters." },
        { prompt: "Nicht jede Abteilung kann am Freitag zumachen.", correct: "b", explanation: "Herr Wiegand erklärt, Annahme und Auslieferung müssten erreichbar bleiben." },
        { prompt: "Sie beantwortet schon jetzt am Wochenende Nachrichten und will damit aufhören.", correct: "c", explanation: "Frau Costa schreibt sonntags Mails und will, dass der freie Tag kein Nachholtag wird." },
        { prompt: "Zuschriften an die Redaktion haben eine Frist am Donnerstag.", correct: "a", explanation: "Frau Abel nimmt Hörerpost nur bis Donnerstag an." },
        { prompt: "Im geplanten Versuch sinkt der Lohn nicht.", correct: "b", explanation: "Herr Wiegand sagt, im Pilot bleibe das Gehalt gleich." },
        { prompt: "Sie hat Sorge, der freie Tag werde nur zum Aufholen benutzt.", correct: "c", explanation: "Frau Costa fürchtet, der freie Tag werde ein Nachholtag mit Laptop." },
        { prompt: "Die folgende Ausgabe beschäftigt sich mit der beruflichen Ausbildung.", correct: "a", explanation: "Frau Abel kündigt an, dass die nächste Sendung von der Ausbildung handelt." },
      ],
    },
  },
  lesen: {
    t1: {
      title: "Wenn die Stadt schläft",
      body: `Seit drei Monaten arbeite ich im Nachtlager am Güterbahnhof, nicht seit einem Jahr, auch wenn sich die Wochen länger anfühlen. Meine Schicht beginnt um zweiundzwanzig Uhr und endet um sechs Uhr morgens. Ich scanne Pakete, ich fahre keinen Gabelstapler. Den Schein dafür habe ich nicht, und ich will ihn auch nicht, solange die Gänge so eng sind.

Tagsüber schlafe ich mit Ohrstöpseln und verdunkelten Vorhängen. Die Wohnung ist dann eine Höhle. Gegen vierzehn Uhr stehe ich auf, koche etwas Warmes und sehe kurz die Nachrichten. Meine Hauptmahlzeit esse ich um achtzehn Uhr, vor der Schicht, nicht um zwei Uhr nachts. In der Pause gibt es nur Tee und ein Brot.

Die Kolleginnen sind der beste Teil. Wer neu ist, bekommt jemanden an die Seite, der die lauten Maschinen erklärt, ohne die Augen zu verdrehen. In der ersten Woche habe ich ein Paket auf das falsche Band gelegt. Niemand hat geschrien. Wir haben es gemeinsam zurückgeholt.

Das Geld ist höher als in meiner alten Frühschicht, weil ein Nachtzuschlag dazukommt. Dafür verpasse ich das Sonntagsfrühstück mit meiner Schwester. Wenn ich aufwache, ist der Tisch schon abgeräumt und sie unterwegs zum Sport. Wir telefonieren dafür am Montagabend, bevor ich losfahre.

Bis zum Sommer bleibe ich. Danach will ich in die Frühschicht desselben Betriebs wechseln, nicht kündigen. Ich mag die Leute und den klaren Takt. Ich mag nur nicht, dass der Wecker klingelt, wenn andere zu Abend essen, und dass der Himmel auf dem Heimweg schon hell ist, während ich erst ins Bett will.

Die Neonlichter im Lager sind grell, und der Weg nach Hause ist dann still. Wer Nachtschicht romantisch findet, soll eine Woche Probe laufen. Der stille Bahnsteig um drei ist schön. Der Körper, der am Samstag nicht weiß, welcher Tag ist, ist es weniger.`,
      example: {
        prompt: "Die Autorin arbeitet seit einem Jahr in der Nachtschicht.",
        correct: "falsch",
        explanation: "Sie arbeitet seit drei Monaten dort, nicht seit einem Jahr.",
      },
      items: [
        { prompt: "Die Schicht endet am frühen Morgen um sechs.", correct: "richtig", explanation: "Sie beginnt um zweiundzwanzig Uhr und endet um sechs Uhr." },
        { prompt: "Sie fährt im Lager einen Gabelstapler.", correct: "falsch", explanation: "Sie scannt Pakete und hat keinen Schein für den Stapler." },
        { prompt: "Durch den Nachtzuschlag verdient sie mehr als zuvor.", correct: "richtig", explanation: "Das Geld ist höher als in der alten Frühschicht, weil ein Zuschlag dazukommt." },
        { prompt: "Neue Leute werden von Kolleginnen eingearbeitet.", correct: "richtig", explanation: "Wer neu ist, bekommt jemanden an die Seite, der die Maschinen erklärt." },
        { prompt: "Sie will den Betrieb sofort verlassen.", correct: "falsch", explanation: "Bis zum Sommer bleibt sie und möchte danach in die Frühschicht desselben Betriebs." },
        { prompt: "Zum Schlafen verdunkelt sie den Raum.", correct: "richtig", explanation: "Sie schläft mit Ohrstöpseln und verdunkelten Vorhängen." },
      ],
    },
    t2: {
      a: {
        title: "Was der Abend übrig lässt",
        body: `In der Hofeinfahrt hinter der Bäckerei Krume stehen jeden Abend um neunzehn Uhr zwei Kisten. Darin liegt, was am Tag nicht verkauft wurde: Brot vom Morgen, ein Kuchen mit einer Delle, Gemüse, das morgen nicht mehr hübsch genug für die Theke wäre. Die Runde heißt nicht Laden und nicht Tafel mit Ausweis. Sie heißt einfach Abholen.

Freiwillige holen die Kisten mit Lastenrädern. Eine davon ist Krankenschwester und kommt direkt aus der Frühschicht, die andere studiert und hat den Anhänger selbst geschweißt. Verkauft wird nichts. Wer nimmt, legt nach Wunsch Münzen in eine Dose. Die Dose finanziert Tüten und das Öl für die Kette, nicht den Lohn. Lohn gibt es nicht.

Die Regel ist kurz: Nimm, was du in zwei Tagen isst, nicht was in den Gefrierschrank passt, den du nicht hast. Einmal lagen vierzig Stück Kuchen in der Kiste, weil eine Bestellung geplatzt war. Die Runde hat die Stücke geteilt, niemand sollte mit vier Torten allein nach Hause gehen. Was um zwanzig Uhr noch da ist, geht an das Nachbarhaus, nicht in die Tonne.

Kritik kommt von Leuten, die einen Wettbewerb mit dem Supermarkt sehen. Den gibt es nicht. Der Supermarkt wirft weiter weg, was die Runde nie erreichen würde. Die Hofeinfahrt rettet nur das, was Betriebe freiwillig herausstellen. Wer mitmachen will, kommt donnerstags zur kurzen Einweisung und bringt festes Schuhwerk mit, der Hof ist bei Regen glatt.`,
        items: [
          {
            prompt: "Wann werden die Kisten abgeholt?",
            a: "um sieben Uhr morgens",
            b: "um neunzehn Uhr",
            c: "nur am Sonntagmittag",
            correct: "b",
            explanation: "Die Kisten stehen jeden Abend um neunzehn Uhr bereit.",
          },
          {
            prompt: "Was bezahlen die Leute für das Essen?",
            a: "einen festen Ladenpreis",
            b: "nichts, eine Spende ist freiwillig",
            c: "einen Monatsbeitrag mit Ausweis",
            correct: "b",
            explanation: "Verkauft wird nichts. Münzen in der Dose sind freiwillig und finanzieren Material.",
          },
          {
            prompt: "Was soll man mitnehmen?",
            a: "so viel, wie in den Gefrierschrank passt",
            b: "vier ganze Torten auf einmal",
            c: "nur so viel, wie man in zwei Tagen isst",
            correct: "c",
            explanation: "Die Regel lautet: nehmen, was man in zwei Tagen isst.",
          },
        ],
      },
      b: {
        title: "Schlüssel unter dem Dachvorsprung",
        body: `Die Hütte am Steinsee liegt auf etwa tausendsechshundert Metern und ist kein Hotel. Es gibt keine Rezeption mit Klingel und kein Zimmer mit eigenem Bad. Wer kommt, trägt das Laken selbst hinauf oder leiht einen Schlafsack an der Theke, solange der Vorrat reicht.

Das Abendessen steht um achtzehn Uhr dreißig auf dem Tisch, ein Menü für alle, keine Karte mit zehn Gerichten. Wer vegetarisch isst, sagt das am Morgen, nicht erst, wenn der Topf schon auf dem Herd steht. Wasser kommt aus der Quelle hinter dem Haus und ist trinkbar. Flaschen aus dem Tal muss niemand schleppen, außer jemand misstraut dem Schild.

Der Weg vom Parkplatz dauert etwa drei Stunden, bei Nässe länger. Im August ist eine Reservierung nötig, im Juni oft nicht, weil die Schulferien noch nicht überall begonnen haben. Bezahlt wird bar. Eine Karte nimmt die Hütte nicht an, das Netz ist zu dünn für das Gerät.

Bei Gewitter bleibt man drinnen, auch wenn der Gipfel noch eine Stunde entfernt scheint. Die Wirtsleute schließen die Fensterläden und bitten darum, nicht auf der Bank aus Metall sitzen zu bleiben. Am Morgen ist der See wieder glatt, und wer früh geht, sieht die Hütte im Rücken kleiner werden, ohne dass ein Aufzug einen wieder hinunterbringt. Feste Schuhe sind auf dem Schotter sinnvoller als jede Stadtsohle. Der Abstieg ins Tal dauert ähnlich lange und ist bei Nässe rutschig.`,
        items: [
          {
            prompt: "Was ist die Hütte nicht?",
            a: "ein Hotel mit eigenem Bad",
            b: "eine einfache Unterkunft auf der Höhe",
            c: "ein Haus mit Abendessen",
            correct: "a",
            explanation: "Der Text sagt klar, die Hütte sei kein Hotel und habe kein Zimmer mit eigenem Bad.",
          },
          {
            prompt: "Wann gibt es Abendessen?",
            a: "um achtzehn Uhr dreißig, ein Menü für alle",
            b: "den ganzen Abend à la carte",
            c: "nur, wenn man selbst kocht",
            correct: "a",
            explanation: "Um achtzehn Uhr dreißig steht ein gemeinsames Menü auf dem Tisch.",
          },
          {
            prompt: "Wie bezahlt man?",
            a: "nur mit Karte",
            b: "bar",
            c: "mit einer Rechnung im nächsten Monat",
            correct: "b",
            explanation: "Bezahlt wird bar. Das Kartengerät funktioniert wegen des dünnen Netzes nicht.",
          },
        ],
      },
    },
    t3: {
      ads: [
        { id: "a", title: "Sofa mit Bezug", body: "Dreisitzer, grau, fünf Jahre alt, keine Flecken auf den Sitzflächen, eine Naht an der Lehne ist offen. Abholung im zweiten Stock ohne Aufzug, zu zweit schaffbar. Preis achtzig Euro, nicht verhandelbar am ersten Tag. Maße: zwei Meter breit. Raucherwohnung war es nicht. Nur Selbstabholer, kein Versand. Samstags bin ich zu Hause." },
        { id: "b", title: "Esstisch Eiche", body: "Tisch für sechs Personen, Eiche, keine Stühle dabei. Die Platte hat einen Wasserring, die Beine sind fest. Maß ein Meter achtzig. Preis einhundertzwanzig Euro. Abholung im Erdgeschoss, ein Transporter ist sinnvoll, ein Kleinwagen zu klein. Verkauft wird nur komplett, nicht die Platte einzeln." },
        { id: "c", title: "Kinderbett", body: "Bett für Kinder bis etwa sieben Jahre, weiß, mit Lattenrost, ohne Matratze. Es ist kein Gitterbett für Babys. Der Umbau zum Sofa ist nicht möglich. Preis vierzig Euro. Abholung diese Woche in der Nordstadt, Treppe mit zwei Absätzen. Farbe lässt sich überstreichen." },
        { id: "d", title: "Schreibtisch schmal", body: "Schreibtisch, ein Meter zwanzig breit, eine Schublade klemmt leicht. Geeignet für einen Laptop, nicht für zwei große Monitore. Preis fünfunddreißig Euro. Ich trage ihn bis zur Haustür, weiter nicht. Die Wohnung ist im dritten Stock mit Aufzug. Farbe Birke. Keine Käufe auf Rechnung." },
        { id: "e", title: "Kleiderschrank", body: "Zweitüriger Schrank, innen eine Stange und zwei Böden, Spiegel an einer Tür. Höhe zwei Meter, passt nicht in jedes Altbauzimmer. Preis siebzig Euro. Zerlegen kann ich ihn, Schrauben liegen in einer Tüte. Abholung nur abends nach achtzehn Uhr, tagsüber bin ich im Dienst." },
        { id: "f", title: "Drei Lampen", body: "Zwei Stehlampen und eine kleine Tischlampe, alle funktionieren, eine braucht eine neue Birne. Kein Designerstück, aber warmes Licht. Zusammen dreißig Euro, einzeln gebe ich sie nicht ab. Abholung im Erdgeschoss, bar bei Übergabe. Die Kabel sind kurz, eine Verlängerung sollten Sie mitdenken." },
        { id: "g", title: "Küchentisch für zwei", body: "Kleiner Tisch, rund, Durchmesser achtzig Zentimeter, für zwei Teller und einen Laptop. Kein Esstisch für eine Familie. Preis fünfundzwanzig Euro. Ein Stuhl ist dabei, der zweite fehlt. Abholung am Mittwoch, die Küche wird an dem Tag renoviert. Wasserschaden gibt es nicht." },
        { id: "h", title: "Samstag alles raus", body: "Umzug am Samstag, was bis vierzehn Uhr nicht weg ist, kommt in den Container. Bücherkisten, ein Teppich und Geschirr stehen im Hof. Keine Möbelstücke wie Bett oder Schrank, die sind schon vergeben. Preise nach Gefühl, vieles für einen kleinen Beitrag. Kommen Sie früh, der Hof ist nur bis zum Nachmittag offen." },
        { id: "i", title: "Bürostuhl", body: "Drehstuhl mit Armlehnen, höhenverstellbar, Rollen für harte Böden. Der Bezug ist dunkelblau und an einer Kante abgewetzt. Preis fünfundvierzig Euro. Abholung im Bürotrakt, bitte den Empfang anrufen, nicht einfach hochfahren. Eine Rechnung für Vereine ist möglich, für Privatleute bar." },
        { id: "j", title: "Matratze neunzig", body: "Matratze neunzig mal zweihundert, zwei Jahre alt, Bezug waschbar und frisch gewaschen. Kein Bettgestell dabei. Preis zwanzig Euro. Nur an Leute, die sie am Stück tragen können, ich habe kein Auto. Nichtraucherhaus. Abholung sonntags, unter der Woche bin ich in der Schicht." },
      ],
      example: {
        prompt: "Ich suche ein gebrauchtes Sofa für zwei bis drei Personen und kann es mit einer zweiten Person eine Treppe hinuntertragen.",
        correct: "a",
        explanation: "Der Dreisitzer ist ohne Aufzug abzuholen und zu zweit tragbar.",
      },
      items: [
        { prompt: "Wir brauchen einen Esstisch für sechs Personen. Stühle haben wir schon.", correct: "b", explanation: "Der Eichentisch ist für sechs Personen, Stühle sind nicht dabei." },
        { prompt: "Mein Kind ist fünf. Ich suche ein kleines Bett mit Lattenrost, die Matratze kaufe ich neu.", correct: "c", explanation: "Das Kinderbett ist für Kinder bis etwa sieben, mit Lattenrost und ohne Matratze." },
        { prompt: "Ich brauche einen schmalen Schreibtisch für einen Laptop in einer Wohnung mit Aufzug.", correct: "d", explanation: "Der Schreibtisch ist schmal, für einen Laptop gedacht, und die Wohnung hat einen Aufzug." },
        { prompt: "Ich suche einen großen Kleiderschrank und kann ihn nur abends abholen.", correct: "e", explanation: "Der Schrank ist zweitürig und nur nach achtzehn Uhr abzuholen." },
        { prompt: "Ich möchte mehrere Lampen auf einmal, keine einzelnen Teile.", correct: "f", explanation: "Die drei Lampen werden nur zusammen abgegeben." },
        { prompt: "Ich suche eine gebrauchte Waschmaschine, die noch diese Woche geliefert wird.", correct: "0", explanation: "Keine Anzeige bietet eine Waschmaschine oder eine Lieferung. Alles ist Selbstabholung von Möbeln." },
        { prompt: "Ich brauche eine einzelne Matratze in der Breite neunzig und kann sonntags kommen.", correct: "j", explanation: "Die Matratze ist neunzig breit, ohne Gestell, Abholung am Sonntag." },
      ],
    },
    t4: {
      question: "Sollen Jugendliche schon ab sechzehn Jahren wählen dürfen?",
      proposal: "Das Wahlalter soll auf sechzehn sinken. Wer mit sechzehn eine Ausbildung beginnt und Steuern mitfinanzieren hilft, soll auch über Politik mitentscheiden. Die Schulen sollen den Schritt mit Unterricht begleiten, nicht mit Parteireklame.",
      example: {
        name: "Mara",
        body: "Ich bin sechzehn und dafür. In der Ausbildung höre ich täglich, wie Entscheidungen der Stadt meinen Betrieb treffen. Zuschauen ohne Kreuz auf dem Zettel fühlt sich falsch an. Unterricht ja, Plakate im Klassenzimmer nein.",
        correct: "ja",
        explanation: "Mara unterstützt das Wahlalter sechzehn und will den Unterricht dazu.",
      },
      comments: [
        { name: "Herr Feld", body: "Ich bin dagegen. Mit sechzehn fehlt vielen noch die Ruhe, ein Programm zu Ende zu lesen, statt nur eine Überschrift zu teilen. Das Wahlrecht mit achtzehn ist kein Misstrauen, sondern eine Grenze, die man erklären kann. Lieber mehr Politikunterricht, ohne gleich die Wahlurne in die Schule zu stellen. Mit achtzehn ist das Kreuz früh genug.", correct: "nein", explanation: "Herr Feld lehnt das Wahlalter sechzehn ab." },
        { name: "Frau Demir", body: "Ja. Meine Tochter arbeitet seit einem Jahr und zahlt in die Kasse ein, wählen darf sie nicht. Das passt für mich nicht zusammen. Der Unterricht muss sachlich bleiben, sonst wird die Klasse zum Werbeplatz. Mit dieser Bedingung stimme ich dem Vorschlag zu und erwarte klare Regeln für den Unterricht, sonst wird es laut.", correct: "ja", explanation: "Frau Demir ist für das Wahlrecht ab sechzehn, wenn der Unterricht sachlich bleibt." },
        { name: "Jonas", body: "Nein. Ich war mit sechzehn vor allem mit der Clique beschäftigt und hätte gewählt wie mein lautester Freund. Heute bin ich froh, dass ich warten musste. Ein Kreuz ist schnell gesetzt und vier Jahre lang gültig. Diese Pause hat mir gutgetan und mich vor einem vorschnellen Kreuz bewahrt. Heute würde ich warten.", correct: "nein", explanation: "Jonas ist aus eigener Erfahrung gegen das frühere Wahlalter." },
        { name: "Frau Salm", body: "Ich stimme zu, aber nicht aus Romantik. In der Schülervertretung sehe ich Jugendliche, die Haushalt und Buslinien genauer kennen als mancher Stadtrat. Sie sollen mitentscheiden, wo die Linie abends aufhört. Wer mitredet, lernt schneller, Verantwortung zu tragen, statt nur zuzuhören. Die Buslinie am Abend kennen sie oft besser als viele Erwachsene.", correct: "ja", explanation: "Frau Salm unterstützt den Vorschlag wegen der konkreten Kenntnisse der Jugendlichen." },
        { name: "Herr Kruse", body: "Dagegen. Erst die Volljährigkeit, dann die Wahl. Mit sechzehn darf man vieles noch nicht allein unterschreiben, warum dann das Grundgesetz mitbestimmen. Der Vorschlag vermischt zwei Alter, die der Gesetzgeber aus gutem Grund getrennt hat. Ich bleibe bei achtzehn und halte diese Grenze ohne jeden Zweifel für verständlich. Daran rüttle ich nicht.", correct: "nein", explanation: "Herr Kruse will beim Wahlalter achtzehn bleiben." },
        { name: "Aylin", body: "Dafür. Klimafolgen treffen meine Jahrgänge länger als die Generation, die heute die Mehrheit der Stimmen hat. Ich will nicht warten, bis ich achtzehn bin, um zu einer Buslinie oder zu einem Kohleausstieg ja oder nein zu sagen. Der Unterricht soll Quellen zeigen, keine Parteien, und die Abstimmung ernst nehmen, nicht als Spiel.", correct: "ja", explanation: "Aylin ist für das Wahlalter sechzehn und nennt langfristige Entscheidungen." },
        { name: "Frau Bode", body: "Ich finde sechzehn zu früh und achtzehn nicht heilig, aber der Sprung im Vorschlag ist mir zu groß. Man könnte bei Kommunalwahlen beginnen und die Landtagswahl später öffnen. Alles auf einmal überfordert Schulen und Familien. So, wie es dasteht, sage ich nein und warte auf einen kleineren, ruhigeren Schritt. Mehr Tempo will ich nicht.", correct: "nein", explanation: "Frau Bode lehnt den Vorschlag in dieser Form ab und will höchstens einen kleineren Schritt." },
      ],
    },
    t5: {
      title: "Platzordnung Camping Seeblick",
      body: `Der Campingplatz Seeblick liegt direkt am Wasser und bleibt nur angenehm, wenn alle dieselben wenigen Regeln kennen.

Ruhe ist von zweiundzwanzig Uhr bis sieben Uhr. In dieser Zeit keine Musik, kein lautes Einparken und keine Gruppe auf dem Weg zur Dusche. Wer nachts ankommt, sucht den Platz mit der Taschenlampe, nicht mit dem Fernlicht.

Geschwommen wird nur in der markierten Bucht und nur bei Tageslicht. Nach Sonnenuntergang bleibt das Wasser tabu, auch für geübte Schwimmer. Die Stege sind rutschig, Kinder unter zwölf Jahren gehen nur mit einer erwachsenen Person ins Wasser.

Hunde bleiben an der Leine und dürfen nicht an den Strand. Auf dem eigenen Platz ist ein Hund erlaubt, auf der Liegewiese nicht. Hinterlassenschaften gehören in die Tonne am Tor, nicht im Gebüsch.

Feuer nur in den Metallringen, die der Platz stellt. Ein Grill auf dem Boden ist verboten, auch wenn das Gras nass aussieht. Die Ringe sind abends bis zweiundzwanzig Uhr nutzbar, danach wird die Glut gelöscht.

Die Rezeption ist von acht bis zwanzig Uhr geöffnet. Nachts liegt ein Notfallzettel an der Scheibe, die Tür bleibt zu. Im Juli darf ein Aufenthalt höchstens sechs Nächte dauern, damit mehr Familien einen Platz bekommen. Wer länger bleiben will, fragt im Juni für einen anderen Monat.

Autos parken auf dem Sammelplatz hinter der Rezeption, nicht auf der Parzelle. Der Weg zwischen den Zelten bleibt frei für einen Krankenwagen. Müll wird getrennt: Rest, Glas und der Behälter für Speisereste neben der Küche.

Wer die Regeln zweimal ignoriert, reist ohne Erstattung ab. Einmal erinnern wir freundlich, beim zweiten Mal ist der Platz am nächsten Morgen frei.`,
      items: [
        {
          prompt: "Wann ist auf dem Platz Nachtruhe?",
          a: "von zweiundzwanzig Uhr bis sieben Uhr",
          b: "nur am Sonntagmorgen",
          c: "gar nicht, es ist ein Festplatz",
          correct: "a",
          explanation: "Die Ruhe gilt von zweiundzwanzig Uhr bis sieben Uhr.",
        },
        {
          prompt: "Wo darf man schwimmen?",
          a: "überall am Ufer, auch nachts",
          b: "nur in der markierten Bucht bei Tageslicht",
          c: "nur vom Steg aus nach Sonnenuntergang",
          correct: "b",
          explanation: "Erlaubt ist die markierte Bucht bei Tageslicht. Nach Sonnenuntergang ist das Wasser tabu.",
        },
        {
          prompt: "Was gilt für Hunde?",
          a: "Sie dürfen frei an den Strand.",
          b: "Sie sind auf dem ganzen Platz verboten.",
          c: "Sie bleiben an der Leine und weg vom Strand.",
          correct: "c",
          explanation: "Hunde sind an der Leine erlaubt, aber nicht am Strand und nicht auf der Liegewiese.",
        },
        {
          prompt: "Wie lange darf man im Juli bleiben?",
          a: "höchstens sechs Nächte",
          b: "höchstens zwei Nächte",
          c: "so lange man will",
          correct: "a",
          explanation: "Im Juli ist der Aufenthalt auf sechs Nächte begrenzt.",
        },
      ],
    },
  },
  schreiben: {
    t1: {
      title: "Eine Woche bei der Gastfamilie",
      situation: "Sie haben eine Woche bei einer Gastfamilie verbracht. Schreiben Sie einer Freundin. Beschreiben Sie die Familie, erzählen Sie von einem Ereignis und laden Sie die Freundin ein, das nächste Mal mitzukommen.",
      bullets: ["Beschreiben Sie die Gastfamilie.", "Erzählen Sie von einem Ereignis in der Woche.", "Laden Sie Ihre Freundin ein, das nächste Mal mitzukommen."],
      signals: [
        ["familie", "kinder", "eltern", "freundlich", "wohnung"],
        ["ausflug", "essen", "abend", "fest", "markt"],
        ["mitkommen", "nächste", "naechste", "einladen", "zusammen"],
      ],
      structureHint: "Schreiben Sie eine Anrede, gehen Sie auf alle drei Punkte ein und schließen Sie mit einem Gruß.",
    },
    t2: {
      title: "Prüfungen abschaffen",
      situation: "In einem Gästebuch lesen Sie den folgenden Beitrag. Schreiben Sie Ihre Meinung dazu, etwa 80 Wörter.",
      post: {
        author: "Samir K.",
        date: "2. Juni",
        time: "07:40",
        text: "Schulen sollten Prüfungen abschaffen. Noten machen vor allem Stress und sagen wenig darüber, was jemand wirklich kann. Wer vor der Klassenarbeit nicht schläft, lernt nicht besser, sondern wird nur müde und unsicher. Besser wären Gespräche und kleine Aufgaben über das ganze Jahr.",
      },
      signals: [
        ["meinung", "finde", "dafür", "dagegen", "stimme"],
        ["prüfung", "pruefung", "note", "stress", "schlaf"],
        ["beispiel", "bei uns", "klasse", "lehrer", "angst"],
        ["vorschlag", "sollte", "besser", "gespräch", "gespraech"],
      ],
    },
    t3: {
      title: "Abschied vom Verein",
      situation: "Ihr Kind verlässt den Sportverein. Schreiben Sie eine Nachricht an den Trainer, Herrn Wolf. Nennen Sie den Grund und bedanken Sie sich.",
      bullets: ["Sagen Sie, dass Ihr Kind den Verein verlässt.", "Nennen Sie einen Grund.", "Bedanken Sie sich bei Herrn Wolf."],
      signals: [
        ["verein", "austreten", "verlässt", "verlaesst", "aufhören", "aufhoeren"],
        ["umzug", "schule", "zeit", "grund", "training"],
        ["danke", "dank", "trainer", "wolf"],
      ],
    },
  },
  sprechen: {
    t1: {
      title: "Kochabend",
      boxTitle: "Einen Kochabend planen",
      situation: "Sie und Ihre Partnerin möchten einen Kochabend mit Gerichten aus verschiedenen Ländern organisieren. Planen Sie gemeinsam.",
      prompts: ["Welche Länder oder Gerichte nehmen wir?", "Wo kochen wir?", "Wer bringt welche Zutaten mit?", "Wann fangen wir an und wen laden wir ein?"],
      partnerName: "Lina",
      opener: "Ich hätte Lust auf einen Kochabend. Sollen wir jedes Land einer Person geben, oder kochst du lieber alles zusammen?",
    },
    t2: {
      topicA: {
        id: "enkel",
        title: "Sollten Großeltern regelmäßig auf Enkel aufpassen?",
        talk: [
          "Sollten Großeltern regelmäßig auf Enkel aufpassen? Ich stelle die Frage vor, erzähle ein Beispiel aus meiner Familie, beschreibe die Situation bei uns, nenne Vorteile und Nachteile und schließe mit meiner Meinung.",
          "Meine Großmutter hat mich einmal in der Woche aus der Schule abgeholt. Das war schön, weil sie Zeit hatte und Geschichten erzählt hat. Als sie müde wurde, hat niemand laut gesagt, dass es zu viel war. Sie hat weitergemacht, bis sie krank wurde. Danach hatte die Familie ein schlechtes Gewissen.",
          "In meiner Stadt passen viele Großeltern dienstags und donnerstags auf, weil die Kitas früher schließen als die Büros. Manche wollen das gern, andere trauen sich nicht, nein zu sagen. Einen Anspruch der Eltern auf die Großeltern gibt es nicht, aber der Druck ist da.",
          "Ein Vorteil ist die Nähe und das Gefühl, zur Familie zu gehören. Ein Nachteil ist die Belastung, wenn die Großeltern selbst Termine oder wenig Kraft haben. Ich finde regelmäßiges Aufpassen gut, aber nur freiwillig und mit einem klaren Tag, nicht als stiller Dauerauftrag. Eltern sollten eine andere Lösung haben, falls jemand absagt.",
          "So bleibt die Hilfe eine Freude. Danke fürs Zuhören.",
        ],
      },
      topicB: {
        id: "gesundheit",
        title: "Ist Homeoffice gut für die Gesundheit?",
        talk: [
          "Ist Homeoffice gut für die Gesundheit? Ich nenne das Thema, eine eigene Erfahrung, die Lage in meiner Stadt, Vorteile und Nachteile, und am Ende sage ich, was ich davon halte.",
          "Im letzten Winter habe ich zwei Tage pro Woche zu Hause gearbeitet. Ich habe mittags richtig gegessen und den Weg im Stau gespart. Nach einigen Wochen tat mir aber der Rücken weh, weil der Stuhl schlecht war, und ich bin abends weniger vor die Tür gegangen.",
          "Bei uns bieten viele Büros ein oder zwei Tage an, die Werkstätten nicht. Wer Kinder hat, ist froh über die ruhige Stunde. Wer allein wohnt, vermisst die Kollegen und bleibt länger am Bildschirm, weil niemand Feierabend sagt.",
          "Gut ist die Ruhe und der wegfallende Stress im vollen Bus. Schlecht ist zu wenig Bewegung und die Grenze zwischen Arbeit und Sofa, die verschwindet. Ich finde Homeoffice gesund, wenn der Platz stimmt, man Pausen macht und nicht die ganze Woche allein bleibt. Fünf Tage nur zu Hause würde ich nicht empfehlen.",
          "Ein Mischmodell ist für mich der gesündere Weg. Danke, das war mein Vortrag.",
        ],
      },
    },
    t3: {
      followups: {
        enkel: "Du sagst, es muss freiwillig sein. Wie oft in der Woche findest du Aufpassen noch in Ordnung?",
        gesundheit: "Du sprichst über den Rücken und die Bewegung. Was wäre für dich eine gesunde Grenze bei den Tagen zu Hause?",
      },
    },
  },
};
