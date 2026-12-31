---
name: EnumWindows
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through all top-level windows on the screen one by one. For each window it calls your callback function.
why_use: >-
  Used when you want the full window list, or want to search by part of a title. <b>More powerful than FindWindowW</b>.
related: [FindWindowW, GetWindowTextW, IsWindow, GetClassNameW]
pitfalls:
  - "If the callback returns `TRUE` it keeps going; if it returns `FALSE` it stops. It is easy to remember backwards."
  - "Hidden windows are included too. You usually have to check again with `IsWindowVisible`."
keywords: [enum windows, window list, iterate all windows, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumWindows(
  WNDENUMPROC lpEnumFunc,
  LPARAM      lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEnumFunc | <span class="sal sal-in">[in]</span> | WNDENUMPROC | The callback function called for each window |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |






## Terms

| Term | Explanation |
|---|---|
| `LPARAM` | The second data number/address that comes with a window message. Its meaning depends on the message |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `HWND` | The handle of a window. Not the window itself — a number shown to Windows |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

Non-zero once it has gone through them all. Even if the callback returns `FALSE` and stops it, it tends to return 0 — you distinguish whether it is an error with `GetLastError()`.

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPARAM l) {
    WCHAR title[256];
    if (GetWindowTextW(hwnd, title, 256) > 0)
        wprintf(L"%p  %s\n", hwnd, title);
    return TRUE;   /* keep going */
}
EnumWindows(Cb, 0);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). Enumerating windows is also used to discover what programs are open, such as banking or security tools (MITRE ATT&CK T1055 / T1082).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process enumerating windows, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
