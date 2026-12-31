---
name: GetAsyncKeyState
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Checks immediately whether a keyboard key is currently pressed. It works whether or not your window has focus.
why_use: >-
  Used in games and hotkey checks. It asks for <b>the current state right now, without waiting for a message</b>.
related: [GetKeyState, SetWindowsHookExW]
pitfalls:
  - "The <b>highest bit (0x8000)</b> of the return value is what matters — if it is set, the key is currently pressed. Checking `== 1` is the most common mistake."
  - "Used like a keylogger, it tends to make antivirus suspicious."
keywords: [async key state, key pressed, keyboard check, VK_]
last_updated: "2026-12-30"
---

## Prototype

```c
SHORT GetAsyncKeyState(
  int vKey
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| vKey | <span class="sal sal-in">[in]</span> | int | Virtual-key code. For example `VK_SPACE`, `VK_SHIFT`, `'A'` |

## Values

**[vKey (VK_*) Values →](/gwapi/en/api/getasynckeystate/values/)**

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |

## Return value

If the highest bit is set (0x8000), the key is currently pressed. The lowest bit only says whether it was pressed since the previous call — do not rely on it.

## Example

```c
if (GetAsyncKeyState(VK_SPACE) & 0x8000) {
    /* Space is currently pressed */
}
```


## Malicious usage

**Attacker view** — **Technique — Keylogging / Input Capture (MITRE ATT&CK T1056.001).** Because `GetAsyncKeyState` can immediately ask whether a key is currently pressed, the simplest keyloggers poll it continuously in a loop for every key and record everything typed. No hook needs to be installed, so the code is short and no DLL injection is needed. Its weaknesses are high CPU usage and possibly missing fast typing. Game cheats also use it, so this API alone is not proof of malware.

**Defender view** — There is no dedicated Windows event log. In EDR API telemetry, watch for a process calling `GetAsyncKeyState` continuously a huge number of times. Abnormally high CPU usage together with a network connection should raise suspicion.

Defense — enable EDR behavior detection, and use MFA and a password manager so a single stolen password cannot take over an account.
