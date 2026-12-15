# pH and Acid–Base Balance

[Open the site](https://dr-garcia-ph-and-acid-base-balance.netlify.app/) · [Chapter 2 home](https://dr-garcia-chemical-level-of-life.netlify.app/) · [Repository](https://github.com/victogarcia4/dr-garcia-ph-and-acid-base-balance)

## Delivery

The local master is Video/pH and Acid–Base Balance.mp4. Keep Video with this project. Git contains the browser video and source. Netlify serves app without a build step. The original course documents, model weights and production cache are excluded.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| Full HD master | 16,916,238 | 74f4af738976cd914192f851d8d3059ca204faf82bbc127a735146048c18c215 |
| Web MP4 | 12,875,445 | e82ac9e24fbefea6bc41ee1b8196d548cbf05c56750c49ea14cb6ec26382af54 |

## Teaching decisions

The outline uses 7.4 as a dividing line. The lesson uses the 7.35–7.45 arterial interval from slide 30 and distinguishes blood pH states from processes using Merck. The nasal example represents the nasal mucosal surface. The traditional semen interval is illustrative. It is not a cutoff.

pH = −log₁₀ a(H⁺), often approximated as −log₁₀[H⁺] in dilute solutions. Dots show relative activity. The 0–14 scale is a common teaching window. Neutral pH depends on temperature. Fluid ranges illustrate variation and are not diagnostic cutoffs.

The course references are Ch 02.docx.doc.md, section 2.2 G–H, and Shier, Hole’s Human Anatomy & Physiology, 15th edition, Chapter 2 PowerPoint slides 25–33. All examples use original wording and renders.

- [2.4 Inorganic Compounds](https://openstax.org/books/anatomy-and-physiology-2e/pages/2-4-inorganic-compounds-essential-to-human-functioning)
- [26.4 Acid-Base Balance](https://openstax.org/books/anatomy-and-physiology-2e/pages/26-4-acid-base-balance)
- [Merck Manual · Acid-base regulation](https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation)
- [MedlinePlus · Urine pH](https://medlineplus.gov/ency/article/003583.htm)
- [Reported values for sweat, saliva and gastric secretions](https://pmc.ncbi.nlm.nih.gov/articles/PMC13113581/)
- [Bile pH · Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC128322/#t2)
- [England et al. · Nasal pH](https://pubmed.ncbi.nlm.nih.gov/10196653/)
- [Haugen and Grotmol · Semen pH and measurement limits](https://pubmed.ncbi.nlm.nih.gov/9675619/)

## Rebuild

Use Python 3.12, OpenGL 3.3, Windows Segoe UI and the packages in production/requirements.txt. Set KOKORO_DIR to a folder with kokoro-v1.0.onnx and voices-v1.0.bin. For the hemoglobin model the first render downloads 4HHB from RCSB. Run these commands from this repository. Preserve any master you want to keep first.

```powershell
python -X utf8 production/voice.py
python -X utf8 production/movie.py
python -X utf8 production/movie.py render
python -X utf8 production/package.py
```

The default movie command makes previews. The render command makes a silent 24 fps film. The final command muxes chapters, captions and audio and creates the 720p web encode. If revising lesson.py, check chapter indices and visual timings in movie.py, classroom activities in app/study.js and the displayed duration in index.html. Use a fresh cache when changing voices or speed.

## Checks

Both MP4 files decoded through the end with FFmpeg. The master contains AAC, chapter markers and selectable English text. All 55 ordered WebVTT cues match the words in the timed script. Three scenario recordings decoded successfully.

Faculty review of content, a complete human listen-through and caption review, assistive technology testing and physical-device testing remain open. WCAG 2.2 AA is a design target.
