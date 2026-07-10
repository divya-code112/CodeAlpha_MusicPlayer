# Symphony - Premium Music Player Web Application

Symphony is a production-quality, responsive web application mimicking modern platforms like Spotify and Apple Music. Built using pure **HTML5 semantic tags**, **CSS3 (Custom Properties, Grid, Flexbox)**, and **Modular Vanilla JavaScript (ES6+)** without external frameworks.

## 🚀 Key Features

- **Core Controls**: Play, pause, sequential skipping, automated playback transitions, and localized custom seeking capabilities.
- **Glassmorphism Interface**: Transparent layer styling backed by smooth CSS transition pipelines.
- **Persistent State Engines**: Tracks favorites lists and historical recently played playback records via `LocalStorage`.
- **Intelligent Global Navigation Control Layer**: Realtime filtering search box query matching tracking parameters instantly.
- **Advanced UX Subsystems**: Built-in visualizer simulation layers, fully reactive theme-toggling modes, customizable sleep timers, dynamic custom toast alerts, and comprehensive keyboard map bindings.

## ⌨️ Global System Hotkey Mappings

- `Space` ➔ Play / Pause Track Execution Toggle
- `Arrow Left` / `Right` ➔ Play Previous / Next Sequence Item
- `Arrow Up` / `Down` ➔ Increment / Decrement Master Volume Levels
- `M` ➔ Toggle Mute/Unmute State Boundaries
- `S` ➔ Toggle Shuffle Control Sequences
- `R` ➔ Cycle Through Loop Repeat States

## 🛠️ Step-by-Step Setup Guide

1. Clone or download this project workspace directory structure down directly onto your local environment workstation.
2. Place compatible audio assets in `.mp3` format inside `assets/songs/` and match their file filenames with the tracks array inside `js/playlist.js`.
3. Add corresponding album art images (`.jpg` / `.png`) inside `assets/images/`.
4. Open the root `index.html` file using any web browser. **No compilation, web servers, or `npm install` packages are required!**

## Note
Audio files are not included in this repository due to file size and copyright considerations.

To use the application:
1. Add your own `.mp3` files to the `assets/songs/` folder.
2. Add matching album images to `assets/images/`.
3. Update the `tracks` array in `playlist.js` with the filenames.