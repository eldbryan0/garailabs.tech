# 10 — Asset Naming & Folder Structure

## Naming convention

```
<sequence>_<phase>_<variant>_<resolution>.<ext>

kf04_blessing_v3_4k.png
seg03_judgment_take07_2160p.mp4
master_ritual_v2_1440p.mp4
```

Rules: lowercase, underscores only, zero-padded numbers, **never overwrite an approved file** — increment the version. Approved files get moved into `/approved`, everything else stays in `/raw`.

## Folder tree

```
onyx-oracle/
├─ 00_docs/                      <- this production bible
├─ 01_reference/
│  └─ original_source.jpg        <- your starting artwork
├─ 02_keyframes/
│  ├─ raw/                       <- every generation, nothing deleted
│  └─ approved/
│     ├─ kf01_reverence_4k.png
│     ├─ kf02_descent_4k.png
│     ├─ kf03_enthroned_4k.png
│     ├─ kf04_blessing_4k.png    <- THE ANCHOR
│     ├─ kf05_revelation_4k.png
│     └─ kf06_silence_4k.png
├─ 03_video_segments/
│  ├─ raw/                       <- all takes
│  └─ approved/
│     ├─ idle_loop.mp4
│     ├─ seg01_descent.mp4
│     ├─ seg02_seating.mp4
│     ├─ seg03_judgment.mp4
│     ├─ seg04_revelation.mp4
│     └─ seg05_smile.mp4
├─ 04_master/
│  ├─ master_ritual_2160p.mp4    <- conform output, archival
│  └─ master_ritual_mobile.mp4
├─ 05_web_export/                <- the only folder the dev needs
│  ├─ ritual_1440.mp4
│  ├─ ritual_1440.webm
│  ├─ ritual_720.mp4
│  ├─ ritual_720.webm
│  ├─ ritual_mobile_720.mp4
│  ├─ ritual_mobile_720.webm
│  ├─ poster_kf01.webp
│  ├─ poster_kf04.webp
│  ├─ poster_kf06.webp
│  └─ idle_loop_720.webm
└─ 06_prompts_used/
   └─ prompt_log.md             <- the exact prompt + seed for every approved asset
```

## Keep a prompt log

For every approved asset, record in `06_prompts_used/prompt_log.md`:

```
## kf04_blessing_v3
Date:     2026-08-01
Model:    <model + version>
Seed:     <seed>
Refs:     01_reference/original_source.jpg
Prompt:   <the exact full text>
Negative: <the exact full text>
Post:     level 4%,100%,1.0 -> 4K upscale -> unsharp 0x0.75
Notes:    Take 3 of 22. Earlier takes lost the platinum settings.
```

Six months from now, when you need one more frame in this style, this log is the only thing that will save you.
