# Image generation prompts

Every image in `public/images/` is AI-generated placeholder art. The prompts
that produced them are stored here so they can be re-run, refined, or handed to
a photographer as a creative brief.

**All of this imagery is meant to be replaced with real photography of the
client's van, crew, equipment, and camera footage before launch.**

| File in `public/images/` | Prompt | Notes |
| --- | --- | --- |
| `hero-street.webp` | [hero-street.txt](hero-street.txt) | Hero background. This is the page's LCP element — keep any replacement under ~150 KB and keep the left third visually calm so the headline stays legible. |
| `camera-inspection.webp` | [camera-inspection.txt](camera-inspection.txt) | Documentation section. Doubles as the poster frame for the footage loop and as the fallback shown under `prefers-reduced-motion`, so it must stay the same 3:2 aspect as the video. Replace with a real still from a client inspection as soon as one is available. |

## The footage loop is a stand-in, not footage

`public/video/pipe-crawl.{webm,mp4}` is **not real inspection footage.** It is a
slow push-in synthesised from `camera-inspection.webp`, played forward then
reversed so it loops without a seam. It exists to evaluate motion and placement,
and it should be the first asset replaced.

A real clip from a client job will look better *and* compress better, because
this one is upscaling a single still and the resulting noise is expensive to
encode. When swapping it in, keep these constraints:

- 8–15 seconds, silent, no on-screen faces or identifying addresses.
- Roughly 1024 px wide is plenty; the element never renders larger than ~512 px
  CSS. Budget ~250 KB for the WebM.
- A continuous forward crawl is ideal, which means the ping-pong trick below is
  no longer needed.

Regenerate the current stand-in with:

```bash
ffmpeg -y -loop 1 -framerate 24 -t 7 -i public/images/camera-inspection.webp \
  -filter_complex "scale=2560:-2:flags=lanczos,\
zoompan=z='1+0.5*on/167':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':\
d=1:s=1024x682:fps=24,format=yuv420p,split[a][b];[b]reverse[r];\
[a][r]concat=n=2:v=1:a=0[v]" \
  -map "[v]" -c:v libvpx-vp9 -b:v 0 -crf 50 -row-mt 1 -an \
  public/video/pipe-crawl.webm

ffmpeg -y -i public/video/pipe-crawl.webm -c:v libx264 -crf 33 -preset slow \
  -profile:v main -pix_fmt yuv420p -movflags +faststart -an \
  public/video/pipe-crawl.mp4
```

The MP4 exists because it is the dependable baseline for inline autoplay on
iOS; browsers download whichever single source they can play, never both.

## Assets deliberately not generated

**The logo** is drawn in code as inline SVG (`src/components/logo.tsx`) rather
than generated as a raster image. It stays sharp at any size, weighs nothing,
and uses the site's own typeface. It is still a placeholder — swap in the
client's real logo files when they arrive.

**The sample inspection report** in the Camera & Documentation section is
rendered in HTML/CSS rather than generated as an image. Generated images
produce garbled pseudo-text, which would undercut the exact credibility that
section exists to build. The rendered card is labelled "Sample" and should be
replaced with a redacted page from a real report.

## Post-processing

Generated PNGs were resized and converted to WebP before being committed:

```bash
node -e "
const sharp = require('sharp');
sharp('hero-van-brownstone.png')
  .resize({ width: 1920, withoutEnlargement: true })
  .webp({ quality: 70 })
  .toFile('public/images/hero-street.webp');
"
```
