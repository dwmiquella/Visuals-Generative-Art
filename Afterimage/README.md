# Afterimage

**[▶ Watch Afterimage live](https://dwmiquella.github.io/Visuals-Generative-Art/Afterimage/Afterimage.html)**

Orbiting words break into 109,200 grains and gather into a red spider lily. As the view pulls back, green lettering wraps around the flower and scatters into four smaller lilies. The scrolling Python is drawn directly from the generator at build time.

Open **Afterimage.html** in a modern browser. The 16.42-second loop runs offline without audio. Pause stops the scene, Replay starts it over, and 2× speeds up the orbit while keeping the bloom on cue. Reduced motion starts on a still flower.

## Build and check

Run these commands in this folder with Python 3.9 or newer and Node.js 18 or newer. Node is only needed for the checks. No packages are required.

```sh
python lily.py
node check.cjs
```

Edit `lily.py` for the flower geometry or `player.html` for timing, particle paths and controls. Rebuild after editing either file. The generated `Afterimage.html` embeds all geometry and playback code.

## Motion cues

Watch the bud brighten around 2.3 seconds. The last phrases accelerate into the opening petals, which spread by about 4.7 seconds. The same particles return to words at the end.

Visual reference and timing inspiration from [koinoxlovesentro.py’s spider lily reel](https://www.instagram.com/reel/Dg-e9GLoSt6/).
