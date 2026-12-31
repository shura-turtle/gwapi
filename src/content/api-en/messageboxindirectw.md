---
name: MessageBoxIndirectW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  The detailed form of MessageBoxW — your own icon, Help button, language, etc. set through a struct.
why_use: >-
  When plain MessageBoxW is not enough — <b>your own icon, or a Help button with a callback</b>.
related: [MessageBoxW, DialogBoxParamW]
pitfalls:
  - "Fill the struct's `cbSize` with `sizeof(MSGBOXPARAMSW)` first — forgetting it makes the call fail."
  - "With `MB_USERICON`, `lpszIcon` must name the icon resource."
keywords: [detailed message box, MSGBOXPARAMS, custom icon]
last_updated: "2026-12-31"
---

## Prototype

```c
int MessageBoxIndirectW(
  const MSGBOXPARAMSW* lpmbp
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpmbp | <span class="sal sal-in">[in]</span> | const MSGBOXPARAMSW* | Address of the struct holding all box details |

## Values

**[dwStyle (MB_*), Return value Values →](/gwapi/en/api/messageboxindirectw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `const MSGBOXPARAMSW*` | Address of an `MSGBOXPARAMSW` struct — all box details live in it |
| `int` | 32-bit integer (can be negative) |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

ID of the clicked button (`IDOK`, `IDYES`, etc.). 0 on failure.

## Example

```c
MSGBOXPARAMSW mb = { sizeof(mb) };
mb.hwndOwner = hwnd;
mb.lpszText = L"Save changes?";
mb.lpszCaption = L"Confirm";
mb.dwStyle = MB_YESNO | MB_ICONQUESTION;
int r = MessageBoxIndirectW(&mb);
```
