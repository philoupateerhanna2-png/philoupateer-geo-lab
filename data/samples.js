/* Philoupateer — Earth Science Lab
   Sample data transcribed from the student's own labelled specimen sheets.
   Property values are the standard reference values used in the Grade 10
   practical. Anything marked `u:1` varies between specimens (or cannot be
   tested with the exam kit) and is shown on the site as "varies". */

window.SAMPLES = [
{
  id: "granite", no: "2", name: "Granite", ar: "جرانيت",
  cls: "igneous", sub: "Intrusive", chem: "Felsic",
  texture: "Coarse-grained (phaneritic). Crystals 3–10 mm, visible to the naked eye.",
  photo: "img/samples/granite.jpg",
  p: {
    colour:  { v: "Pink, grey and white speckled: grey glassy quartz + pink K-feldspar + black biotite flakes." },
    hardness:{ v: "6–7 — scratches glass and is not scratched by a knife blade." },
    streak:  { v: "No streak: too hard to powder on the porcelain tile.", u: 1 },
    lustre:  { v: "Non-metallic. Individual grains are glassy (quartz) to pearly (feldspar)." },
    cleavage:{ v: "No rock cleavage. Quartz breaks with a curved (conchoidal) surface; feldspar shows flat cleavage faces." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [6, 7],
  exam: [
    "Coarse-grained: I can see pink feldspar, grey quartz and black mica grains with the naked eye.",
    "Hardness about 6–7: it scratches glass, and a knife does not scratch it.",
    "No reaction with dilute HCl."
  ],
  note: "Intrusive = it cooled slowly underground, which is why the crystals had time to grow large. The fine-grained version of the same magma is rhyolite.",
  m: { shape: "rock", amp: 0.35, freq: 2.3, grain: 0.55, rough: 0.92, tint: "#a8826f" }
},
{
  id: "gabbro", no: "5", name: "Gabbro", ar: "جابرو",
  cls: "igneous", sub: "Intrusive", chem: "Mafic",
  texture: "Coarse-grained (phaneritic), equigranular. Dark throughout, no quartz.",
  photo: "img/samples/gabbro.jpg",
  p: {
    colour:  { v: "Dark grey to black, with small pale plagioclase laths catching the light." },
    hardness:{ v: "About 6 — a knife does not scratch it; it scratches glass." },
    streak:  { v: "No streak: too hard to powder on the tile.", u: 1 },
    lustre:  { v: "Dull overall; the pyroxene grains are slightly shiny." },
    cleavage:{ v: "No rock cleavage; the plagioclase grains show flat cleavage faces." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Usually not magnetic, but some gabbros carry enough magnetite to give a weak pull.", u: 1 }
  },
  mohs: [6, 6],
  exam: [
    "Dark, coarse-grained rock with no quartz and no pink feldspar — I can see the grains.",
    "Noticeably heavy for its size (high density, about 3 g/cm³).",
    "No reaction with dilute HCl."
  ],
  note: "The intrusive twin of basalt: same mafic magma, but cooled slowly so the crystals are large. Being heavy and dark separates it from granite at a glance.",
  m: { shape: "rock", amp: 0.32, freq: 2.4, grain: 0.45, rough: 0.95, tint: "#2b2f33" }
},
{
  id: "diorite", no: "3", name: "Diorite", ar: "ديوريت",
  cls: "igneous", sub: "Intrusive", chem: "Intermediate",
  texture: "Coarse-grained (phaneritic). Salt-and-pepper: white plagioclase + black hornblende.",
  photo: "img/samples/diorite.jpg",
  p: {
    colour:  { v: "Black-and-white speckled (\"salt and pepper\"). No pink feldspar, no grey quartz." },
    hardness:{ v: "6–7 — a knife does not scratch it; it scratches glass." },
    streak:  { v: "No streak: too hard to powder on the tile.", u: 1 },
    lustre:  { v: "Non-metallic; the black hornblende needles have a slight shine." },
    cleavage:{ v: "No rock cleavage; plagioclase grains show flat faces." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [6, 7],
  exam: [
    "Coarse-grained and speckled black-and-white, with no pink feldspar and no quartz.",
    "Hardness about 6–7: scratches glass, not scratched by a knife.",
    "No reaction with dilute HCl."
  ],
  note: "Sits between granite and gabbro in composition: the pale grains are plagioclase, the dark ones hornblende. If you can see pink grains it is granite, not diorite.",
  m: { shape: "rock", amp: 0.34, freq: 2.35, grain: 0.6, rough: 0.9, tint: "#55565a" }
},
{
  id: "rhyolite", no: "9", name: "Rhyolite", ar: "ريوليت",
  cls: "igneous", sub: "Extrusive", chem: "Felsic",
  texture: "Fine-grained (aphanitic). Grains too small to see; sometimes flow banding.",
  photo: "img/samples/rhyolite.jpg",
  p: {
    colour:  { v: "Pale pink, cream, buff or light grey — a light-coloured rock." },
    hardness:{ v: "6–7 — scratches glass; a knife does not scratch it." },
    streak:  { v: "White to very pale grey.", u: 1 },
    lustre:  { v: "Dull to slightly glassy." },
    cleavage:{ v: "No cleavage; breaks with an uneven surface." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [6, 7],
  exam: [
    "Light-coloured (pink/cream) and fine-grained: I cannot see individual crystals.",
    "Hard: it scratches glass.",
    "No reaction with dilute HCl."
  ],
  note: "The extrusive twin of granite — same felsic magma, cooled fast at the surface, so no large crystals. Being light-coloured separates it from basalt, which is fine-grained and dark.",
  m: { shape: "rock", amp: 0.27, freq: 2.9, grain: 0.12, rough: 0.85, bands: 0.15, tint: "#cbb9a4" }
},
{
  id: "basalt", no: "8", name: "Basalt", ar: "بازلت",
  cls: "igneous", sub: "Extrusive", chem: "Mafic",
  texture: "Fine-grained (aphanitic), dense. Sometimes vesicular or with tiny phenocrysts.",
  photo: "img/samples/basalt.jpg",
  p: {
    colour:  { v: "Dark grey to black; greenish or brownish where weathered." },
    hardness:{ v: "5.5–6 — a knife blade barely marks it; it scratches glass." },
    streak:  { v: "White to pale grey.", u: 1 },
    lustre:  { v: "Dull to faintly glassy." },
    cleavage:{ v: "No cleavage; breaks with an uneven, splintery surface." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Often weakly magnetic because of magnetite — the magnet may pull slightly.", u: 1 }
  },
  mohs: [5.5, 6],
  exam: [
    "Very fine-grained and dark: no crystals visible, even with the lens.",
    "Hardness about 6 and heavy for its size.",
    "No reaction with dilute HCl (a magnet may pull it slightly)."
  ],
  note: "The commonest volcanic rock on Earth. Fine-grained + dark is the pair that separates it from gabbro, which is coarse-grained.",
  m: { shape: "rock", amp: 0.28, freq: 2.9, grain: 0.1, rough: 0.9, tint: "#23272b" }
},
{
  id: "andesite", no: "10", name: "Andesite", ar: "أنديزيت",
  cls: "igneous", sub: "Extrusive", chem: "Intermediate",
  texture: "Fine-grained (aphanitic), often porphyritic — small pale phenocrysts in a grey groundmass.",
  photo: "img/samples/andesite.jpg",
  p: {
    colour:  { v: "Medium grey, greenish-grey or brownish-purple." },
    hardness:{ v: "5.5–6 — it scratches glass; a knife barely marks it." },
    streak:  { v: "White to pale grey.", u: 1 },
    lustre:  { v: "Dull." },
    cleavage:{ v: "No cleavage." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [5.5, 6],
  exam: [
    "Fine-grained, medium grey-purple: colour sits between the light rhyolite and the dark basalt.",
    "Hardness about 6; a knife barely marks it.",
    "No reaction with dilute HCl."
  ],
  note: "Your sheet calls it \"non-granulated\", i.e. aphanitic — the grains are not visible. Named after the Andes mountains, where it is the typical lava of subduction volcanoes.",
  m: { shape: "rock", amp: 0.30, freq: 2.7, grain: 0.18, rough: 0.9, tint: "#5b5650" }
},
{
  id: "obsidian", no: "12", name: "Obsidian", ar: "أوبسيديان (الزجاج البركاني)",
  cls: "igneous", sub: "Extrusive", chem: "Felsic (glassy)",
  texture: "Glassy — no grains at all. Conchoidal fracture with sharp edges.",
  photo: "img/samples/obsidian.jpg",
  p: {
    colour:  { v: "Black, sometimes smoky brown at thin edges." },
    hardness:{ v: "5–5.5 — a knife scratches it, and it scratches glass." },
    streak:  { v: "Colourless to white.", u: 1 },
    lustre:  { v: "Vitreous — shiny like glass, the giveaway." },
    cleavage:{ v: "No cleavage. Breaks along smooth curved surfaces (conchoidal fracture) like thick glass." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [5, 5.5],
  exam: [
    "Black and glassy: it shines like glass and has no grains at all.",
    "Breaks with smooth curved (conchoidal) surfaces that leave sharp edges.",
    "Hardness about 5.5 — a knife scratches it. No reaction with dilute HCl."
  ],
  note: "It is volcanic glass, not a mineral: the lava cooled so fast that no crystals formed. Not a single mineral species — so \"glassy\" is the property to write.",
  m: { shape: "faceted", amp: 0.14, freq: 1.7, rough: 0.18, metal: 0.0, detail: 2, tint: "#15171a" }
},
{
  id: "pumice", no: "14", name: "Pumice", ar: "بومس (حجر الخفاف)",
  cls: "igneous", sub: "Extrusive", chem: "Felsic",
  texture: "Highly vesicular — a froth of gas holes. Very low density.",
  photo: "img/samples/pumice.jpg",
  p: {
    colour:  { v: "Very pale grey to white." },
    hardness:{ v: "About 6 (glass walls of the bubbles); it grinds easily because it is so porous." },
    streak:  { v: "White.", u: 1 },
    lustre:  { v: "Dull, earthy." },
    cleavage:{ v: "No cleavage; the rock is a mass of broken bubble walls." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [6, 6],
  exam: [
    "Full of gas holes and very light: it floats on water (density less than 1 g/cm³).",
    "Pale grey to white.",
    "No reaction with dilute HCl."
  ],
  note: "Floating is the fastest test in the exam and needs no tool. Pumice and scoria both have holes; pumice is pale and floats, scoria is dark red and sinks.",
  m: { shape: "rock", amp: 0.41, freq: 2.1, pits: 0.6, rough: 0.98, tint: "#cfcabf" }
},
{
  id: "scoria", no: "15", name: "Scoria", ar: "سكوريا",
  cls: "igneous", sub: "Extrusive", chem: "Mafic",
  texture: "Vesicular — full of holes, but denser than pumice.",
  photo: "img/samples/scoria.jpg",
  p: {
    colour:  { v: "Dark red-brown to black." },
    hardness:{ v: "5.5–6." },
    streak:  { v: "White to reddish-brown.", u: 1 },
    lustre:  { v: "Dull." },
    cleavage:{ v: "No cleavage." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Sometimes weakly magnetic.", u: 1 }
  },
  mohs: [5.5, 6],
  exam: [
    "Full of gas holes but heavy — it sinks in water, unlike pumice.",
    "Dark red-brown to black.",
    "No reaction with dilute HCl."
  ],
  note: "Same frothy origin as pumice, but a mafic (iron-rich) magma, which is why it is dark and dense instead of pale and floating.",
  m: { shape: "rock", amp: 0.41, freq: 2.2, pits: 0.55, rough: 0.97, tint: "#4a2a20" }
},

/* ─────────────────────────── METAMORPHIC ─────────────────────────── */,
{
  id: "gneiss", no: "1", name: "Gneiss", ar: "جنايس",
  cls: "metamorphic", sub: "Foliated", chem: "—",
  proto: "Granite (or another granite-like rock)",
  texture: "Coarse foliation: alternating light and dark bands (gneissic banding).",
  photo: "img/samples/gneiss.jpg",
  p: {
    colour:  { v: "Banded light and dark: white/grey quartz-feldspar bands against black mica-amphibole bands." },
    hardness:{ v: "6–7 — the light bands are quartz and feldspar." },
    streak:  { v: "White.", u: 1 },
    lustre:  { v: "Non-metallic; the dark bands have a slight sheen from mica." },
    cleavage:{ v: "No mineral cleavage controlling breakage — the rock splits along the banding, not into sheets." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [6, 7],
  exam: [
    "Banded: clear alternating light and dark layers, and the crystals are coarse.",
    "Hardness about 6–7; scratches glass.",
    "No reaction with dilute HCl."
  ],
  note: "Highest grade of the foliated rocks here. The banding is what separates it from granite: granite is speckled, gneiss is striped.",
  m: { shape: "rock", amp: 0.24, freq: 2.5, flatten: 0.62, bands: 0.55, rough: 0.88, tint: "#7d7f82" }
},
{
  id: "mica-schist", no: "3", name: "Mica schist", ar: "شيست ميكا",
  cls: "metamorphic", sub: "Foliated", chem: "—",
  proto: "Mudstone / shale",
  texture: "Foliated, medium-grained. Sparkling mica flakes; splits into thin sheets.",
  photo: "img/samples/mica-schist.jpg",
  p: {
    colour:  { v: "Grey-brown rock covered in silvery, shiny flakes." },
    hardness:{ v: "2.5–3 on the mica flakes (a fingernail scratches them); the quartz grains between them are harder." },
    streak:  { v: "White.", u: 1 },
    lustre:  { v: "Pearly to silky — the shine of the mica is the signature." },
    cleavage:{ v: "Perfect basal cleavage of the micas: the rock peels into thin flexible sheets." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [2.5, 3],
  exam: [
    "Sparkles: it is covered in silvery mica flakes and peels into thin sheets.",
    "Soft on the flakes — a fingernail scratches the mica (hardness about 2.5–3).",
    "No reaction with dilute HCl."
  ],
  note: "Schist means the mica has grown large enough to see and shine. Slate is the same kind of rock one grade lower, where the mica is too small to see.",
  m: { shape: "rock", amp: 0.23, freq: 2.6, flatten: 0.58, bands: 0.45, rough: 0.7, tint: "#6b6157" }
},
{
  id: "graphite-schist", no: "2", name: "Graphite schist", ar: "شيست جرافيتي",
  cls: "metamorphic", sub: "Foliated", chem: "—",
  proto: "Carbon-rich (graphitic) mudstone — your sheet writes \"graphite\"",
  texture: "Foliated, fine, flaky and greasy to the touch.",
  photo: "img/samples/graphite-schist.jpg",
  p: {
    colour:  { v: "Dark grey to black with a metallic sheen on the foliation planes." },
    hardness:{ v: "1–2 for the graphite — the rock itself is soft and marks paper." },
    streak:  { v: "Black — graphite writes, exactly like a pencil." },
    lustre:  { v: "Metallic to greasy on the flaky surfaces." },
    cleavage:{ v: "Perfect basal cleavage in the graphite flakes; the rock splits along the foliation." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [1, 2],
  exam: [
    "Black and greasy: it marks paper and your fingers with a black streak.",
    "Very soft (hardness 1–2).",
    "Foliated — it has a sheen and splits along flaky layers. No reaction with dilute HCl."
  ],
  note: "The streak is the killer test: graphite leaves a black line on the porcelain tile, which no other dark rock here does.",
  m: { shape: "rock", amp: 0.20, freq: 2.7, flatten: 0.58, bands: 0.455, rough: 0.55, metal: 0.35, tint: "#2a2b2d" }
},

/* ─────────────────────────── SEDIMENTARY ─────────────────────────── */,
{
  id: "slate", no: "6", name: "Slate", ar: "سليت (حجر الأردواز)",
  cls: "metamorphic", sub: "Foliated", chem: "—",
  proto: "Shale",
  texture: "Very fine-grained, with slaty cleavage — splits into flat plates.",
  photo: "img/samples/slate.jpg",
  p: {
    colour:  { v: "Dark grey to red-brown (yours is reddish)." },
    hardness:{ v: "3–4 — a knife scratches it, a fingernail does not." },
    streak:  { v: "White to grey.", u: 1 },
    lustre:  { v: "Dull to slightly silky." },
    cleavage:{ v: "Slaty cleavage: splits into thin, flat, hard plates, in a direction that is not the original bedding." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [3, 4],
  exam: [
    "Splits into thin flat sheets, and the surface is dull and very fine-grained.",
    "Harder than shale: a knife scratches it but a fingernail does not (hardness 3–4).",
    "No reaction with dilute HCl."
  ],
  note: "The classic slate/shale trap: both split into layers. Shale is softer (2.5–3), duller, and splits along bedding; slate is harder, slightly silky, and splits along cleavage.",
  m: { shape: "rock", amp: 0.18, freq: 2.8, flatten: 0.52, bands: 0.4, rough: 0.8, tint: "#4a3a34" }
},
{
  id: "marble", no: "13", name: "Marble", ar: "رخام",
  cls: "metamorphic", sub: "Massive (non-foliated)", chem: "—",
  proto: "Limestone",
  texture: "Massive, crystalline, sugary. No banding, no foliation.",
  photo: "img/samples/marble.jpg",
  p: {
    colour:  { v: "White to pink or grey, often with coloured veins." },
    hardness:{ v: "3 — a knife scratches it easily." },
    streak:  { v: "White." },
    lustre:  { v: "Sparkling, sugary (crystalline) rather than dull." },
    cleavage:{ v: "No rock cleavage; the calcite grains inside have rhombohedral cleavage." },
    hcl:     { v: "Fizzes strongly with cold dilute HCl — it is made of calcite (CaCO₃)." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [3, 3],
  exam: [
    "Fizzes strongly with dilute HCl — the rock is CaCO₃.",
    "Soft: a knife scratches it (hardness 3), and the surface sparkles like sugar.",
    "No layering or banding — it is massive."
  ],
  note: "Recrystallised limestone: the fossils and grains are gone, replaced by interlocking calcite crystals. That is why marble sparkles and limestone usually does not.",
  m: { shape: "rock", amp: 0.32, freq: 2.7, grain: 0.35, rough: 0.75, tint: "#c9bfba" }
},
{
  id: "quartzite", no: "11", name: "Quartzite", ar: "كوارتزايت",
  cls: "metamorphic", sub: "Massive (non-foliated)", chem: "—",
  proto: "Sandstone",
  texture: "Massive, granular. The quartz grains are fused, so it breaks across them.",
  photo: "img/samples/quartzite.jpg",
  p: {
    colour:  { v: "White, pink, red or brown." },
    hardness:{ v: "7 — harder than a knife blade, and it scratches glass." },
    streak:  { v: "White.", u: 1 },
    lustre:  { v: "Glassy, slightly greasy." },
    cleavage:{ v: "No cleavage; breaks with a curved or uneven surface straight through the grains." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [7, 7],
  exam: [
    "Very hard — it scratches glass and a knife cannot scratch it (hardness 7).",
    "Breaks across the grains instead of crumbling between them, unlike sandstone.",
    "No reaction with dilute HCl."
  ],
  note: "Metamorphosed sandstone: the quartz grains have recrystallised and welded together. Sandstone crumbles grain by grain; quartzite snaps through them.",
  m: { shape: "rock", amp: 0.34, freq: 2.6, grain: 0.4, rough: 0.8, tint: "#b08776" }
},
{
  id: "conglomerate", no: "1", name: "Conglomerate", ar: "كونجلوميريت",
  cls: "sedimentary", sub: "Clastic", chem: "—",
  texture: "Clastic. Rounded clasts larger than 2 mm, set in a finer matrix.",
  photo: "img/samples/conglomerate.jpg",
  p: {
    colour:  { v: "Mixed: pebbles of several colours in a grey-brown matrix." },
    hardness:{ v: "Varies with the pebbles and cement, roughly 4–6.", u: 1 },
    streak:  { v: "White to grey.", u: 1 },
    lustre:  { v: "Dull." },
    cleavage:{ v: "No cleavage; breaks around the pebbles." },
    hcl:     { v: "No reaction with dilute HCl unless the cement is calcareous — check a fresh surface.", u: 1 },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [4, 6],
  exam: [
    "Made of rounded pebbles, all larger than 2 mm, cemented together — I can see and feel the separate stones.",
    "The fragments are rounded, not sharp.",
    "Usually no reaction with dilute HCl."
  ],
  note: "Rounded clasts mean the pieces were carried and worn by water before being buried. The only difference from breccia is rounded vs sharp.",
  m: { shape: "rock", amp: 0.41, freq: 2.0, grain: 0.75, rough: 0.95, tint: "#6f655a" }
},
{
  id: "breccia", no: "2", name: "Breccia", ar: "بريشيا",
  cls: "sedimentary", sub: "Clastic", chem: "—",
  texture: "Clastic. Angular clasts larger than 2 mm.",
  photo: "img/samples/breccia.jpg",
  p: {
    colour:  { v: "Mixed angular fragments in a finer matrix." },
    hardness:{ v: "Varies with the fragments and cement, roughly 4–6.", u: 1 },
    streak:  { v: "White to grey.", u: 1 },
    lustre:  { v: "Dull." },
    cleavage:{ v: "No cleavage; breaks around the fragments." },
    hcl:     { v: "No reaction with dilute HCl unless the cement is calcareous.", u: 1 },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [4, 6],
  exam: [
    "Made of angular, sharp-edged fragments larger than 2 mm cemented together.",
    "The pieces are broken, not rounded — that is what makes it breccia and not conglomerate.",
    "Usually no reaction with dilute HCl."
  ],
  note: "Sharp fragments mean the pieces did not travel far: they broke and were buried close to home (a fault zone, a scree slope, a debris flow).",
  m: { shape: "rock", amp: 0.42, freq: 2.1, grain: 0.7, rough: 0.95, tint: "#6a5c4e" }
},
{
  id: "sandstone", no: "3 / 4", name: "Sandstone", ar: "حجر رملي",
  cls: "sedimentary", sub: "Clastic", chem: "—",
  texture: "Clastic. Grains 1/16 mm to 2 mm (62.5 µm–2 mm), gritty to the touch.",
  photo: "img/samples/sandstone.jpg",
  p: {
    colour:  { v: "Buff, red, brown or yellow." },
    hardness:{ v: "6–7 where the grains are quartz, as here." },
    streak:  { v: "White.", u: 1 },
    lustre:  { v: "Dull, grainy." },
    cleavage:{ v: "No cleavage; breaks between the grains, so it crumbles grain by grain." },
    hcl:     { v: "No reaction with dilute HCl unless the cement is calcareous.", u: 1 },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [6, 7],
  exam: [
    "Feels gritty, like sandpaper, and the individual sand grains are visible with the lens.",
    "The grains are between 1/16 mm and 2 mm across.",
    "Usually no reaction with dilute HCl."
  ],
  note: "Your sheet wrote \"from 2 mm to 62 µm\", which is the same range written the other way round: 62.5 µm = 1/16 mm. Sandstone breaks between the grains; quartzite breaks through them.",
  m: { shape: "rock", amp: 0.30, freq: 2.4, grain: 0.5, rough: 0.92, tint: "#b3926a" }
},
{
  id: "shale", no: "5", name: "Shale / mudstone", ar: "شيل (حجر طيني)",
  cls: "sedimentary", sub: "Clastic", chem: "—",
  texture: "Clastic. Grains finer than 1/16 mm (62.5 µm) — too small to see; splits along bedding.",
  photo: "img/samples/shale.jpg",
  p: {
    colour:  { v: "Grey, black, red or green." },
    hardness:{ v: "2.5–3 — a fingernail barely marks it, a knife scratches it easily." },
    streak:  { v: "White to grey.", u: 1 },
    lustre:  { v: "Dull, earthy." },
    cleavage:{ v: "Splits into thin flat layers along the original bedding planes." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [2.5, 3],
  exam: [
    "Very fine-grained and smooth: the grains are too small to see, even with the lens.",
    "Splits into thin flat layers along the bedding.",
    "Soft — a knife scratches it easily; no reaction with dilute HCl."
  ],
  note: "Made of compacted mud. The split is along bedding (layers of deposition); slate's split is along cleavage, which is a metamorphic direction — that is why slate is harder and shinier.",
  m: { shape: "rock", amp: 0.16, freq: 2.9, flatten: 0.58, bands: 0.35, rough: 0.85, tint: "#4b4741" }
},
{
  id: "limestone-chemical", no: "7", name: "Chemical limestone", ar: "حجر جيري كيميائي",
  cls: "sedimentary", sub: "Chemical", chem: "CaCO₃",
  texture: "Crystalline or oolitic, massive. Formed by precipitation from water, not from shells.",
  photo: "img/samples/limestone-chemical.jpg",
  p: {
    colour:  { v: "Cream, buff or brown." },
    hardness:{ v: "3 — a knife scratches it easily." },
    streak:  { v: "White." },
    lustre:  { v: "Dull to slightly crystalline." },
    cleavage:{ v: "No rock cleavage." },
    hcl:     { v: "Fizzes strongly with cold dilute HCl — CaCO₃." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [3, 3],
  exam: [
    "Fizzes strongly with dilute HCl — it is made of calcium carbonate.",
    "Soft: a knife scratches it (hardness 3).",
    "No visible grains and no fossils: it is chemical, precipitated from water."
  ],
  note: "Compare with fossil limestone: both fizz, but this one has no shells in it. Chemical limestone forms where CaCO₃ comes out of solution — in warm shallow seas or caves.",
  m: { shape: "rock", amp: 0.27, freq: 2.6, grain: 0.25, rough: 0.9, tint: "#b3a08a" }
},
{
  id: "dolomite", no: "10", name: "Dolomite", ar: "دولوميت",
  cls: "sedimentary", sub: "Chemical (calcareous)", chem: "CaMg(CO₃)₂",
  texture: "Crystalline, massive. Looks like limestone but is harder.",
  photo: "img/samples/dolomite.jpg",
  p: {
    colour:  { v: "Cream, grey or pinkish, often with a sugary sparkle." },
    hardness:{ v: "3.5–4 — harder than limestone; a knife scratches it with difficulty." },
    streak:  { v: "White." },
    lustre:  { v: "Glassy to pearly on crystal faces." },
    cleavage:{ v: "No rock cleavage; rhombohedral cleavage in the crystals." },
    hcl:     { v: "Weak reaction with cold dilute HCl — only a slight fizz. It fizzes properly if you powder it or warm the acid.", u: 1 },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [3.5, 4],
  exam: [
    "Only a weak fizz in cold dilute HCl — much less than limestone (stronger if you powder it).",
    "Harder than limestone: a knife scratches it with difficulty (hardness 3.5–4).",
    "Cream-pink, sugary crystalline surface."
  ],
  note: "The weak-acid test is the whole trick here: limestone fizzes hard, dolomite barely reacts. If the acid is old or weak the difference is hard to see — say so rather than guess.",
  m: { shape: "rock", amp: 0.30, freq: 2.5, grain: 0.3, rough: 0.85, tint: "#bfae9c" }
},
{
  id: "gypsum", no: "8", name: "Gypsum", ar: "جبس",
  cls: "sedimentary", sub: "Chemical (evaporite)", chem: "CaSO₄·2H₂O",
  texture: "Crystalline, massive or fibrous. Formed by evaporation.",
  photo: "img/samples/gypsum.jpg",
  p: {
    colour:  { v: "White, colourless or pale grey." },
    hardness:{ v: "2 — a fingernail scratches it. This is the fastest test." },
    streak:  { v: "White." },
    lustre:  { v: "Glassy to pearly or silky." },
    cleavage:{ v: "One perfect cleavage, so it splits into flat plates." },
    hcl:     { v: "No reaction with dilute HCl — no fizz." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [2, 2],
  exam: [
    "So soft that a fingernail scratches it (hardness 2).",
    "No fizz with dilute HCl — that separates it from calcite, which looks similar.",
    "White and slightly pearly/silky; much lighter than limestone."
  ],
  note: "Gypsum vs calcite is the classic pair: both white and soft, but calcite is 3 (fingernail does not scratch it) and fizzes in acid; gypsum is 2 and does not.",
  m: { shape: "rock", amp: 0.22, freq: 2.7, grain: 0.2, rough: 0.55, tint: "#d8d2c8" }
},
{
  id: "rock-salt", no: "12", name: "Rock salt (halite)", ar: "ملح صخري (هاليت)",
  cls: "sedimentary", sub: "Chemical (evaporite)", chem: "NaCl",
  texture: "Crystalline, cubic. Evaporite — left behind when salt water dried up.",
  photo: "img/samples/rock-salt.jpg",
  p: {
    colour:  { v: "White, colourless, pink or red." },
    hardness:{ v: "2.5 — a fingernail barely scratches it; a knife does." },
    streak:  { v: "White." },
    lustre:  { v: "Glassy." },
    cleavage:{ v: "Cubic cleavage — three directions at 90°, so it breaks into little cubes." },
    hcl:     { v: "No fizz with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [2.5, 2.5],
  exam: [
    "Tastes salty and dissolves in water (taste only if your teacher allows it).",
    "Breaks into cube-shaped pieces — cubic cleavage.",
    "Hardness 2.5 and no fizz with dilute HCl."
  ],
  note: "The cube-shaped breakage is unique in this set. Gypsum is softer (2) and does not taste salty; calcite fizzes in acid.",
  m: { shape: "faceted", amp: 0.11, freq: 1.8, rough: 0.3, detail: 1, tint: "#cfb2a6" }
},
{
  id: "limestone-fossil", no: "11", name: "Fossil limestone", ar: "حجر جيري حفري",
  cls: "sedimentary", sub: "Biochemical", chem: "CaCO₃",
  texture: "Made of cemented shell and skeleton fragments; fossils visible.",
  photo: "img/samples/limestone-fossil.jpg",
  p: {
    colour:  { v: "Grey to brown, speckled with paler shell fragments." },
    hardness:{ v: "3 — a knife scratches it." },
    streak:  { v: "White." },
    lustre:  { v: "Dull." },
    cleavage:{ v: "No rock cleavage." },
    hcl:     { v: "Fizzes strongly with cold dilute HCl — CaCO₃." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [3, 3],
  exam: [
    "Fizzes strongly with dilute HCl — it is calcium carbonate.",
    "Shell and fossil fragments are visible in it, some of them with the lens.",
    "Soft: a knife scratches it (hardness 3)."
  ],
  note: "Biochemical: the carbonate came from living things. The fossils are the property to write — they are what separates it from chemical limestone.",
  m: { shape: "rock", amp: 0.30, freq: 2.5, grain: 0.35, rough: 0.92, tint: "#8b8477" }
},
{
  id: "coal", no: "15", name: "Coal", ar: "فحم",
  cls: "sedimentary", sub: "Biochemical", chem: "Carbon",
  texture: "Black bands, dull to shiny, often with plant impressions.",
  photo: "img/samples/coal.jpg",
  p: {
    colour:  { v: "Black to brown-black, with bright and dull bands." },
    hardness:{ v: "1–2.5 — soft and sooty; it marks paper." },
    streak:  { v: "Black to brown." },
    lustre:  { v: "Dull to glassy (the bright bands)." },
    cleavage:{ v: "No cleavage; breaks in blocky pieces along the bands." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [1, 2.5],
  exam: [
    "Black, light for its size and sooty — it leaves a black streak and marks paper.",
    "It burns (a carbon rock made from plants).",
    "No reaction with dilute HCl."
  ],
  note: "Biochemical sedimentary rock: compressed plant remains. Light + black + sooty is enough to name it in ten seconds.",
  m: { shape: "rock", amp: 0.22, freq: 2.4, bands: 0.35, rough: 0.6, grain: 0.2, tint: "#17181a" }
},

/* ───────────────────────────── MINERALS ───────────────────────────── */,
{
  id: "quartz", no: "—", name: "Quartz", ar: "كوارتز (مرو)",
  cls: "mineral", sub: "Mineral", chem: "SiO₂",
  texture: "Crystalline; no cleavage, so it breaks with curved glassy surfaces.",
  photo: "img/samples/quartz.jpg",
  p: {
    colour:  { v: "Colourless, white, pink, or purple (amethyst — the purple one in your photo)." },
    hardness:{ v: "7 — it scratches glass and a knife blade does not scratch it." },
    streak:  { v: "White (colourless powder) — but it is too hard to streak on the tile.", u: 1 },
    lustre:  { v: "Vitreous — glassy." },
    cleavage:{ v: "No cleavage at all. Breaks with curved, glass-like (conchoidal) surfaces." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [7, 7],
  exam: [
    "Hardness 7: it scratches glass and a knife does not scratch it.",
    "Glassy lustre with no cleavage — it breaks with curved surfaces like broken glass.",
    "No reaction with dilute HCl."
  ],
  note: "Hardness 7 is the reference point of the Mohs scale. The purple variety is amethyst: same mineral, colour from iron and radiation.",
  m: { shape: "faceted", amp: 0.09, freq: 1.9, rough: 0.12, detail: 2, tint: "#cfc7c2" }
},
{
  id: "calcite", no: "—", name: "Calcite", ar: "كالسيت",
  cls: "mineral", sub: "Mineral", chem: "CaCO₃",
  texture: "Crystalline; breaks into rhombohedra.",
  photo: "img/samples/calcite.jpg",
  p: {
    colour:  { v: "White, colourless, honey or pale yellow." },
    hardness:{ v: "3 — a knife scratches it easily, a fingernail does not." },
    streak:  { v: "White." },
    lustre:  { v: "Glassy to pearly." },
    cleavage:{ v: "Rhombohedral cleavage — three directions, not at 90°, so it breaks into slanted blocks." },
    hcl:     { v: "Fizzes strongly with cold dilute HCl — this is the definitive test." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [3, 3],
  exam: [
    "Fizzes strongly with dilute HCl.",
    "Soft: a knife scratches it (hardness 3) — a fingernail does not.",
    "Breaks into slanted rhombohedral blocks, not cubes."
  ],
  note: "Calcite is the mineral that makes limestone and marble fizz. Hardness 3 plus a strong fizz is enough on its own.",
  m: { shape: "faceted", amp: 0.12, freq: 1.8, rough: 0.15, detail: 1, tint: "#d6d2c8" }
},
{
  id: "fluorite", no: "—", name: "Fluorite", ar: "فلورايت",
  cls: "mineral", sub: "Mineral", chem: "CaF₂",
  texture: "Crystalline, often in octahedra; perfect cleavage in four directions.",
  photo: "img/samples/fluorite.jpg",
  p: {
    colour:  { v: "Green, purple, blue or colourless (yours is green)." },
    hardness:{ v: "4 — a knife scratches it; it does not scratch glass easily." },
    streak:  { v: "White." },
    lustre:  { v: "Vitreous." },
    cleavage:{ v: "Perfect octahedral cleavage — four directions, so it breaks into octahedra." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [4, 4],
  exam: [
    "Hardness 4: a knife scratches it, but it will not scratch glass.",
    "Glassy green, and it breaks into octahedral (pyramid-like) shapes.",
    "No reaction with dilute HCl."
  ],
  note: "Named for its fluorescence under UV — a property worth mentioning if the lab has a UV lamp.",
  m: { shape: "pebble", amp: 0.07, freq: 1.7, rough: 0.1, detail: 4, tint: "#6f9c7d" }
},
{
  id: "sodalite", no: "—", name: "Sodalite", ar: "سودالايت",
  cls: "mineral", sub: "Mineral", chem: "Na₈(Al₆Si₆O₂₄)Cl₂",
  texture: "Massive to granular; usually opaque with white veins.",
  photo: "img/samples/sodalite.jpg",
  p: {
    colour:  { v: "Royal blue to violet-blue, usually with white calcite veins." },
    hardness:{ v: "5.5–6 — it scratches glass; a knife barely marks it." },
    streak:  { v: "White." },
    lustre:  { v: "Glassy to greasy." },
    cleavage:{ v: "Poor cleavage (dodecahedral); mostly breaks unevenly." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [5.5, 6],
  exam: [
    "Deep blue with white veins — the colour is the first property.",
    "Hardness 5.5–6: it scratches glass, and a knife barely marks it.",
    "No reaction with dilute HCl."
  ],
  note: "Some sodalite fluoresces orange under UV. The white veins are usually calcite, so a drop of acid may fizz slightly on the veins only.",
  m: { shape: "pebble", amp: 0.07, freq: 1.6, rough: 0.25, detail: 4, tint: "#2b3f86" }
},
{
  id: "howlite", no: "—", name: "Howlite", ar: "هوليت",
  cls: "mineral", sub: "Mineral", chem: "Ca₂B₅SiO₉(OH)₅",
  texture: "Massive, opaque, with a network of grey/black veins.",
  photo: "img/samples/howlite.jpg",
  p: {
    colour:  { v: "Naturally white with grey or black veins. The blue in your sample is almost certainly a dye." },
    hardness:{ v: "3.5 — a knife scratches it, a fingernail does not." },
    streak:  { v: "White." },
    lustre:  { v: "Dull to slightly glassy." },
    cleavage:{ v: "None; breaks with an uneven surface." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic." }
  },
  mohs: [3.5, 3.5],
  exam: [
    "Blue-white with a web of dark veins.",
    "Hardness 3.5: a knife scratches it.",
    "No reaction with dilute HCl."
  ],
  note: "Worth knowing: natural howlite is white. Blue howlite is dyed, and it is often sold as fake turquoise. If you are asked for a property, say the veins and the hardness rather than the colour.",
  m: { shape: "pebble", amp: 0.07, freq: 1.7, rough: 0.4, detail: 4, tint: "#6f93b8" }
},
{
  id: "pyrite", no: "—", name: "Pyrite", ar: "بايرايت (ذهب المغفلين)",
  cls: "mineral", sub: "Mineral", chem: "FeS₂",
  texture: "Cubic crystals with striated faces; metallic.",
  photo: "img/samples/pyrite.jpg",
  p: {
    colour:  { v: "Pale brass-yellow, metallic." },
    hardness:{ v: "6–6.5 — it scratches glass." },
    streak:  { v: "Black (greenish-black) — the test that separates it from gold." },
    lustre:  { v: "Metallic." },
    cleavage:{ v: "No cleavage; uneven fracture." },
    hcl:     { v: "No reaction with dilute HCl." },
    magnet:  { v: "Not magnetic (unlike magnetite)." }
  },
  mohs: [6, 6.5],
  exam: [
    "Brass-yellow with a metallic shine — looks like gold.",
    "Streak is black on the porcelain tile. Real gold gives a golden-yellow streak.",
    "Hardness 6–6.5: it scratches glass."
  ],
  note: "\"Fool's gold\". The streak test on the white tile is the answer the examiner wants: black streak = pyrite, yellow streak = gold.",
  m: { shape: "faceted", amp: 0.14, freq: 2.2, rough: 0.25, metal: 0.85, detail: 2, tint: "#b08a3e" }
}
];

/* the array is built with explicit indices, so compact the holes */
window.SAMPLES = window.SAMPLES.filter(Boolean);
