<div align="center">

<img src="src-tauri/icons/128x128@2x.png" alt="Port Cleaner" width="96" />

# Port Cleaner

**Find and stop the programs holding your ports — no terminal commands needed**

[![Version](https://img.shields.io/badge/version-1.0.0-5ef2c0)](https://github.com/castle-bird/PortCleaner/releases)
[![Tauri](https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&logoColor=white)](https://tauri.app)
[![Platform](https://img.shields.io/badge/platform-Windows%2011-0078D4)](https://github.com/castle-bird/PortCleaner)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow)](LICENSE)

**English** · [한국어](README.ko.md)

[Website](https://portcleaner.pages.dev/) · [Features](#features) · [Screenshots](#screenshots) · [Install & Build](#install--build) · [Architecture](#architecture) · [Font & License](#font--license)

</div>

> Ever wondered *"what's holding port 3000?"* — spot every open TCP port at a glance and clean it up in two clicks, without `netstat` or `taskkill`.

![Port Cleaner main screen](images/playground-en.png)

*Running with Node, Python, and Java dev servers open. Widen the window and each program's pixel monster comes out to walk around on both sides.*

---

## Features

- **One card per program**: Groups every listening TCP port under the program that owns it, so you see the full picture at once.
- **Dev servers first**: Automatically surfaces common runtimes (`node`, `python`, `java`, `deno`, `bun`, `dotnet`, `php`, `ruby`) listening on user-chosen ports (`< 49152`), folding everything else out of the way.
- **Two-click safety**: Pressing **Clean** once arms the button (**Confirm!**) for 2.5 seconds so you never kill a process by accident.
- **Exposed port warnings**: Ports reachable from other devices (not bound to loopback) are flagged with a coral edge and count.
- **System process protection**: Windows system processes are locked — visible when you want to inspect them, never killable.
- **Instant search & highlight**: Filter by port number or program name in real time, with matching port chips highlighted.
- **System tray & single instance**: Closing the window hides it to the tray; launching the app again brings the existing window back to the front. Use **Quit** in the tray menu to exit completely.
- **Pixel monsters**: Every program name hashes into a unique pixel monster. Widen the window to watch them stroll on both sides — hover for a nametag, click to make them jump.
- **English & Korean UI**: Auto-detects your system language and lets you switch anytime via the `EN` / `KO` toggle in the title bar.

| UI Element | What it does |
| --- | --- |
| **Dev servers** | Lists local dev servers at the top for quick cleanup |
| **Other programs** | Keeps non-dev listening apps neatly folded until you need them |
| **System** | Toggles locked Windows system processes in the list |
| **Clean → Confirm!** | Requires a second click within 2.5s to stop the process and free all its ports |
| **Exposed indicator** | Highlights ports bound outside `127.0.0.1` with a coral left border |

---

## Screenshots

<table>
  <tr>
    <td align="center" width="33%">
      <img src="images/main-en.png" alt="Default window" />
      <br />
      <sub><b>Main view</b> — Dev servers and exposed ports at a glance</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/confirm-en.png" alt="Two-step confirmation" />
      <br />
      <sub><b>Two-step confirm</b> — First click arms the button and scares the monster</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/search-en.png" alt="Instant search" />
      <br />
      <sub><b>Live search</b> — Filter by port or name with highlighted matches</sub>
    </td>
  </tr>
</table>

---

## Supported Platforms

- Tested and verified on **Windows 11**.
- macOS and Linux have not been built or tested yet.

---

## Install & Build

### Download a Release

Grab the latest Windows installer from [Releases](https://github.com/castle-bird/PortCleaner/releases).

> Because this open-source binary is not code-signed, Windows SmartScreen may show a warning on first run. Click **More info → Run anyway** to launch.

### Build from Source

Requires [Node.js](https://nodejs.org) and [Rust](https://rustup.rs).
On Windows, Visual Studio C++ Build Tools are also required ([Tauri prerequisites](https://tauri.app/start/prerequisites/)).

```sh
npm install
npm run tauri dev     # Run in development mode
npm run tauri build   # Build installer bundles
```

---

## Architecture

- **Frontend**: React + TypeScript + Vite (`src/`)
- **Backend**: Rust + [Tauri 2](https://tauri.app) (`src-tauri/`)
  - [`listeners`](https://crates.io/crates/listeners): Discovers listening TCP ports and owning processes
  - [`sysinfo`](https://crates.io/crates/sysinfo): Stops target processes
  - [`tauri-plugin-single-instance`](https://v2.tauri.app/plugin/single-instance/): Focuses the existing window instead of opening duplicates
- **Icons**: Edit `app-icon.svg` and regenerate with `npx tauri icon app-icon.svg`.

---

## Links

- Author: [castle-bird](https://github.com/castle-bird)
- Feedback & bug reports: [Issues](https://github.com/castle-bird/PortCleaner/issues)

## Font & License

- Font: [Jetendard](https://github.com/kuskhan/jetendard) (SIL Open Font License 1.1 — see [`src/fonts/LICENSE-Jetendard.txt`](src/fonts/LICENSE-Jetendard.txt))
- Project license: [MIT License](LICENSE)
