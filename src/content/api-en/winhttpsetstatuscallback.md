---
name: WinHttpSetStatusCallback
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Registers a status callback for async WinHTTP — called back on each event.
why_use: >-
  Required in async mode (`WINHTTP_FLAG_ASYNC`) to learn headers/data arrived, errors, etc.
related: [WinHttpOpen, WinHttpReceiveResponse]
pitfalls:
  - "The callback runs on another thread — do not touch UI directly; be thread-safe."
  - "Callbacks can still arrive after closing a handle — mind context lifetime."
keywords: [winhttp, async, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
WINHTTP_STATUS_CALLBACK WinHttpSetStatusCallback(
  HINTERNET               hInternet,
  WINHTTP_STATUS_CALLBACK lpfnInternetCallback,
  DWORD                   dwNotificationFlags,
  DWORD_PTR               dwReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | Session / request handle |
| lpfnInternetCallback | <span class="sal sal-in">[in]</span> | WINHTTP_STATUS_CALLBACK | Address of the callback function. Optional — NULL to unregister |
| dwNotificationFlags | <span class="sal sal-in">[in]</span> | DWORD | Which events you want — `WINHTTP_CALLBACK_FLAG_*`. See the Values page |
| dwReserved | <span class="sal sal-reserved">[reserved]</span> | DWORD_PTR | Always 0 (reserved) |

## Values

**[dwNotificationFlags — WINHTTP_CALLBACK_FLAG_* Values →](/gwapi/en/api/winhttpsetstatuscallback/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HINTERNET` | Handle of a WinHTTP session/connection/request. Close it with WinHttpCloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `DWORD_PTR` | An integer the same size as a pointer (4 bytes on 32-bit, 8 bytes on 64-bit) |
| `WINHTTP_STATUS_CALLBACK` | Address of a callback function WinHTTP calls back on each event |

## Return value

Returns the previous callback address. On failure `WINHTTP_INVALID_STATUS_CALLBACK` + `GetLastError()`.

## Example

```c
WinHttpSetStatusCallback(session, MyCallback,
    WINHTTP_CALLBACK_FLAG_ALL_NOTIFICATIONS, 0);
```
