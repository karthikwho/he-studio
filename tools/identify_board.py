# SPDX-FileCopyrightText: karthikwho
# SPDX-License-Identifier: GPL-3.0-or-later
"""Read the device ID from a plugged-in ROYUAN keyboard.

Install the dependency with: python -m pip install hidapi
"""

import sys
import time

import hid

TARGET_VID = 0x3151
TARGET_PID = 0x5029
REPORT_LEN = 64

packet = bytearray(REPORT_LEN)
packet[0] = 0x8F
packet[7] = (0xFF - (sum(packet[:7]) & 0xFF)) & 0xFF


def main() -> int:
    answered = False
    for info in hid.enumerate():
        if info["vendor_id"] != TARGET_VID or info["product_id"] != TARGET_PID:
            continue
        if info.get("usage_page") != 0xFFFF or info.get("usage") != 2:
            continue

        device = hid.device()
        try:
            device.open_path(info["path"])
            device.send_feature_report([0] + list(packet))
            time.sleep(0.05)
            reply = device.get_feature_report(0, REPORT_LEN + 1)
            if reply and reply[0] == 0:
                reply = reply[1:]
            if len(reply) < 5 or reply[0] != 0x8F:
                continue
            device_id = int.from_bytes(reply[1:5], "little")
            print(f"interface {info.get('interface_number')}: device ID {device_id}")
            answered = True
        except Exception as exc:
            print(f"interface {info.get('interface_number')}: {exc}")
        finally:
            device.close()

    if not answered:
        print("No keyboard answered the identify handshake.")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
