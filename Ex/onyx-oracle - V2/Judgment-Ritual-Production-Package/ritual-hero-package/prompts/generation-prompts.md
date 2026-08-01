# Generation Prompt Set

## Universal reference instruction
Attach `assets/reference/original-lockscreen.jpeg` as the composition/identity reference and `assets/concepts/concept-v2-approved-base.jpeg` as the material reference. Preserve the original identity and silhouette more strongly than any generated variation.

## Universal negative prompt
phone interface, clock, status bar, fingerprint message, typography, watermark, logo, pseudo-text, runes, extra fingers, fused fingers, malformed hands, duplicate limbs, duplicate book, floating book, second diamond glove, jewelry on left hand, exposed human skin, gold, colored robe, metallic robe, chrome face, chainmail face, sequins, smooth fashion mask, visible straps, cartoon grin, gore, fantasy particles, smoke, fog, halo, visible cathedral interior, busy throne, decorative busts, camera shake, fisheye, shallow crop, compression artifacts

## KF01 — Reverence / standing
Full-body standing before the throne; head deeply bowed; both hands at waist height with separated cupped palms facing upward; right hand is the iced glove, left hand marble; closed book rests on viewer-right armrest; eyes unlit; fixed 50mm camera; pure black background.

## KF02 — Acceptance / sitting midpoint
Halfway through sitting with hips traveling backward, knees bending, torso slightly inclined, support hand on armrest, robe compression and natural weight shift; head bowed and eyes dark; book remains stable on armrest.

## KF03 — Judgment / retrieval
Fully seated; left marble hand lifts the heavy closed book from viewer-right armrest toward lap; right glove stabilizes the lower edge; shoulders and wrists communicate weight; eyes dark; no page glow before opening.

## KF04 — Blessing / book open
Open book low across lap; left marble hand supports it; right diamond glove raised in open-palm blessing; head deeply bowed; faint page-edge light; eyes nearly invisible; only a few physically plausible diamond flashes.

## KF05 — Revelation / final
Same seated composition and blessing hand; head lifted toward camera; articulated black-diamond facets catch overhead key; cold-white eyes ignite; controlled heavy sculptural grin; faint book glow; 10–15% camera push-in.

## Video prompt — Clip A: standing to seated
Use KF01 as first frame and KF02/KF03 as motion references. A hooded marble statue slowly sits backward into a heavy cathedral throne with real human biomechanics. Hips lead backward, knees flex, torso inclines, support hand finds armrest, robe compresses and settles. Head remains deeply bowed. The book does not move. No eye light. Fixed camera. 5.5 seconds, 24 fps, ease-in-out, no morphing.

## Video prompt — Clip B: retrieve and open book
Start fully seated. Left marble hand lifts the heavy book from the viewer-right armrest while the right diamond glove stabilizes it. Move it to the lap and open the cover with convincing resistance and weight. Faint page-edge illumination begins only after the cover opens. Head remains bowed and eyes remain dark. 5.7 seconds, 24 fps, fixed camera.

## Video prompt — Clip C: blessing hand
From the open-book pose, right iced glove rises slowly to a vertical open-palm blessing. Shoulder, elbow, wrist, and fingers move as one believable chain. Diamond flashes occur only as angles change. Left hand and book remain stable. Head remains bowed. 4.6 seconds, 24 fps.

## Video prompt — Clip D: revelation
Hold for half a second. Head then lifts almost imperceptibly. The black-diamond face gradually turns into the overhead key; facets gain controlled highlights. Cold-white eyes ignite near the final third. A heavy unsettling sculptural grin forms gradually without stretching anatomy. Camera performs a nearly invisible 10–15% push-in. End with a two-second still hold. 7.4 seconds, 24 fps.

## Gemini/Veo continuity instruction
Treat every supplied image as the same immutable character and set. Do not redesign clothing, hood, throne, glove, face geometry, book, lighting, or camera. Motion is the only permitted change. Preserve exact object permanence and hand identity. Generate each clip separately, then select takes based on anatomy and continuity rather than spectacle.
