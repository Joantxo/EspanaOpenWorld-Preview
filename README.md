# España Open World — Mobile Web Preview

This is an experimental, browser-playable 3D preview, separate from the private Unreal Engine project.

## Run locally
Serve this folder over HTTP (ES modules and the Three.js CDN import require a web server), or publish it with GitHub Pages.

## Controls
- Left virtual stick: move.
- Drag the right side of the screen: rotate camera.
- CORRER: sprint.
- ↑: jump.
- Landscape orientation is intended.

## Current prototype
A procedural, stylized 3D valley/city scene inspired by Bilbao and the Nervión river. It is not a geographically accurate map and does not use Google Maps assets. The character and city are placeholders for the first gameplay slice.

## Limitations
This is an early WebGL preview, not the final Unreal build. Performance and touch behavior must be checked on the target iPhone. Three.js is loaded from jsDelivr, so an internet connection is required.