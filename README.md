# HE Studio

HE Studio is a keyboard configurator for Hall effect keyboards built on ROYUAN hardware. It is a fork of [sharkfin](https://github.com/dniminenn/sharkfin), retuned for the Zero 68 board and published as a native app for Windows, macOS and Linux.

Your keyboard reports USB ID `3151:5029` and device ID `3598`. In the registry that is the **Zero 68** from XinMengK65Keyboard, internal name `ry5088_zdm_beat68_v2_zero_1m_8k`. It uses the gen2 protocol, has four profiles, magnetic switches and side lighting. HE Studio reads all of that from the board when you connect it.

## What you can change

- Remap every key on the base layer and the Fn layer. Mouse buttons, media keys, macros and special actions are available.
- Set Hall effect switch behavior per key: actuation point, release point, rapid trigger, bottom dead zone, dynamic keystroke, mod tap, toggle and snap.
- Choose among the board's lighting effects and paint individual key colors.
- Record up to 50 macros with delays and bind them to keys.
- Switch between the four onboard profiles and export or restore a backup.
- Change device options such as debounce, Windows key lock and sleep timers where the board supports them.

Writes go to the keyboard as soon as you make them. Use a USB cable to write settings. Bluetooth and most 2.4 GHz receivers cannot carry the settings channel.

HE Studio does not flash firmware. It cannot brick the keyboard. If the board stops answering, close the app, unplug the cable for ten seconds and plug it back in.

## Install

Download a build from the [Releases page](https://github.com/karthikwho/he-studio/releases) when one is available. Windows uses an installer, macOS uses a `.app` or `.dmg`, and Linux has `.deb`, `.rpm`, AppImage and Arch packages.

On Linux the keyboard's device node belongs to root. The `.deb` and `.rpm` packages install the udev rule. For an AppImage or a manual build, install `packaging/70-he-studio.rules` and replug the keyboard:

```sh
sudo cp packaging/70-he-studio.rules /etc/udev/rules.d/
sudo udevadm control --reload-rules
sudo udevadm trigger
```

On macOS the app may need Input Monitoring permission. Enable HE Studio in System Settings under Privacy and Security, then quit and reopen the app.

## Build from source

You need Node.js, Rust and the platform's native build tools. Tauri also needs WebView2 on Windows and the usual GTK/WebKit packages on Linux.

```sh
cd app
npm install
npm run tauri build
```

The browser build needs the wasm toolchain:

```sh
rustup target add wasm32-unknown-unknown
npm install -g wasm-pack
npm run web:build
```

## Identify a board

`tools/identify_board.py` reads the device ID over HID. It needs Python and `hidapi`:

```sh
python -m pip install hidapi
python tools/identify_board.py
```

The reply for the Zero 68 is device ID `3598`.

## Layout of the repository

| Path | Contents |
| --- | --- |
| `app/` | React interface and Tauri shell |
| `app/src-tauri/` | Rust backend, HID transport and device registry |
| `app/src-tauri/data/devices.json` | Board records, including device 3598 |
| `packaging/` | Linux udev rule, desktop file and metadata |
| `tools/` | Diagnostic scripts |
| `docs/` | Protocol notes and board list |

## Origin and license

HE Studio is based on sharkfin by JR Lanteigne, copyright 2026, licensed GPL-3.0-or-later. The upstream protocol notes, board registry and device support remain in this repository. See `LICENSE` and `THIRD-PARTY-NOTICES.md` for the full terms.

HE Studio is not affiliated with or endorsed by ROYUAN, XinMengK65Keyboard, Attack Shark or any keyboard brand.
