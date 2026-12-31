---
name: CallNextHookEx
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Inside a hook callback, saying "I've looked at it, pass it on to the next
  one".
why_use: >-
  You are not alone in the hook chain. <b>If you don't call this, other
  programs' hooks break</b> — especially with `nCode < 0`, calling it is
  mandatory.
related: [SetWindowsHookExW, UnhookWindowsHookEx]
pitfalls:
  - "If `nCode < 0`, do nothing yourself — just call this immediately and return. That is the rule."
keywords: [call next hook, hook chain, pass to next hook]
last_updated: "2026-12-30"
---

## Prototype

```c
LRESULT CallNextHookEx(
  HHOOK  hhk,
  int    nCode,
  WPARAM wParam,
  LPARAM lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hhk | <span class="sal sal-in">[in]</span> | HHOOK | Your hook handle (in practice, passing `NULL` also works) |
| nCode | <span class="sal sal-in">[in]</span> | int | Pass on the nCode the callback received, unchanged |
| wParam / lParam | <span class="sal sal-in">[in]</span> | WPARAM / LPARAM | Pass on exactly as the callback received them |

## Values

**[idHook (WH_*), callback nCode Values →](/gwapi/en/api/callnexthookex/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hhk`** — handle of the object. Obtained from: the relevant create/open API. Required access: only within the access requested when opening it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `int` | 32-bit integer (can be negative) |
| `WPARAM` | First data value accompanying a window message. Its meaning depends on the message type |
| `LPARAM` | Second data value/address accompanying a window message. Its meaning depends on the message |
| `LRESULT` | Result value returned by a window procedure |
| **Callback** | A function you wrote that Windows calls back when the time comes. You give the address, Windows calls it |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

The value the next hook returns. The callback should return this onward.

## Example

```c
LRESULT CALLBACK KbProc(int code, WPARAM w, LPARAM l) {
    if (code >= 0 && w == WM_KEYDOWN) {
        /* saw a key press */
    }
    return CallNextHookEx(NULL, code, w, l);
}
```
