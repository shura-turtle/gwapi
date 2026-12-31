---
name: SetWindowsHookExW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Intercepts (hooks) into Windows' message / keyboard / mouse path. For example, you can see every key press first.
why_use: >-
  Used for global hotkeys, keylogger experiments, and watching window messages. One of the <b>most powerful and most dangerous</b> UI APIs.
related: [CallNextHookEx, UnhookWindowsHookEx, GetAsyncKeyState]
pitfalls:
  - "For a global hook (`dwThreadId` = 0), the callback <b>must be in a DLL</b>, and the <b>bitness must match</b> the target process (a 64-bit DLL does not enter a 32-bit program)."
  - "If the callback is slow, Windows may quietly remove the hook. Do not do a lot of work inside the callback."
keywords: [hook, SetWindowsHookExA, keyboard hook, WH_KEYBOARD_LL, intercept]
last_updated: "2026-12-30"
---

## Prototype

```c
HHOOK SetWindowsHookExW(
  int       idHook,
  HOOKPROC  lpfn,
  HINSTANCE hmod,
  DWORD     dwThreadId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| idHook | <span class="sal sal-in">[in]</span> | int | Hook type. `WH_KEYBOARD_LL` = all keyboard, `WH_MOUSE_LL` = all mouse, `WH_GETMESSAGE` = messages |
| lpfn | <span class="sal sal-in">[in]</span> | HOOKPROC | The callback function to be called in between |
| hmod | <span class="sal sal-in">[in]</span> | HINSTANCE | Handle of the DLL containing the callback. For low-level hooks such as `WH_KEYBOARD_LL`, your own exe handle works |
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | Which thread to hook. 0 = the whole system (global) |

## Values

**[idHook (WH_*), callback nCode Values →](/gwapi/en/api/setwindowshookexw/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hmod`** — handle of the DLL/module. Where it comes from: LoadLibraryW / GetModuleHandleW. Required rights: only within the rights requested when opening.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `int` | 32-bit integer (can be negative) |
| `HINSTANCE` | Handle of a program/DLL — the same as HMODULE |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address; Windows calls it |
| **NULL** | The value 0, meaning nothing/not provided. As a pointer, it points nowhere |

## Return value

On success the hook handle; on failure `NULL`. Mismatched bitness and a missing DLL are common causes.

## Example

```c
HHOOK hook = SetWindowsHookExW(WH_KEYBOARD_LL, KbProc,
                               GetModuleHandleW(NULL), 0);
if (!hook) return 1;
/* the hook works only while the message loop is running */
```


## Malicious usage

**Attacker view** — **Technique — Keylogging / Input Capture (MITRE ATT&CK T1056.001) and DLL injection (T1055.001).** Because `SetWindowsHookExW` can install a global hook, it is extremely useful to attackers. With a keyboard hook (WH_KEYBOARD / WH_KEYBOARD_LL) installed, every key the user types can be seen, so passwords can be stolen. Most global hooks automatically inject the hook DLL into other processes, so it is also a code injection path — which is why banking trojans used this method to get into browsers.

**Defender view** — In Sysmon Event ID 7 (ImageLoad), an unknown DLL loading into many processes at once signals a global hook. In EDR API telemetry, you can also watch for a process calling `SetWindowsHookExW` with global scope.

Defense — monitor global hook installation with an EDR, and use a password manager and MFA so accounts stay safe even if a keylogger steals input.
