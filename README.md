# philoupateer — Earth Science lab

A static study site for the Grade 10 Earth Science practical (Egyptian STEM
Schools): 31 specimens, each with a turnable 3D model, the notes from the
class sheets, researched properties, and a separate practice section.

## Run it

No build step and no server code. Any static host works: open `index.html`
through a web server (not `file://`, the 3D models need HTTP).

    python3 -m http.server 8000     # then open http://localhost:8000

## What is where

    index.html            the whole page (hero, kit, cabinet, detail panel, practice)
    assets/style.css      all styling, dark theme, Arabic right-to-left rules
    assets/app.js         data wiring, grid, filters, detail panel, quiz, language toggle
    assets/specimen3d.js  the 3D viewer (three.js): geometry, texture, spin
    vendor/three.min.js   three.js, vendored locally (no CDN, works offline)
    data/samples.js       the 31 specimens: id, name, class, texture, hardness,
                          streak, lustre, cleavage, HCl, magnetism, notes, extra
    data/extra.js         long-form identification notes per specimen
    data/ar-1.js, ar-2.js Arabic strings for names, classes and notes
    data/practice.js      which image each specimen uses in the quiz (PRACTICE)
                          and which image is its 3D texture (TEX)
    img/samples/*.jpg     512 px reference photo per specimen (grid + photo mode)
    img/practice/*.png    820 px quiz image per specimen (tight crop, sticker kept)
    img/texp/*.jpg        clean surface patch per specimen, sticker-free,
                          used only as the 3D model's texture map

## Routes

    index.html            the reference page
    #practice             the practice section
    #quiz                 starts a round of ten questions
    #/<id>                a specimen, e.g. #/granite

## Notes

- All paths are relative, so the folder can be dropped into any host as is.
- Photo mode shows the original crop with the class number tag, because every
  sheet numbers from 1 so a number gives nothing away. The 3D texture uses a
  different, tag-free patch of the same specimen.
- Source photos are single-angle classroom shots, about 200 px per specimen,
  so the models read soft at full size. That is the photo, not the page.
