# Language Involuntarily Colors Perception (`cStroop4mllm`)

Project page and Extended Version host for the AAAI-2027 paper:

> **Language Involuntarily Colors Perception: Graded Semantic Influence on Color Judgments in Multimodal Large Language Models**  
> Linfeng Jiang\*, Yi-Long Lu\*, Di He†, Hang Zhang† (*AAAI 2027*)

- **Live Project Page (Extended Version):** https://rorschachssr.github.io/cStroop4mllm
- **Main Paper PDF:** [`assets/pdfs/main.pdf`](assets/pdfs/main.pdf) (9 pages)
- **Supplementary Material / Appendix PDF:** [`assets/pdfs/appendix.pdf`](assets/pdfs/appendix.pdf) (21 pages; 13 tables, 18 figures)

## Repository Structure

```text
cStroop4mllm/
├── index.html          # Static project page with interactive figure tabs & dual PDF reader
├── assets/
│   ├── css/style.css   # Self-contained stylesheet (zero external CSS framework)
│   ├── js/main.js      # Tabs, PDF switcher, lightbox zoom, BibTeX copy, scrollspy
│   ├── figures/        # High-DPI web renders of main (Figs. 1–5) & curated appendix figures
│   ├── pdfs/           # Final main.pdf (9 pp.) and appendix.pdf (21 pp.)
│   └── favicon.svg     # Munsell spectrum SVG icon
├── .nojekyll           # Direct static serving on GitHub Pages
└── LICENSE             # MIT License (website code)
```

## License & Copyright

- Website source code (`index.html`, `assets/css/`, `assets/js/`) is released under the [MIT License](LICENSE).
- The manuscript (`assets/pdfs/main.pdf`), supplementary material (`assets/pdfs/appendix.pdf`), and paper figures (`assets/figures/`) are provided for academic reading and citation; copyright remains with the authors / AAAI.
