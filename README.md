# DroneLab

A practice app for singers and guitarists, in the browser on iPhone, iPad, Mac and Android.

**Open it:** https://sampatwardhan100-lab.github.io/DroneLab/

## What it does

- **Explorer:** hold any scale degree or piano key on its own, over the root, or latched into chords. Includes a listening quiz, ragas and scales, and just or equal tuning.
- **Drone:** tanpura and recorded instruments, nature ambience, and saved presets.
- **Studio:** 4-voice mixer, two-layer sound blend, harmonic faders, warmth and reverb.
- **Metronome:** meters and taals, accents, subdivisions and tap tempo.
- **Strum:** chord progressions with editable strumming patterns.

## Put it on your Home Screen

- **iPhone or iPad:** open the link in Safari, tap Share, then Add to Home Screen.
- **Mac:** in Safari, choose File, then Add to Dock.
- **Android:** open the link in Chrome, then choose Add to Home screen from the menu.

Open the app once while online and wait until Settings says "Ready to use offline".

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app |
| `snd/` | Sounds, one file per instrument |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icons/` | Home Screen name and icon |
| `DroneLab Beta 3/` | Sends the old link to the new address |

To update the app, replace `index.html`. If a file in `snd/` changes, also raise the number in `SOUNDS` in `sw.js`.

## Sound credits

Recorded instruments come from the [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) collection by N. Brosowsky, licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). They were looped, retuned and re-encoded for this app.

- Harmonium: donyaquick (Freesound)
- Cello: flcellogrl (Freesound)
- Guitar: University of Iowa
- Violin, double bass, flute, clarinet, French horn, organ, piano and harp: from the same collection, most credited there to Versilian Studios

Strings cloud, Bamboo mist and Cathedral halo are stretched from these recordings. Tanpura, voices, bowls, pads and nature sounds are generated.
