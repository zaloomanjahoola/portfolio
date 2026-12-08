# Cartridge asset provenance

Date: 2026-12-07 (Asia/Yerevan).

Generator: built-in `image_gen` tool. The tool does not expose its underlying model ID, seed, or quality setting. High quality was requested in the shell production prompts; no API quality parameter is available in this tool.

Requested shell render size: 1024×1536. Actual tool output: 1122×1402. Requested pegboard size: 1024×1024; actual tool output: 1254×1254. Final sizes are recorded below and in `shells.json`.

## Processing

The first two transparent coral renders were rejected: the label contained unwanted transparency and the exterior contained stray flecks. The third coral render used an opaque white background, and became the reference for the five color variants. All final files have genuine exterior alpha; the opaque grey labels remain intact.

Pillow/NumPy/SciPy: segment the exterior white background, fill enclosed label regions, intersect the six closely matching masks, inset and antialias their shared outline, trim, and resize to a common width of 800 px while preserving the shared crop aspect ratio. This makes the alpha silhouette identical across all shells. No text or artwork was added. WebP copies use `cwebp -q 85 -exact` (alpha preserved). Pegboard was resized to 1024×1024.

Label rectangles describe the measured grey region (excluding the recess and gold trim). Rounded corners are present, so an artwork overlay should clip its corners. Positions are near x=8%, y=13%, width=84%, height=61%; the generated recess is slightly shorter/lower than the nominal x=8%, y=10%, width=84%, height=65% brief. Fine surface grain remains in the grey placeholder.

## Deliverables and measured labels

| Files | Final size | Grey label bounds (x, y, width, height), pixels |
|---|---|---|
| `shell-itch.png`, `shell-itch.webp` | 800×979 | 61, 127, 677, 595 |
| `shell-crazygames.png`, `shell-crazygames.webp` | 800×979 | 61, 127, 678, 595 |
| `shell-roblox.png`, `shell-roblox.webp` | 800×979 | 61, 127, 678, 596 |
| `shell-appstore.png`, `shell-appstore.webp` | 800×979 | 61, 126, 678, 596 |
| `shell-alchemist.png`, `shell-alchemist.webp` | 800×979 | 64, 127, 673, 594 |
| `shell-salad.png`, `shell-salad.webp` | 800×979 | 62, 125, 676, 597 |
| `pegboard-tile.png` | 1024×1024 | Not applicable; 16×16 holes |
| `shells.json` | Text metadata | Dimensions and label fractions for all images |
| `PROVENANCE.md` | This document | Generation settings, full prompts, processing, and validation |

## Exact full prompts

### Rejected coral attempt

Source: `exec-3d93ecb3-d0f7-4840-a7a2-73e9cfc832c3.png`.

Tool background transparency: true.

```text
A single blank video game cartridge, front view, perfectly straight-on orthographic product shot, no perspective tilt. Original generic design, not any real console brand. Portrait proportions about 4:5 (width:height). Glossy injection-moulded plastic with subtle soft-touch texture, small stepped shoulders cut into both top corners, softly rounded bottom corners, a row of fine vertical grip ridges moulded across the bottom 12% of the body.

On the front, a large recessed rectangular label window, completely EMPTY and flat (plain light grey #E6E6E6 placeholder), inset 8% from the left and right edges, starting 10% from the top and ending at 75% of the height. No text, no logos, no numbers, no stickers anywhere.

Studio lighting from the top-left, gentle specular highlight along the top edge, soft ambient occlusion inside the label recess. Transparent background, PNG, cartridge centred and filling about 85% of the frame height, no drop shadow, no reflection on the floor. Size 1024x1536.

Plastic colour: warm coral red, close to #F25C54.
```

### Rejected coral attempt

Source: `exec-8d10661d-0e62-45b5-aaf7-c6f9be7e2d50.png`.

Tool background transparency: true.

