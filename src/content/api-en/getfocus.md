---
name: GetFocus
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Asks which window in your thread currently has keyboard focus.
why_use: >-
  To know which control key presses are going to. <b>Only for your own thread</b> — it does not see another program's focus.
related: [SetFocus, GetForegroundWindow]
pitfalls:
  - "If another program is in front it often returns `NULL` — not an error, just no focus in your thread."
keywords: [check focus, focused window]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND GetFocus(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_SETFOCUS` | `0x0007` | Message received when focus is gained |

## Terms

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Handle of the focused window, or `NULL` if none in your thread.

## Example

```c
HWND focused = GetFocus();
if (focused == GetDlgItem(hDlg, IDC_NAME)) { /* typing the name */ }
```


## Malicious usage

**Attacker view** — **Technique — keylogger context.** Keyloggers record keystrokes together with `GetForegroundWindow`/`GetFocus` to know which app / textbox was being typed in — to pick out password fields.

**Defender view** — This API alone is harmless. Combined with hooks/GetAsyncKeyState polling it becomes suspicious.

Defense — Use a password manager and MFA.
