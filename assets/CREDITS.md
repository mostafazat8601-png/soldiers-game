# Imported external models — sources & licenses

All models below were imported from outside this project on 2026-12-31,
then developed for the game (scale normalization, PBR physical-material
upgrade, layered dirt/wear/rim detail, shadows, biome placement,
texture downscale to ≤512px, unused-animation/mesh pruning, GLB packing).
Every pack is free and CC0 1.0 (public domain): personal/commercial use,
modification and redistribution allowed, no attribution required — credited
here anyway as proof.

## Buildings + water tower — KayKit City Builder Bits (Kay Lousberg)
- Source: https://github.com/KayKit-Game-Assets/KayKit-City-Builder-Bits-1.0
- License file in repo: "License: (Creative Commons Zero, CC0)"
  http://creativecommons.org/publicdomain/zero/1.0/
- Files: `ext-building-b/d/f/h.glb` (building_B/D/F/H_withoutBase),
  `ext-watertower.glb` (watertower), packed from glTF+BIN+atlas PNG.

## Houses — Low Poly City Kit / Kit Cidade Low Poly (Kayque Rotondo)
- Source: https://github.com/kayquer/kit-cidade-lowpoly
- License: CC0 1.0 (LICENSE file in repo; commercial use, attribution optional)
- Files: `ext-house-sobrado.glb` (variants/pbr/residencial/casa_sobrado),
  `ext-house-attic.glb` (casa_sotao), `ext-house-media.glb` (casa_media).
  PBR variants: albedo/normal/roughness maps kept.

## Oak trees — Quaternius Ultimate Stylized Nature
- Source pack: https://quaternius.com/packs/ultimatestylizednature.html
- License: CC0 1.0 Universal (pack page + bundled README)
- Files: `ext-tree-oak1/3/5.glb` (NormalTree_1/3/5 extracted from the
  pack's trees collection, bark/leaf textures kept).

## Pine / palm / detailed tree / bush / rock — Kenney Nature Kit
- Source pack: https://kenney.nl/assets/nature-kit
- License: Creative Commons CC0 (Kenney asset pages)
- Files: `ext-tree-pine.glb`, `ext-tree-palm.glb`, `ext-tree-detailed.glb`,
  `ext-bush.glb`, `ext-rock.glb`.

## Monsters — Quaternius Ultimate Monsters
- Source pack: https://quaternius.com/packs/ultimatemonsters.html
- License: CC0 1.0 Universal
- Files: `monster-blue-demon.glb` (BlueDemon), `monster-yeti.glb` (Yeti).
  Kept clips: Walk/Run/Weapon/Punch/Death/HitReact/Idle.

## Earlier imports still in use
- KayKit Adventurers heroes + Skeletons (CC0), Quaternius Orc/Ghost (CC0),
  Monster Horde detailed monsters (free pack license, in-game use),
  Kenney ambulance/streetlight/barrier (CC0). See NOTES.md.

## Images, logo, screenshots and fonts (task 10 review)
- `logo-icon.webp` — original art generated for this project with the
  image tool (record in
  `media-generation-premium-mobile-game-store-icon-and-logo-*.json`).
  No third-party asset, nothing to attribute.
- `hero-adam/sara/omar/layla.webp`, `soldier-*.webp`, `monster-*.webp`
  — in-engine renders captured from this project's own WebGL scene of
  the CC0 models credited above.
- `lobby-bg.webp` — lobby backdrop rendered from the project's own scene.
- `store-lobby.png`, `store-gameplay.png`, `store-map.png` — real
  gameplay captures for the store kit (`store-kit.md`).
- Fonts: Cairo & Changa via Google Fonts — SIL Open Font License 1.1
  (free for commercial use, redistribution allowed with the licence).
- All in-code textures (ground, road, sky, particles, decals) are
  procedurally generated at runtime in `index.html`; no external image
  files are fetched.

## SHA-256 of shipped files
```
88dfd0891decb402461ab9816da060814d31b25a595a45cdcb10cbff5b151cf2  ext-building-b.glb
1b65fe9354845f59c6292a119e404746c71170e5911d27e7717a60640f452a38  ext-building-d.glb
52b88410a9918ef7b0d63886042f3e7f80ffdea47f4ee717a3d54b14986c9d44  ext-building-f.glb
08fa38a7d04905890c042820589e2ff418cce5d88069c964377cad00b8a20073  ext-building-h.glb
4e0ed085d500799c7dad479c55d5d3566c6c8e485f6a4f28ddae1e0090ec3812  ext-bush.glb
b9a845db621a320a4faa715425f42f94d19512412406fbbf19d774879f24be03  ext-house-attic.glb
ea8728ae44d0915438f0802b11d9ff9fc9948443ea6e926aef6bdda5daaa2cc5  ext-house-media.glb
ae60302d4a25c9a7fec4f0538d638ec829723aa92c2ccbf581f21509275a00bc  ext-house-sobrado.glb
decf29ab6175579187f5b22edd33883e0e3605384f3c88c4955427eb0a8c6ef1  ext-rock.glb
6d6b5b2b96e220a92ea2d239c3f9e0caf7c7062168ed64b94dce6253d7d1a85c  ext-tree-detailed.glb
9726092158714c32d90731f9c7a398e4b1990aa42cc9c37b5c30ed7421ff61d2  ext-tree-oak1.glb
0d232e262181e5959f93c2d7562fbdc6d2c3def7e60509fc1298d3c348b0f23d  ext-tree-oak3.glb
de1f53b4826b06e69fb81afb901a19988082529800c5be21e092b208eee3328d  ext-tree-oak5.glb
2541ea495cfea6c881fc9f215b46174f7eb4cb38f78054ce2fb796eabfe88348  ext-tree-palm.glb
4c05d199bb9ecd29fcaa0746dc0a416a6739900b86d64e342a8e4f7e335bc53d  ext-tree-pine.glb
593b9af28b7ae3ec0f9ae0c45541f40f7ca56c04e425a1e928e1f9fc438378f5  ext-watertower.glb
6390778052f69344c2172111344cf85f335d6e94602f9547244c0873523a132a  monster-blue-demon.glb
d2fbb046e10178c6c8157477f4ce532e2a90e38a9434430569329df8efe69402  monster-yeti.glb
```