```text
A single blank video game cartridge, front view, perfectly straight-on orthographic product shot, no perspective tilt. Original generic design, not any real console brand. Portrait proportions about 4:5 (width:height). Glossy injection-moulded plastic with subtle soft-touch texture, small stepped shoulders cut into both top corners, softly rounded bottom corners, a row of fine vertical grip ridges moulded across the bottom 12% of the body.

On the front, a large recessed rectangular label window, completely EMPTY and flat (plain light grey #E6E6E6 placeholder), inset 8% from the left and right edges, starting 10% from the top and ending at 75% of the height. No text, no logos, no numbers, no stickers anywhere.

Studio lighting from the top-left, gentle specular highlight along the top edge, soft ambient occlusion inside the label recess. Transparent background, PNG, cartridge centred and filling about 85% of the frame height, no drop shadow, no reflection on the floor. Size 1024x1536.

Plastic colour: warm coral red, close to #F25C54.

Correction of reference: label placeholder must be COMPLETELY OPAQUE, uniform solid #E6E6E6 across its entire rectangle, no transparency, no hole, no gradient or vignette within the label. Only background outside plastic silhouette is transparent. Remove every stray fleck outside the cartridge. Increase label window upward to start at 10% of cartridge body height, and widen to x=8% through 92%. Preserve original generic stepped shoulders and straight-on camera. Produce a clean production-ready asset.
```

### shell-itch.png / shell-itch.webp

Source: `exec-dd494c9a-1df9-457b-bca1-e2cfa8c47591.png`.

Tool background transparency: false.

```text
A single blank video game cartridge, front view, perfectly straight-on orthographic product shot, no perspective tilt. Original generic design, not any real console brand. Portrait proportions about 4:5 (width:height). Glossy injection-moulded plastic with subtle soft-touch texture, small stepped shoulders cut into both top corners, softly rounded bottom corners, a row of fine vertical grip ridges moulded across the bottom 12% of the body.

On the front, a large recessed rectangular label window, completely EMPTY and flat (plain light grey #E6E6E6 placeholder), inset 8% from the left and right edges, starting 10% from the top and ending at 75% of the height. No text, no logos, no numbers, no stickers anywhere.

Studio lighting from the top-left, gentle specular highlight along the top edge, soft ambient occlusion inside the label recess. Solid flat pure white background, PNG, cartridge centred and filling about 85% of the frame height, no drop shadow, no reflection on the floor. Size 1024x1536.

Plastic colour: warm coral red, close to #F25C54.

Production correction: use opaque white background for clean alpha extraction during post-processing. Label must be uniform solid opaque light grey, no vignette, no gradients. The label rectangle must occupy x=8% to 92%, y=10% to 75% of the cartridge body, so it is tall and wide with thin plastic border. Minimal shallow stepped top shoulders. No floating debris. Render high quality at 1024x1536.
```

### shell-crazygames.png / shell-crazygames.webp

Source: `exec-c3498ddd-4e1b-4680-89a0-e492f7872568.png`.

Tool background transparency: false.

```text
A single blank video game cartridge, front view, perfectly straight-on orthographic product shot, no perspective tilt. Original generic design, not any real console brand. Portrait proportions about 4:5 (width:height). Glossy injection-moulded plastic with subtle soft-touch texture, small stepped shoulders cut into both top corners, softly rounded bottom corners, a row of fine vertical grip ridges moulded across the bottom 12% of the body.

On the front, a large recessed rectangular label window, completely EMPTY and flat (plain light grey #E6E6E6 placeholder), inset 8% from the left and right edges, starting 10% from the top and ending at 75% of the height. No text, no logos, no numbers, no stickers anywhere.

Studio lighting from the top-left, gentle specular highlight along the top edge, soft ambient occlusion inside the label recess. Solid flat pure white background, PNG, cartridge centred and filling about 85% of the frame height, no drop shadow, no reflection on the floor. Size 1024x1536.

Plastic colour: vivid violet, close to #7B5CFF.

Use the supplied coral cartridge as the exact design master. Change ONLY the plastic color/material as specified above. Preserve the identical outer silhouette, label window bounds, all ridges, proportions, straight-on camera, scale, framing, and top-left lighting. Keep label completely opaque flat light grey #E6E6E6. Keep solid white background, to extract alpha in post-processing. High-quality production asset. No extra objects, text, debris, or floor shadow.
```

