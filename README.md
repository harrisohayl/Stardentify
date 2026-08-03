# Stardentify 🌌

A mobile app that identifies stars from a photo of the night sky.

Point your phone's camera at the sky, snap a photo, and Stardentify matches the pattern of stars in your image against a star catalog to tell you exactly what you're looking at — name, magnitude, and position.

## How it works

The app is built in two layers:

1. **Mobile shell (React Native + Expo)** — camera capture, live preview, and the app's UI.
2. **Plate-solving pipeline (Python)** — detects star-like points in an image with OpenCV, then matches their geometric pattern against a star catalog using the same coordinate math real astrophotography plate-solvers use. This technique is called *plate solving*, and it's how you go from "a photo full of bright dots" to "that's Betelgeuse."

The Python proof of concept validates the full pipeline: simulate a sky photo from known star positions, detect the stars with OpenCV, and correctly re-identify all of them using only geometry — no metadata, no shortcuts.

## Current status

- [x] Star detection proof of concept (OpenCV + Astropy)
- [x] Plate-solving proof of concept (geometric pattern matching against a small catalog)
- [x] React Native / Expo app shell (SDK 54)
- [x] Live camera capture screen
- [ ] Wire the mobile capture into the plate-solving backend
- [ ] Swap in the full Yale Bright Star Catalog (~9,000 stars) for real-world accuracy
- [ ] Device GPS + compass integration to narrow the search field
- [ ] Real-time AR overlay (label stars live as you point the camera)

## Tech stack

- **React Native** + **Expo** (SDK 54) — mobile app framework
- **expo-camera** — camera access and photo capture
- **Python** — plate-solving backend
- **OpenCV** — star detection from raw image pixels
- **Astropy** — astronomical coordinate math and projections
- **NumPy** — geometric pattern matching

## Getting started

Install dependencies:

```
npm install
```

Start the app:

```
npx expo start
```

Scan the QR code with [Expo Go](https://expo.dev/go) on your phone to run it live.

## Why I'm building this

I come from an e-commerce operations background and I'm pivoting into data science and software development. This project is where the two meet: real computer vision and astronomy math, wrapped in a mobile app I'm building from scratch, mistakes and all.

## Author

Rao Muhammad Farhan Suhail — [GitHub](https://github.com/harrisohayl)