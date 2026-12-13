# semiovis-site

Website of [SemioVis](https://github.com/massimoaria/SemioVis), the desktop app for visual social semiotics (Kress & van Leeuwen, *Reading Images*). Published with GitHub Pages.

The site is static and has no build dependencies other than Python 3.

```
template.html   one page with {{placeholders}}
build.py        the strings in English, Italian, French and Spanish; writes index.html, it/, fr/, es/
assets/         site.css, site.js, fonts, images
```

Edit `template.html` or the strings in `build.py`, then run `python3 build.py` and commit the generated pages. Preview the site with `python3 -m http.server` from this folder.

The download buttons ask the GitHub API for the latest SemioVis release, so they always point to its current files. If the request fails, they lead to the releases page.

Methodological terms (Given–New, demand, Actor …) stay in English in every language, as they do in the app.

## Credits

- Fonts: Fraunces and Inter, SIL Open Font License 1.1 (`assets/fonts/OFL-*.txt`).
- Example photograph: Israel Government Press Office, public domain, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barthelemy_Lambony_shaking_hands_with_Haim_Lior._D656-078.jpg).
- Screenshots: SemioVis.
- Portrait of Massimo Aria: from [massimoaria.com](https://massimoaria.com).

Code and text: MIT licence (see `LICENSE`).