### shell-roblox.png / shell-roblox.webp

Source: `exec-6055ed75-baca-46ff-869c-2f8d887f22b9.png`.

Tool background transparency: false.

```text
A single blank video game cartridge, front view, perfectly straight-on orthographic product shot, no perspective tilt. Original generic design, not any real console brand. Portrait proportions about 4:5 (width:height). Glossy injection-moulded plastic with subtle soft-touch texture, small stepped shoulders cut into both top corners, softly rounded bottom corners, a row of fine vertical grip ridges moulded across the bottom 12% of the body.

On the front, a large recessed rectangular label window, completely EMPTY and flat (plain light grey #E6E6E6 placeholder), inset 8% from the left and right edges, starting 10% from the top and ending at 75% of the height. No text, no logos, no numbers, no stickers anywhere.

Studio lighting from the top-left, gentle specular highlight along the top edge, soft ambient occlusion inside the label recess. Solid flat pure white background, PNG, cartridge centred and filling about 85% of the frame height, no drop shadow, no reflection on the floor. Size 1024x1536.

Plastic colour: dark graphite charcoal, close to #2A2D34, slightly lighter edges so the shape reads.

Use the supplied coral cartridge as the exact design master. Change ONLY the plastic color/material as specified above. Preserve the identical outer silhouette, label window bounds, all ridges, proportions, straight-on camera, scale, framing, and top-left lighting. Keep label completely opaque flat light grey #E6E6E6. Keep solid white background, to extract alpha in post-processing. High-quality production asset. No extra objects, text, debris, or floor shadow.
```

### shell-appstore.png / shell-appstore.webp

Source: `exec-4a545bee-b685-42af-a9cf-aa1b5804224f.png`.

Tool background transparency: false.

```text
A single blank video game cartridge, front view, perfectly straight-on orthographic product shot, no perspective tilt. Original generic design, not any real console brand. Portrait proportions about 4:5 (width:height). Glossy injection-moulded plastic with subtle soft-touch texture, small stepped shoulders cut into both top corners, softly rounded bottom corners, a row of fine vertical grip ridges moulded across the bottom 12% of the body.

On the front, a large recessed rectangular label window, completely EMPTY and flat (plain light grey #E6E6E6 placeholder), inset 8% from the left and right edges, starting 10% from the top and ending at 75% of the height. No text, no logos, no numbers, no stickers anywhere.

Studio lighting from the top-left, gentle specular highlight along the top edge, soft ambient occlusion inside the label recess. Solid flat pure white background, PNG, cartridge centred and filling about 85% of the frame height, no drop shadow, no reflection on the floor. Size 1024x1536.

Plastic colour: fresh teal, close to #1FB5A8.

Use the supplied coral cartridge as the exact design master. Change ONLY the plastic color/material as specified above. Preserve the identical outer silhouette, label window bounds, all ridges, proportions, straight-on camera, scale, framing, and top-left lighting. Keep label completely opaque flat light grey #E6E6E6. Keep solid white background, to extract alpha in post-processing. High-quality production asset. No extra objects, text, debris, or floor shadow.
```

### shell-alchemist.png / shell-alchemist.webp

Source: `exec-bf6f904b-8f26-4aaf-8a5c-53f4e22501f0.png`.

Tool background transparency: false.

