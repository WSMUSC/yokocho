# Yokocho 横丁

A Tokyo street & izakaya journey web game for learning **JLPT N5–N4 vocabulary, phrases, and grammar**, with an instant **English / Thai (ไทย)** toggle.

## Features
- **6 Tokyo Stops (48 JLPT N5–N4 items)**:
  - **JLPT N5**: Konbini Counter, Shinjuku Station, Lantern Izakaya
  - **JLPT N4**: Meiji Shrine, Shibuya Crossing, Evening Onsen
- **3 Challenge Types**: Vocab & Phrase Match, Particle/Grammar Drop, and Sentence Builder
- **Quick Modes**: Yokocho Rush (mixed N5–N4) & Review Weak Spots
- **Study Helpers**: Furigana toggle (`ふり`), Romaji toggle (`Aa`), Japanese audio pronunciation (`ja-JP`), and grammar notes after every question
- **Progress**: Yen rewards, combo streaks, Bronze/Silver/Gold Eki Stamps, and a filterable Phrase & Grammar Notebook (saved in `localStorage`)

## Run Locally
No build step required—just serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
