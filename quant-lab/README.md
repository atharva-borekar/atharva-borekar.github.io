# Tickbook

An independent quant developer learning notebook for the browser and Android. [Launch Tickbook](https://atharva-borekar.github.io/quant-lab/)

## Start with Day 1

Open the course map, select Streaming trades and drag the trade counter. Run the VWAP experiment. Edit the challenge function, then press Check to see actual and expected values. Use Shift + Enter to run a cell. On phones switch between Lesson and Notebook. Passes, notes and edits are stored locally. My work exports a notebook or C++ source and a portable JSON backup. Only restore backups you trust.

The ten-week curriculum includes a test every seventh day and two advanced follow-ups. Each lesson includes a concept, a three-step guide, an implementation exercise, visible examples, reference code, a worked maths prompt and a stretch problem. These are self-study checks on sample outputs. They do not enforce algorithm choice or performance.

## Run locally

From this folder, run `python -m http.server 8000` and visit http://localhost:8000 in a recent browser. Static hosting is sufficient. No API keys, compute account or server-side execution are needed.

- Python via Pyodide 0.29.3. Run cells share Python globals within a lesson. Check starts with fresh globals. Python exports use notebook format 4.4 and contain source, lesson text and notes.
- C++20 via YoWASP Clang and browser_wasi_shim. Each cell compiles independently with exceptions disabled. The challenge compares one line per test in order. Keep the supplied main. The first download exceeds 100 MB. A memory-constrained device may need the desktop web version.
- These dependencies and the optional CodeMirror 5 editor load from jsDelivr. Network access is required for execution. Mobile data charges can apply. Inputs and progress have no application backend. This is a text-output notebook with simulated systems exercises, a Python analogue for the Polars plan and native follow-ups. Use a local system for profiling and thread benchmarks.
- Run trusted code only. Workers can use browser APIs and access the network. Restart stops a running worker. Changing lessons clears runtime state. Back up before clearing site storage.

## Android

The Android 8+ Activity under android/ embeds the lesson assets, uses an updated Android System WebView for WebAssembly, opens documentation in the external browser and exports via the system document picker. No Play Store account is needed. Test on your device, especially C++ compilation. The app and website have separate storage.

To rebuild from this directory on Linux with JDK 17, Android SDK platform 35, build tools 35.0.0 and zip, set ANDROID_HOME, KEYSTORE and KS_PASS, then run `bash android/build.sh`. Use your own private keystore outside the repository. Always increment the manifest version code for an update and use the same signing key. Never commit credentials.

## Structure

- index.html and style.css provide the responsive shell.
- lab.js manages the notebook, local progress, course navigation and export.
- kernel.js runs the language runtimes in a dedicated worker.
- lessons.js contains exercises, checks, reference code and starter cells.
- guide.js contains walkthroughs, maths and documentation links.

This educational project uses synthetic data. It is independent of SIG and contains no official interview material.
