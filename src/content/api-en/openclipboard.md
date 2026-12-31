---
name: OpenClipboard
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Opens the clipboard for your use. Required before any copy/paste.
why_use: >-
  Only one program can hold the clipboard at a time. The flow is <b>open → use → close with CloseClipboard</b>.
related: [CloseClipboard, EmptyClipboard, SetClipboardData, GetClipboardData]
pitfalls:
  - "It fails if another program is holding it — wait a moment and retry."
  - "Do not forget to close it — otherwise other programs cannot copy/paste."
keywords: [open clipboard, copy paste]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL OpenClipboard(
  HWND hWndNewOwner
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWndNewOwner | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Your window that will own the clipboard. `NULL` works, but giving a window is better |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_DRAWCLIPBOARD` | `0x0308` | Message clipboard viewers get on change (legacy) |
| `WM_CLIPBOARDUPDATE` | `0x031D` | Message on clipboard change (modern) |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWndNewOwner`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
if (OpenClipboard(hwnd)) {
    /* do copy/paste */
    CloseClipboard();
}
```


## Malicious usage

**Attacker view** — **Technique — Clipboard theft (MITRE ATT&CK T1115).** Malware repeatedly opens and reads the clipboard to steal passwords and crypto wallet addresses. Worse, clipper malware silently swaps a wallet address for the attacker's — when the user pastes, the money goes to the attacker.

**Defender view** — An unknown process opening the clipboard every second, or the clipboard changing without the user copying, is suspicious.

Defense — Always re-check addresses/values after pasting. Enable your password manager's auto-clear clipboard feature.
