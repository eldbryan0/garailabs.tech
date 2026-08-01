#!/bin/bash
# Onyx Oracle - keyframe normalisation
# ------------------------------------------------------------------
# Places every keyframe on one 1080x1920 stage so the hood top lands at a
# consistent height and the figure grows in a smooth, monotonic push-in.
#
# Fields: file  targetWidth  offsetX  offsetY  blackPoint
#
# blackPoint is per-frame on purpose. The seated frames (kf01-kf03) carry a
# mid-grey throne that competes with the figure, so they get a harder black
# point to sink it into the background. The bright marble sits well above the
# clip point and is unaffected.
set -e
cd /data/build
mkdir -p site/assets

compose () {
  local f=$1 w=$2 x=$3 y=$4 blk=$5
  magick -size 1080x1920 xc:black \
    \( src/$f.jpeg -channel RGB -level ${blk}%,100%,1.0 +channel -resize ${w}x \) \
    -geometry +${x}+${y} -composite \
    -quality 86 site/assets/$f.webp
  echo "$f -> ${w}px @ ${x},${y}  black:${blk}%"
}

compose kf01 1662 -291  134 14
compose kf02 1473 -138  179 14
compose kf03 1385 -152  -32 15
compose kf04  970   26 -687  6
compose kf05  810  135  124  5
compose kf06  810  135  118  5

magick site/assets/kf04.webp -resize 640x -quality 78 site/assets/poster.webp
identify site/assets/*.webp
