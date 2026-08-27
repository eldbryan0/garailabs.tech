# Video Asset Pipeline & FFmpeg Frame Extraction Guide

To achieve smooth 60fps canvas scrubbing, the input video must be converted into a sequential series of numbered frame images.

---

## 1. Prerequisites
Ensure FFmpeg is installed and accessible in the terminal environment:
```bash
ffmpeg -version
```

---

## 2. Directory Structure

Organize video frame assets inside the public asset directory of the project:

```text
public/
  hero/
    frames/
      f_0001.jpg
      f_0002.jpg
      ...
      f_0804.jpg
    poster.jpg
```

---

## 3. Recommended FFmpeg Commands

### A. High Quality JPG Extraction (Standard Desktop Target)
Maintains excellent visual fidelity with low memory overhead per image frame.

```bash
ffmpeg -i input_master.mp4 -q:v 2 -vf "scale=1920:-1" public/hero/frames/f_%04d.jpg
```

- `-q:v 2`: Quantizer scale (1-31). Value `2` yields high visual quality with reasonable filesize (~100KB-250KB per frame).
- `-vf "scale=1920:-1"`: Scales width to 1920px while maintaining target aspect ratio.
- `f_%04d.jpg`: Creates 4-digit zero-padded filenames (`f_0001.jpg`, `f_0002.jpg`, etc.).

### B. WebP Sequence Extraction (Ultra-Optimized)
Reduces payload size by ~35% compared to JPG with clean color reproduction.

```bash
ffmpeg -i input_master.mp4 -c:v libwebp -quality 85 -compression_level 6 -vf "scale=1920:-1" public/hero/frames/f_%04d.webp
```

### C. Mobile Resolution Asset Export (Optional Desktop vs Mobile Optimization)
For mobile devices, an optional smaller frame set reduces memory footprint on handheld devices:

```bash
ffmpeg -i input_master.mp4 -q:v 3 -vf "scale=1080:-1" public/hero/frames_mobile/f_%04d.jpg
```

### D. Single Poster Frame Extraction
Extract the initial frame to serve as a fast initial payload poster frame:

```bash
ffmpeg -i input_master.mp4 -vframes 1 -q:v 2 public/hero/poster.jpg
```

---

## 4. Frame Count Guidelines

- **Ideal Duration**: 15 to 30 seconds master video.
- **Ideal Frame Rate**: 24 fps to 30 fps.
- **Optimal Total Frames**: 400 to 900 frames total.
  - Fewer than 300 frames: Scrubbing may feel coarse during fast scrolling.
  - More than 1200 frames: Excessive memory allocation and load time unless aggressively lazy-loaded.

---

## 5. Pre-Flight Checklist Before Code Integration

1. Check total extracted frame count (e.g. 804 frames).
2. Verify indexing is 1-based and 4-digit zero-padded (`f_0001` through `f_0804`).
3. Test loading a random frame directly in browser (`http://localhost:3000/hero/frames/f_0001.jpg`).
