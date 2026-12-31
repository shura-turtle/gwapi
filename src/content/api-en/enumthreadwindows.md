---
name: EnumThreadWindows
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through the non-child windows associated with one thread, one by one.
why_use: >-
  Useful for finding a process's main window — starting from that process's thread ID and working back to its window.
related: [EnumWindows, EnumChildWindows, GetWindowThreadProcessId, GetWindowTextW, IsWindow]
pitfalls:
  - "Child windows are not included. Call `EnumChildWindows` as well if you need those."
  - "Returns `FALSE` if the thread has no windows, or the ID is wrong."
keywords: [enum thread windows, thread window, find main window, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumThreadWindows(
  DWORD       dwThreadId,
  WNDENUMPROC lpfn,
  LPARAM      lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | ID number of the thread to look at |
| lpfn | <span class="sal sal-in">[in]</span> | WNDENUMPROC | The callback called for each window |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| **Thread** | One path of execution inside a process. Windows are owned by a thread |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295), often used for IDs and flags |
| `HWND` | The handle of a window. Not the window itself — a number shown to Windows |
| **Callback** | Windows calling back a function you wrote. You give the address, Windows calls it |

## Return value

Non-zero on success. 0 if the thread has no windows, the ID is wrong, or the callback returns `FALSE`.

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPARAM l) {
    WCHAR title[256];
    if (GetWindowTextW(hwnd, title, 256) > 0)
        wprintf(L"%p  %s\n", hwnd, title);
    return TRUE;   /* keep going */
}
EnumThreadWindows(GetCurrentThreadId(), Cb, 0);
```

## Malicious usage

**Attacker view** — Starting from a target process's thread to find its window confirms which app is open — window discovery (MITRE T1010). As a callback API it is also abused for shellcode execution — the API calls a function pointer the attacker controls (T1055), the concept behind the VX-API `MpfSceVia*` family.

**Defender view** — There is no dedicated Sysmon event; it shows up in EDR API monitoring. Enumerating another process's thread windows for no reason, or a callback pointing into executable private memory, is suspicious.

Defense — use an EDR rule that checks whether callback addresses are image-backed.