```text
A single blank video game cartridge, front view, perfectly straight-on orthographic product shot, no perspective tilt. Original generic design, not any real console brand. Portrait proportions about 4:5 (width:height). Glossy injection-moulded plastic with subtle soft-touch texture, small stepped shoulders cut into both top corners, softly rounded bottom corners, a row of fine vertical grip ridges moulded across the bottom 12% of the body.

On the front, a large recessed rectangular label window, completely EMPTY and flat (plain light grey #E6E6E6 placeholder), inset 8% from the left and right edges, starting 10% from the top and ending at 75% of the height. No text, no logos, no numbers, no stickers anywhere.

Studio lighting from the top-left, gentle specular highlight along the top edge, soft ambient occlusion inside the label recess. Solid flat pure white background, PNG, cartridge centred and filling about 85% of the frame height, no drop shadow, no reflection on the floor. Size 1024x1536.

Plastic colour: deep matte black, close to #15161A, with a thin brushed-gold trim line around the label window.

Use the supplied coral cartridge as the exact design master. Change ONLY the plastic color/material as specified above and add the specified thin brushed-gold line around the label recess. Preserve the identical outer silhouette, label window bounds, all ridges, proportions, straight-on camera, scale, framing, and top-left lighting. Keep label completely opaque flat light grey #E6E6E6. Keep solid white background, to extract alpha in post-processing. High-quality production asset. No extra objects, text, debris, or floor shadow.
```

### shell-salad.png / shell-salad.webp

Source: `exec-48b687dc-e7f4-4f7f-aed4-9868df120681.png`.

Tool background transparency: false.

```text
A single blank video game cartridge, front view, perfectly straight-on orthographic product shot, no perspective tilt. Original generic design, not any real console brand. Portrait proportions about 4:5 (width:height). Glossy injection-moulded plastic with subtle soft-touch texture, small stepped shoulders cut into both top corners, softly rounded bottom corners, a row of fine vertical grip ridges moulded across the bottom 12% of the body.

On the front, a large recessed rectangular label window, completely EMPTY and flat (plain light grey #E6E6E6 placeholder), inset 8% from the left and right edges, starting 10% from the top and ending at 75% of the height. No text, no logos, no numbers, no stickers anywhere.

Studio lighting from the top-left, gentle specular highlight along the top edge, soft ambient occlusion inside the label recess. Solid flat pure white background, PNG, cartridge centred and filling about 85% of the frame height, no drop shadow, no reflection on the floor. Size 1024x1536.

Plastic colour: leafy green, close to #2F8F3E.

Use the supplied coral cartridge as the exact design master. Change ONLY the plastic color/material as specified above. Preserve the identical outer silhouette, label window bounds, all ridges, proportions, straight-on camera, scale, framing, and top-left lighting. Keep label completely opaque flat light grey #E6E6E6. Keep solid white background, to extract alpha in post-processing. High-quality production asset. No extra objects, text, debris, or floor shadow.
```

### pegboard-tile.png

Source: `exec-d26ff4aa-cb01-4000-a9d0-0e9ed7cdeb23.png`.

Tool background transparency: false.

```text
Seamless tileable texture of a painted cobalt blue pegboard (perforated hardboard), close to #1E3FAE. Perfectly flat top-down orthographic view, even diffuse lighting with no vignette and no gradient. Exactly 16 x 16 round holes in a perfectly regular square grid, holes evenly spaced so the edges tile seamlessly in both directions. Holes are dark navy recesses (#0C1D63) with a faint light rim on their lower edge. Subtle paint texture and very fine grain, no scratches, no objects, no text. Size 1024x1024.
```

## Verification

PNG and WebP dimensions and alpha channels are checked programmatically; the shared alpha silhouette is byte-identical across shells. All six labels are fully opaque. Contact sheets on cobalt and a 2×2 pegboard repeat are inspected visually. No console branding, lettering, or art is present. Graphite and black are distinct and legible on cobalt.

Limitations: the underlying model ID and quality setting are not exposed by the built-in tool. The label placement differs slightly from the nominal brief as noted above; consumers should use the measured rectangles.
