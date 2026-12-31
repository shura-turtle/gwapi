---
name: GetKeyState
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Checks a key's state as seen by your message queue. Similar to GetAsyncKeyState, but the timing is different.
why_use: >-
  While handling a message, if you want to know 'was Shift pressed when that message arrived', this is the one to use. It is also the one for checking <b>toggle keys like Caps Lock</b>.
related: [GetAsyncKeyState, TranslateMessage]
pitfalls:
  - "This is not the current moment — it is the state at the time of the message you are handling. If you want the state right now, use GetAsyncKeyState."
keywords: [key state, caps lock, toggle key, keyboard state]
last_updated: "2026-12-30"
---

## Prototype

```c
SHORT GetKeyState(
  int nVirtKey
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nVirtKey | <span class="sal sal-in">[in]</span> | int | Virtual-key code. For example `VK_SHIFT`, `VK_CAPITAL` (Caps Lock) |

## Values

**[vKey (VK_*) Values →](/gwapi/en/api/getkeystate/values/)**

## Terms

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

If the highest bit (0x8000) is set, the key is pressed. If the lowest bit (0x0001) is set, the toggle is on (like Caps Lock).

## Example

```c
BOOL capsOn = GetKeyState(VK_CAPITAL) & 0x0001;
BOOL shift  = GetKeyState(VK_SHIFT)   & 0x8000;
```


## Malicious usage

**Attacker view** — **Technique — Keylogging aid / Input Capture (MITRE ATT&CK T1056.001).** Because `GetKeyState` reports key state in connection with the message queue, keyloggers use it as an aid to know the Shift / Caps Lock state, or to tell whether a typed character is uppercase or lowercase. On its own it does not make a complete keylogger, but combined with `GetAsyncKeyState` or a keyboard hook, the stolen text can be reconstructed accurately. It can also be used for anti-analysis checks of whether a human is really typing inside a sandbox.

**Defender view** — There is no dedicated event log, so in EDR API telemetry watch for the pattern of calling key-state functions continuously. If it appears together with hook installation (many DLL loads in Sysmon Event ID 7), be more suspicious.

Defense — combine EDR behavior detection with MFA, and reduce how often passwords are typed by using a password manager.
