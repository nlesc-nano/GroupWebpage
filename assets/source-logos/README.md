# Source logo artwork

Original logo files: the software logos, the BCMaterials and Ikerbasque logos, the InfanteLab header
logo and browser-tab icon, and the Kristyx logo. `npm run assets:build` (scripts/build-images.mjs)
writes the web versions to `static/logos/`. The website only uses those.

The QDEX logo's original is `qdex.svg`. Its lettering uses the Arial Heavy font, which renders
differently from machine to machine, so `qdex.png` is made from it with Inkscape. After changing the
SVG, run this before `npm run assets:build`:

```sh
inkscape assets/source-logos/qdex.svg --export-type=png --export-area-drawing --export-width=1600 --export-background-opacity=0 --export-filename=assets/source-logos/qdex.png
```
