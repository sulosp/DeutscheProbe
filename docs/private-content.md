# Privater Inhalt

JSON-Dateien liegen lokal in `private-content/` (nicht im Git). Eine Datei ist ein Satz. `raw/` ist nur für den PDF-Auszug und wird nicht importiert.

`n` und `trackId` gehören zusammen (zum Beispiel `goethe-b1` und `1`). `exam` ist ein `MockExam` ohne die Aufgabenteile. Jeder Eintrag in `parts` ist ein `Teil`: `skill` ist `hoeren`, `lesen`, `schreiben`, `sprechen` oder `sprachbausteine`, `teil` ist die Nummer, `payload` der Teil. Audiodateien stehen relativ daneben und kommen in den privaten Bucket `exam-audio`. `kind` ist `clip` (Hörtext) oder `cue` (Ansage).

Das Beispiel unten ist Platzhaltertext, keine Prüfungsaufgabe:

```json
{
  "n": 1,
  "trackId": "goethe-b1",
  "title": "Beispielsatz 1",
  "exam": {
    "id": "beispiel-satz-1",
    "trackId": "goethe-b1",
    "provider": "goethe",
    "level": "B1",
    "title": "Beispielsatz 1",
    "isFree": false,
    "label": "Beispieldaten",
    "modules": [
      {
        "id": "lesen",
        "skill": "lesen",
        "title": "Lesen",
        "minutes": 10,
        "intro": { "text": "Beispieltext 1" },
        "teile": []
      }
    ],
    "breaks": [],
    "scoring": {
      "kind": "goethe-modular",
      "perModuleMax": 100,
      "pass": 60,
      "convert": { "lesen": "x100/30", "hoeren": "x100/30" }
    }
  },
  "parts": [
    {
      "skill": "lesen",
      "teil": 1,
      "payload": {
        "id": "beispiel-lesen-1",
        "number": 1,
        "title": "Beispieltext 1",
        "instruction": "Lies den Beispieltext.",
        "stimuli": [
          { "kind": "text", "id": "beispiel-text-1", "body": "Beispieltext 1.", "genre": "email" }
        ],
        "items": [
          {
            "id": "beispiel-item-1",
            "number": 1,
            "type": "rf",
            "prompt": "Beispiel?",
            "correct": "richtig",
            "points": 1,
            "explanation": "Beispiel."
          }
        ],
        "maxRaw": 1
      }
    }
  ],
  "audio": [{ "clipId": "beispiel-hoeren-1", "file": "audio/beispiel-hoeren-1.mp3", "kind": "clip" }]
}
```

Dieselbe Datei liegt unter `docs/private-set.example.json`. Ein vollständiger Goethe-B1-Satz wird zusätzlich mit dem vorhandenen Prüfer `validateGoetheB1` geprüft.
