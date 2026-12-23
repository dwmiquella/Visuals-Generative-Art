# spider-lily

**[Watch spider-lily live](https://dwmiquella.github.io/Visuals-Generative-Art/spider-lily/spider-lily.html)**

Orbiting words break into 109,200 grains and gather into a red spider lily. As the view pulls back, green lettering wraps around the flower and scatters into four smaller lilies. The scrolling Python is drawn directly from the generator at build time.

Open **spider-lily.html** in a modern browser. The 16.42-second loop runs offline without audio. Reduced motion starts on a still flower.

**Click or tap the animation** to reveal playback controls. With a keyboard, press Tab and then Enter. Select the speed button to cycle through 1×, 2×, 3× and 4× for the whole animation. Pause freezes the scene. Replay keeps the selected speed and hides the controls. Tap the artwork again, select ✕ or press Escape to hide the controls.

Wide desktop windows show a larger bloom and a wider field of lilies. Phones keep the original 9:16 framing.

## Build and check

Run these commands in this folder with Python 3.9 or newer and Node.js 18 or newer. Node is only needed for the checks. No packages are required.

```sh
python lily.py
node check.cjs
```

Edit `lily.py` for the flower geometry or `player.html` for timing, particle paths and controls. Rebuild after editing either file. The generated `spider-lily.html` embeds all geometry and playback code.

## Motion cues

At 1×, watch the bud brighten around 2.3 seconds. The last phrases accelerate into the opening petals, which spread by about 4.7 seconds. The same particles return to words at the end.

Visual reference and timing inspiration from [koinoxlovesentro.py’s spider lily reel](https://www.instagram.com/reel/Dg-e9GLoSt6/).
